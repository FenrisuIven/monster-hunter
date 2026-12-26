import { FacingDirection } from "@/types/player";
import type { PlayerType } from "@/types/player";
import { readDirection } from "@/helpers/input";
import { walkable } from "@/helpers/map";

const MOVE_TIME = 0.27; // seconds to walk one tile

function facingFor(dir: [number, number]): FacingDirection {
  if (dir[1] === -1) return FacingDirection.UP;
  if (dir[1] === 1) return FacingDirection.DOWN;
  if (dir[0] === -1) return FacingDirection.LEFT;
  return FacingDirection.RIGHT;
}

const player: PlayerType = {
  x: 2,
  y: 2,
  tx: 2,
  ty: 2,
  t: 0,
  moving: false,
  facing: 0,
  stepToggle: false,
};

function updatePlayer(dt: number) {
  if (player.moving) {
    player.t += dt / MOVE_TIME;
    if (player.t >= 1) {
      player.x = player.tx;
      player.y = player.ty;
      player.moving = false;
      player.stepToggle = !player.stepToggle;
    } else {
      return;
    }
  }
  const dir = readDirection();
  if (dir) player.facing = facingFor(dir);
  if (dir && walkable(player.x + dir[0], player.y + dir[1])) {
    player.tx = player.x + dir[0];
    player.ty = player.y + dir[1];
    player.t = 0;
    player.moving = true;
  }
}

function getPlayerPosition(
  player: PlayerType,
  tileSize: number,
): { px: number; py: number } {
  const t = player.moving ? player.t : 0;
  const px = (player.x + (player.tx - player.x) * t) * tileSize;
  const py = (player.y + (player.ty - player.y) * t) * tileSize;

  return { px, py };
}

function placePlayer(x: number, y: number) {
  player.x = x;
  player.tx = x;
  player.y = y;
  player.ty = y;
  player.t = 0;
  player.moving = false;
}

export { player, updatePlayer, getPlayerPosition, placePlayer };
