import type { TileId } from "./tiles";

export type MapCell = TileId | null;
export type MapLayer = MapCell[][];

export type TileLayer = {
  type: "tilelayer";
  data: number[];
};

export type MapObject = {
  type: "door" | "arrival";
  name: string;
  x: number;
  y: number;
  properties?: { name: string; value: string }[];
};

export type ObjectLayer = {
  type: "objectgroup";
  objects: MapObject[];
};

export type MapFile = {
  width: number;
  height: number;
  tilewidth: number;
  tileheight: number;
  layers: (TileLayer | ObjectLayer)[];
};

export type LoadedMap = {
  layers: MapLayer[];
  cols: number;
  rows: number;
  doors: MapDoor[];
  arrivals: MapArrival[];
};

// --------- MAP OBJECTS ---------- //

export type MapDoor = {
  x: number;
  y: number;
  map: string;
  arrival: string;
};

export type MapArrival = {
  x: number;
  y: number;
  name: string;
};
