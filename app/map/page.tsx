import Panel from "@/components/ui/Panel";
import SectionLabel from "@/components/ui/SectionLabel";
import SpotList from "@/components/map/SpotList";
import { loadNwaSpots, type MapLocation } from "@/lib/parseKml";

// Static page; re-generate hourly so a failed KML read at build time heals.
export const revalidate = 3600;

const MAP_ID = "1uSLDsVQDoKOhPt5feg2RC0Gx40hFuqo";
const EMBED_URL = `https://www.google.com/maps/d/embed?mid=${MAP_ID}&hl=en&ehbc=2E312F`;
const FULL_MAP_URL = `https://www.google.com/maps/d/viewer?mid=${MAP_ID}`;

export default async function Map() {
  let spots: MapLocation[] = [];
  let failed = false;
  try {
    spots = await loadNwaSpots();
  } catch (err) {
    console.error("Failed to load NWA spots", err);
    failed = true;
  }

  return (
    <div className="flex-1 flex flex-col items-center p-4 lg:p-10">
      <div className="w-full max-w-6xl flex flex-col gap-3">
        <h1 className="sr-only">NWA skate spots map</h1>
        <SectionLabel>NWA Skate Spots</SectionLabel>
        <p className="font-mono text-xs text-white/60">
          Rails, ledges, stairs and gaps around Northwest Arkansas.
          {!failed && spots.length > 0 && (
            <span className="text-accent/80"> {spots.length} spots mapped.</span>
          )}
        </p>

        <div className="flex flex-col lg:flex-row gap-4">
          <Panel className="flex-1 min-w-0">
            <iframe
              src={EMBED_URL}
              title="NWA Skate Spots map"
              loading="lazy"
              className="w-full block min-h-[60vh] lg:min-h-0 lg:h-[70vh]"
            />
          </Panel>

          <Panel filled className="lg:w-80 lg:shrink-0 flex flex-col">
            {failed || spots.length === 0 ? (
              <p role="status" className="p-4 font-mono text-xs text-white/60">
                {failed
                  ? "Couldn't load the spot list right now. The map still works — try the full map link below."
                  : "No spots listed yet."}
              </p>
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-label="Skate spot list"
                className="max-h-96 lg:max-h-[70vh] overflow-y-auto focus-visible:outline-2 focus-visible:outline-accent"
              >
                <SpotList spots={spots} />
              </div>
            )}
          </Panel>
        </div>

        <a
          href={FULL_MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start font-mono text-xs tracking-widest uppercase text-accent/90 hover:text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Open full map
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    </div>
  );
}
