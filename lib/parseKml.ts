import fs from "fs/promises";
import path from "path";
import { parseStringPromise } from "xml2js";

export type MapLocation = {
  name: string;
  description?: string;
  lat: number;
  lng: number;
};

type KmlPlacemark = {
  name?: string[];
  description?: string[];
  Point?: { coordinates?: string[] }[];
};

type KmlRoot = {
  kml?: { Document?: { Folder?: { Placemark?: KmlPlacemark[] }[] }[] };
};

// Parsed once per process; the KML only changes on deploy.
let cache: Promise<MapLocation[]> | null = null;

async function readSpots(): Promise<MapLocation[]> {
  const filePath = path.join(process.cwd(), "data", "nwa_spots.kml");
  const kml = await fs.readFile(filePath, "utf-8");
  const parsed = (await parseStringPromise(kml)) as KmlRoot;

  // Collect placemarks from every folder, not just the first.
  const folders = parsed?.kml?.Document?.[0]?.Folder ?? [];
  const placemarks = folders.flatMap(f => f.Placemark ?? []);

  const spots: MapLocation[] = [];
  for (const p of placemarks) {
    const coords = p.Point?.[0]?.coordinates?.[0];
    if (!coords) continue; // skip non-point placemarks (lines/polygons)
    const [lng, lat] = coords.trim().split(",").map(Number);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    spots.push({
      name: p.name?.[0] ?? "Unnamed",
      description: p.description?.[0],
      lat,
      lng
    });
  }
  return spots;
}

export function loadNwaSpots(): Promise<MapLocation[]> {
  if (!cache) {
    cache = readSpots().catch(err => {
      cache = null; // don't cache failures
      throw err;
    });
  }
  return cache;
}
