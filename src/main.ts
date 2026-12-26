import { updatePlayer } from "@/helpers/player";
import { draw, TILE } from "@/helpers/render";
import { VIEW_COLS, VIEW_ROWS } from "./helpers/camera";
import { travelTo } from "./helpers/travel";

const canvas = document.getElementById("game") as HTMLCanvasElement;
canvas.width = VIEW_COLS * TILE;
canvas.height = VIEW_ROWS * TILE;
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

window.addEventListener("keydown", (e) => {
  const key = e.code;
  switch (key) {
    case "Numpad1":
      travelTo("test", 2, 2);
      break;
    case "Numpad2":
      travelTo("cave", 3, 3);
      break;
  }
});
