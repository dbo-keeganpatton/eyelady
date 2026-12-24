import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

type Rider = { src: string; name: string };

export default function Riders({ team }: { team: Rider[] }) {
  return (
    <section aria-labelledby="riders-label">
      <div id="riders-label" className="mb-3">
        <SectionLabel>Riders</SectionLabel>
      </div>
      <ul
        className="flex gap-2 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 -mx-4 pb-2 scrollbar-none [mask-image:linear-gradient(to_right,transparent,#000_1.25rem,#000_calc(100%-1.25rem),transparent)] md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none md:grid md:grid-cols-4 lg:grid-cols-6 md:[mask-image:none]"
      >
        {team.map(({ src, name }) => (
          <li
            key={name}
            tabIndex={0}
            className="season-solid group relative flex-none snap-start w-28 aspect-[7/10] md:w-auto overflow-hidden border border-white/5 rounded-sm hover:border-accent/40 focus-visible:border-accent/60 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Image
              src={src}
              fill
              sizes="(min-width: 1024px) 160px, (min-width: 768px) 25vw, 112px"
              alt=""
              className="object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-95 group-focus-visible:grayscale-0 group-focus-visible:opacity-95 transition-all duration-700"
            />
            <div className="absolute inset-x-0 bottom-0 px-2 py-1.5 bg-linear-to-t from-black/85 to-transparent [@media(hover:hover)]:translate-y-full [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-visible:translate-y-0 transition-transform duration-300">
              <p className="font-mono text-xs text-white/85">{name}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
