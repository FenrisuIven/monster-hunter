import type { MapFile } from "@/types/map";

export async function getMapFile(name: string): Promise<MapFile> {
  const response = await fetch(`/maps/${name}.json`).catch((e) => {
    throw new Error(`Couldn't load file ${name}`, { cause: e });
  });
  if (!response.ok) {
    throw new Error(
      `${response.status}: Couldn't load file "${name}". ${response.statusText}`,
    );
  }
  return await response.json();
}
