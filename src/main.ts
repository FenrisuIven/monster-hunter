import { updatePlayer } from "@/helpers/player";
import { COLS, ROWS } from "@/helpers/map";
import { draw, TILE } from "@/helpers/render";

const canvas = document.getElementById("game") as HTMLCanvasElement;
canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;
const ctx = canvas.getContext("2d")!;
ctx.imageSmoothingEnabled = false; // keeps pixel art crisp later

let last = performance.now();
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  updatePlayer(dt);
  draw(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
