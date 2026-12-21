'use client'
import { useState } from 'react'

const VIDEOS = [
  { title: "Warm One", url: "https://www.youtube.com/embed/A5RKxrDZgUk?si=N44h64us64wdC9kg" },
  { title: "Shelter", url: "https://www.youtube.com/embed/gCOmhfpXihY?si=bilxWHuiAtoTvpv1" },
  { title: "Gravitational Constant", url: "https://www.youtube.com/embed/fUikjgcU45o?si=ckx56lGe-cOtgDKK" },
  { title: "Silhouette", url: "https://www.youtube.com/embed/gJ-5AKhg8H8?si=YBLWZlacHNhYW4SY" },
  { title: "Placebo", url: "https://www.youtube.com/embed/T3oKkXxzBRw?si=dFYxsEFR03zFhiMR" },
  { title: "Smother", url: "https://www.youtube.com/embed/PrweKou1MAM?si=zcKnqJUBtMaBs1lj" },
  { title: "Idle", url: "https://www.youtube.com/embed/STQA2YrjXIw?si=roxEIR7lxAhJgEDc" },
  { title: "God Bless Cowgirls", url: "https://www.youtube.com/embed/FxSVIwhdsGM?si=iOrMfpaEp37nS0Ve" },
  { title: "Time Well Wasted", url: "https://www.youtube.com/embed/VhZp1u0RiS0?si=I5y5dqjOPs5mvaEb" },
  { title: "Hit Piece", url: "https://www.youtube.com/embed/VCPeCftPmkw?si=66JtYGnzWbEFHIPk" },
  { title: "Internet Friends", url: "https://www.youtube.com/embed/8d6eC8f6v64?si=LrB047HjBn7nNqE1" },
  { title: "Capture Party", url: "https://www.youtube.com/embed/j_tOKrtiWtI?si=N-ffF7776fZi3Swh" },
]

export default function Video() {
  const [selected, setSelected] = useState(0)

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

      {/* Player */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8 lg:pr-4">
        <div className="w-full aspect-video border border-blue-500/20 rounded-sm shadow-xl shadow-black/60 overflow-hidden hover:border-blue-500/35 transition-colors duration-300">
          <iframe
            key={selected}
            className="w-full h-full"
            src={VIDEOS[selected].url}
            title={VIDEOS[selected].title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* Playlist */}
      <div className="lg:w-56 border-t lg:border-t-0 lg:border-l border-blue-500/15 flex flex-col shrink-0 overflow-y-auto">
        <div className="px-4 py-3 border-b border-blue-500/15 shrink-0">
          <p className="font-mono text-xs text-blue-500/50 tracking-widest uppercase">
            <span className="text-blue-500/25">{"// "}</span>Catalog
          </p>
        </div>
        {VIDEOS.map((v, i) => (
          <button
            key={v.url}
            onClick={() => setSelected(i)}
            className={`w-full text-left px-4 py-2.5 font-mono text-xs border-b border-blue-500/8 transition-all duration-150 flex items-center gap-2.5 shrink-0 ${
              i === selected
                ? 'text-blue-400 bg-blue-500/10 border-l-2 border-l-blue-500 pl-3.5'
                : 'text-white/35 hover:text-white/65 hover:bg-white/5'
            }`}
          >
            <span className="text-blue-500/30 shrink-0 tabular-nums w-4">{String(i + 1).padStart(2, '0')}</span>
            {v.title}
          </button>
        ))}
      </div>

    </div>
  )
}
