import { facingDirection } from "@/types/player";
import type { playerType } from "@/types/player";
import { readDirection } from "@/helpers/input";
import { walkable } from "@/helpers/map";

const MOVE_TIME = 0.27; // seconds to walk one tile

function facingFor(dir: [number, number]): facingDirection {
  if (dir[1] === -1) return facingDirection.UP;
  if (dir[1] === 1) return facingDirection.DOWN;
  if (dir[0] === -1) return facingDirection.LEFT;
  return facingDirection.RIGHT;
}

const player: playerType = {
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

export { player, updatePlayer };
