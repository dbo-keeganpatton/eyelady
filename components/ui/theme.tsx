"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";

/** Per-page accent colors. Hex values must match the [data-theme] rules in globals.css. */
export const THEMES = {
  blue: "#3B82F6",
  amber: "#F59E0B",
  red: "#EF4444",
  green: "#10B981",
} as const;

export type ThemeName = keyof typeof THEMES;

const ROUTE_THEMES: Record<string, ThemeName> = {
  "/video": "amber",
  "/map": "red",
  "/ail8d3": "green",
};

const ThemeContext = createContext<ThemeName>("blue");

/** Returns the current page's accent theme name and hex (for canvas drawing). */
export function useAccent(): { name: ThemeName; hex: string } {
  const name = useContext(ThemeContext);
  return { name, hex: THEMES[name] };
}

/** Sets the accent for the whole app shell based on the route. */
export function ThemeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const key = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const name = ROUTE_THEMES[key] ?? "blue";
  return (
    <ThemeContext.Provider value={name}>
      <div data-theme={name} className="flex flex-col flex-1 min-h-screen">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
