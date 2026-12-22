import { facingDirection } from "@/types/player";

function facingFor(dir: [number, number]): facingDirection {
  if (dir[1] === -1) return facingDirection.UP;
  if (dir[1] === 1) return facingDirection.DOWN;
  if (dir[0] === -1) return facingDirection.LEFT;
  return facingDirection.RIGHT;
}

export { facingFor };
