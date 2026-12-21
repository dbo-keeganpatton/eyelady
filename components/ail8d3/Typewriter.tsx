"use client";

import { useEffect, useRef, useState } from "react";

const CHARS_PER_SECOND = 140;

type TypewriterProps = {
  text: string;
  /** Reveal progressively; when false the full text renders immediately. */
  animate: boolean;
  onProgress?: () => void;
  onDone?: () => void;
};

/** Blinking block cursor. Animation is disabled under prefers-reduced-motion. */
export function Cursor() {
  return (
    <>
      <span aria-hidden="true" className="ail8d3-cursor inline-block w-[0.55em] h-[1em] -mb-[0.15em] ml-0.5 bg-accent" />
      <style>{`
        .ail8d3-cursor { animation: ail8d3-blink 1s steps(1) infinite; }
        @keyframes ail8d3-blink { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ail8d3-cursor { animation: none; } }
      `}</style>
    </>
  );
}

export default function Typewriter({ text, animate, onProgress, onDone }: TypewriterProps) {
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const active = animate && !reduced;
  const [count, setCount] = useState(active ? 0 : text.length);
  const callbacks = useRef({ onProgress, onDone });
  useEffect(() => {
    callbacks.current = { onProgress, onDone };
  });

  const done = !active || count >= text.length;

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const n = Math.min(text.length, Math.floor(((now - start) / 1000) * CHARS_PER_SECOND));
      setCount(n);
      callbacks.current.onProgress?.();
      if (n < text.length) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  const finished = count >= text.length;
  useEffect(() => {
    if (animate && finished) callbacks.current.onDone?.();
  }, [animate, finished]);

  const skip = () => {
    if (!done) setCount(text.length);
  };

  return (
    <span onClick={skip} className={done ? undefined : "cursor-pointer"}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{done ? text : text.slice(0, count)}</span>
      {!done && <Cursor />}
    </span>
  );
}
