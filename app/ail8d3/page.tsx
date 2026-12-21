'use client';

import { useEffect, useRef, useState } from 'react';
import SpinningCube from '@/components/spinningCube';

const FALLBACK = { lat: 36.3729, lng: -94.2088 };

type LocationStatus = 'acquiring' | 'ok' | 'fallback';

export default function Ail8d3() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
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

  const sendPrompt = async () => {
    if (loading || !input.trim() || userLat === null || userLng === null) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setResponse('');

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input, userLat, userLng }),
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
      setResponse(data.text ?? "");
    } catch (err) {
      if (controller.signal.aborted) return;
      setResponse(`> error: ${err instanceof Error ? err.message : String(err)}`);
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

  return (
    <div className="flex-1 flex flex-col items-center justify-start px-4 py-10 lg:py-16">
      <div className="w-full max-w-lg flex flex-col gap-5">

        {/* Header */}
        <div className="flex items-center justify-center gap-5">
          <SpinningCube color="#3B82F6" size={44} speed={0.6} />
          <div className="text-center">
            <h1 className="font-mono text-2xl font-bold text-blue-500 tracking-widest">AiL8d3</h1>
            <p className="font-mono text-xs text-white/25 mt-1">{locationLine}</p>
          </div>
          <SpinningCube color="#3B82F6" size={44} speed={0.6} />
        </div>

        {/* Input */}
        <textarea
          aria-label="Query"
          maxLength={1000}
          className="w-full bg-black/50 border border-blue-500/20 rounded-sm p-3 font-mono text-sm text-white/80 placeholder-white/20 resize-none focus:outline-none focus:border-blue-500/50 transition-colors duration-200"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="> enter query..."
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) sendPrompt();
          }}
        />

        {/* Submit */}
        <button
          onClick={sendPrompt}
          disabled={loading || !locationReady}
          className="w-full py-2 px-4 font-mono text-sm border border-blue-500/25 rounded-sm bg-blue-500/5 text-blue-400/80 hover:bg-blue-500/12 hover:border-blue-500/55 hover:text-blue-400 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {loading ? '> processing...' : !locationReady ? '> standby...' : '> transmit  [⌘↵]'}
        </button>

        {/* Response */}
        {response && (
          <div className="border border-blue-500/15 rounded-sm bg-black/40 overflow-hidden">
            <div className="px-3 py-1.5 border-b border-blue-500/10 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500/60 animate-pulse" />
              <p className="font-mono text-xs text-blue-500/40">AiL8d3</p>
            </div>
            <p role="status" aria-live="polite" className="font-mono text-xs text-white/60 leading-relaxed whitespace-pre-wrap p-3">{response}</p>
          </div>
        )}

      </div>
    </div>
  );
}
