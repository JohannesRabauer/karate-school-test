import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

export default class PreloaderScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloaderScene' });
  }

  preload() {
    // Generate simple placeholder textures so we don't need binary assets
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // player
    g.fillStyle(0x87ceeb, 1);
    g.fillRect(0, 0, 32, 48);
    g.generateTexture('player', 32, 48);
    g.clear();

    // enemy
    g.fillStyle(0xff6347, 1);
    g.fillRect(0, 0, 28, 40);
    g.generateTexture('enemy', 28, 40);
    g.clear();

    // tile
    g.fillStyle(0x6b8e23, 1);
    g.fillRect(0, 0, 32, 32);
    g.generateTexture('tile', 32, 32);
    g.clear();

    // button textures
    g.fillStyle(0x222222, 1);
    g.fillRoundedRect(0,0,96,48,8);
    g.generateTexture('btn', 96, 48);
    g.clear();

    // Load sample map JSON
    this.load.json('sample-map', 'maps/sample-map.json');
  }

  create() {
    this.scene.start('MenuScene');
  }
}
