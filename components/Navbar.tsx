"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import SpinningCube from "./spinningCube";

const NAV_LINKS = [
  { href: "/map", icon: "/gps.svg", label: "Map" },
  { href: "/video", icon: "/video-camera-svgrepo-com.svg", label: "Videos" },
  { href: "/ail8d3", icon: "/robot-thin-svgrepo-com.svg", label: "AiL8d3" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 flex items-center gap-3 px-4 py-2 border-b border-blue-500/20 bg-black/60 backdrop-blur-md">
      <Link href="/" aria-label="Eyelady home" className="flex items-center gap-2 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">
        <SpinningCube color="#3B82F6" size={30} speed={0.8} />
        <span className="font-mono text-xs font-bold text-blue-500 tracking-widest">
          $EYELADY
        </span>
      </Link>

      <div className="flex items-center gap-2 ml-auto">
        {NAV_LINKS.map(({ href, icon, label }) => (
          <Link
            key={href}
            href={href}
            title={label}
            aria-label={label}
            aria-current={pathname === href ? "page" : undefined}
            className={`relative w-9 h-9 flex items-center justify-center rounded-sm border transition-all duration-200 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
              pathname === href
                ? "border-blue-500/60 bg-blue-500/10 opacity-100"
                : "border-blue-500/20 opacity-40 hover:opacity-100 hover:border-blue-500/50 hover:bg-white/5"
            }`}
          >
            <Image
              src={icon}
              alt=""
              width={22}
              height={22}
              className="object-contain"
            />
          </Link>
        ))}
      </div>
    </nav>
  );
}
