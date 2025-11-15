import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

/**
 * Tiny on-screen joystick implemented with pointer events. Auto hides on desktop.
 */
export default class VirtualJoystick {
  constructor(scene, opts = {}){
    this.scene = scene;
    this.radius = opts.radius || 48;
    this.pointerId = null;
    this.base = null;
    this.stick = null;
    this.value = {x:0,y:0};

    // hide on desktop
    if (!this.scene.sys.game.device.input.touch) return;

    const cam = this.scene.cameras.main;
    const x = 80, y = cam.height - 80;

    this.base = this.scene.add.circle(x,y,this.radius,0x000000,0.3).setScrollFactor(0).setDepth(1000);
    this.stick = this.scene.add.circle(x,y,this.radius/2,0xffffff,0.6).setScrollFactor(0).setDepth(1001);

    this.base.setInteractive(new Phaser.Geom.Circle(x,y,this.radius), Phaser.Geom.Circle.Contains);
    this.base.on('pointerdown', this.onDown, this);
    this.scene.input.on('pointerup', this.onUp, this);
    this.scene.input.on('pointermove', this.onMove, this);
  }

  onDown(p){
    this.pointerId = p.id;
    this.startX = p.x;
    this.startY = p.y;
    this.base.setPosition(this.startX, this.startY);
    this.stick.setPosition(this.startX, this.startY);
  }

  onUp(p){
    if (p.id !== this.pointerId) return;
    this.pointerId = null;
    this.stick.setPosition(this.base.x, this.base.y);
    this.value.x = 0; this.value.y = 0;
  }

  onMove(p){
    if (this.pointerId === null || p.id !== this.pointerId) return;
    const dx = p.x - this.base.x;
    const dy = p.y - this.base.y;
    const d = Math.sqrt(dx*dx+dy*dy);
    const max = this.radius;
    const nx = dx / Math.max(d,1);
    const ny = dy / Math.max(d,1);
    const dist = Math.min(d, max);
    this.stick.setPosition(this.base.x + nx*dist, this.base.y + ny*dist);
    this.value.x = (this.stick.x - this.base.x)/max;
    this.value.y = (this.stick.y - this.base.y)/max;
  }

  getVector(){
    return this.value;
  }
}
