import type { Tile } from "@/types/tiles";
import { TileId } from "@/types/tiles";

export const Tiles: Record<TileId, Tile> = {
  [TileId.STONE]: { id: TileId.STONE, name: "Stone", walkable: false },
  [TileId.GRASS]: { id: TileId.GRASS, name: "Grass", walkable: true },
};
