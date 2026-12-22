import { Tiles } from "@/data/tiles";
import { TileId } from "@/types/tiles";

const COLS = 15;
const ROWS = 11;

const map: TileId[][] = Array.from({ length: ROWS }, (_, y) =>
  Array.from({ length: COLS }, (_, x) =>
    x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1
      ? TileId.STONE
      : TileId.GRASS,
  ),
);
map[5][7] = TileId.STONE;
map[5][8] = TileId.STONE;

function walkable(x: number, y: number) {
  return Tiles[map[y]?.[x]]?.walkable ?? false;
}

export { COLS, ROWS, walkable, map };
