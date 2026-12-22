export enum facingDirection {
  DOWN,
  UP,
  LEFT,
  RIGHT,
}

export type playerType = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  t: number;
  moving: boolean;
  facing: facingDirection;
  stepToggle: boolean;
};
