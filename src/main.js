// Entry point
import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';
import createConfig from './config.js';
import BootScene from './scenes/BootScene.js';
import PreloaderScene from './scenes/PreloaderScene.js';
import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';

const baseConfig = createConfig(Phaser);
const gameConfig = Object.assign({}, baseConfig, {
  scene: [BootScene, PreloaderScene, MenuScene, GameScene]
});

window.game = new Phaser.Game(gameConfig);
