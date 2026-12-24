import type { TileId } from "./tiles";

export type MapCell = TileId | null;
export type MapLayer = MapCell[][];
export type GameMap = MapLayer[];
