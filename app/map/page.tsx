export default function Map() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 lg:p-10">
      <div className="w-full max-w-4xl flex flex-col gap-3">
        <p className="font-mono text-xs text-red-500/50 tracking-widest uppercase">
          <span className="text-red-500/25">{"// "}</span>NWA Skate Spots
        </p>
        <div className="border border-red-700/30 rounded-sm shadow-xl shadow-black/60 overflow-hidden hover:border-red-700/50 transition-colors duration-300">
          <iframe
            src="https://www.google.com/maps/d/embed?mid=1uSLDsVQDoKOhPt5feg2RC0Gx40hFuqo&hl=en&ehbc=2E312F"
            title="NWA Skate Spots map"
            loading="lazy"
            className="w-full aspect-video block"
          />
        </div>
      </div>
    </div>
  )
}
