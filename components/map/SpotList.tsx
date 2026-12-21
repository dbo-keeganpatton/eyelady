import type { MapLocation } from "@/lib/parseKml";

const MAX_DESC = 140;

/** Strips tags/entities from KML description HTML and truncates it. */
function cleanDescription(raw?: string): string {
  if (!raw) return "";
  const text = raw
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > MAX_DESC ? `${text.slice(0, MAX_DESC - 1).trimEnd()}…` : text;
}

export default function SpotList({ spots }: { spots: MapLocation[] }) {
  return (
    <ul className="divide-y divide-accent/15">
      {spots.map((spot, i) => {
        const desc = cleanDescription(spot.description);
        return (
          <li key={`${spot.lat},${spot.lng},${i}`} className="p-3 flex flex-col gap-1">
            <span className="font-mono text-sm text-white/90">{spot.name}</span>
            {desc && <span className="text-xs text-white/60">{desc}</span>}
            <span className="font-mono text-[11px] text-accent/60">
              {spot.lat.toFixed(5)}, {spot.lng.toFixed(5)}
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start font-mono text-xs tracking-widest uppercase text-accent/90 hover:text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Open in Google Maps
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
