import type { CSSProperties } from 'react';

interface BurstConfig {
  id: string;
  x: string;
  y: string;
  delay: number;
  colors: string[];
  radius: number;
}

const BURSTS: BurstConfig[] = [
  {
    id: 'b1',
    x: '20%',
    y: '26%',
    delay: 0,
    colors: ['#38BDF8', '#F59E0B', '#2DD4BF', '#A78BFA'],
    radius: 62,
  },
  {
    id: 'b2',
    x: '76%',
    y: '22%',
    delay: 360,
    colors: ['#FB7185', '#FBBF24', '#60A5FA', '#34D399'],
    radius: 66,
  },
  {
    id: 'b3',
    x: '49%',
    y: '19%',
    delay: 720,
    colors: ['#818CF8', '#22D3EE', '#FCD34D', '#F472B6'],
    radius: 70,
  },
  {
    id: 'b4',
    x: '32%',
    y: '54%',
    delay: 1180,
    colors: ['#2DD4BF', '#FB923C', '#60A5FA', '#C084FC'],
    radius: 56,
  },
  {
    id: 'b5',
    x: '82%',
    y: '58%',
    delay: 1520,
    colors: ['#FBBF24', '#38BDF8', '#F472B6', '#34D399'],
    radius: 58,
  },
  {
    id: 'b6',
    x: '60%',
    y: '34%',
    delay: 1860,
    colors: ['#60A5FA', '#FDE047', '#2DD4BF', '#FB7185'],
    radius: 64,
  },
];

const PARTICLE_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

interface FireworksCelebrationProps {
  active: boolean;
  /** Unique integer incremented per trigger so CSS animations cleanly replay */
  runId: number;
  reducedMotion: boolean;
  /** Optional viewport position of the capital N for a soft local shimmer */
  origin?: { x: number; y: number } | null;
}

/**
 * Controlled, gentle ~3-second fireworks celebration rendered without rapid
 * flashing or click blocking. Falls back to a calm pastel sparkle fade under
 * prefers-reduced-motion.
 */
export function FireworksCelebration({
  active,
  runId,
  reducedMotion,
  origin,
}: FireworksCelebrationProps) {
  if (!active) return null;

  if (reducedMotion) {
    return (
      <div
        key={`fw-rm-${runId}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[52] overflow-hidden no-print"
      >
        <div
          className="fw-reduced-glow absolute rounded-full"
          style={{
            left: origin ? `${origin.x}px` : '50%',
            top: origin ? `${origin.y}px` : '45%',
            width: 240,
            height: 240,
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(167,139,250,0.18) 42%, rgba(251,191,36,0.08) 68%, transparent 78%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      key={`fw-${runId}`}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[52] overflow-hidden no-print"
    >
      {/* Soft local shimmer right around the signature N */}
      {origin && (
        <span
          className="fw-origin-halo absolute rounded-full"
          style={{
            left: `${origin.x}px`,
            top: `${origin.y}px`,
            width: 170,
            height: 170,
            background:
              'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(56,189,248,0.2) 45%, transparent 72%)',
          }}
        />
      )}

      {BURSTS.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.x, top: burst.y }}
        >
          {/* Soft radial light bloom (single smooth pulse, never strobing) */}
          <span
            className="fw-halo absolute rounded-full"
            style={
              {
                width: burst.radius * 2.1,
                height: burst.radius * 2.1,
                animationDelay: `${burst.delay}ms`,
                background: `radial-gradient(circle, ${burst.colors[0]}44 0%, ${burst.colors[1]}20 45%, transparent 72%)`,
              } as CSSProperties
            }
          />

          {/* 12 evenly distributed glowing sparks & tiny star shapes */}
          {PARTICLE_ANGLES.map((angle, idx) => {
            const rad = (angle * Math.PI) / 180;
            const dist = burst.radius * (idx % 2 === 0 ? 1 : 0.64);
            const tx = Math.cos(rad) * dist;
            const ty = Math.sin(rad) * dist;
            const color = burst.colors[idx % burst.colors.length];
            const isStar = idx % 3 === 0;

            return isStar ? (
              <svg
                key={angle}
                viewBox="0 0 16 16"
                className="fw-particle absolute -left-2 -top-2 h-3.5 w-3.5"
                style={
                  {
                    '--tx': `${tx.toFixed(1)}px`,
                    '--ty': `${(ty + 18).toFixed(1)}px`,
                    animationDelay: `${burst.delay + (idx % 3) * 35}ms`,
                    color,
                  } as CSSProperties
                }
              >
                <path
                  d="M8 1 L9.7 6.3 L15 8 L9.7 9.7 L8 15 L6.3 9.7 L1 8 L6.3 6.3 Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <span
                key={angle}
                className="fw-particle absolute -left-1 -top-1 h-2 w-2 rounded-full"
                style={
                  {
                    '--tx': `${tx.toFixed(1)}px`,
                    '--ty': `${(ty + 22).toFixed(1)}px`,
                    animationDelay: `${burst.delay + (idx % 2) * 30}ms`,
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}`,
                  } as CSSProperties
                }
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
