import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_SECTIONS } from './data/portfolioData';
import { ThemeProvider } from './context/ThemeContext';
import { PageLoader } from './components/PageLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { OpenSource } from './components/OpenSource';
import { Leadership } from './components/Leadership';
import { Certifications } from './components/Certifications';
import { Writing } from './components/Writing';
import { OffTheClock } from './components/OffTheClock';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LittleBirdsProvider } from './components/little-birds/LittleBirdsContext';
import { LittleBirdsSystem } from './components/little-birds/LittleBirdsSystem';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const sectionElements = NAV_SECTIONS.map((section) =>
      document.getElementById(section.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <ThemeProvider>
      <LittleBirdsProvider>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827] overflow-x-clip transition-colors duration-300">
        <PageLoader />
        <CustomCursor />
        <LittleBirdsSystem />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#111827] focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Education />
          <Achievements />
          <Skills />
          <Projects />
          <OpenSource />
          <Leadership />
          <Certifications />
          <Writing />
          <OffTheClock />
          <Testimonials />
          <Contact />
        </main>

        <Footer />

        {/* Subtle Floating Back-to-Top Control */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className={`fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#111827] text-white border border-white/15 shadow-lg hover:bg-[var(--accent-color)] hover:text-[var(--accent-contrast)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer no-print ${
            showFloatingTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      </LittleBirdsProvider>
    </ThemeProvider>
  );
}
