import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

/**
 * Player entity with movement, attack, dash and simple combo
 */
export default class Player extends Phaser.Physics.Arcade.Sprite {
  /**
   * @param {Phaser.Scene} scene
   * @param {number} x
   * @param {number} y
   */
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.speed = 160;
    this.maxHealth = 100;
    this.health = this.maxHealth;

    // attack
    this.isAttacking = false;
    this.lastAttackTime = 0;
    this.comboWindow = 350; // ms
    this.comboStep = 0;

    // dash
    this.dashCooldown = 1500; // ms
    this.lastDash = -9999;
    this.dashSpeed = 420;
    this.isDashing = false;
    this.invulnerable = false;

    // hitbox group
    this.attackHitbox = scene.add.rectangle(0,0,24,20,0xff0000,0).setOrigin(0.5);
    scene.physics.add.existing(this.attackHitbox);
    this.attackHitbox.body.enable = false;

    // events
    this.on('destroy', ()=>{ this.attackHitbox.destroy(); });
  }

  handleInput(cmd, time) {
    // movement
    const move = cmd.move;
    let mx = move.x, my = move.y;
    const mag = Math.hypot(mx,my) || 1;
    mx = mx / mag; my = my / mag;

    if (cmd.dash && (time - this.lastDash) > this.dashCooldown) {
      this.startDash({x: mx, y: my}, time);
    }

    if (this.isDashing) {
      // dash continues by velocity
    } else {
      this.setVelocity(mx * this.speed, my * this.speed);
    }

    if (cmd.attack) {
      this.tryAttack(time);
    }
  }

  tryAttack(time){
    if (this.isAttacking) return;
    this.isAttacking = true;
    const since = time - this.lastAttackTime;
    if (since <= this.comboWindow) this.comboStep = (this.comboStep + 1) % 2 || 1; else this.comboStep = 1;
    this.lastAttackTime = time;

    // perform attack: enable hitbox briefly
    this.attackHitbox.body.enable = true;
    // position in front of player
    const dir = new Phaser.Math.Vector2(this.body.velocity.x, this.body.velocity.y);
    if (dir.length() < 1) dir.set(0, -1);
    dir.normalize();
    this.attackHitbox.x = this.x + dir.x*20;
    this.attackHitbox.y = this.y + dir.y*20;

    this.scene.time.delayedCall(120, ()=>{
      this.attackHitbox.body.enable = false;
      this.isAttacking = false;
    });
  }

  startDash(dir, time){
    this.lastDash = time;
    this.isDashing = true;
    this.invulnerable = true;
    if (dir.x===0 && dir.y===0) dir = {x:0,y:-1};
    this.setVelocity(dir.x * this.dashSpeed, dir.y * this.dashSpeed);
    this.scene.time.delayedCall(200, ()=>{
      this.isDashing = false;
      this.invulnerable = false;
      this.setVelocity(0,0);
    });
  }
}
