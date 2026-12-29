import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Palette } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { Modal } from './Modal';
import { ScrollReveal } from './ScrollReveal';
import { Magnetic } from './Magnetic';
import { InteractivePortrait } from './InteractivePortrait';

const HEADLINE_LINES = [
  'Curious Mind.',
  'Creative Thinking.',
  'Building Through Technology.',
];

export function Hero() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  const hasCvFile = Boolean(SITE_CONFIG.cvFilePath.trim());

  // Gentle desktop-only scroll parallax on portrait wrapper
  useEffect(() => {
    const canParallax =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canParallax) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        setParallaxY(y * 0.06);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCvClick = () => {
    if (hasCvFile) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.cvFilePath;
      link.download = 'Naeemur-Rahman-Naeem-CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setCvModalOpen(true);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0] editorial-grid"
    >
      {/* Subtle drifting ambient gradients (compositor-only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#2563EB]/[0.07] blur-3xl animate-ambient-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[380px] h-[380px] rounded-full bg-[#0D9488]/[0.07] blur-3xl animate-ambient-b"
      />

      {/* Subtle architectural grain overlay */}
      <div aria-hidden="true" className="absolute inset-0 subtle-noise" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* Asymmetric Editorial 2-Column Split — Portrait on the LEFT side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Interactive Profile Photograph (Brittany Chiang v4-inspired) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start pb-4 pr-4 sm:pb-5 sm:pr-5">
            <div
              className="w-full max-w-[380px] lg:max-w-none animate-hero-up"
              style={{
                animationDelay: '120ms',
                transform: parallaxY ? `translate3d(0, ${parallaxY}px, 0)` : undefined,
              }}
            >
              <InteractivePortrait
                src={SITE_CONFIG.portraitSrc}
                alt={`Portrait of ${SITE_CONFIG.fullName}`}
                fullName={SITE_CONFIG.fullName}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Staggered Editorial Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <div className="space-y-5 sm:space-y-6">
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-mono text-[#64748B] animate-hero-up"
                style={{ animationDelay: '180ms' }}
              >
                <span className="text-[#111827] font-medium">{SITE_CONFIG.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.location}</span>
              </div>

              <h1
                id="hero-heading"
                className="text-[clamp(2.15rem,4.3vw,3.65rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111827]"
              >
                {HEADLINE_LINES.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1 -mb-1">
                    <span
                      className={`animate-hero-line ${
                        index === 2 ? 'text-[#2563EB]' : ''
                      }`}
                      style={{ animationDelay: `${260 + index * 110}ms` }}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>

              <p
                className="text-sm sm:text-[15px] font-medium text-[#0D9488] max-w-[54ch] animate-hero-up"
                style={{ animationDelay: '580ms' }}
              >
                {SITE_CONFIG.identity}
              </p>

              <p
                className="text-base sm:text-[17px] leading-[1.7] text-[#475569] max-w-[58ch] animate-hero-up"
                style={{ animationDelay: '670ms' }}
              >
                {SITE_CONFIG.intro}
              </p>
            </div>

            <div
              className="space-y-7 pt-1 animate-hero-up"
              style={{ animationDelay: '760ms' }}
            >
              {/* Primary & Secondary CTAs with refined hover & magnetic motion */}
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#projects"
                    data-cursor="button"
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111827] text-white text-sm font-semibold shadow-sm hover:bg-[#2563EB] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                  >
                    Explore My Work
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
                <Magnetic>
                  <button
                    type="button"
                    onClick={handleCvClick}
                    data-cursor="button"
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#CBD5E1] text-[#111827] text-sm font-semibold hover:border-[#111827] active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer"
                  >
                    <Download
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                    Download CV
                  </button>
                </Magnetic>
                <a
                  href="#about"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-[#64748B] hover:text-[#111827] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#2563EB] transition-colors duration-200 whitespace-nowrap"
                >
                  About Me
                </a>
              </div>

              {/* Quiet Social Links with gentle lift */}
              <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-[#E2E8F0]">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-[#111827] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-[#2563EB] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-[#2563EB] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Palette className="h-4 w-4" aria-hidden="true" />
                  <span>Behance</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Factual Academic Summary Strip */}
        <ScrollReveal
          delay={100}
          className="mt-12 lg:mt-16 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          <div>
            <p className="font-mono text-xs text-[#64748B]">HSC Science · 2024</p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-[#111827] tabular-nums">
              GPA 5.00 / 5.00
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#64748B]">SSC Science · 2022</p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-[#111827] tabular-nums">
              GPA 5.00 / 5.00
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#64748B]">Academic Goal</p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-[#111827]">
              BSc Computer Science
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#64748B]">Selected Portfolio</p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-[#111827] tabular-nums">
              4 Design · 4 Web
            </p>
          </div>
        </ScrollReveal>

        {/* Quiet Editorial Scroll Indicator */}
        <div className="mt-10 flex justify-center lg:justify-end">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-[11px] text-[#64748B] hover:text-[#111827] transition-colors"
            aria-label="Scroll to About Me section"
          >
            <span>Scroll to explore</span>
            <span className="relative h-7 w-[1.5px] bg-[#CBD5E1] overflow-hidden" aria-hidden="true">
              <span className="absolute inset-0 bg-[#2563EB] animate-scroll-cue" />
            </span>
          </a>
        </div>
      </div>

      {/* Honest CV Placeholder Modal */}
      <Modal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        title="Curriculum Vitae (CV)"
        subtitle={`Editable Document Slot · ${SITE_CONFIG.cvPlaceholder}`}
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#475569]">
          <p>
            A public PDF resume has not been attached to this portfolio yet. To avoid broken
            downloads or exposing private academic details unintentionally, the download link
            stays paused until a final PDF is supplied.
          </p>
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
            <p className="font-mono text-xs font-medium text-[#111827]">
              How to enable CV download
            </p>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#475569]">
              <li>
                Place your final PDF at{' '}
                <code className="px-1 py-0.5 bg-white border border-[#E2E8F0] rounded text-[#111827]">
                  public/documents/naeemur-cv.pdf
                </code>
              </li>
              <li>
                Set{' '}
                <code className="px-1 py-0.5 bg-white border border-[#E2E8F0] rounded text-[#111827]">
                  cvFilePath
                </code>{' '}
                in{' '}
                <code className="px-1 py-0.5 bg-white border border-[#E2E8F0] rounded text-[#111827]">
                  src/data/portfolioData.ts
                </code>
              </li>
            </ol>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <a
              href="#contact"
              onClick={() => setCvModalOpen(false)}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors"
            >
              Request CV via Contact
            </a>
          </div>
        </div>
      </Modal>
    </section>
  );
}
