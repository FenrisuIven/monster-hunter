export enum FacingDirection {
  DOWN,
  UP,
  LEFT,
  RIGHT,
}

export type PlayerType = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  t: number;
  moving: boolean;
  facing: FacingDirection;
  stepToggle: boolean;
};
