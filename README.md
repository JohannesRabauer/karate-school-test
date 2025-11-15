
# karate-school-test

Phaser 3 prototype: top-down action game where a kid fights bullies around his school.

This is a minimal, modular prototype written in modern ES modules and plain JavaScript. It is intended to be served by a static web server (or opened via a local server) and playable on desktop and mobile browsers.

Contents
- index.html - entry page
- style.css - minimal UI styling
- src/ - source modules (scenes, core, entities, ui, utils)
- maps/sample-map.json - small sample Tiled JSON map

How to run (Windows PowerShell)

1. Start a simple static server in the project folder. Example using Python 3:

```powershell
python -m http.server 8000
# then open http://localhost:8000/index.html in a browser
```

Or using Node's http-server (if installed):

```powershell
npx http-server -c-1 .
```

What is implemented in this prototype

- Boot and Preloader scenes which generate placeholder textures at runtime.
- Main menu scene with a Start button and a persistent debug toggle saved to localStorage.
- Game scene with a simple tilemap loaded from a Tiled JSON file.
- Player with 8-direction movement (diagonals normalized), attack hitbox, two-hit combo window (350 ms), dash with 1.5s cooldown and temporary invulnerability, and input buffering (150 ms).
- One enemy type with a small FSM: idle, patrol, chase, attack; it can be damaged, knocked back and killed.
- Touch controls: virtual joystick and two action buttons. Joystick auto-hides on non-touch devices.
- Keyboard controls: WASD for movement and J (dash) / K (attack) for actions.
- HUD overlay with health and a debug enemy count; high score persisted in localStorage.
- Seedable RNG utility (Mulberry32) for deterministic spawn logic.

Files to inspect to expand the game
- `src/scenes/GameScene.js` - main gameplay loop and entity wiring
- `src/entities/Player.js` - player behavior (movement, attack, dash)
- `src/entities/Enemy.js` - enemy FSM
- `src/core/InputManager.js` - central input mapping and buffering
- `src/ui/VirtualJoystick.js` - small on-screen joystick implementation

Placeholder assets and notes
- Placeholder textures are generated at runtime using Phaser Graphics for `player`, `enemy`, `tile`, and `btn`.
- Suggested replacement specs:
  - Player spritesheet: 64x64 frames, 4 directions, 8 frames per direction (RGBA PNG)
  - Enemy spritesheet: 48x48 frames, 4 directions, 6 frames per direction
  - Tileset: 32x32 tiles, power-of-two atlas recommended for GPU upload

Testing and test plan

1. Desktop play (no touch):
	- Open the page in a browser and use WASD to move, K to attack, J to dash.
	- Confirm the attack creates a short hit number and damages the enemy.
	- Toggle Settings -> Toggle Debug to enable hitbox drawing and active counts.

2. Touch controls on desktop (using devtools touch emulation):
	- Open browser devtools (F12) and toggle device toolbar to a mobile device.
	- Reload page to allow touch detection.
	- Use the virtual joystick (left) and action buttons (right) to move and attack/dash.

3. Persistence:
	- Toggle the debug setting and refresh the page. The setting should persist.
	- Scoring: when you kill enemies, high score updates and persists.

Future features (estimates)
- More enemy types with advanced FSM and ranged attackers — medium (3-8 days)
- Full Tiled map with multiple areas and collision objects — small (1-2 days)
- Art pipeline and sprite sheets + animations — medium (2-5 days)
- Sound effects and music with mute options — small (1-2 days)
- Pickups (health, buff) implemented as data-driven spawns — small (1-2 days)
- Object pooling for projectiles and enemies for performance — small (1 day)

Notes for publishing

- The project is static and can be published to GitHub Pages by pushing the repository and enabling GitHub Pages for the main branch (serve root).

