import type { CSSProperties } from 'react';
import { useLittleBirds } from './LittleBirdsContext';
import type { HelperClusterId, HelperItemSpec } from './types';

export const HELPER_CLUSTERS: Record<HelperClusterId, HelperItemSpec[]> = {
  skills: [
    {
      id: 'sk-star',
      kind: 'star',
      color: '#F59E0B',
      scatterX: -36,
      scatterY: -22,
      scatterRot: -34,
      size: 16,
    },
    {
      id: 'sk-paper',
      kind: 'paper',
      color: '#2563EB',
      scatterX: 16,
      scatterY: -30,
      scatterRot: 28,
      size: 16,
    },
    {
      id: 'sk-diamond',
      kind: 'diamond',
      color: '#0D9488',
      scatterX: 48,
      scatterY: -14,
      scatterRot: -42,
      size: 14,
    },
  ],
  projects: [
    {
      id: 'pr-spark',
      kind: 'spark',
      color: '#0D9488',
      scatterX: -44,
      scatterY: -18,
      scatterRot: 36,
      size: 16,
    },
    {
      id: 'pr-dot',
      kind: 'dot',
      color: '#818CF8',
      scatterX: -6,
      scatterY: -28,
      scatterRot: -22,
      size: 14,
    },
    {
      id: 'pr-star',
      kind: 'star',
      color: '#F59E0B',
      scatterX: 38,
      scatterY: -24,
      scatterRot: 48,
      size: 16,
    },
  ],
};

function HelperGlyph({ item }: { item: HelperItemSpec }) {
  if (item.kind === 'star') {
    return (
      <svg viewBox="0 0 20 20" width={item.size} height={item.size} fill="none">
        <path
          d="M10 1.5 L12.2 7.8 L18.5 10 L12.2 12.2 L10 18.5 L7.8 12.2 L1.5 10 L7.8 7.8 Z"
          fill={item.color}
        />
      </svg>
    );
  }
  if (item.kind === 'spark') {
    return (
      <svg viewBox="0 0 20 20" width={item.size} height={item.size} fill="none">
        <path
          d="M10 2 L11.4 8.6 L18 10 L11.4 11.4 L10 18 L8.6 11.4 L2 10 L8.6 8.6 Z"
          fill={item.color}
        />
        <circle cx="15.5" cy="4.5" r="1.5" fill={item.color} opacity="0.6" />
      </svg>
    );
  }
  if (item.kind === 'paper') {
    return (
      <svg viewBox="0 0 20 20" width={item.size} height={item.size} fill="none">
        <rect
          x="3"
          y="3"
          width="14"
          height="14"
          rx="3"
          fill={item.color}
          opacity="0.88"
        />
        <path d="M6.5 8 H13.5 M6.5 11.5 H11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (item.kind === 'diamond') {
    return (
      <svg viewBox="0 0 20 20" width={item.size} height={item.size} fill="none">
        <rect
          x="10"
          y="2"
          width="11.3"
          height="11.3"
          rx="2"
          transform="rotate(45 10 2)"
          fill={item.color}
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width={item.size} height={item.size} fill="none">
      <circle cx="10" cy="10" r="6" fill={item.color} />
      <circle cx="8" cy="8" r="1.8" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}

/**
 * Isolated decorative tray holding 3 tiny loose objects that the two little
 * birds visit and smoothly nudge into a neat aligned row. Strictly decorative:
 * aria-hidden, pointer-events-none, never touches real UI content.
 */
export function HelperPropsTray({ cluster }: { cluster: HelperClusterId }) {
  const { registerClusterContainer, registerHelperNode, tidiedItems } = useLittleBirds();
  const items = HELPER_CLUSTERS[cluster];

  return (
    <div
      ref={(el) => registerClusterContainer(cluster, el)}
      aria-hidden="true"
      className="lb-helper-tray pointer-events-none relative inline-flex items-center gap-3 self-center sm:self-auto mx-9 sm:mx-12 lg:mx-0 rounded-full border border-dashed border-[#CBD5E1] px-3.5 py-2 select-none"
    >
      {/* Subtle home guide dots showing where the birds neatly line them up */}
      {items.map((item) => {
        const isTidied = Boolean(tidiedItems[item.id]);
        const style: CSSProperties = {
          transform: isTidied
            ? 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)'
            : `translate3d(${item.scatterX}px, ${item.scatterY}px, 0) rotate(${item.scatterRot}deg) scale(0.95)`,
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        };
        return (
          <span
            key={item.id}
            ref={(el) => registerHelperNode(cluster, item.id, el)}
            data-tidied={isTidied ? 'true' : 'false'}
            className="lb-helper-item relative inline-flex items-center justify-center w-5 h-5"
          >
            <span className="h-1 w-1 rounded-full bg-[#CBD5E1] absolute" />
            <span className="relative inline-flex items-center justify-center" style={style}>
              <HelperGlyph item={item} />
            </span>
          </span>
        );
      })}
    </div>
  );
}
