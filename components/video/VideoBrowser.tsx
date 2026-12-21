'use client'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Panel from '@/components/ui/Panel'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import { VIDEOS, thumbUrl } from './videos'

function indexFromId(id: string | null): number {
  const i = VIDEOS.findIndex((v) => v.id === id)
  return i === -1 ? 0 : i
}

export default function VideoBrowser() {
  const params = useSearchParams()
  const [selected, setSelected] = useState(() => indexFromId(params.get('v')))
  const [playing, setPlaying] = useState(false)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const shouldReveal = useRef(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Keep keyboard focus in the player after the facade button is replaced.
  useEffect(() => {
    if (playing) iframeRef.current?.focus()
  }, [playing])

  const video = VIDEOS[selected]

  // Reflect selection in the URL without navigation or scroll.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (url.searchParams.get('v') === video.id) return
    url.searchParams.set('v', video.id)
    window.history.replaceState(window.history.state, '', url)
  }, [video.id])

  // Keep the selected item visible after keyboard / prev / next navigation.
  useEffect(() => {
    if (!shouldReveal.current) return
    shouldReveal.current = false
    itemRefs.current[selected]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [selected])

  function select(i: number, focus = false) {
    const next = (i + VIDEOS.length) % VIDEOS.length
    if (next === selected) {
      if (focus) itemRefs.current[next]?.focus({ preventScroll: true })
      return
    }
    shouldReveal.current = true
    setSelected(next)
    setPlaying(false)
    if (focus) itemRefs.current[next]?.focus({ preventScroll: true })
  }

  function onListKeyDown(e: React.KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'ArrowDown' || e.key === 'j') {
      e.preventDefault()
      select(selected + 1, true)
    } else if (e.key === 'ArrowUp' || e.key === 'k') {
      e.preventDefault()
      select(selected - 1, true)
    }
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

      {/* Player */}
      <div className="flex-1 flex flex-col items-center justify-center gap-3 p-4 lg:p-8 lg:pr-4">
        <Panel className="w-full aspect-video relative bg-black">
          {playing ? (
            <iframe
              ref={iframeRef}
              key={video.id}
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              key={video.id}
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${video.title}`}
              className="group absolute inset-0 w-full h-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumbUrl(video.id)} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 rounded-sm border border-accent/60 bg-black/70 text-accent group-hover:bg-accent/20 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            </button>
          )}
        </Panel>

        <div className="w-full flex items-center justify-between gap-3">
          <Button type="button" onClick={() => select(selected - 1)} aria-label="Previous video" className="text-xs">
            &lt; Prev
          </Button>
          <p className="font-mono text-xs text-white/60 truncate" aria-live="polite">
            <span className="text-accent/50 tabular-nums">{String(selected + 1).padStart(2, '0')}/{VIDEOS.length}</span>{' '}
            {video.title}
          </p>
          <Button type="button" onClick={() => select(selected + 1)} aria-label="Next video" className="text-xs">
            Next &gt;
          </Button>
        </div>
      </div>

      {/* Playlist: horizontal snap strip on mobile, sidebar on desktop */}
      <div className="lg:w-64 border-t lg:border-t-0 lg:border-l border-accent/15 flex flex-col shrink-0 lg:overflow-y-auto">
        <div className="px-4 py-3 border-b border-accent/15 shrink-0">
          <div id="catalog-label"><SectionLabel>Catalog</SectionLabel></div>
        </div>
        <ul
          aria-labelledby="catalog-label"
          onKeyDown={onListKeyDown}
          className="flex lg:flex-col gap-2 lg:gap-0 p-3 lg:p-0 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory lg:snap-none"
        >
          {VIDEOS.map((v, i) => {
            const active = i === selected
            return (
              <li key={v.id} className="snap-start shrink-0 w-40 lg:w-auto">
                <button
                  ref={(el) => { itemRefs.current[i] = el }}
                  type="button"
                  onClick={() => select(i)}
                  aria-current={active ? 'true' : undefined}
                  className={`w-full h-full text-left font-mono text-xs flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-2.5 p-1.5 lg:px-3 lg:py-2 border rounded-sm lg:rounded-none lg:border-0 lg:border-b lg:border-b-accent/10 lg:border-l-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? 'text-accent bg-accent/10 border-accent/50 lg:border-l-accent'
                      : 'text-white/45 border-accent/15 lg:border-l-transparent hover:text-white/75 hover:bg-white/5'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbUrl(v.id)}
                    alt=""
                    loading="lazy"
                    className="w-full lg:w-20 aspect-video object-cover rounded-sm shrink-0 bg-black"
                  />
                  <span className="flex gap-2 min-w-0">
                    <span className="text-accent/40 tabular-nums shrink-0">{String(i + 1).padStart(2, '0')}</span>
                    <span className="truncate">{v.title}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

    </div>
  )
}
