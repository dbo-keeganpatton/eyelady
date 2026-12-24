import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/map", label: "Map" },
  { href: "/video", label: "Video" },
  { href: "/ail8d3", label: "AiL8d3" },
];

// No social/profile URLs are defined in the repo, so no social icons here.
export default function Footer() {
  return (
    <footer className="season-drift mt-auto border-t border-accent/20 bg-black/50 px-4 py-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption text-accent/70">
          <span aria-hidden="true" className="text-accent/40">{"$ "}</span>
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Eyelady Skateboards
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-caption inline-flex min-h-8 items-center text-foreground/50 transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  <span aria-hidden="true" className="mr-1 text-accent/40">/</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
