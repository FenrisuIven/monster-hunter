import type { playerType } from "./player";

export type getSpritePayload = {
  player: playerType;
  tileSize: number;
  spriteSize?: number;
};

export type getSpriteResponse = {
  image: CanvasImageSource;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  dx: number;
  dy: number;
  dw: number;
  dh: number;
};
