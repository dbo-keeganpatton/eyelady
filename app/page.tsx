import FrontPageVideo from "@/components/frontPageVideo";
import BrandHeader from "@/components/home/brandHeader";
import Riders from "@/components/home/riders";
import Panel from "@/components/ui/Panel";
import SectionLabel from "@/components/ui/SectionLabel";

const TEAM = [
  { src: "/byron.png", name: "Byron" },
  { src: "/jodey.png", name: "Jodey" },
  { src: "/anthony.png", name: "Anthony" },
  { src: "/chad.png", name: "Chad" },
  { src: "/connor.png", name: "Connor" },
  { src: "/jake.png", name: "Jake" },
  { src: "/junior.png", name: "Junior" },
  { src: "/kyle.png", name: "Kyle" },
  { src: "/taylor.png", name: "Taylor" },
  { src: "/todd.png", name: "Todd" },
  { src: "/will.png", name: "Will" },
  { src: "/texas_tank.png", name: "Texas Tank" },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-6 px-4 py-6 lg:px-10 lg:py-8 w-full max-w-5xl mx-auto">

      <BrandHeader />

      {/* Hero Video */}
      <div className="season-drift">
        <Panel className="w-full aspect-video">
          <FrontPageVideo />
        </Panel>
      </div>

      <Riders team={TEAM} />

      {/* Transmission */}
      <Panel filled className="p-4 sm:p-5">
        <SectionLabel className="mb-3">Transmission</SectionLabel>
        <p className="font-mono text-sm text-white/75 leading-7 max-w-prose">
          If I catch you here again, you&apos;ll have hell to pay. Yes or No?&nbsp;
          Baby needs smearnaise and slop. Sounding rods coming to a shop near your local..&nbsp;
          Fuk lej crawfish back in stock FY28 Q2. Computer technology dissolution has occurred,&nbsp;
          please flush all affected memory. Welcome to the end.
        </p>
      </Panel>

    </div>
  );
}
