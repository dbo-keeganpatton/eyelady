'use client';

import { useEffect, useRef, useState } from 'react';
import SpinningCube from '@/components/spinningCube';
import Button from '@/components/ui/Button';
import { useAccent } from '@/components/ui/theme';
import Typewriter, { Cursor } from '@/components/ail8d3/Typewriter';

const FALLBACK = { lat: 36.3729, lng: -94.2088 };

const MAX_PROMPT = 1000;
const EXAMPLES = ['closest spot to me', 'best spot for ledges', "what's open late"];

type LocationStatus = 'acquiring' | 'ok' | 'fallback';

type Turn =
  | { id: number; role: 'user'; text: string }
  | { id: number; role: 'ai'; text: string }
  | { id: number; role: 'error'; text: string; prompt: string };

export default function Ail8d3() {
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [typingId, setTypingId] = useState<number | null>(null);
  const { hex } = useAccent();
  const logRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(1);
  const [loading, setLoading] = useState(false);
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('acquiring');

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let settled = false;

    const applyFallback = () => {
      if (settled) return;
      settled = true;
      setUserLat(FALLBACK.lat);
      setUserLng(FALLBACK.lng);
      setLocationStatus('fallback');
    };

    if (!navigator.geolocation) {
      applyFallback();
      return;
    }

    const timer = setTimeout(applyFallback, 10000);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        setUserLat(pos.coords.latitude);
        setUserLng(pos.coords.longitude);
        setLocationStatus('ok');
      },
      () => {
        clearTimeout(timer);
        applyFallback();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );

    return () => {
      settled = true;
      clearTimeout(timer);
    };
  }, []);

  // Abort any in-flight request on unmount.
  useEffect(
    () => () => {
      abortRef.current?.abort();
      abortRef.current = null;
    },
    [],
  );

  const scrollToEnd = () => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  useEffect(scrollToEnd, [turns, loading]);

  const clearHistory = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setTurns([]);
    setTypingId(null);
  };

  const sendPrompt = async (override?: string, retryOf?: number) => {
    const prompt = (override ?? input).trim();
    if (loading || !prompt || userLat === null || userLng === null) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setTypingId(null);
    setInput('');
    const userId = nextId.current++;
    setTurns((t) => {
      const base = retryOf === undefined ? t : t.filter((x) => x.id !== retryOf && x.id !== retryOf - 1);
      return [...base, { id: userId, role: 'user', text: prompt }];
    });

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, userLat, userLng }),
        signal: controller.signal,
      });

      const raw = await res.text();
      let data: { error?: string; text?: string } | null = null;
      try {
        data = JSON.parse(raw);
      } catch {
        // Non-JSON body (proxy/host error page, crash, etc.)
      }
      if (!data) throw new Error(`HTTP ${res.status} ${res.statusText} (non-JSON response)`);
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      const id = nextId.current++;
      setTurns((t) => [...t, { id, role: 'ai', text: data.text ?? '' }]);
      setTypingId(id);
    } catch (err) {
      if (controller.signal.aborted) return;
      const id = nextId.current++;
      const message = err instanceof Error ? err.message : String(err);
      setTurns((t) => [...t, { id, role: 'error', text: message, prompt }]);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  };

  const locationReady = locationStatus !== 'acquiring';

  const locationLine =
    locationStatus === 'acquiring' ? '> acquiring location...' :
    locationStatus === 'ok'        ? `> ${userLat?.toFixed(4)}, ${userLng?.toFixed(4)}` :
                                     '> approximate position';

  const canSend = !loading && locationReady && input.trim().length > 0;
  const nearLimit = input.length >= MAX_PROMPT * 0.8;

  return (
    <div className="flex-1 flex flex-col items-center justify-start px-4 py-10 lg:py-16">
      <div className="w-full max-w-lg flex flex-col gap-5">

        {/* Header */}
        <div className="flex items-center justify-center gap-5">
          <SpinningCube color={hex} size={44} speed={0.6} />
          <div className="text-center">
            <h1 className="font-mono text-2xl font-bold text-accent tracking-widest">AiL8d3</h1>
            <p className="font-mono text-xs text-white/70 mt-1">{locationLine}</p>
          </div>
          <SpinningCube color={hex} size={44} speed={0.6} />
        </div>

        {/* Conversation */}
        {(turns.length > 0 || loading) && (
          <div className="season-solid border border-accent/25 rounded-sm bg-black/40 overflow-hidden">
            <div className="px-3 py-1.5 border-b border-accent/15 flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-accent/70 tracking-widest uppercase">{'// log'}</p>
              <button
                type="button"
                onClick={clearHistory}
                className="font-mono text-xs text-white/60 hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent"
              >
                [clear]
              </button>
            </div>
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              className="max-h-[50vh] overflow-y-auto p-3 flex flex-col gap-3 font-mono text-xs leading-relaxed"
            >
              {turns.map((t) =>
                t.role === 'user' ? (
                  <p key={t.id} className="text-white/60 whitespace-pre-wrap break-words">
                    <span className="text-accent/70">&gt; you:</span> {t.text}
                  </p>
                ) : t.role === 'ai' ? (
                  <p key={t.id} className="text-white/85 whitespace-pre-wrap break-words">
                    <span className="text-accent">ail8d3:</span>{' '}
                    <Typewriter
                      text={t.text}
                      animate={t.id === typingId}
                      onProgress={scrollToEnd}
                      onDone={() => setTypingId((cur) => (cur === t.id ? null : cur))}
                    />
                  </p>
                ) : (
                  <div
                    key={t.id}
                    role="alert"
                    className="flex items-start justify-between gap-3 border border-red-500/50 bg-red-500/10 rounded-sm px-3 py-2 text-red-300"
                  >
                    <p className="break-words min-w-0">
                      <span className="font-bold">! error:</span> {t.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => sendPrompt(t.prompt, t.id)}
                      disabled={loading || !locationReady}
                      className="shrink-0 underline underline-offset-2 hover:text-red-200 disabled:opacity-50 disabled:no-underline focus-visible:outline-2 focus-visible:outline-red-300"
                    >
                      [retry]
                    </button>
                  </div>
                ),
              )}
              {loading && (
                <p className="text-white/60">
                  <span className="text-accent">ail8d3:</span> processing<Cursor />
                </p>
              )}
            </div>
          </div>
        )}

        {/* Examples */}
        {turns.length === 0 && !loading && (
          <div className="flex flex-wrap gap-2" aria-label="Example queries" role="group">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                disabled={!locationReady}
                onClick={() => sendPrompt(ex)}
                className="font-mono text-xs px-2.5 py-1 border border-accent/25 rounded-sm text-white/70 hover:text-accent hover:border-accent/60 hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-accent"
              >
                &gt; {ex}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex flex-col gap-1">
          <textarea
            aria-label="Query"
            maxLength={MAX_PROMPT}
            className="w-full bg-black/50 border border-accent/25 rounded-sm p-3 font-mono text-sm text-white/85 placeholder-white/40 resize-none focus:outline-none focus:border-accent/60 transition-colors duration-200"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="> enter query..."
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) sendPrompt();
            }}
          />
          {nearLimit && (
            <p
              className={`font-mono text-xs text-right ${input.length >= MAX_PROMPT ? 'text-red-400' : 'text-white/60'}`}
              aria-live="polite"
            >
              {input.length}/{MAX_PROMPT}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button onClick={() => sendPrompt()} disabled={!canSend} className="w-full">
          {loading ? '> processing...' : !locationReady ? '> acquiring location...' : '> transmit  [⌘↵]'}
        </Button>

      </div>
    </div>
  );
}
