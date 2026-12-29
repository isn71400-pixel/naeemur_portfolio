import { useEffect, useRef, useState } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
import { ACCENT_OPTIONS, useTheme } from '../context/ThemeContext';

export function ThemeSwitcher() {
  const { appearance, accent, accentDef, toggleAppearance, setAccent } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isDark = appearance === 'dark';

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1.5 shrink-0">
      {/* Light / Dark Mode Toggle */}
      <button
        type="button"
        onClick={toggleAppearance}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="theme-ctrl-btn inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all duration-200 cursor-pointer"
      >
        {isDark ? (
          <Sun className="h-4 w-4 transition-transform duration-300 rotate-0" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 transition-transform duration-300 rotate-0" aria-hidden="true" />
        )}
      </button>

      {/* Accent Colour Selector Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Change accent colour (current: ${accentDef.label})`}
        aria-expanded={open}
        aria-haspopup="true"
        title="Accent colour"
        className="theme-ctrl-btn inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-[#111827] hover:border-[var(--accent-color)] transition-all duration-200 cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-full border border-black/15 shadow-inner transition-colors duration-200"
          style={{ backgroundColor: isDark ? accentDef.darkColor : accentDef.color }}
        />
        <Palette className="h-3.5 w-3.5 opacity-75 hidden sm:block" aria-hidden="true" />
      </button>

      {/* Popover Accent Swatch Grid */}
      {open && (
        <div
          role="dialog"
          aria-label="Theme accent colour options"
          className="theme-popover animate-modal-in absolute right-0 top-[calc(100%+10px)] z-50 w-56 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.28)]"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
              Accent Colour
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {ACCENT_OPTIONS.map((opt) => {
              const selected = opt.key === accent;
              const swatchColor = isDark ? opt.darkColor : opt.color;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setAccent(opt.key)}
                  aria-pressed={selected}
                  className={`flex items-center gap-2 rounded-lg border px-2 py-2 text-left text-xs font-medium transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[#111827]'
                      : 'border-transparent hover:bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  <span
                    className="relative flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-black/15"
                    style={{ backgroundColor: swatchColor }}
                    aria-hidden="true"
                  >
                    {selected && (
                      <Check
                        className="h-2.5 w-2.5"
                        style={{ color: isDark ? '#0B1120' : '#FFFFFF' }}
                        strokeWidth={3}
                      />
                    )}
                  </span>
                  <span className="truncate leading-none">{opt.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between">
            <span className="text-[11px] text-[#64748B]">Appearance</span>
            <button
              type="button"
              onClick={toggleAppearance}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] font-medium text-[var(--accent-color)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
              {isDark ? 'Use Light' : 'Use Dark'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
