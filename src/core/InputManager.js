import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';
import VirtualJoystick from '../ui/VirtualJoystick.js';

/**
 * InputManager maps keyboard and touch to high level commands:
 * { move: {x,y}, attack: bool, dash: bool, interact: bool }
 */
export default class InputManager {
  constructor(scene) {
    this.scene = scene;
    const keys = scene.input.keyboard.addKeys('W,A,S,D,K,J');
    this.keys = keys;

    this.joystick = new VirtualJoystick(scene, { radius: 48 });

    // buffers
    this._attackBuffer = 0;
    this._dashBuffer = 0;
    this.bufferWindow = 150; // ms

    // pointer action buttons
    this.attackDown = false;
    this.dashDown = false;

    // simple UI buttons
    this.createButtons();
  }

  createButtons(){
    const cam = this.scene.cameras.main;
    const x = cam.width - 80;
    const y = cam.height - 80;
    this.attackBtn = this.scene.add.image(x, y, 'btn').setScrollFactor(0).setInteractive();
    this.attackBtn.on('pointerdown', ()=>{ this._attackBuffer = this.scene.time.now; });
    this.attackBtn.setAlpha(0.8);

    this.dashBtn = this.scene.add.image(x-110, y, 'btn').setScrollFactor(0).setInteractive();
    this.dashBtn.on('pointerdown', ()=>{ this._dashBuffer = this.scene.time.now; });
    this.dashBtn.setAlpha(0.8);
  }

  update() {
    const now = this.scene.time.now;
    // movement
    let mx = 0, my = 0;
    if (this.keys.W.isDown) my -= 1;
    if (this.keys.S.isDown) my += 1;
    if (this.keys.A.isDown) mx -= 1;
    if (this.keys.D.isDown) mx += 1;

    const joy = this.joystick.getVector();
    if (Math.abs(joy.x) > 0.1 || Math.abs(joy.y) > 0.1) {
      mx = joy.x;
      my = joy.y;
    }

    // action buffering from keys
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this._attackBuffer = now;
    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this._dashBuffer = now;

    const attack = (now - this._attackBuffer) <= this.bufferWindow;
    const dash = (now - this._dashBuffer) <= this.bufferWindow;

    // if used, clear buffer to prevent repeated trigger until pressed again
    if (attack) this._attackBuffer = -99999;
    if (dash) this._dashBuffer = -99999;

    return { move: { x: mx, y: my }, attack, dash };
  }
}
