import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // small default font or assets if needed
  }

  create() {
    // Configure input pointers and scale for mobile
    this.input.addPointer(2);
    this.scene.start('PreloaderScene');
  }
}
