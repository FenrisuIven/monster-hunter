import { enterMap } from "./map";
import { placePlayer } from "./player";

export async function travelTo(
  mapName: string,
  playerX: number,
  playerY: number,
) {
  await enterMap(mapName);
  placePlayer(playerX, playerY);
}
