import type { PlayerType } from "./player";

export type getSpritePayload = {
  player: PlayerType;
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
