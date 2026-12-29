import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/portfolioData';

export function PageLoader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const exitTimer = window.setTimeout(() => {
      setPhase('leaving');
    }, 680);

    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1100);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8FAFC] transition-opacity duration-400 ease-out pointer-events-none ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <span
          className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          {SITE_CONFIG.brand}
        </span>
        <div className="w-36 h-[2px] bg-[#E2E8F0] overflow-hidden rounded-full">
          <div className="w-full h-full bg-[#2563EB] animate-loader-bar" />
        </div>
        <span className="font-mono text-[11px] text-[#64748B] tracking-wide">
          Computer Science · Design · Web
        </span>
      </div>
    </div>
  );
}
