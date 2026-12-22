import { getPlayerSprite, getTileSprite } from "@/helpers/sprites";
import { player } from "@/helpers/player";
import { COLS, ROWS, map } from "@/helpers/map";
import type { getSpriteResponse } from "@/types/sprites";

const TILE = 32;

function drawSprite(ctx: CanvasRenderingContext2D, s: getSpriteResponse) {
  ctx.drawImage(s.image, s.sx, s.sy, s.sw, s.sh, s.dx, s.dy, s.dw, s.dh);
}

function draw(ctx: CanvasRenderingContext2D) {
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const worldTileSprite = getTileSprite({
        tileId: map[y][x],
        x,
        y,
        tileSize: TILE,
      });
      drawSprite(ctx, worldTileSprite);
    }
  }

  const playerSprite = getPlayerSprite({ player, tileSize: TILE });
  drawSprite(ctx, playerSprite);
}

export { draw, TILE };
