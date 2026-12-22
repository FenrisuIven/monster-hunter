import type { playerType } from "@/types/player";
import { facingFor } from "@/helpers/player";
import { getPlayerSprite, getTileSprite } from "@/helpers/sprites";

const TILE = 32;
const COLS = 15;
const ROWS = 11;
const MOVE_TIME = 0.27; // seconds to walk one tile

const canvas = document.getElementById("game") as HTMLCanvasElement;
canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;
const ctx = canvas.getContext("2d")!;
ctx.imageSmoothingEnabled = false; // keeps pixel art crisp later

const map: number[][] = Array.from({ length: ROWS }, (_, y) =>
  Array.from({ length: COLS }, (_, x) =>
    x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1 ? 0 : 1,
  ),
);
map[5][7] = 0;
map[5][8] = 0;

// --- input ---
const keys = new Set<string>();
window.addEventListener("keydown", (e) => {
  keys.add(e.code);
  if (e.code.startsWith("Arrow")) e.preventDefault();
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => keys.clear());

function readDirection(): [number, number] | null {
  if (keys.has("ArrowUp") || keys.has("KeyW")) return [0, -1];
  if (keys.has("ArrowDown") || keys.has("KeyS")) return [0, 1];
  if (keys.has("ArrowLeft") || keys.has("KeyA")) return [-1, 0];
  if (keys.has("ArrowRight") || keys.has("KeyD")) return [1, 0];
  return null;
}

const player: playerType = {
  x: 2,
  y: 2,
  tx: 2,
  ty: 2,
  t: 0,
  moving: false,
  facing: 0,
  stepToggle: false,
};

function walkable(x: number, y: number) {
  return map[y]?.[x] === 1;
}

function update(dt: number) {
  if (player.moving) {
    player.t += dt / MOVE_TIME;
    if (player.t >= 1) {
      player.x = player.tx;
      player.y = player.ty;
      player.moving = false;
      player.stepToggle = !player.stepToggle;
    } else {
      return;
    }
  }
  const dir = readDirection();
  if (dir) player.facing = facingFor(dir);
  if (dir && walkable(player.x + dir[0], player.y + dir[1])) {
    player.tx = player.x + dir[0];
    player.ty = player.y + dir[1];
    player.t = 0;
    player.moving = true;
  }
}

function draw() {
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const ws = getTileSprite({ tileId: map[y][x], x, y, tileSize: TILE });
      ctx.drawImage(
        ws.image,
        ws.sx,
        ws.sy,
        ws.sw,
        ws.sh,
        ws.dx,
        ws.dy,
        ws.dw,
        ws.dh,
      );
    }
  }
  const s = getPlayerSprite({ player, tileSize: TILE });

  ctx.drawImage(s.image, s.sx, s.sy, s.sw, s.sh, s.dx, s.dy, s.dw, s.dh);
}

// --- game loop ---
let last = performance.now();
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
