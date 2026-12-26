import { getPlayerSprite, getTileSprite } from "@/helpers/sprites";
import { player } from "@/helpers/player";
import { getCurrentMap } from "@/helpers/map";
import type { getSpriteResponse } from "@/types/sprites";
import type { MapLayer } from "@/types/map";
import type { Camera } from "@/types/camera";
import { getCamera } from "./camera";

const TILE = 32;

function drawSprite(
  ctx: CanvasRenderingContext2D,
  s: getSpriteResponse,
  camera: Camera,
) {
  ctx.drawImage(
    s.image,
    s.sx,
    s.sy,
    s.sw,
    s.sh,
    Math.round(s.dx) - camera.x,
    Math.round(s.dy) - camera.y,
    s.dw,
    s.dh,
  );
}

function drawLayer({
  ctx,
  cam,
  rows,
  cols,
  tiles,
}: {
  ctx: CanvasRenderingContext2D;
  cam: Camera;
  rows: number;
  cols: number;
  tiles: MapLayer;
}) {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const currCell = tiles[y][x];
      if (currCell == null) continue;
      const worldTileSprite = getTileSprite({
        tileId: currCell,
        x,
        y,
        tileSize: TILE,
      });
      drawSprite(ctx, worldTileSprite, cam);
    }
  }
}

function draw(ctx: CanvasRenderingContext2D) {
  const cam = getCamera(player, TILE);
  const map = getCurrentMap();
  map.layers.forEach((layer) => {
    drawLayer({
      ctx,
      cam,
      rows: map.rows,
      cols: map.cols,
      tiles: layer,
    });
  });

  const playerSprite = getPlayerSprite({ player, tileSize: TILE });
  drawSprite(ctx, playerSprite, cam);
}

export { draw, TILE };
