import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PixelRunEngine, type GameHudSnapshot } from '../game/PixelRunEngine';

interface PixelRunModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_HUD: GameHudSnapshot = {
  phase: 'menu',
  score: 0,
  coins: 0,
  distance: 0,
  bestScore: 0,
  speed: 18.5,
  newRecord: false,
};

export function PixelRunModal({ isOpen, onClose }: PixelRunModalProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<PixelRunEngine | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const savedScrollRef = useRef<number>(0);

  const [hud, setHud] = useState<GameHudSnapshot>(INITIAL_HUD);
  const [muted, setMuted] = useState(false);

  // Mount Three.js engine strictly when overlay opens; dispose & restore scroll cleanly on close
  useEffect(() => {
    if (!isOpen) return;
    const mount = mountRef.current;
    if (!mount) return;

    savedScrollRef.current = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const engine = new PixelRunEngine(mount, (snapshot) => {
      setHud(snapshot);
    });
    engine.setMuted(muted);
    engineRef.current = engine;

    return () => {
      engine.pause();
      engine.dispose();
      engineRef.current = null;
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollRef.current, behavior: 'instant' as ScrollBehavior });
    };
  }, [isOpen]);

  // Sync mute state without remounting WebGL canvas
  useEffect(() => {
    engineRef.current?.setMuted(muted);
  }, [muted]);

  // Keyboard controls active ONLY while game modal is open (never interfere with page scroll)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const eng = engineRef.current;
      if (!eng) return;

      const key = e.key;
      if (
        key === 'ArrowLeft' ||
        key === 'ArrowRight' ||
        key === 'ArrowUp' ||
        key === 'ArrowDown' ||
        key === ' '
      ) {
        e.preventDefault();
      }

      if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        eng.moveLeft();
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        eng.moveRight();
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W' || key === ' ') {
        if (hud.phase === 'menu' || hud.phase === 'gameover') {
          eng.start();
        } else {
          eng.jump();
        }
      } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
        eng.slide();
      } else if (key === 'p' || key === 'P' || key === 'Escape') {
        if (hud.phase === 'playing') {
          eng.pause();
        } else if (hud.phase === 'paused') {
          eng.resume();
        } else if (key === 'Escape') {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, hud.phase, onClose]);

  // Mobile swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t || !engineRef.current) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const threshold = 26;
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) engineRef.current.moveRight();
      else engineRef.current.moveLeft();
    } else {
      if (dy < 0) engineRef.current.jump();
      else engineRef.current.slide();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col bg-[#0B1226] text-white select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Naeem's Pixel Run — 3D Endless Runner Game"
    >
      {/* Top Minimal HUD Bar (solid translucent rgba — zero backdrop-filter over WebGL!) */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-[#0B1226]/92 px-3 sm:px-6 h-14 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 shrink-0 grid-cols-2 gap-[2px] rounded-md border border-white/15 bg-[#1E293B] p-1"
          >
            <span className="rounded-[1px] bg-[#38BDF8]" />
            <span className="rounded-[1px] bg-[#FDE047]" />
            <span className="rounded-[1px] bg-[#B6F23A]" />
            <span className="rounded-[1px] bg-[#F472B6]" />
          </span>
          <span
            className="truncate text-sm sm:text-base font-extrabold tracking-tight text-white"
            style={{ fontFamily: "'Bricolage Grotesque', 'Manrope', sans-serif" }}
          >
            Naeem&apos;s Pixel Run
          </span>
        </div>

        {/* Live Telemetry Counters */}
        <div className="hidden md:flex items-center gap-5 font-mono text-xs tabular-nums">
          <span className="text-slate-300">
            Score <strong className="ml-1 text-white">{hud.score}</strong>
          </span>
          <span className="text-slate-300">
            Coins <strong className="ml-1 text-[#FDE047]">{hud.coins}</strong>
          </span>
          <span className="text-slate-300">
            Dist <strong className="ml-1 text-[#38FADB]">{hud.distance}m</strong>
          </span>
          <span className="text-slate-400">
            Best <strong className="ml-1 text-slate-100">{hud.bestScore}</strong>
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {(hud.phase === 'playing' || hud.phase === 'paused') && (
            <button
              type="button"
              onClick={() =>
                hud.phase === 'playing'
                  ? engineRef.current?.pause()
                  : engineRef.current?.resume()
              }
              aria-label={hud.phase === 'playing' ? 'Pause game' : 'Resume game'}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {hud.phase === 'playing' ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {hud.phase === 'playing' ? 'Pause' : 'Resume'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute game sound' : 'Mute game sound'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close game and return to portfolio"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white hover:text-[#0B1226] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Telemetry Bar */}
      <div className="md:hidden flex items-center justify-between border-b border-white/10 bg-[#0B1226] px-4 py-1.5 font-mono text-[11px] tabular-nums shrink-0">
        <span>
          Score <strong className="text-white">{hud.score}</strong>
        </span>
        <span>
          Coins <strong className="text-[#FDE047]">{hud.coins}</strong>
        </span>
        <span>
          <strong className="text-[#38FADB]">{hud.distance}m</strong>
        </span>
        <span className="text-slate-400">
          Best <strong className="text-white">{hud.bestScore}</strong>
        </span>
      </div>

      {/* Main Immersive 3D WebGL Viewport */}
      <div
        className="relative flex-1 min-h-0 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'none' }}
      >
        {/* Dedicated Isolated Mount Node for Three.js Canvas */}
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />

        {/* START SCREEN Overlay */}
        {hud.phase === 'menu' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0B1226]/55 px-4 text-center">
            <div className="max-w-md space-y-5 rounded-2xl border border-white/15 bg-[#0F172A]/90 px-7 py-8 shadow-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38FADB]">
                3D Endless Runner · Three.js
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
                style={{ fontFamily: "'Bricolage Grotesque', 'Manrope', sans-serif" }}
              >
                Naeem&apos;s Pixel Run
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Sprint through a futuristic digital city. Switch lanes, jump low hurdles,
                slide under overhead gates, and collect coins, pixels &amp; stars.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] text-slate-300">
                <span className="rounded border border-white/15 bg-white/5 px-2 py-1">
                  ← → / A D Lane
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2 py-1">
                  ↑ / W / Space Jump
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2 py-1">
                  ↓ / S Slide
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2 py-1">
                  Swipe on Mobile
                </span>
              </div>

              <button
                type="button"
                onClick={() => engineRef.current?.start()}
                className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-[#38FADB] px-8 py-3 text-sm font-extrabold text-[#0B1226] shadow-lg hover:bg-[#5EEAD4] active:scale-95 transition-all cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                PLAY NOW
              </button>

              {hud.bestScore > 0 && (
                <p className="font-mono text-[11px] text-[#FDE047] tabular-nums">
                  Best Score: {hud.bestScore}
                </p>
              )}
            </div>
          </div>
        )}

        {/* PAUSED Overlay */}
        {hud.phase === 'paused' && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B1226]/65 px-4 text-center">
            <div className="w-full max-w-xs space-y-5 rounded-2xl border border-white/15 bg-[#0F172A]/95 p-7 shadow-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Paused
              </p>
              <p className="text-2xl font-extrabold text-white tabular-nums">
                {hud.score} pts
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => engineRef.current?.resume()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38FADB] px-5 py-2.5 text-sm font-bold text-[#0B1226] hover:bg-[#5EEAD4] transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  Resume Run
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.restart()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restart
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GAME OVER Overlay */}
        {hud.phase === 'gameover' && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B1226]/70 px-4 text-center">
            <div className="w-full max-w-sm space-y-5 rounded-2xl border border-white/15 bg-[#0F172A]/95 p-7 shadow-2xl">
              <div className="space-y-1.5">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FDE047]/40 bg-[#FDE047]/15 text-[#FDE047]">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FB7185]">
                  {hud.newRecord ? 'New High Score!' : 'Run Over'}
                </p>
                <p className="text-4xl font-extrabold text-white tabular-nums">
                  {hud.score}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0B1226] p-3 font-mono text-xs tabular-nums">
                <div>
                  <span className="block text-[10px] text-slate-400">Coins</span>
                  <strong className="text-[#FDE047]">{hud.coins}</strong>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">Dist</span>
                  <strong className="text-[#38FADB]">{hud.distance}m</strong>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">Best</span>
                  <strong className="text-white">{hud.bestScore}</strong>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => engineRef.current?.restart()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38FADB] px-6 py-2.5 text-sm font-extrabold text-[#0B1226] hover:bg-[#5EEAD4] active:scale-95 transition-all cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Run Again
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  Back to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Touch Buttons (bottom center, shown only during active play on touch viewports) */}
        {hud.phase === 'playing' && (
          <div className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => engineRef.current?.moveLeft()}
              aria-label="Move left"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0F172A]/85 text-white active:scale-90 transition-transform"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.slide()}
              aria-label="Slide under obstacle"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0F172A]/85 text-white active:scale-90 transition-transform"
            >
              <ChevronDown className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.jump()}
              aria-label="Jump over obstacle"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#38FADB]/60 bg-[#0F172A]/85 text-[#38FADB] active:scale-90 transition-transform"
            >
              <ChevronUp className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.moveRight()}
              aria-label="Move right"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0F172A]/85 text-white active:scale-90 transition-transform"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
