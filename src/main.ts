import { player, updatePlayer } from "@/helpers/player";
import { getPlayerSprite, getTileSprite } from "@/helpers/sprites";
import { COLS, ROWS, map } from "@/helpers/map";

const TILE = 32;

const canvas = document.getElementById("game") as HTMLCanvasElement;
canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;
const ctx = canvas.getContext("2d")!;
ctx.imageSmoothingEnabled = false; // keeps pixel art crisp later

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

let last = performance.now();
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  updatePlayer(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
