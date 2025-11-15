import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

export default class HUD {
  constructor(scene) {
    this.scene = scene;
    const cam = scene.cameras.main;
    this.healthText = scene.add.text(8,8,'HP:100',{ color:'#fff' }).setScrollFactor(0).setDepth(1000);
    this.staminaText = scene.add.text(8,28,'STA:100',{ color:'#fff' }).setScrollFactor(0).setDepth(1000);
    this.scoreText = scene.add.text(cam.width-8,8,'SCORE:0',{ color:'#fff' }).setScrollFactor(0).setOrigin(1,0).setDepth(1000);
    this.debugText = scene.add.text(8, 52, '', { color:'#0f0' }).setScrollFactor(0).setDepth(1000);
  }

  update() {
    const p = this.scene.player;
    if (!p) return;
    this.healthText.setText('HP:' + Math.max(0,Math.round(p.health)));
    // stamina omitted for prototype
    const settings = this.scene.appSettings || { debug: false };
    if (settings.debug) {
      const count = (this.scene.enemies && this.scene.enemies.getLength()) || 0;
      this.debugText.setText('Enemies: ' + count);
    } else {
      this.debugText.setText('');
    }
  }
}
