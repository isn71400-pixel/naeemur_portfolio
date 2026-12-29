import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { User } from 'lucide-react';

interface InteractivePortraitProps {
  src: string;
  alt: string;
  fullName: string;
}

/**
 * Interactive profile photograph inspired by Brittany Chiang's v4 portfolio.
 * Combines the signature duotone tint + grayscale multiply + offset wireframe frame
 * with smooth cursor-position spotlight tracking, layered depth parallax, and a
 * tap-to-reveal alternative for touch devices.
 */
export function InteractivePortrait({ src, alt, fullName }: InteractivePortraitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ nx: 0, ny: 0, mx: 50, my: 50 });
  const currentRef = useRef({ nx: 0, ny: 0, mx: 50, my: 50 });

  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqCoarse = window.matchMedia('(hover: none), (pointer: coarse)');

    const sync = () => {
      setPrefersReduced(mqReduced.matches);
      setIsTouchDevice(mqCoarse.matches);
    };

    sync();
    mqReduced.addEventListener('change', sync);
    mqCoarse.addEventListener('change', sync);
    return () => {
      mqReduced.removeEventListener('change', sync);
      mqCoarse.removeEventListener('change', sync);
    };
  }, []);

  // Smoothly interpolate CSS custom properties inside rAF (zero React re-renders per mouse move)
  const scheduleLerp = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const el = wrapperRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }

      const cur = currentRef.current;
      const tgt = targetRef.current;
      const ease = 0.14;

      cur.nx += (tgt.nx - cur.nx) * ease;
      cur.ny += (tgt.ny - cur.ny) * ease;
      cur.mx += (tgt.mx - cur.mx) * ease;
      cur.my += (tgt.my - cur.my) * ease;

      el.style.setProperty('--v4-nx', cur.nx.toFixed(4));
      el.style.setProperty('--v4-ny', cur.ny.toFixed(4));
      el.style.setProperty('--v4-mx', `${cur.mx.toFixed(2)}%`);
      el.style.setProperty('--v4-my', `${cur.my.toFixed(2)}%`);

      const done =
        Math.abs(tgt.nx - cur.nx) < 0.002 &&
        Math.abs(tgt.ny - cur.ny) < 0.002 &&
        Math.abs(tgt.mx - cur.mx) < 0.08 &&
        Math.abs(tgt.my - cur.my) < 0.08;

      if (done) {
        rafRef.current = null;
      } else {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updatePointerTarget = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el || isTouchDevice || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    const relX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const relY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

    targetRef.current = {
      nx: (relX - 0.5) * 2, // -1 .. 1
      ny: (relY - 0.5) * 2, // -1 .. 1
      mx: relX * 100,       // 0% .. 100%
      my: relY * 100,       // 0% .. 100%
    };
    scheduleLerp();
  };

  const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isTouchDevice || e.pointerType === 'touch') return;
    setIsHovered(true);
    updatePointerTarget(e);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isTouchDevice || e.pointerType === 'touch') return;
    updatePointerTarget(e);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    targetRef.current = { nx: 0, ny: 0, mx: 50, my: 50 };
    scheduleLerp();
  };

  const handleToggle = () => {
    if (prefersReduced) return;
    setIsRevealed((prev) => !prev);
  };

  const active = prefersReduced ? true : isHovered || isRevealed;

  const wrapperStyle = {
    '--v4-nx': 0,
    '--v4-ny': 0,
    '--v4-mx': '50%',
    '--v4-my': '50%',
  } as CSSProperties;

  return (
    <div className="flex flex-col items-center lg:items-start w-full max-w-[380px] lg:max-w-none">
      <div
        ref={wrapperRef}
        role="button"
        tabIndex={0}
        aria-label={
          active
            ? `${fullName} portrait in full colour. Activate to toggle editorial tint.`
            : `${fullName} portrait with editorial tint. Hover or activate to reveal full colour.`
        }
        aria-pressed={active}
        data-cursor="photo"
        data-active={active ? 'true' : 'false'}
        data-reduced={prefersReduced ? 'true' : 'false'}
        style={wrapperStyle}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
        className="v4-portrait group relative w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#2563EB]"
      >
        {/* Offset Architectural Wireframe Frame (Brittany Chiang v4 ::after signature) */}
        <div
          aria-hidden="true"
          className="v4-portrait-outline pointer-events-none absolute inset-0 rounded-xl border-2"
        />

        {/* Delicate secondary corner tick mark echoing portfolio brand geometry */}
        <div
          aria-hidden="true"
          className="v4-portrait-corner pointer-events-none hidden sm:block absolute -top-2.5 -right-2.5 h-8 w-8 border-t-2 border-r-2 rounded-tr-xl"
        />

        {/* Main Image Stage */}
        <div className="v4-portrait-stage relative w-full aspect-[4/5] sm:aspect-[4/4.6] overflow-hidden rounded-xl border border-[#CBD5E1]/70 shadow-[0_20px_48px_-24px_rgba(17,24,39,0.3)]">
          {!imgError ? (
            <>
              {/* Layer 1: Base Editorial Duotone Portrait (grayscale + multiply over blue/teal wash) */}
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="v4-portrait-base absolute inset-0 h-full w-full object-cover object-top select-none"
                draggable={false}
              />

              {/* Layer 2: Signature screen-mode ambient lift tint (mirrors Brittany Chiang v4 ::before) */}
              <div
                aria-hidden="true"
                className="v4-portrait-tint pointer-events-none absolute inset-0"
              />

              {/* Layer 3: Full-Colour Portrait revealed smoothly through radial cursor lens + full sweep */}
              <img
                src={src}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="v4-portrait-color pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
                draggable={false}
              />

              {/* Layer 4: Subtle directional studio light sheen tracking cursor coordinates */}
              {!prefersReduced && (
                <div
                  aria-hidden="true"
                  className="v4-portrait-sheen pointer-events-none absolute inset-0"
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0]">
              <User className="h-12 w-12 text-[#64748B] mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#111827]">{fullName}</p>
              <p className="text-xs font-mono text-[#64748B] mt-1">[ADD_PORTRAIT_PHOTO]</p>
            </div>
          )}
        </div>
      </div>

      {/* Quiet unobtrusive touch / keyboard cue */}
      {!prefersReduced && isTouchDevice && (
        <p className="mt-5 font-mono text-[11px] text-[#64748B] flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              active ? 'bg-[#0D9488]' : 'bg-[#2563EB]'
            }`}
          />
          {active ? 'Tap photo for editorial tint' : 'Tap photo to reveal full colour'}
        </p>
      )}
    </div>
  );
}
