"use client";

import { useEffect, useRef, useState } from "react";

// Change VIDEO_ID to our most recent video when a new one drops
const VIDEO_ID = "A5RKxrDZgUk";

export default function FrontPageVideo() {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Keep keyboard focus in the player after the facade button is replaced.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  if (playing) {
    return (
      <iframe
        ref={iframeRef}
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1`}
        title="Latest Eyelady Skateboards video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play latest Eyelady Skateboards video"
      className="group relative block w-full h-full bg-black cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center gap-2 px-4 py-2 font-mono text-xs tracking-widest uppercase text-accent border border-accent/50 bg-black/70 rounded-sm group-hover:bg-accent/15 transition-colors">
          <span aria-hidden="true">▶</span> Play
        </span>
      </span>
    </button>
  );
}
