import { Tiles } from "@/data/tiles";
import type { GameMap, MapCell, MapLayer } from "@/types/map";
import { TileId } from "@/types/tiles";

const COLS = 15;
const ROWS = 11;

function generateGrid({
  rows,
  cols,
  colsGenerator,
}: {
  rows: number;
  cols: number;
  colsGenerator: (x: number, y: number) => MapCell;
}) {
  return Array.from({ length: rows }, (_outerVal, y) =>
    Array.from({ length: cols }, (_innerVal, x) => colsGenerator(x, y)),
  );
}

const grasslayer: MapLayer = generateGrid({
  rows: ROWS,
  cols: COLS,
  colsGenerator: () => TileId.GRASS,
});

const stoneBorder: MapLayer = generateGrid({
  rows: ROWS,
  cols: COLS,
  colsGenerator: (x, y) => {
    if (x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1) {
      return TileId.STONE;
    }
    return null;
  },
});
stoneBorder[5][7] = TileId.STONE;
stoneBorder[5][8] = TileId.STONE;

const map: GameMap = [grasslayer, stoneBorder];

function walkable(x: number, y: number) {
  const walkables: (boolean | null)[] = map.map((layer) => {
    const currentCell = layer[y]?.[x];
    if (currentCell == null) return null;
    return Tiles[currentCell]?.walkable ?? false;
  });

  const containsOneWalkable = walkables.includes(true);
  const hasNoSolids = !walkables.includes(false);

  return containsOneWalkable && hasNoSolids;
}

export { COLS, ROWS, walkable, map };
