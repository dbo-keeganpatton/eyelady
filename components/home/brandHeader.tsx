export default function BrandHeader() {
  return (
    <header className="flex flex-col items-center text-center gap-2 py-2">
      <h1 className="font-mono font-bold uppercase text-accent text-4xl sm:text-6xl lg:text-7xl tracking-[0.3em] pl-[0.3em]">
        <span className="sr-only">Eyelady Skateboards</span>
        <span aria-hidden="true">Eyelady</span>
      </h1>
      <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-white/60">
        All others are dissolved
      </p>
    </header>
  );
}
