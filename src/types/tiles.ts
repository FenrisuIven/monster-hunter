export enum TileId {
  STONE = 0,
  GRASS = 1,
}

export type Tile = {
  id: TileId;
  name: string;
  walkable: boolean;
};
