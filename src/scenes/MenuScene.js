import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';
import Settings from '../settings/Settings.js';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    this.appSettings = Settings.load();
    const { width, height } = this.scale;
    this.add.text(width/2, height/2 - 80, 'Karate School', { fontSize: '32px', color: '#fff' }).setOrigin(0.5);

    const start = this.add.image(width/2, height/2, 'btn').setInteractive({ useHandCursor: true });
    this.add.text(start.x, start.y, 'Start', { color: '#fff' }).setOrigin(0.5);
    start.on('pointerup', () => this.scene.start('GameScene'));

    // settings info + toggle debug
    this.settingsText = this.add.text(width/2, height/2 + 80, '', { color: '#ddd' }).setOrigin(0.5).setInteractive();
    this.updateSettingsText();
    this.settingsText.on('pointerup', () => {
      this.appSettings.debug = !this.appSettings.debug;
      Settings.save(this.appSettings);
      this.updateSettingsText();
    });

    // show high score
    this.add.text(width/2, height/2 + 120, 'High Score: ' + this.appSettings.highScore, { color: '#ffd' }).setOrigin(0.5);
  }

  updateSettingsText(){
    this.settingsText.setText('Toggle Debug: ' + (this.appSettings.debug ? 'ON' : 'OFF'));
  }
}
