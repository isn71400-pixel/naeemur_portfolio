import { RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { useLittleBirds } from './little-birds/LittleBirdsContext';

/**
 * Personal handwritten-style signature in the About Me section featuring the
 * intentionally tilted capital "N" that acts as a real perch for Pip and Tuli.
 * Supports an optional real signature image via SITE_CONFIG if ever provided.
 */
export function BirdsAndSignature() {
  const {
    registerSignatureAnchor,
    signatureCelebrating,
    signaturePerchDip,
    requestSignatureReplay,
  } = useLittleBirds();

  const fullName = SITE_CONFIG.fullName;
  const firstLetter = fullName.charAt(0);
  const restOfName = fullName.slice(1);

  return (
    <div
      id="about-signature"
      className="birds-signature-stage relative mt-10 pt-14 border-t border-[#E2E8F0] select-none"
      data-celebrating={signatureCelebrating ? 'true' : 'false'}
    >
      {/* Handwritten-style Personal Signature with tilted perch "N" */}
      <div className="space-y-2">
        <div
          className="relative inline-flex items-baseline text-[clamp(2.25rem,3.8vw,2.9rem)] font-bold leading-none text-[#111827] tracking-[-0.01em]"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          <span
            ref={registerSignatureAnchor}
            id="about-signature-anchor"
            data-perch-dip={signaturePerchDip ? 'true' : 'false'}
            className="lb-signature-n inline-block origin-bottom-left mr-[1px]"
          >
            {firstLetter}
          </span>
          <span>{restOfName}</span>
        </div>

        {/* Animated underline flourish */}
        <svg
          viewBox="0 0 280 18"
          className="block h-4 w-56 sm:w-64 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 11 C72 3 176 4 274 9"
            stroke="var(--accent-color, #2563EB)"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="signature-stroke"
          />
          <circle cx="276" cy="9" r="2.2" fill="#0D9488" />
        </svg>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5">
          <p className="font-mono text-[11px] text-[#64748B]">
            Stylized typographic signature · Sylhet, Bangladesh
          </p>
          <button
            type="button"
            onClick={requestSignatureReplay}
            data-cursor="button"
            aria-label="Replay the two little birds landing on the signature"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-color)] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Replay birds
          </button>
        </div>
      </div>
    </div>
  );
}
