export default function BrandHeader() {
  return (
    <header className="flex flex-col items-center text-center gap-2 py-2">
      <h1 className="season-wordmark font-mono font-bold uppercase text-accent text-4xl sm:text-6xl lg:text-7xl tracking-[0.3em] pl-[0.3em]">
        <span className="sr-only">Eyelady Skateboards</span>
        <span aria-hidden="true" className="relative inline-block">
          <span className="season-hat season-hat-wordmark" />
          Eyelady
        </span>
      </h1>
      <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-white/60">
        <span className="season-text-christmas">Merry Christmas. </span>
        <span className="season-text-new-year">Happy New Year. </span>
        <span className="season-text-valentines">Happy Valentine&apos;s Day. </span>
        <span className="season-text-st-patricks">Happy St. Patrick&apos;s Day. </span>
        <span className="inline-block">All others are dissolved</span>
      </p>
    </header>
  );
}
