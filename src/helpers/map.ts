import { Tiles } from "@/data/tiles";
import type { GameMap, MapCell } from "@/types/map";

import { layers, height, width } from "@/data/maps/test.json";

const COLS = width;
const ROWS = height;

function convertMapValToCell(n: number): MapCell {
  if (n == 0) return null;
  return n - 1;
}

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

function mapLayerToGrid(data: number[]) {
  return generateGrid({
    rows: ROWS,
    cols: COLS,
    colsGenerator: (x, y) => {
      const n = data[y * COLS + x];
      return convertMapValToCell(n);
    },
  });
}

const map: GameMap = layers.map((layer) => mapLayerToGrid(layer.data));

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
