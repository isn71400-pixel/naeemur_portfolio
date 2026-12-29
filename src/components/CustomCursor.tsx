import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'link' | 'button' | 'project' | 'photo' | 'text';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canUseCursor =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(min-width: 1024px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCursor) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = 'default';
    let labelText = '';
    let rafId = 0;

    const getModeForTarget = (target: HTMLElement | null): { mode: CursorMode; label: string } => {
      if (!target) return { mode: 'default', label: '' };

      const customEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (customEl) {
        const cursorType = customEl.getAttribute('data-cursor') as CursorMode | null;
        const customLabel = customEl.getAttribute('data-cursor-label') || '';
        if (cursorType === 'project') return { mode: 'project', label: customLabel || 'View' };
        if (cursorType === 'photo') return { mode: 'photo', label: customLabel || 'Open' };
        if (cursorType === 'button') return { mode: 'button', label: '' };
        if (cursorType === 'link') return { mode: 'link', label: '' };
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        return { mode: 'text', label: '' };
      }
      if (target.closest('button, [role="button"]')) {
        return { mode: 'button', label: '' };
      }
      if (target.closest('a')) {
        return { mode: 'link', label: '' };
      }
      return { mode: 'default', label: '' };
    };

    const renderFrame = () => {
      // Dot tracks rapidly with crisp micro-damping; ring glides smoothly behind
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      const dotEl = dotRef.current;
      const ringEl = ringRef.current;
      const labelEl = labelRef.current;

      if (dotEl) {
        const dotHidden = !visible || mode === 'project' || mode === 'photo' || mode === 'text';
        const dotScale = pressed ? 0.7 : mode === 'button' ? 0.8 : 1;
        dotEl.style.transform = `translate3d(${dotX - 3}px, ${dotY - 3}px, 0) scale(${dotScale})`;
        dotEl.style.opacity = dotHidden ? '0' : '0.9';
      }

      if (ringEl) {
        let size = 32;
        let bg = 'transparent';
        let border = '1px solid rgba(37, 99, 235, 0.45)';
        let opacity = visible ? '1' : '0';

        if (mode === 'link') {
          size = 42;
          bg = 'rgba(37, 99, 235, 0.06)';
          border = '1px solid rgba(37, 99, 235, 0.75)';
        } else if (mode === 'button') {
          size = 48;
          bg = 'rgba(17, 24, 39, 0.06)';
          border = '1px solid rgba(17, 24, 39, 0.55)';
        } else if (mode === 'project' || mode === 'photo') {
          size = 64;
          bg = mode === 'project' ? 'rgba(17, 24, 39, 0.88)' : 'rgba(13, 148, 136, 0.9)';
          border = '1px solid rgba(255, 255, 255, 0.25)';
        } else if (mode === 'text') {
          size = 20;
          border = '1px solid rgba(100, 116, 139, 0.35)';
          opacity = visible ? '0.45' : '0';
        }

        const pressScale = pressed ? 0.9 : 1;
        ringEl.style.width = `${size}px`;
        ringEl.style.height = `${size}px`;
        ringEl.style.backgroundColor = bg;
        ringEl.style.border = border;
        ringEl.style.opacity = opacity;
        ringEl.style.transform = `translate3d(${ringX - size / 2}px, ${ringY - size / 2}px, 0) scale(${pressScale})`;
      }

      if (labelEl) {
        const showLabel = visible && (mode === 'project' || mode === 'photo') && labelText;
        labelEl.textContent = labelText;
        labelEl.style.opacity = showLabel ? '1' : '0';
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      targetX = event.clientX;
      targetY = event.clientY;
      visible = true;
      const result = getModeForTarget(event.target as HTMLElement | null);
      mode = result.mode;
      labelText = result.label;
    };

    const handlePointerDown = () => {
      pressed = true;
    };

    const handlePointerUp = () => {
      pressed = false;
    };

    const handleMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle outer follower circle with contextual hover states */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full pointer-events-none will-change-transform transition-[width,height,background-color,border-color,opacity] duration-150 ease-out"
        style={{ width: 32, height: 32, opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] tracking-wide text-white transition-opacity duration-150 select-none"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Crisp central cursor dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[91] w-1.5 h-1.5 rounded-full bg-[#111827] pointer-events-none will-change-transform transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </>
  );
}
