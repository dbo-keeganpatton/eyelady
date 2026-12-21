/** Re-mounts on every navigation, replaying the CSS-only enter animation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 flex flex-col animate-page-in">{children}</div>;
}
