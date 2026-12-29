import type { AnimalStickerSpec } from '../data/animalStickers';

interface AnimalStickerArtProps {
  sticker: AnimalStickerSpec;
  displayText: string;
}

/**
 * Compact crisp die-cut SVG silhouettes for all 28 animals & cartoon characters.
 * Each outer shape literally forms the sticker contour with a thick paper border.
 */
function renderSilhouette(s: AnimalStickerSpec) {
  const b = s.border;
  const f = s.bg;
  const a = s.accent;
  const stroke = 6;

  switch (s.animal) {
    case 'cat':
      return (
        <>
          <path d="M18 32 L14 8 L38 22 C44 20 56 20 62 22 L86 8 L82 32 C92 42 94 60 88 72 C80 86 20 86 12 72 C6 60 8 42 18 32 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M22 28 L20 15 L33 24 Z" fill={a} />
          <path d="M78 28 L80 15 L67 24 Z" fill={a} />
          <circle cx="34" cy="36" r="2.8" fill="#111827" />
          <circle cx="66" cy="36" r="2.8" fill="#111827" />
          <path d="M46 40 L54 40 L50 44 Z" fill="#111827" />
        </>
      );
    case 'dog':
      return (
        <>
          <path d="M18 28 C4 28 2 52 12 62 C18 68 20 76 34 78 L66 78 C80 76 82 68 88 62 C98 52 96 28 82 28 C78 16 64 12 50 12 C36 12 22 16 18 28 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <ellipse cx="14" cy="46" rx="8" ry="16" fill={a} opacity="0.85" />
          <ellipse cx="86" cy="46" rx="8" ry="16" fill={a} opacity="0.85" />
          <circle cx="37" cy="31" r="2.8" fill="#111827" />
          <circle cx="63" cy="31" r="2.8" fill="#111827" />
          <ellipse cx="50" cy="37" rx="4.5" ry="3" fill="#111827" />
        </>
      );
    case 'frog':
      return (
        <>
          <path d="M26 24 C20 6 42 6 42 22 L58 22 C58 6 80 6 74 24 C92 32 96 54 88 68 C78 82 22 82 12 68 C4 54 8 32 26 24 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="31" cy="21" r="6" fill="#FFFFFF" />
          <circle cx="69" cy="21" r="6" fill="#FFFFFF" />
          <circle cx="31" cy="21" r="2.8" fill="#111827" />
          <circle cx="69" cy="21" r="2.8" fill="#111827" />
          <circle cx="23" cy="54" r="5" fill="#F472B6" opacity="0.55" />
          <circle cx="77" cy="54" r="5" fill="#F472B6" opacity="0.55" />
        </>
      );
    case 'duck':
      return (
        <>
          <path d="M36 16 C56 12 68 24 68 36 C86 38 94 50 88 66 C80 80 20 82 12 66 C4 52 14 34 26 32 C24 22 28 18 36 16 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M10 34 L26 29 L24 41 Z" fill={a} stroke="#111827" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="42" cy="28" r="2.8" fill="#111827" />
          <circle cx="52" cy="28" r="2.8" fill="#111827" />
        </>
      );
    case 'dolphin':
      return (
        <>
          <path d="M10 50 C14 26 38 14 58 18 L66 6 L72 22 C86 28 94 40 94 50 L100 58 L86 60 C78 72 26 74 14 60 C8 56 6 53 10 50 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="28" cy="39" r="2.5" fill="#082F49" />
          <path d="M18 46 Q25 50 32 46" stroke="#082F49" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
    case 'penguin':
      return (
        <>
          <path d="M50 8 C70 8 82 28 84 54 C94 64 90 76 76 78 L72 88 L28 88 L24 78 C10 76 6 64 16 54 C18 28 30 8 50 8 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <ellipse cx="50" cy="56" rx="28" ry="26" fill="#FFFFFF" opacity="0.16" />
          <circle cx="38" cy="25" r="3" fill="#FFFFFF" />
          <circle cx="62" cy="25" r="3" fill="#FFFFFF" />
          <circle cx="38" cy="25" r="1.4" fill="#111827" />
          <circle cx="62" cy="25" r="1.4" fill="#111827" />
          <path d="M44 29 L56 29 L50 35 Z" fill={a} />
        </>
      );
    case 'octopus':
      return (
        <>
          <path d="M50 8 C74 8 84 26 84 46 C84 56 96 62 90 72 C84 78 76 70 72 68 C74 82 64 88 58 76 C56 84 44 84 42 76 C36 88 26 82 28 68 C24 70 16 78 10 72 C4 62 16 56 16 46 C16 26 26 8 50 8 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="36" cy="28" r="3" fill="#1E1B4B" />
          <circle cx="64" cy="28" r="3" fill="#1E1B4B" />
          <circle cx="27" cy="34" r="3.5" fill="#F472B6" opacity="0.5" />
          <circle cx="73" cy="34" r="3.5" fill="#F472B6" opacity="0.5" />
        </>
      );
    case 'dinosaur':
      return (
        <>
          <path d="M18 32 L24 14 L36 22 L46 10 L56 22 L68 14 L74 28 C88 32 96 46 92 64 C84 78 20 80 12 64 C6 54 10 40 18 32 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="36" cy="31" r="2.7" fill="#064E3B" />
          <circle cx="64" cy="31" r="2.7" fill="#064E3B" />
        </>
      );
    case 'whale':
      return (
        <>
          <path d="M10 42 C10 20 34 14 60 18 C78 20 86 30 88 42 L98 28 L94 50 C88 68 62 74 36 72 C16 70 10 56 10 42 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M44 14 Q40 2 32 6 M44 14 Q48 2 56 6" stroke={a} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="36" r="2.7" fill="#FFFFFF" />
        </>
      );
    case 'rabbit':
      return (
        <>
          <path d="M30 42 C24 6 42 4 44 34 L56 34 C58 4 76 6 70 42 C86 48 90 68 82 82 C72 94 28 94 18 82 C10 68 14 48 30 42 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <ellipse cx="36" cy="23" rx="4" ry="12" fill={a} opacity="0.7" />
          <ellipse cx="64" cy="23" rx="4" ry="12" fill={a} opacity="0.7" />
          <circle cx="37" cy="50" r="2.6" fill="#831843" />
          <circle cx="63" cy="50" r="2.6" fill="#831843" />
        </>
      );
    case 'turtle':
      return (
        <>
          <path d="M22 38 C10 38 6 26 16 20 C24 16 32 24 34 26 C44 14 68 14 82 28 C94 34 96 52 86 64 C74 76 28 76 18 62 C12 52 14 44 22 38 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="20" cy="29" r="2.4" fill="#042F2E" />
          <path d="M38 30 C48 22 64 22 74 30" stroke={a} strokeWidth="2.5" strokeLinecap="round" opacity="0.65" fill="none" />
        </>
      );
    case 'crocodile':
      return (
        <>
          <path d="M6 40 C8 24 22 18 36 22 L46 10 L56 22 L66 12 L76 24 C90 26 96 36 94 48 C92 60 76 66 50 66 C20 66 6 56 6 40 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="26" cy="28" r="2.8" fill="#052E16" />
          <circle cx="42" cy="28" r="2.8" fill="#052E16" />
        </>
      );
    case 'fox':
      return (
        <>
          <path d="M18 36 L12 8 L40 24 C46 22 54 22 60 24 L88 8 L82 36 C92 48 86 68 50 84 C14 68 8 48 18 36 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M22 32 L19 18 L34 26 Z" fill="#1C1917" opacity="0.7" />
          <path d="M78 32 L81 18 L66 26 Z" fill="#1C1917" opacity="0.7" />
          <circle cx="36" cy="39" r="2.6" fill="#1C1917" />
          <circle cx="64" cy="39" r="2.6" fill="#1C1917" />
          <circle cx="50" cy="76" r="3.2" fill="#1C1917" />
        </>
      );
    case 'bear':
      return (
        <>
          <path d="M24 26 C10 18 14 4 32 10 C38 12 40 16 42 18 L58 18 C60 16 62 12 68 10 C86 4 90 18 76 26 C92 38 92 64 78 76 C66 86 34 86 22 76 C8 64 8 38 24 26 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="24" cy="18" r="5" fill={a} opacity="0.75" />
          <circle cx="76" cy="18" r="5" fill={a} opacity="0.75" />
          <circle cx="37" cy="32" r="2.8" fill="#FFFBEB" />
          <circle cx="63" cy="32" r="2.8" fill="#FFFBEB" />
        </>
      );
    case 'owl':
      return (
        <>
          <path d="M22 20 L16 8 L38 18 L62 18 L84 8 L78 20 C90 36 90 66 76 80 C62 88 38 88 24 80 C10 66 10 36 22 20 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="36" cy="30" r="8.5" fill="#FFFFFF" />
          <circle cx="64" cy="30" r="8.5" fill="#FFFFFF" />
          <circle cx="36" cy="30" r="3.8" fill="#111827" />
          <circle cx="64" cy="30" r="3.8" fill="#111827" />
          <path d="M46 34 L54 34 L50 40 Z" fill={a} />
        </>
      );
    case 'shark':
      return (
        <>
          <path d="M12 44 C14 26 32 18 52 18 L60 4 L68 20 C84 26 92 38 92 48 L98 58 L84 58 C74 70 24 72 14 58 C8 54 10 48 12 44 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="28" cy="35" r="2.6" fill="#FFFFFF" />
          <path d="M16 44 L22 48 L28 44" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'crab':
      return (
        <>
          <path d="M18 34 C4 26 6 10 22 14 C24 22 20 26 24 28 C34 22 66 22 76 28 C80 26 76 22 78 14 C94 10 96 26 82 34 C94 46 92 64 78 72 C62 80 38 80 22 72 C8 64 6 46 18 34 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="36" cy="24" r="3" fill="#FFFFFF" />
          <circle cx="64" cy="24" r="3" fill="#FFFFFF" />
          <circle cx="36" cy="24" r="1.4" fill="#111827" />
          <circle cx="64" cy="24" r="1.4" fill="#111827" />
        </>
      );
    case 'snail':
      return (
        <>
          <path d="M12 62 C12 48 20 42 24 38 L22 22 L30 28 L34 20 L38 30 C46 14 78 12 88 34 C96 52 88 68 70 72 L24 72 C14 72 12 68 12 62 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="24" cy="26" r="2.2" fill="#111827" />
          <circle cx="33" cy="24" r="2.2" fill="#111827" />
          <path d="M62 28 C76 28 78 48 64 48 C54 48 54 36 62 36" stroke={a} strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.8" />
        </>
      );
    case 'parrot':
      return (
        <>
          <path d="M36 10 C60 8 80 24 82 48 L88 76 L64 82 L54 78 C24 80 12 62 16 40 C16 26 24 14 36 10 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M14 32 C6 34 6 48 18 46 Z" fill={a} stroke="#111827" strokeWidth="1.5" />
          <circle cx="36" cy="26" r="3" fill="#111827" />
        </>
      );
    case 'jellyfish':
      return (
        <>
          <path d="M16 48 C14 14 86 14 84 48 C84 56 76 58 74 62 L76 80 C70 86 64 76 62 66 L58 84 C52 88 48 80 48 66 L42 82 C36 86 32 76 34 66 L24 78 C18 76 18 60 16 48 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="38" cy="30" r="2.8" fill="#FFFFFF" />
          <circle cx="62" cy="30" r="2.8" fill="#FFFFFF" />
        </>
      );
    case 'koala':
      return (
        <>
          <path d="M22 30 C4 26 6 6 28 14 C36 16 38 20 40 22 L60 22 C62 20 64 16 72 14 C94 6 96 26 78 30 C90 44 88 66 72 74 C56 80 44 80 28 74 C12 66 10 44 22 30 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="37" cy="33" r="2.6" fill="#0F172A" />
          <circle cx="63" cy="33" r="2.6" fill="#0F172A" />
          <ellipse cx="50" cy="38" rx="4.5" ry="5.5" fill="#0F172A" />
        </>
      );
    case 'panda':
      return (
        <>
          <path d="M24 28 C8 20 12 4 30 10 C38 14 40 18 42 20 L58 20 C60 18 62 14 70 10 C88 4 92 20 76 28 C90 40 90 66 74 76 C58 84 42 84 26 76 C10 66 10 40 24 28 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="24" cy="18" r="8" fill="#111827" />
          <circle cx="76" cy="18" r="8" fill="#111827" />
          <ellipse cx="36" cy="32" rx="6" ry="5" fill="#111827" transform="rotate(-12 36 32)" />
          <ellipse cx="64" cy="32" rx="6" ry="5" fill="#111827" transform="rotate(12 64 32)" />
          <circle cx="36" cy="32" r="2" fill="#FFFFFF" />
          <circle cx="64" cy="32" r="2" fill="#FFFFFF" />
        </>
      );
    case 'bee':
      return (
        <>
          <path d="M36 22 C28 4 48 2 48 20 L52 20 C52 2 72 4 64 22 C86 26 94 42 88 58 C80 74 20 74 12 58 C6 42 14 26 36 22 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <ellipse cx="38" cy="14" rx="7" ry="10" fill="#FFFFFF" opacity="0.72" />
          <ellipse cx="62" cy="14" rx="7" ry="10" fill="#FFFFFF" opacity="0.72" />
          <path d="M22 64 C32 68 68 68 78 64" stroke="#111827" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.65" />
          <circle cx="34" cy="31" r="2.6" fill="#111827" />
          <circle cx="66" cy="31" r="2.6" fill="#111827" />
        </>
      );
    case 'star-char':
      return (
        <>
          <polygon
            points="50,6 63,32 92,35 70,55 77,84 50,69 23,84 30,55 8,35 37,32"
            fill={f}
            stroke={b}
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
          <circle cx="40" cy="39" r="2.8" fill="#111827" />
          <circle cx="60" cy="39" r="2.8" fill="#111827" />
          <circle cx="33" cy="44" r="2.6" fill={a} opacity="0.75" />
          <circle cx="67" cy="44" r="2.6" fill={a} opacity="0.75" />
        </>
      );
    case 'cloud-char':
      return (
        <>
          <path d="M26 68 C10 68 6 44 22 40 C22 20 48 12 60 26 C78 18 96 34 86 52 C92 62 84 68 74 68 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <circle cx="38" cy="33" r="2.6" fill="#0C4A6E" />
          <circle cx="60" cy="33" r="2.6" fill="#0C4A6E" />
        </>
      );
    case 'planet':
      return (
        <>
          <ellipse cx="50" cy="44" rx="46" ry="15" transform="rotate(-14 50 44)" fill="none" stroke={b} strokeWidth="9" />
          <circle cx="50" cy="42" r="30" fill={f} stroke={b} strokeWidth={stroke} />
          <ellipse cx="50" cy="44" rx="44" ry="13" transform="rotate(-14 50 44)" fill="none" stroke={a} strokeWidth="4.5" strokeDasharray="110 180" />
          <circle cx="38" cy="28" r="2.8" fill="#FFFFFF" />
          <circle cx="62" cy="28" r="2.8" fill="#FFFFFF" />
        </>
      );
    case 'alien':
    default:
      return (
        <>
          <path d="M50 18 C78 18 88 38 82 62 C76 80 62 90 50 90 C38 90 24 80 18 62 C12 38 22 18 50 18 Z" fill={f} stroke={b} strokeWidth={stroke} strokeLinejoin="round" />
          <path d="M38 19 L30 6 M62 19 L70 6" stroke={b} strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="6" r="4.5" fill={f} stroke={b} strokeWidth="2.5" />
          <circle cx="70" cy="6" r="4.5" fill={f} stroke={b} strokeWidth="2.5" />
          <ellipse cx="36" cy="36" rx="5.5" ry="7.5" fill="#102008" transform="rotate(-16 36 36)" />
          <ellipse cx="64" cy="36" rx="5.5" ry="7.5" fill="#102008" transform="rotate(16 64 36)" />
          <circle cx="34.5" cy="33.5" r="1.6" fill="#FFFFFF" />
          <circle cx="62.5" cy="33.5" r="1.6" fill="#FFFFFF" />
        </>
      );
  }
}

export function AnimalStickerArt({ sticker, displayText }: AnimalStickerArtProps) {
  return (
    <div
      className="relative flex items-center justify-center drop-shadow-[0_4px_0_rgba(0,0,0,0.34)]"
      style={{ width: sticker.w, height: sticker.h }}
    >
      <svg
        viewBox="0 0 100 94"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {renderSilhouette(sticker)}
      </svg>

      {/* Readable compact message nested neatly inside the animal body */}
      <span
        className="relative z-10 max-w-[82%] px-1 pt-4 text-center text-[8.8px] font-extrabold leading-[1.08] tracking-[-0.015em]"
        style={{
          color: sticker.fg,
          fontFamily: "'Bricolage Grotesque', 'Manrope', sans-serif",
        }}
      >
        {displayText}
        <span aria-hidden="true" className="ml-0.5 text-[8px]">
          {sticker.emoji}
        </span>
      </span>
    </div>
  );
}
