import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';
import InputManager from '../core/InputManager.js';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';
import HUD from '../ui/HUD.js';
import RNG from '../utils/RNG.js';
import Settings from '../settings/Settings.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // seedable RNG example (deterministic spawns if seed provided)
    this.rng = new RNG(12345);
    this.appSettings = Settings.load();

    // create map from JSON
    const mapData = this.cache.json.get('sample-map');
    this.createTilemapFromSimpleJson(mapData);

    // groups & pools
    this.enemies = this.physics.add.group({ classType: Enemy, runChildUpdate: true, maxSize: 20 });

    // player
    this.player = new Player(this, 160, 160);
    this.add.existing(this.player);
    this.physics.add.existing(this.player);
    this.player.body.setSize(16, 24).setOffset(8, 12);

    // HUD
    this.hud = new HUD(this);

    // input
    this.inputManager = new InputManager(this);

    // spawn one enemy for demo
    const e = new Enemy(this, 300, 180, { patrol: [{x:300,y:180},{x:380,y:220}] });
    this.add.existing(e);
    this.enemies.add(e);

    // score
    this.score = 0;

    // attack overlap: player's attack hitbox vs enemies
    this.physics.add.overlap(this.player.attackHitbox, this.enemies, (hitbox, enemy)=>{
      if (!enemy || !enemy.health) return;
      // apply damage
      const dmg = 15; // configurable
      enemy.health -= dmg;
      const fx = this.add.text(enemy.x, enemy.y - 20, '-' + dmg, { color:'#ff0' }).setOrigin(0.5);
      this.time.delayedCall(600, ()=>fx.destroy());
      // knockback
      const dx = enemy.x - this.player.x;
      const dy = enemy.y - this.player.y;
      const dir = new Phaser.Math.Vector2(dx, dy).normalize();
      enemy.body.velocity.x = dir.x * 140;
      enemy.body.velocity.y = dir.y * 140;
      if (enemy.health <= 0) {
        enemy.destroy();
        this.score += 100;
        // save high score
        if (this.appSettings) {
          if (this.score > this.appSettings.highScore) {
            this.appSettings.highScore = this.score;
            // persist
            import('../settings/Settings.js').then(m=>m.default.save(this.appSettings));
          }
        }
      }
    });

    // collisions
    this.physics.add.collider(this.player, this.layer);
    this.physics.add.collider(this.enemies, this.layer);

    // camera
    this.cameras.main.startFollow(this.player);
    this.cameras.main.setZoom(1.2);

    // debug graphics
    this.debugGraphics = this.add.graphics().setDepth(10000);
  }

  createTilemapFromSimpleJson(json) {
    // Simple: build a layer of tiles based on JSON width/height and data
    const tileSize = 32;
    const width = json.width;
    const height = json.height;

    const map = this.make.tilemap({ tileWidth: tileSize, tileHeight: tileSize, width, height });
    const tiles = map.addTilesetImage('tileset', 'tile', tileSize, tileSize, 0, 0);
    const layer = map.createBlankLayer('ground', tiles);
    // fill with tile 0
    for (let y=0;y<height;y++){
      for (let x=0;x<width;x++){
        layer.putTileAt(0,x,y);
      }
    }
    layer.setCollisionBetween(0, 10);
    this.layer = layer;
  }

  update(time, delta) {
    // pass input to player
    const cmd = this.inputManager.update();
    this.player.handleInput(cmd, time);
    this.hud.update(time, delta);

    // debug overlay
    this.debugGraphics.clear();
    if (this.appSettings.debug) {
      // draw player body
      this.debugGraphics.lineStyle(1, 0x00ff00, 0.9);
      const p = this.player;
      this.debugGraphics.strokeRect(p.body.x - this.cameras.main.scrollX, p.body.y - this.cameras.main.scrollY, p.body.width, p.body.height);

      // attack hitbox draw
      if (p.attackHitbox && p.attackHitbox.body && p.attackHitbox.body.enable) {
        this.debugGraphics.lineStyle(1, 0xff0000, 0.9);
        this.debugGraphics.strokeRect(p.attackHitbox.getTopLeft().x - this.cameras.main.scrollX, p.attackHitbox.getTopLeft().y - this.cameras.main.scrollY, p.attackHitbox.width, p.attackHitbox.height);
      }

      // enemies
      this.enemies.getChildren().forEach(e=>{
        if (e.body) this.debugGraphics.strokeRect(e.body.x - this.cameras.main.scrollX, e.body.y - this.cameras.main.scrollY, e.body.width, e.body.height);
      });

      // active counts
      const count = this.enemies.getLength() + 1;
      this.debugGraphics.fillStyle(0xffffff, 1);
      this.debugGraphics.fillRect(10, 60, 140, 26);
      this.debugGraphics.fillStyle(0x000000, 1);
      this.debugGraphics.fillRect(12, 62, 136, 22);
      this.debugGraphics.lineStyle(0);
      this.debugGraphics.strokeRect(10,60,140,26);
      this.debugText = this.debugText || this.add.text(16,64,'', { color:'#0f0' }).setScrollFactor(0).setDepth(10001);
      this.debugText.setText('Active: ' + count);
    } else if (this.debugText) {
      this.debugText.setText('');
    }
  }
}
