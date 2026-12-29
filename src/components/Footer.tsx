import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Code2,
  FlaskConical,
  Palette,
} from 'lucide-react';
import {
  CREATIVE_VAULT_ITEMS,
  SITE_CONFIG,
  type CreativeVaultItem,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { Magnetic } from './Magnetic';
import { StickerPile } from './StickerPile';
import { BrandMark } from './BrandMark';

const VAULT_ICONS: Record<CreativeVaultItem['id'], typeof Palette> = {
  design: Palette,
  code: Code2,
  notes: BookOpen,
  experiments: FlaskConical,
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setFooterVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFooterVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      aria-labelledby="closing-heading"
      className="relative overflow-hidden bg-[#111827] text-[#F8FAFC] border-t border-white/10 editorial-grid-dark"
    >
      {/* Subtle Top Completion Hairline (animates on viewport entry) */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#38BDF8] ${
          footerVisible ? 'line-draw-visible' : 'line-draw-hidden'
        }`}
      />

      {/* Quiet Ambient Accent Glow (restrained, non-distracting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6%] w-[360px] h-[360px] rounded-full bg-[#2563EB]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-5%] w-[320px] h-[320px] rounded-full bg-[#0D9488]/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* ---------------- 1. THANK YOU FOR SCROLLING ---------------- */}
        <div className="pt-20 pb-16 sm:pt-24 sm:pb-20 border-b border-white/10">
          <div className="max-w-3xl space-y-5">
            <ScrollReveal>
              <p className="font-mono text-xs text-[#2DD4BF]">
                End of Page · You Made It Here
              </p>
            </ScrollReveal>

            <ScrollReveal delay={70}>
              <h2
                id="closing-heading"
                className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
              >
                Thank You for Scrolling.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <p className="text-xl sm:text-2xl font-medium text-slate-200 leading-snug">
                Curiosity never ends.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-[15.5px] sm:text-base leading-relaxed text-slate-400 max-w-[56ch]">
                Thanks for taking the time to explore my journey, projects and ideas.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* ---------------- 2. THE CREATIVE VAULT ---------------- */}
        <div className="py-16 sm:py-20 border-b border-white/10 space-y-9">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-color)' }}
                />
                Archive · Further Exploration
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
                The Creative Vault<span style={{ color: 'var(--accent-color)' }}>.</span>
              </h3>
            </div>
            <p className="text-sm text-slate-400 max-w-[44ch] leading-relaxed">
              Curated entry points into design work, code repositories, study drafts, and
              future experiments — no fabricated stats or downloads.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CREATIVE_VAULT_ITEMS.map((item, idx) => {
              const Icon = VAULT_ICONS[item.id];
              const hasUrl = Boolean(item.url.trim());
              const isExternal = item.url.startsWith('http');

              const cardInner = (
                <div className="relative h-full flex flex-col justify-between gap-6">
                  {/* Subtle technical corner tick */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -right-2 h-3 w-3 border-t border-r border-white/20 transition-colors duration-200 group-hover:border-[var(--accent-color)]"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] border border-white/12 text-slate-100 shadow-inner transition-all duration-200 group-hover:border-[var(--accent-color)] group-hover:text-white group-hover:scale-105">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        VLT-0{idx + 1}
                      </span>
                    </div>

                    {/* Minimal decorative preview bars (pure structure, no fake stats) */}
                    <div
                      aria-hidden="true"
                      className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5 flex items-center gap-1.5"
                    >
                      <span
                        className="h-1.5 w-8 rounded-full opacity-80"
                        style={{ backgroundColor: 'var(--accent-color)' }}
                      />
                      <span className="h-1.5 flex-1 rounded-full bg-white/10" />
                      <span className="h-1.5 w-4 rounded-full bg-white/15" />
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-[var(--accent-color)]">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    {hasUrl ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {item.linkLabel || 'Explore'}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-slate-500">
                        {item.placeholderLabel || 'Editable destination URL'}
                      </span>
                    )}
                  </div>
                </div>
              );

              return (
                <ScrollReveal key={item.id} delay={idx * 75} className="h-full">
                  {hasUrl ? (
                    <a
                      href={item.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      data-cursor="link"
                      className="group block h-full rounded-2xl border border-white/12 bg-gradient-to-b from-white/[0.045] to-white/[0.015] p-6 shadow-[0_14px_30px_-20px_rgba(0,0,0,0.6)] transition-all duration-250 ease-out hover:border-[var(--accent-color)] hover:bg-white/[0.06] hover:-translate-y-1 focus-visible:outline-white"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <div className="group h-full rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-6 transition-colors duration-200 hover:border-white/25">
                      {cardInner}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* ---------------- 3. ANIMATED SIGNATURE FOOTER ---------------- */}
        <div className="py-12 sm:py-14 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <ScrollReveal className="space-y-3">
              <a
                href="#home"
                className="group inline-flex items-center gap-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white hover:text-[#B6F23A] transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                <BrandMark
                  size={38}
                  className="transition-transform duration-200 group-hover:scale-105"
                />
                <span>{SITE_CONFIG.fullName}</span>
              </a>
              <div className="flex flex-col gap-2">
                <p className="font-mono text-sm text-slate-300">
                  Built with curiosity.
                </p>
                <span
                  aria-hidden="true"
                  className={`h-[1.5px] w-28 bg-gradient-to-r from-[#2563EB] to-[#0D9488] ${
                    footerVisible ? 'line-draw-visible' : 'line-draw-hidden'
                  }`}
                />
              </div>
              <p className="text-xs text-slate-400">
                {SITE_CONFIG.location} · Computer Science · Design · Web Development
              </p>
            </ScrollReveal>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Behance
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>

              <Magnetic>
                <button
                  id="back-to-top"
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  data-cursor="button"
                  className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/25 bg-white/[0.04] text-xs font-semibold text-white hover:bg-white hover:text-[#111827] transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  <ArrowUp
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  Back to Top
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Quiet Quick Section Navigation */}
          <nav
            aria-label="Footer section links"
            className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400"
          >
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#leadership" className="hover:text-white transition-colors">Leadership</a>
            <a href="#writing" className="hover:text-white transition-colors">Writing</a>
            <a href="#off-the-clock" className="hover:text-white transition-colors">Off the Clock</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Bottom Legal & Privacy Bar */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              &copy; <span className="tabular-nums">{currentYear}</span>{' '}
              {SITE_CONFIG.fullName}. All rights reserved.
            </p>
            <p>
              Private academic records and transcripts are excluded from public display by default.
            </p>
          </div>
        </div>
      </div>

      {/* Playful Animated Sticker Pile — Absolute Bottom Edge */}
      <StickerPile />
    </footer>
  );
}
