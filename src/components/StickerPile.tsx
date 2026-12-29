import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import Matter from 'matter-js';
import { RotateCcw, Sparkles, X } from 'lucide-react';
import {
  ANIMAL_STICKERS,
  FUNNY_MESSAGE_POOL,
  type AnimalStickerSpec,
} from '../data/animalStickers';
import { AnimalStickerArt } from './AnimalStickerArt';

interface ToastState {
  name: string;
  emoji: string;
  message: string;
  key: number;
}

interface ConfettiBurst {
  id: number;
  x: number;
  y: number;
  colors: string[];
}

const CONFETTI_ANGLES = [
  { cx: -52, cy: -42 },
  { cx: -24, cy: -62 },
  { cx: 14, cy: -64 },
  { cx: 48, cy: -44 },
  { cx: 58, cy: -8 },
  { cx: 36, cy: 32 },
  { cx: -38, cy: 28 },
];

const CONFETTI_PALETTE = ['#FDE047', '#38BDF8', '#F472B6', '#A3E635', '#FB923C', '#C084FC', '#FFFFFF'];

const MOBILE_SCALE = 0.72;

export function StickerPile() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Matter.js physics refs (zero React re-renders inside rAF)
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Record<string, Matter.Body>>({});
  const wallsRef = useRef<Matter.Body[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const settleTimerRef = useRef<number>(0);
  const launchTimeoutsRef = useRef<number[]>([]);
  const surpriseTimeoutRef = useRef<number | null>(null);
  const isRunningRef = useRef<boolean>(false);
  const dragRef = useRef<{
    id: string;
    body: Matter.Body;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastT: number;
    vx: number;
    vy: number;
    moved: boolean;
    pointerId: number;
  } | null>(null);

  const [mode, setMode] = useState<'desktop' | 'mobile' | 'reduced'>('desktop');
  const [hasEntered, setHasEntered] = useState(false);
  const [mobileRest, setMobileRest] = useState<Record<string, boolean>>({});
  const [tappedId, setTappedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileCycle, setMobileCycle] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [bursts, setBursts] = useState<ConfettiBurst[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 768px)');

    const updateMode = () => {
      if (mqReduced.matches) setMode('reduced');
      else if (mqDesktop.matches) setMode('desktop');
      else setMode('mobile');
    };

    updateMode();
    mqReduced.addEventListener('change', updateMode);
    mqDesktop.addEventListener('change', updateMode);
    return () => {
      mqReduced.removeEventListener('change', updateMode);
      mqDesktop.removeEventListener('change', updateMode);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setToast(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toast]);

  const clearAllTimers = useCallback(() => {
    launchTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    launchTimeoutsRef.current = [];
    if (surpriseTimeoutRef.current !== null) {
      window.clearTimeout(surpriseTimeoutRef.current);
      surpriseTimeoutRef.current = null;
    }
  }, []);

  const paintBody = useCallback((id: string, body: Matter.Body, w: number, h: number) => {
    const el = nodeRefs.current[id];
    if (!el) return;
    const x = body.position.x - w / 2;
    const y = body.position.y - h / 2;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    isRunningRef.current = false;
  }, []);

  const wakeLoop = useCallback(() => {
    if (isRunningRef.current || !engineRef.current) return;
    isRunningRef.current = true;
    settleTimerRef.current = 0;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const eng = engineRef.current;
      if (!eng) {
        stopLoop();
        return;
      }

      const dt = Math.min(now - lastTimeRef.current, 34);
      lastTimeRef.current = now;
      Matter.Engine.update(eng, dt);

      let maxSpeed = 0;
      const bodies = bodiesRef.current;
      for (let i = 0; i < ANIMAL_STICKERS.length; i++) {
        const s = ANIMAL_STICKERS[i];
        const b = bodies[s.id];
        if (!b) continue;
        paintBody(s.id, b, s.w, s.h);
        const speed = b.speed + Math.abs(b.angularVelocity) * 26;
        if (speed > maxSpeed) maxSpeed = speed;
      }

      if (launchTimeoutsRef.current.length === 0 && !dragRef.current && maxSpeed < 0.14) {
        settleTimerRef.current += dt;
        if (settleTimerRef.current > 680) {
          stopLoop();
          return;
        }
      } else {
        settleTimerRef.current = 0;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [paintBody, stopLoop]);

  const buildWalls = useCallback((width: number, height: number) => {
    const t = 120;
    return [
      Matter.Bodies.rectangle(width / 2, height + t / 2 - 4, width + t * 2, t, {
        isStatic: true,
        restitution: 0.36,
        friction: 0.72,
      }),
      Matter.Bodies.rectangle(-t / 2, height / 2, t, height * 4, {
        isStatic: true,
        restitution: 0.45,
        friction: 0.4,
      }),
      Matter.Bodies.rectangle(width + t / 2, height / 2, t, height * 4, {
        isStatic: true,
        restitution: 0.45,
        friction: 0.4,
      }),
      Matter.Bodies.rectangle(width / 2, -t / 2 - 8, width + t * 2, t, {
        isStatic: true,
        restitution: 0.25,
        friction: 0.2,
      }),
    ];
  }, []);

  const runExplosion = useCallback(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    const width = arena.clientWidth;
    const height = arena.clientHeight;
    if (width < 200 || height < 200) return;

    clearAllTimers();
    stopLoop();
    setToast(null);

    if (engineRef.current) {
      Matter.World.clear(engineRef.current.world, false);
      Matter.Engine.clear(engineRef.current);
    }

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
      positionIterations: 7,
      velocityIterations: 5,
    });
    engineRef.current = engine;

    const walls = buildWalls(width, height);
    wallsRef.current = walls;
    Matter.Composite.add(engine.world, walls);

    const newBodies: Record<string, Matter.Body> = {};
    bodiesRef.current = newBodies;

    ANIMAL_STICKERS.forEach((s) => {
      const el = nodeRefs.current[s.id];
      if (el) {
        const startX = s.launchX * width - s.w / 2;
        el.style.opacity = '0';
        el.style.transform = `translate3d(${startX.toFixed(1)}px, ${(height + 140).toFixed(1)}px, 0)`;
      }
    });

    let maxDelay = 0;
    ANIMAL_STICKERS.forEach((s) => {
      if (s.launchDelay > maxDelay) maxDelay = s.launchDelay;

      const tId = window.setTimeout(() => {
        launchTimeoutsRef.current = launchTimeoutsRef.current.filter((x) => x !== tId);
        const eng = engineRef.current;
        if (!eng) return;

        const padX = Math.max(s.w / 2 + 8, 42);
        const spawnX = Math.min(
          Math.max(s.launchX * width + (Math.random() - 0.5) * 38, padX),
          width - padX
        );
        const spawnY = height + s.h * 0.4;

        const body = Matter.Bodies.circle(spawnX, spawnY, Math.min(s.w, s.h) * 0.42, {
          restitution: 0.46,
          friction: 0.58,
          frictionAir: 0.016,
          density: 0.0022,
          angle: ((s.staticRot + (Math.random() - 0.5) * 18) * Math.PI) / 180,
        });

        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 4.8 + (0.5 - s.launchX) * 2.0,
          y: -(13.2 + Math.random() * 5.2),
        });
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.16);

        newBodies[s.id] = body;
        Matter.Composite.add(eng.world, body);

        const el = nodeRefs.current[s.id];
        if (el) {
          el.style.opacity = '1';
          paintBody(s.id, body, s.w, s.h);
        }
        wakeLoop();
      }, s.launchDelay);

      launchTimeoutsRef.current.push(tId);
    });

    // Cheeky surprise hop from the frog & alien after the pile settles!
    surpriseTimeoutRef.current = window.setTimeout(() => {
      if (dragRef.current) return;
      const b1 = bodiesRef.current['frog'];
      const b2 = bodiesRef.current['alien'];
      if (b1) {
        Matter.Body.setVelocity(b1, { x: 1.5, y: -9.5 });
        Matter.Body.setAngularVelocity(b1, -0.09);
      }
      if (b2) {
        Matter.Body.setVelocity(b2, { x: -2, y: -10 });
        Matter.Body.setAngularVelocity(b2, 0.1);
      }
      if (b1 || b2) wakeLoop();
      surpriseTimeoutRef.current = null;
    }, maxDelay + 1700);
  }, [buildWalls, clearAllTimers, paintBody, stopLoop, wakeLoop]);

  const triggerConfetti = useCallback((x: number, y: number) => {
    const id = Date.now() + Math.random();
    const colors = CONFETTI_ANGLES.map(
      (_, i) => CONFETTI_PALETTE[(i + Math.floor(Math.random() * CONFETTI_PALETTE.length)) % CONFETTI_PALETTE.length]
    );
    setBursts((prev) => [...prev.slice(-3), { id, x, y, colors }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 760);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (mode === 'reduced' || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    if (mode !== 'desktop' || !hasEntered) {
      clearAllTimers();
      stopLoop();
      return;
    }

    runExplosion();

    let resizeRaf = 0;
    const handleResize = () => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        const arena = arenaRef.current;
        const eng = engineRef.current;
        if (!arena || !eng) return;
        const w = arena.clientWidth;
        const h = arena.clientHeight;
        if (w < 200 || h < 200) return;

        wallsRef.current.forEach((wall) => Matter.Composite.remove(eng.world, wall));
        const nextWalls = buildWalls(w, h);
        wallsRef.current = nextWalls;
        Matter.Composite.add(eng.world, nextWalls);

        Object.values(bodiesRef.current).forEach((b) => {
          const cx = Math.min(Math.max(b.position.x, 40), w - 40);
          const cy = Math.min(b.position.y, h - 22);
          if (cx !== b.position.x || cy !== b.position.y) {
            Matter.Body.setPosition(b, { x: cx, y: cy });
          }
        });
        wakeLoop();
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(resizeRaf);
      clearAllTimers();
      stopLoop();
      if (engineRef.current) {
        Matter.World.clear(engineRef.current.world, false);
        Matter.Engine.clear(engineRef.current);
        engineRef.current = null;
      }
    };
  }, [mode, hasEntered, runExplosion, buildWalls, clearAllTimers, stopLoop, wakeLoop]);

  const activateSticker = useCallback(
    (s: AnimalStickerSpec) => {
      if (mode === 'desktop') {
        const body = bodiesRef.current[s.id];
        if (body) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 4.5,
            y: -9.6,
          });
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.18);
          wakeLoop();
          if (s.interactive) triggerConfetti(body.position.x, body.position.y);
        }
      } else {
        if (mode === 'mobile') {
          setMobileRest((prev) => (prev[s.id] ? prev : { ...prev, [s.id]: true }));
          setTappedId(null);
          window.requestAnimationFrame(() => setTappedId(s.id));
        }
        if (s.interactive && arenaRef.current) {
          const el = nodeRefs.current[s.id];
          if (el) {
            const ar = arenaRef.current.getBoundingClientRect();
            const sr = el.getBoundingClientRect();
            triggerConfetti(sr.left - ar.left + sr.width / 2, sr.top - ar.top + sr.height / 2);
          }
        }
      }

      if (s.interactive) {
        const altMsg = FUNNY_MESSAGE_POOL[s.altMessageIndex % FUNNY_MESSAGE_POOL.length];
        setToast({
          name: s.name,
          emoji: s.emoji,
          message: altMsg,
          key: Date.now(),
        });
      }
    },
    [mode, wakeLoop, triggerConfetti]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>, s: AnimalStickerSpec) => {
    if (mode !== 'desktop' || e.button !== 0) return;
    const body = bodiesRef.current[s.id];
    const arena = arenaRef.current;
    if (!body || !arena) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: s.id,
      body,
      startX: px,
      startY: py,
      lastX: px,
      lastY: py,
      lastT: performance.now(),
      vx: 0,
      vy: 0,
      moved: false,
      pointerId: e.pointerId,
    };
    setDraggingId(s.id);
    wakeLoop();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const arena = arenaRef.current;
    if (!arena) return;

    const rect = arena.getBoundingClientRect();
    const px = Math.min(Math.max(e.clientX - rect.left, 24), rect.width - 24);
    const py = Math.min(Math.max(e.clientY - rect.top, 24), rect.height - 20);
    const now = performance.now();
    const dt = Math.max(now - drag.lastT, 8);

    if (Math.hypot(px - drag.startX, py - drag.startY) > 6) {
      drag.moved = true;
    }

    const instVx = ((px - drag.lastX) / dt) * 16;
    const instVy = ((py - drag.lastY) / dt) * 16;
    drag.vx = drag.vx * 0.45 + instVx * 0.55;
    drag.vy = drag.vy * 0.45 + instVy * 0.55;
    drag.lastX = px;
    drag.lastY = py;
    drag.lastT = now;

    Matter.Body.setPosition(drag.body, { x: px, y: py });
    Matter.Body.setVelocity(drag.body, { x: 0, y: 0 });
    Matter.Body.setAngularVelocity(drag.body, drag.vx * 0.008);
    wakeLoop();
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>, s: AnimalStickerSpec) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const wasClick = !drag.moved;
    const vx = Math.min(Math.max(drag.vx, -20), 20);
    const vy = Math.min(Math.max(drag.vy, -20), 16);
    const body = drag.body;

    dragRef.current = null;
    setDraggingId(null);

    if (wasClick) {
      activateSticker(s);
    } else {
      Matter.Body.setVelocity(body, { x: vx, y: vy });
      Matter.Body.setAngularVelocity(body, vx * 0.015);
      wakeLoop();
    }
  };

  const handleReplay = () => {
    setToast(null);
    if (mode === 'desktop') {
      runExplosion();
    } else if (mode === 'mobile') {
      setMobileRest({});
      setTappedId(null);
      setMobileCycle((c) => c + 1);
      setHasEntered(true);
    }
  };

  const isMobile = mode === 'mobile';
  const isReduced = mode === 'reduced';

  return (
    <div
      ref={sectionRef}
      aria-label="Playful animal-shaped sticker collection"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0B1220] select-none"
    >
      {/* Subtle background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] bottom-[-18%] h-[320px] w-[320px] rounded-full bg-[#2563EB]/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] bottom-[-20%] h-[300px] w-[300px] rounded-full bg-[#8B5CF6]/[0.12] blur-3xl"
      />

      {/* Closing Headline + Controls */}
      <div className="relative z-30 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-3 sm:pt-14 sm:pb-5 flex flex-col items-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B6F23A]">
          {isReduced
            ? '28 Die-Cut Stickers'
            : isMobile
            ? 'Tap a critter for a bonus message'
            : 'Hover, click, or drag & throw any critter'}
        </p>

        <h3
          className="mt-2.5 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white"
          style={{ fontFamily: "'Bricolage Grotesque', 'Manrope', sans-serif" }}
        >
          THANKS FOR{' '}
          <span className="inline-block text-[#FDE047]">BEING HERE!</span>
        </h3>

        <p className="mt-2.5 max-w-[46ch] text-sm sm:text-base font-medium text-slate-300">
          Keep exploring. Keep creating. Stay curious.
        </p>

        {!isReduced && (
          <button
            type="button"
            onClick={handleReplay}
            data-cursor="button"
            aria-label="Drop animal stickers again"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-medium text-slate-100 hover:bg-[#FDE047] hover:text-[#111827] hover:border-[#FDE047] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isMobile ? 'Bounce again' : 'Drop again'}
          </button>
        )}
      </div>

      {/* Surprise Bonus Message Toast */}
      {toast && (
        <div
          key={toast.key}
          role="status"
          aria-live="polite"
          className="st-toast-in fixed sm:absolute bottom-5 left-1/2 z-50 w-[min(90vw,360px)] rounded-2xl border-2 border-[#0B1220] bg-[#FAF8F3] px-4 py-3 text-[#111827] shadow-[5px_5px_0_rgba(0,0,0,0.48)]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xl" aria-hidden="true">
                {toast.emoji}
              </span>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2563EB] flex items-center gap-1">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {toast.name} says:
                </p>
                <p className="text-sm font-bold leading-snug text-[#111827]">
                  {toast.message}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close sticker message"
              className="rounded-md p-1 text-slate-500 hover:bg-black/5 hover:text-[#111827] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* ---------------- STICKER ARENA (28 Die-Cut Animal Silhouettes) ---------------- */}
      <div
        ref={arenaRef}
        key={isMobile ? mobileCycle : 'desktop-or-reduced'}
        className={`relative mx-auto w-full max-w-[1360px] ${
          isMobile
            ? 'px-2 pt-3 pb-9 flex flex-wrap items-center justify-center gap-0.5'
            : 'h-[340px] lg:h-[360px] overflow-hidden'
        }`}
      >
        {/* Lightweight CSS Confetti Dot Bursts */}
        {bursts.map((b) => (
          <div
            key={b.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-40"
            style={{ left: b.x, top: b.y }}
          >
            {CONFETTI_ANGLES.map((pt, i) => (
              <span
                key={i}
                className="st-confetti-dot absolute block h-2 w-2 rounded-full border border-[#0B1220]/30"
                style={
                  {
                    backgroundColor: b.colors[i],
                    '--cx': `${pt.cx}px`,
                    '--cy': `${pt.cy}px`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        ))}

        {ANIMAL_STICKERS.map((s) => {
          const baseText = FUNNY_MESSAGE_POOL[s.messageIndex % FUNNY_MESSAGE_POOL.length];
          const altText = FUNNY_MESSAGE_POOL[s.altMessageIndex % FUNNY_MESSAGE_POOL.length];
          const shownText = hoveredId === s.id && s.interactive ? altText : baseText;

          if (isMobile) {
            const isTapped = tappedId === s.id;
            const isResting = Boolean(mobileRest[s.id]);
            const mobileAnim = isResting
              ? 'st-mobile-rest'
              : hasEntered
              ? 'st-mobile-in'
              : 'st-mobile-hidden';

            return (
              <button
                key={s.id}
                ref={(el) => {
                  nodeRefs.current[s.id] = el;
                }}
                type="button"
                onClick={() => activateSticker(s)}
                onAnimationEnd={(e) => {
                  if (e.animationName === 'stMobileDrop') {
                    setMobileRest((prev) =>
                      prev[s.id] ? prev : { ...prev, [s.id]: true }
                    );
                  } else if (e.animationName === 'stTapPop' && tappedId === s.id) {
                    setTappedId(null);
                  }
                }}
                aria-label={`${s.name} sticker: ${baseText}`}
                style={
                  {
                    '--st-rot': `${Math.max(-9, Math.min(9, s.staticRot))}deg`,
                    '--st-rot-start': `${s.staticRot * 2}deg`,
                    animationDelay: isResting ? '0ms' : `${Math.min(s.launchDelay * 0.5, 480)}ms`,
                    zIndex: isTapped ? 40 : s.z,
                    width: Math.round(s.w * MOBILE_SCALE),
                    height: Math.round(s.h * MOBILE_SCALE),
                  } as CSSProperties
                }
                className={`${mobileAnim} relative shrink-0 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047] cursor-pointer`}
              >
                <div
                  className={isTapped ? 'st-tap-pop' : ''}
                  style={{ transform: `scale(${MOBILE_SCALE})` }}
                >
                  <AnimalStickerArt sticker={s} displayText={baseText} />
                </div>
              </button>
            );
          }

          if (isReduced) {
            return (
              <button
                key={s.id}
                ref={(el) => {
                  nodeRefs.current[s.id] = el;
                }}
                type="button"
                onClick={() => activateSticker(s)}
                aria-label={`${s.name} sticker: ${baseText}`}
                style={{
                  left: `calc(${s.staticX * 100}% - ${s.w / 2}px)`,
                  bottom: `${s.staticY}px`,
                  width: s.w,
                  height: s.h,
                  transform: `rotate(${s.staticRot}deg)`,
                  zIndex: s.z,
                }}
                className="absolute cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
              >
                <AnimalStickerArt sticker={s} displayText={baseText} />
              </button>
            );
          }

          const isBeingDragged = draggingId === s.id;
          return (
            <button
              key={s.id}
              ref={(el) => {
                nodeRefs.current[s.id] = el;
              }}
              type="button"
              data-cursor="button"
              onPointerEnter={() => setHoveredId(s.id)}
              onPointerLeave={() => setHoveredId((prev) => (prev === s.id ? null : prev))}
              onPointerDown={(e) => handlePointerDown(e, s)}
              onPointerMove={handlePointerMove}
              onPointerUp={(e) => handlePointerUp(e, s)}
              onPointerCancel={(e) => handlePointerUp(e, s)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  activateSticker(s);
                }
              }}
              aria-label={`${s.name} sticker: ${baseText}${s.interactive ? ' — click for bonus note or drag to throw' : ''}`}
              style={{
                left: 0,
                top: 0,
                width: s.w,
                height: s.h,
                opacity: 0,
                zIndex: isBeingDragged ? 45 : hoveredId === s.id ? 38 : s.z,
                touchAction: 'none',
                willChange: 'transform',
              }}
              className={`st-btn absolute select-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047] ${
                isBeingDragged ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <div className={`st-inner ${isBeingDragged ? 'scale-105' : `st-hover-${s.hover}`}`}>
                <AnimalStickerArt sticker={s} displayText={shownText} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Accent bottom hairline shelf */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            'linear-gradient(90deg, #FDE047 0%, #F472B6 28%, #2563EB 56%, #14B8A6 78%, #A3E635 100%)',
        }}
      />
    </div>
  );
}
