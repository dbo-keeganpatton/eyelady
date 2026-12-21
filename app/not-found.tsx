import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-caption text-accent/60">{"// error 404"}</p>
      <h1 className="text-display text-accent">&gt; signal lost</h1>
      <p className="text-body text-foreground/60">No such route. The page you wanted has dissolved.</p>
      <Link
        href="/"
        className="py-2 px-4 font-mono text-sm border border-accent/30 rounded-sm bg-accent/5 text-accent/90 hover:bg-accent/15 hover:border-accent/60 hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        $ cd ~
      </Link>
    </section>
  );
}
