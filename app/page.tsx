import FrontPageVideo from "@/components/frontPageVideo";
import Image from "next/image";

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

      {/* Hero Video */}
      <section className="w-full aspect-video border border-blue-500/20 rounded-sm shadow-xl shadow-black/60 overflow-hidden hover:border-blue-500/40 transition-colors duration-300">
        <FrontPageVideo />
      </section>

      {/* Team */}
      <section>
        <p className="font-mono text-xs text-blue-400/70 tracking-widest uppercase mb-3">
          <span aria-hidden="true" className="text-blue-500/40">{"// "}</span>Riders
        </p>
        <div
          role="region"
          aria-label="Riders"
          tabIndex={0}
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          {TEAM.map(({ src, name }) => (
            <div
              key={name}
              className="group relative flex-none w-28 h-40 overflow-hidden border border-white/5 rounded-sm hover:border-blue-500/30 transition-all duration-500"
            >
              <Image
                src={src}
                fill
                sizes="112px"
                alt={name}
                className="object-cover grayscale opacity-45 group-hover:grayscale-0 group-hover:opacity-95 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 px-2 py-1.5 bg-gradient-to-t from-black/80 to-transparent [@media(hover:hover)]:translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-mono text-xs text-white/80">{name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transmission */}
      <section className="border border-blue-500/10 rounded-sm p-4 hover:border-yellow-500/30 transition-colors duration-500 bg-black/20">
        <p className="font-mono text-xs text-blue-400/70 tracking-widest uppercase mb-3">
          <span aria-hidden="true" className="text-blue-500/40">{"// "}</span>Transmission
        </p>
        <p className="font-mono text-xs text-white/70 leading-relaxed">
          If I catch you here again, you&apos;ll have hell to pay. Yes or No?&nbsp;
          Baby needs smearnaise and slop. Sounding rods coming to a shop near your local..&nbsp;
          Fuk lej crawfish back in stock FY28 Q2. Computer technology dissolution has occurred,&nbsp;
          please flush all affected memory. Welcome to the end.
        </p>
      </section>

    </div>
  );
}
