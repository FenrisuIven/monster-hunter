import type { PlayerType } from "@/types/player";
import { getPlayerPosition } from "@/helpers/player";
import { getCurrentMap } from "@/helpers/map";
import type { Camera } from "@/types/camera";

const VIEW_COLS = 15;
const VIEW_ROWS = 11;

function getCamera(player: PlayerType, tileSize: number): Camera {
  const map = getCurrentMap();
  const playerPos = getPlayerPosition(player, tileSize);

  const x = playerPos.px - Math.floor(VIEW_COLS / 2) * tileSize;
  const y = playerPos.py - Math.floor(VIEW_ROWS / 2) * tileSize;

  const mX = (map.cols - VIEW_COLS) * tileSize;
  const mY = (map.rows - VIEW_ROWS) * tileSize;

  return {
    x: Math.round(Math.max(0, Math.min(x, mX))),
    y: Math.round(Math.max(0, Math.min(y, mY))),
  };
}

export { VIEW_COLS, VIEW_ROWS, getCamera };
