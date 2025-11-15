import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

/**
 * Simple Enemy with a tiny FSM: idle -> patrol -> chase -> attack -> knocked
 */
export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, data = {}){
    super(scene, x, y, 'enemy');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.scene = scene;
    this.maxHealth = 40;
    this.health = this.maxHealth;
    this.state = 'idle';
    this.patrolPath = data.patrol || [];
    this.patrolIndex = 0;
    this.speed = 90;
    this.detectRadius = 140;
    this.attackRange = 28;
    this.attackCooldown = 1000;
    this.lastAttack = 0;
  }

  preUpdate(time, delta){
    super.preUpdate(time, delta);
    const player = this.scene.player;
    if (!player) return;
    const dist = Phaser.Math.Distance.Between(this.x,this.y,player.x,player.y);

    if (this.state !== 'knocked' && dist < this.detectRadius) {
      // simple LOS: raycast tile collision via layer
      if (this.scene.layer) {
        const blocked = false; // For prototype we skip tile LOS check
        if (!blocked) this.state = 'chase';
      } else this.state = 'chase';
    }

    switch(this.state){
      case 'idle':
        this.setVelocity(0,0);
        if (this.patrolPath.length) this.state = 'patrol';
        break;
      case 'patrol':
        if (!this.patrolPath.length) { this.state='idle'; break; }
        const target = this.patrolPath[this.patrolIndex];
        this.scene.physics.moveTo(this, target.x, target.y, this.speed);
        if (Phaser.Math.Distance.Between(this.x,this.y,target.x,target.y) < 6) this.patrolIndex = (this.patrolIndex+1)%this.patrolPath.length;
        break;
      case 'chase':
        this.scene.physics.moveToObject(this, player, this.speed+20);
        if (dist <= this.attackRange && (time - this.lastAttack) > this.attackCooldown) {
          this.state = 'attack';
        }
        break;
      case 'attack':
        this.setVelocity(0,0);
        this.lastAttack = time;
        // apply damage to player if close
        if (dist <= this.attackRange + 6) {
          if (!player.invulnerable) {
            player.health -= 8;
            // floating damage text
            const t = this.scene.add.text(player.x, player.y-20, '-8', { color: '#ff0' }).setOrigin(0.5);
            this.scene.time.delayedCall(600, ()=>t.destroy());
          }
        }
        this.state = 'chase';
        break;
      case 'knocked':
        // handled elsewhere
        break;
    }
  }
}
