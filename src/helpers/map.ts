import { Tiles } from "@/data/tiles";
import type {
  MapCell,
  MapFile,
  LoadedMap,
  MapObject,
  MapDoor,
  MapArrival,
} from "@/types/map";
import { getMapFile } from "./mapFile";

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

function mapLayerToGrid(data: number[], cols: number, rows: number) {
  return generateGrid({
    rows,
    cols,
    colsGenerator: (x, y) => {
      const n = data[y * cols + x];
      return convertMapValToCell(n);
    },
  });
}

function getObjProperty(obj: MapObject, name: string): string {
  const found = obj.properties?.find((val) => val.name === name);
  if (!found) throw new Error(`${obj.name} has no property named ${name}`);
  return found.value;
}

function loadMap(mapFile: MapFile): LoadedMap {
  const layers = mapFile.layers
    .filter((layer) => layer.type == "tilelayer")
    .map((layer) => mapLayerToGrid(layer.data, mapFile.width, mapFile.height));
  const objects = mapFile.layers
    .filter((layer) => layer.type == "objectgroup")
    .flatMap((layer) => layer.objects);

  const doors: MapDoor[] = objects
    .filter((obj) => obj.type == "door")
    .map((door) => {
      return {
        x: door.x / mapFile.tilewidth,
        y: door.y / mapFile.tileheight,
        map: getObjProperty(door, "map"),
        arrival: getObjProperty(door, "arrival"),
      };
    });

  const arrivals: MapArrival[] = objects
    .filter((obj) => obj.type == "arrival")
    .map((arrival) => {
      return {
        x: arrival.x / mapFile.tilewidth,
        y: arrival.y / mapFile.tileheight,
        name: arrival.name,
      };
    });

  return {
    cols: mapFile.width,
    rows: mapFile.height,
    layers,
    doors,
    arrivals,
  };
}

let currentMap: LoadedMap = loadMap(await getMapFile("test"));

function getCurrentMap(): LoadedMap {
  return currentMap;
}

async function enterMap(name: string) {
  const file = await getMapFile(name);
  currentMap = loadMap(file);
}

function walkable(x: number, y: number) {
  const walkables: (boolean | null)[] = currentMap.layers.map((layer) => {
    const currentCell = layer[y]?.[x];
    if (currentCell == null) return null;
    return Tiles[currentCell]?.walkable ?? false;
  });

  const containsOneWalkable = walkables.includes(true);
  const hasNoSolids = !walkables.includes(false);

  return containsOneWalkable && hasNoSolids;
}

export { walkable, loadMap, getCurrentMap, enterMap };
