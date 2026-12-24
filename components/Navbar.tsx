"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import SpinningCube from "./spinningCube";
import { useAccent } from "@/components/ui/theme";

const NAV_LINKS = [
  { href: "/map", icon: "/gps.svg", label: "Map", text: "MAP" },
  { href: "/video", icon: "/video-camera-svgrepo-com.svg", label: "Videos", text: "VIDEO" },
  { href: "/ail8d3", icon: "/robot-thin-svgrepo-com.svg", label: "AiL8d3", text: "AIL8D3" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { hex } = useAccent();

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 flex items-center gap-3 px-4 py-1 border-b border-accent/20 bg-black/60 backdrop-blur-md">
      <Link href="/" aria-label="Eyelady home" className="relative flex min-h-11 items-center gap-2 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        <SpinningCube color={hex} size={30} speed={0.8} />
        <span aria-hidden="true" className="season-hat season-hat-cube" />
        <span className="font-mono text-xs font-bold text-accent tracking-widest">
          $EYELADY
        </span>
      </Link>

      <div className="flex items-center gap-1 sm:gap-2 ml-auto">
        {NAV_LINKS.map(({ href, icon, label, text }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              title={label}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={`relative min-w-11 min-h-11 px-2 sm:px-3 flex items-center justify-center gap-2 rounded-sm border transition-all duration-200 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active
                  ? "border-accent/60 bg-accent/10 opacity-100"
                  : "border-transparent sm:border-accent/20 opacity-50 hover:opacity-100 hover:border-accent/50 hover:bg-white/5"
              }`}
            >
              <Image src={icon} alt="" width={22} height={22} className="object-contain" />
              <span
                aria-hidden="true"
                className={`hidden sm:inline font-mono text-xs tracking-widest ${active ? "text-accent font-bold" : "text-foreground/80"}`}
              >
                {active && <span className="mr-1">&gt;</span>}
                {text}
              </span>
              {active && (
                <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-0.5 bg-accent" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
