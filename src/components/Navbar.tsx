import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, PRIMARY_NAV_IDS, SITE_CONFIG } from '../data/portfolioData';
import { ThemeSwitcher } from './ThemeSwitcher';
import { PixelRunModal } from './PixelRunModal';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const primaryLinks = PRIMARY_NAV_IDS.map((id) =>
    NAV_SECTIONS.find((section) => section.id === id)!
  );

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        setScrolled(y > 24);
        setScrollProgress(Math.min(Math.max(y / maxScroll, 0), 1));
        ticking = false;
      });
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_6px_24px_-18px_rgba(17,24,39,0.18)]'
            : 'bg-[#F8FAFC]/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Zone 1: Custom N Monogram + Single-line Brand Wordmark */}
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 font-bold text-lg tracking-tight text-[#111827] hover:text-[var(--accent-color)] transition-colors duration-200 whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            <BrandMark
              size={30}
              className="transition-transform duration-200 group-hover:scale-105"
            />
            <span>{SITE_CONFIG.brand}</span>
          </a>

          {/* Zone 2: Concise single-line navigation links with animated underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {primaryLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`nav-underline py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--accent-color)]'
                      : 'text-[#64748B] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Mini-game capsule + Theme Switcher + Contact + Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Capsule 3D Game Control */}
            <div className="relative group shrink-0">
              <button
                type="button"
                onClick={() => setGameOpen(true)}
                aria-label="Play Naeem's Pixel Run — 3D endless runner game"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#0F172A] px-2.5 sm:px-3.5 text-[10.5px] font-mono font-bold tracking-[0.06em] text-white shadow-sm hover:border-[#38FADB] hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                  <span className="h-[4px] w-[4px] rounded-[1px] bg-[#38FADB]" />
                  <span className="h-[4px] w-[4px] rounded-[1px] bg-[#38BDF8]" />
                  <span className="h-[4px] w-[4px] rounded-[1px] bg-[#F472B6]" />
                  <span className="h-[4px] w-[4px] rounded-[1px] bg-[#FDE047]" />
                </span>
                <span className="hidden sm:inline">PLAY GAME</span>
              </button>
              <span
                role="tooltip"
                className="pointer-events-none hidden sm:block absolute left-1/2 top-[calc(100%+8px)] -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] text-white opacity-0 shadow-lg transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1 z-50"
              >
                Naeem&apos;s Pixel Run (3D)
              </span>
            </div>

            {/* Independent Light/Dark + Accent Theme Switcher */}
            <ThemeSwitcher />

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium hover:bg-[var(--accent-color)] hover:text-[var(--accent-contrast)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full navigation menu"
              aria-expanded={menuOpen}
              aria-controls="site-index-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] hover:border-[var(--accent-color)] hover:bg-[#F1F5F9] transition-colors duration-150 cursor-pointer shrink-0"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hairline Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left transition-transform duration-100 ease-out"
          style={{
            transform: `scaleX(${scrollProgress})`,
            backgroundColor: 'var(--accent-color)',
          }}
        />
      </header>

      <PixelRunModal isOpen={gameOpen} onClose={() => setGameOpen(false)} />

      {/* Accessible Full 11-Section Navigation Drawer with smooth slide-in */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation directory"
          id="site-index-drawer"
        >
          <div
            className="absolute inset-0 bg-[#111827]/50 backdrop-blur-[2px] transition-opacity"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm bg-white h-full border-l border-[#E2E8F0] flex flex-col shadow-2xl animate-drawer-in">
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E2E8F0]">
              <span
                className="inline-flex items-center gap-2.5 font-bold text-lg tracking-tight text-[#111827]"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                <BrandMark size={28} />
                <span>{SITE_CONFIG.brand}</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#111827] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav
              aria-label="All portfolio sections"
              className="flex-1 overflow-y-auto px-4 py-6"
            >
              <p className="px-3 mb-3 font-mono text-xs text-[#64748B]">
                Portfolio Sections
              </p>
              <ul className="space-y-1">
                {NAV_SECTIONS.map((section, idx) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li
                      key={section.id}
                      className="animate-hero-up"
                      style={{ animationDelay: `${60 + idx * 28}ms` }}
                    >
                      <a
                        href={`#${section.id}`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-[#2563EB]/8 text-[#2563EB]'
                            : 'text-[#111827] hover:bg-[#F8FAFC] hover:translate-x-1'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#64748B] tabular-nums">
                            {section.index}
                          </span>
                          <span>{section.label}</span>
                        </span>
                        {isActive && (
                          <span className="font-mono text-[11px] text-[#2563EB]">
                            Current
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC]">
              <p className="text-xs text-[#64748B]">
                {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
