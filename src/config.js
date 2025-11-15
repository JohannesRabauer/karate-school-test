/**
 * Game configuration factory. Call with Phaser to get a config object.
 * @param {object} PhaserLib
 */
export default function createConfig(PhaserLib){
  return {
    type: PhaserLib.WEBGL, // prefer WebGL
    parent: 'game-container',
    width: 800,
    height: 600,
    scale: {
      mode: PhaserLib.Scale.FIT,
      autoCenter: PhaserLib.Scale.CENTER_BOTH
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
        debug: false
      }
    }
  };
}
