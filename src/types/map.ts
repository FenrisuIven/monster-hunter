import type { TileId } from "./tiles";

export type MapCell = TileId | null;
export type MapLayer = MapCell[][];

export type LoadedMap = {
  layers: MapLayer[];
  cols: number;
  rows: number;
};

export type MapFile = {
  width: number;
  height: number;
  layers: { data: number[] }[];
};
