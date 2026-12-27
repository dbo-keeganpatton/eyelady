// Decoration for the seasonal themes. All of it is hidden unless <html> has a `data-season` (see lib/season.ts), and
// app/season.css decides what each piece looks like in each season.

/** Snow, falling digits, hearts and shamrocks, and fireworks, fixed behind the page content. */
export function SeasonSky() {
  return (
    <div aria-hidden="true" className="season-sky">
      <span className="season-fall season-fall-far" />
      <span className="season-fall season-fall-mid" />
      <span className="season-fall season-fall-near" />
      <span className="season-burst season-burst-1" />
      <span className="season-burst season-burst-2" />
      <span className="season-burst season-burst-3" />
      <span className="season-burst season-burst-4" />
    </div>
  );
}

/** String of lights or pennants under the navbar. Takes its own strip of space, so it never covers content. */
export function SeasonGarland() {
  return <div aria-hidden="true" className="season-garland" />;
}
