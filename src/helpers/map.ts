const COLS = 15;
const ROWS = 11;

const map: number[][] = Array.from({ length: ROWS }, (_, y) =>
  Array.from({ length: COLS }, (_, x) =>
    x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1 ? 0 : 1,
  ),
);
map[5][7] = 0;
map[5][8] = 0;

function walkable(x: number, y: number) {
  return map[y]?.[x] === 1;
}

export { COLS, ROWS, walkable, map };
