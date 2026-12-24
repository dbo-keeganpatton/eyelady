"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

// A present that drops into the corner when a page loads during the Christmas theme. Opening it reveals one random
// surprise. Styles are in app/season.css; the dates come from lib/season.ts.

type Surprise = { name: string; emoji: string } | { name: string; image: string };

const SURPRISES: Surprise[] = [
  { name: "Crawfish", emoji: "🦞" },
  { name: "Skateboard", emoji: "🛹" },
  { name: "Eye", emoji: "👁️" },
  { name: "Raccoon", emoji: "🦝" },
  { name: "Frog", emoji: "🐸" },
  { name: "Socks", emoji: "🧦" },
  { name: "T. rex", emoji: "🦖" },
  { name: "Cheese", emoji: "🧀" },
  { name: "Potato", emoji: "🥔" },
  { name: "Guitar", emoji: "🎸" },
  { name: "Banana", emoji: "🍌" },
  { name: "Snail", emoji: "🐌" },
  { name: "Garlic", emoji: "🧄" },
  { name: "Brick", emoji: "🧱" },
  { name: "Robot", emoji: "🤖" },
  { name: "Hot dog", emoji: "🌭" },
  // Tabler Icons, MIT License (public/season/gifts/LICENSE.txt)
  { name: "Fresh setup", image: "/season/gifts/skateboard.svg" },
  { name: "Tiny skater", image: "/season/gifts/skateboarding.svg" },
  { name: "Alien", image: "/season/gifts/alien.svg" },
  { name: "UFO", image: "/season/gifts/ufo.svg" },
  { name: "Ghost", image: "/season/gifts/ghost-3.svg" },
  { name: "Crystal ball", image: "/season/gifts/crystal-ball.svg" },
  { name: "Cactus", image: "/season/gifts/cactus.svg" },
  { name: "Toy horse", image: "/season/gifts/horse-toy.svg" },
  { name: "Lollipop", image: "/season/gifts/lollipop.svg" },
  { name: "Spider", image: "/season/gifts/spider.svg" },
  { name: "Pizza", image: "/season/gifts/pizza.svg" },
  { name: "Vinyl", image: "/season/gifts/vinyl.svg" },
  { name: "Snowman", image: "/season/gifts/snowman.svg" },
];

/** How long an opened present stays before it clears itself away. */
const LINGER_MS = 12_000;
const DISMISSED_KEY = "eyelady-present-dismissed";

function wasDismissed() {
  try {
    return sessionStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false; // storage blocked
  }
}

// Follows data-season on <html>, so the present disappears from an open tab when New Year's takes over.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-season"] });
  return () => observer.disconnect();
}
const isPresentTime = () => document.documentElement.dataset.season === "christmas" && !wasDismissed();
const onServer = () => false;

export default function ChristmasPresent() {
  const visible = useSyncExternalStore(subscribe, isPresentTime, onServer);
  const [surprise, setSurprise] = useState<Surprise | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!surprise) return;
    const timer = setTimeout(() => setGone(true), LINGER_MS);
    return () => clearTimeout(timer);
  }, [surprise]);

  if (!visible || gone) return null;

  const open = () => setSurprise(SURPRISES[Math.floor(Math.random() * SURPRISES.length)]);

  // Closed without opening: leave this visitor alone until they come back in a new tab or session.
  const close = () => {
    if (!surprise) {
      try {
        sessionStorage.setItem(DISMISSED_KEY, "1");
      } catch {}
    }
    setGone(true);
  };

  return (
    <aside aria-label="Christmas present" className={`present ${surprise ? "present-open" : ""}`}>
      <button
        type="button"
        onClick={surprise ? close : open}
        aria-label={surprise ? "Put the present away" : "Open the Christmas present"}
        className="present-box rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {surprise && (
          <span aria-hidden="true" className="present-prize">
            {"emoji" in surprise ? surprise.emoji : <Image src={surprise.image} alt="" width={72} height={72} />}
          </span>
        )}
        <svg aria-hidden="true" viewBox="0 0 120 112" fill="none" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <g className="present-burst" stroke="#F59E0B">
            <path d="M60 30V8M38 34L26 14M82 34L94 14" />
            <path stroke="#3B82F6" d="M22 42L4 30M98 42L116 30" />
            <path stroke="#10B981" d="M49 30L44 14M71 30L76 14" />
          </g>
          <path fill="#050505" stroke="#EF4444" d="M18 56H102V108H18Z" />
          <path fill="#10B981" fillOpacity="0.25" stroke="#10B981" d="M52 56H68V108H52Z" />
          <g className="present-lid">
            <path fill="#050505" stroke="#EF4444" d="M12 40H108V56H12Z" />
            <path fill="#10B981" fillOpacity="0.25" stroke="#10B981" d="M52 40H68V56H52Z" />
            <path fill="#050505" stroke="#10B981" d="M60 40L38 22L32 36ZM60 40L82 22L88 36Z" />
          </g>
        </svg>
      </button>

      <div className="present-label border border-accent/40 rounded-sm bg-black/90 text-caption text-accent">
        <span role="status">{surprise ? `> You got: ${surprise.name}` : "> Open me"}</span>
        <button
          type="button"
          onClick={close}
          aria-label="Close the present"
          className="min-w-11 min-h-11 text-foreground/70 hover:text-accent rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <span aria-hidden="true">x</span>
        </button>
      </div>
    </aside>
  );
}
