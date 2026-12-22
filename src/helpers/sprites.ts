import type { getSpritePayload, getSpriteResponse } from "@/types/sprites";

const SPRITE = 32; // size of one frame in the PNG
const TILESET_COLS = 10;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load asset: ${src}`));
    img.src = src;
  });
}

const worldImg = await loadImage("/assets/world_sprite.png");
const playerImg = await loadImage("/assets/player_sprite.png");

function getPlayerSprite({
  player,
  tileSize,
  spriteSize = SPRITE,
}: getSpritePayload): getSpriteResponse {
  const t = player.moving ? player.t : 0;
  const px = (player.x + (player.tx - player.x) * t) * tileSize;
  const py = (player.y + (player.ty - player.y) * t) * tileSize;
  const col = player.moving && player.t < 0.5 ? (player.stepToggle ? 1 : 2) : 0;

  return {
    image: playerImg,
    sx: col * spriteSize,
    sy: player.facing * spriteSize,
    sw: spriteSize,
    sh: spriteSize,
    dx: px,
    dy: py,
    dw: tileSize,
    dh: tileSize,
  };
}

function getTileSprite({
  tileId,
  x,
  y,
  tileSize,
  tilesetCols = TILESET_COLS,
  spriteSize = SPRITE,
}: {
  tileId: number;
  x: number; // grid position
  y: number;
  tileSize: number;
  tilesetCols?: number;
  spriteSize?: number;
}): getSpriteResponse {
  return {
    image: worldImg,
    sx: (tileId % tilesetCols) * spriteSize,
    sy: Math.floor(tileId / tilesetCols) * spriteSize,
    sw: spriteSize,
    sh: spriteSize,
    dx: x * tileSize,
    dy: y * tileSize,
    dw: tileSize,
    dh: tileSize,
  };
}

export { getPlayerSprite, getTileSprite };
