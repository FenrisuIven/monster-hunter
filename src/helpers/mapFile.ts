import type { MapFile } from "@/types/map";

const CACHE_NAME = "monster-collector-maps";

export async function getMapFile(name: string): Promise<MapFile> {
  const url = `/maps/${name}.json`;
  const cache = await caches.open(CACHE_NAME);

  const saved = await cache.match(url);
  if (saved != null && !import.meta.env.DEV) return await saved.json();

  const response = await fetch(url).catch((e) => {
    throw new Error(`Couldn't load file ${name}`, { cause: e });
  });
  if (!response.ok) {
    throw new Error(
      `${response.status}: Couldn't load file "${name}". ${response.statusText}`,
    );
  }

  const copy = response.clone();
  const file = await response.json();

  await cache.put(url, copy);

  return file;
}
