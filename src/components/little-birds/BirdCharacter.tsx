import type { BirdId, BirdState, Facing } from './types';

interface BirdCharacterProps {
  id: BirdId;
  state: BirdState;
  facing: Facing;
  tiltDeg?: number;
  className?: string;
}

/**
 * Two original lightweight vector bird characters:
 * - Bird A ("Pip"): slightly smaller, energetic & curious, accent-blue with a tiny crest.
 * - Bird B ("Tuli"): slightly rounder & calmer, warm teal with a soft coral beak.
 *
 * All motion (wingbeat, head tilt, tail wag, leg tuck) runs purely via CSS
 * transforms keyed to data-state, keeping React renders near zero.
 */
export function BirdCharacter({
  id,
  state,
  facing,
  tiltDeg = 0,
  className = '',
}: BirdCharacterProps) {
  const isA = id === 'a';

  return (
    <div
      className={`lb-character ${className}`}
      data-bird={id}
      data-state={state}
      data-facing={facing}
      style={{
        transform: `scaleX(${facing === 'left' ? -1 : 1}) rotate(${tiltDeg}deg)`,
      }}
      aria-hidden="true"
    >
      {isA ? (
        /* Bird A — Pip: nimble explorer (faces right by default; feet anchor at bottom-center x:32, y:50) */
        <svg viewBox="0 0 64 52" className="w-[46px] h-[38px] overflow-visible" fill="none">
          {/* Tiny joyful sparkle when celebrating or interacting */}
          <g className="lb-spark">
            <path
              d="M44 6 L45.3 9.2 L48.5 10.5 L45.3 11.8 L44 15 L42.7 11.8 L39.5 10.5 L42.7 9.2 Z"
              fill="#F59E0B"
            />
          </g>

          {/* Tail */}
          <g className="lb-tail">
            <path
              d="M19 32 L5 26 L9 35 L21 36 Z"
              fill="var(--accent-color, #2563EB)"
              opacity="0.92"
            />
          </g>

          {/* Legs (tucked smoothly in flight) */}
          <g className="lb-legs">
            <path
              d="M28 40 L27 48 M27 48 L31 48 M34 40 L35 48 M35 48 L39 48"
              stroke="#475569"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>

          {/* Body */}
          <g className="lb-body">
            <ellipse cx="31" cy="32" rx="13.5" ry="9.5" fill="var(--accent-color, #2563EB)" />
            <path
              d="M21 34.5 C25 40.5 36 40.5 41.5 33.5 C37 36.5 27.5 36.5 21 34.5 Z"
              fill="#FFFFFF"
              opacity="0.34"
            />

            {/* Head */}
            <g className="lb-head">
              <circle cx="43" cy="23.5" r="8.2" fill="var(--accent-color, #2563EB)" />
              {/* Playful little crest */}
              <path
                d="M39 16.5 L36.5 11.5 L41.5 15"
                stroke="var(--accent-color, #2563EB)"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Cheek blush */}
              <ellipse cx="44.8" cy="26.2" rx="2.1" ry="1.1" fill="#FDE68A" opacity="0.65" />
              {/* Beak */}
              <path d="M50.2 21.8 L57.8 23.8 L50.2 26 Z" fill="#F59E0B" />
              {/* Eye */}
              <circle cx="45.6" cy="22.4" r="1.65" fill="#0F172A" />
              <circle cx="46.15" cy="21.9" r="0.55" fill="#FFFFFF" />
            </g>

            {/* Articulated Wing */}
            <g className="lb-wing">
              <path
                d="M23 29.5 C20.5 19.5 30.5 16 37 25.5 C33 32 26.5 33 23 29.5 Z"
                fill="var(--accent-hover, #1D4ED8)"
              />
              <path
                d="M25.5 28.5 C26.5 23.5 30 22.5 33.5 26.5"
                stroke="#FFFFFF"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity="0.48"
              />
            </g>
          </g>
        </svg>
      ) : (
        /* Bird B — Tuli: calmer rounder companion (faces right by default; flipped left when greeting Pip) */
        <svg viewBox="0 0 68 56" className="w-[50px] h-[41px] overflow-visible" fill="none">
          {/* Tiny floating sparkle on celebrate / greet */}
          <g className="lb-spark">
            <path
              d="M46 6 L47.2 9 L50.2 10.2 L47.2 11.4 L46 14.4 L44.8 11.4 L41.8 10.2 L44.8 9 Z"
              fill="#38BDF8"
            />
          </g>

          {/* Tail */}
          <g className="lb-tail">
            <path d="M20 34 L5 29 L9 38 L22 39 Z" fill="#0F766E" opacity="0.92" />
          </g>

          {/* Legs */}
          <g className="lb-legs">
            <path
              d="M30 43 L29 51 M29 51 L33 51 M36 43 L37 51 M37 51 L41 51"
              stroke="#475569"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>

          {/* Body */}
          <g className="lb-body">
            <ellipse cx="33" cy="34" rx="15" ry="10.8" fill="#0D9488" />
            <path
              d="M21 36.5 C25.5 43.5 39 43.5 45 36 C39.5 39.2 28.5 39.2 21 36.5 Z"
              fill="#CCFBF1"
              opacity="0.45"
            />

            {/* Head */}
            <g className="lb-head">
              <circle cx="45.5" cy="24.5" r="9" fill="#0D9488" />
              {/* Soft round tuft */}
              <circle cx="41.5" cy="16.4" r="2.2" fill="#0F766E" />
              {/* Rosy cheek */}
              <ellipse cx="47.2" cy="27.4" rx="2.3" ry="1.2" fill="#FDA4AF" opacity="0.65" />
              {/* Beak */}
              <path d="M53.5 22.8 L61.2 24.8 L53.5 27 Z" fill="#FB923C" />
              {/* Eye */}
              <circle cx="48.2" cy="23.4" r="1.75" fill="#0F172A" />
              <circle cx="48.8" cy="22.85" r="0.6" fill="#FFFFFF" />
            </g>

            {/* Articulated Wing */}
            <g className="lb-wing">
              <path
                d="M24 31 C21.5 20.5 32.5 17 39.5 27 C34.5 34 27.5 35 24 31 Z"
                fill="#0F766E"
              />
              <path
                d="M27 30 C28.2 24.5 32 23.5 35.8 27.5"
                stroke="#CCFBF1"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
