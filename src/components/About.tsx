import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { BirdsAndSignature } from './BirdsAndSignature';

const STORY_PARAGRAPHS = [
  'My academic foundation began in the Science stream, where subjects such as Physics and Mathematics encouraged me to look closely at how systems behave beneath the surface. Completing both my Secondary School Certificate in 2022 and Higher Secondary Certificate in 2024 with a GPA of 5.00 strengthened my commitment to disciplined study and careful reasoning.',
  'Alongside school coursework, an early curiosity about computers gradually drew me toward technology as more than a consumer tool. I wanted to understand how digital interfaces, software applications, and networks are structured, and why well-made systems feel clear and dependable to use.',
  'Mathematics played an important role in shaping that mindset. Working through logical steps, testing assumptions, and breaking complex problems into manageable parts gave me an analytical habit that now guides how I approach both visual layout and programming exercises.',
  'As I explored creative tools, I found myself drawn to graphic design and front-end web development. Designing brand identities taught me hierarchy, proportion, and visual communication, while translating ideas into HTML, CSS, and JavaScript showed me how structure and interaction turn static concepts into responsive digital experiences.',
  'Over time, those overlapping interests naturally pointed me toward Computer Science. Rather than treating creativity and technical rigor as separate paths, I see them as complementary strengths that help bridge human understanding with reliable engineering.',
  'Today, I am actively building my fundamentals—practicing programming in Python and C, developing stronger JavaScript fluency, and continuing to refine my web development and design skills through small, self-directed projects and consistent study.',
  'Looking ahead, I am particularly curious about artificial intelligence, cybersecurity, and software engineering. My goal is to pursue an international BSc in Computer Science where I can learn rigorously, collaborate with thoughtful peers, and deepen both theoretical and practical knowledge.',
  'Ultimately, I hope to build technology that is dependable, thoughtfully designed, and genuinely useful—contributing to solutions that expand access to learning and create meaningful social impact.',
];

export function About() {
  const [deskImgError, setDeskImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <p className="font-mono text-xs text-[#64748B]">02 · About Me</p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.15]"
            >
              A Little About My Journey
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#64748B]">
              Connecting academic curiosity in Science and Mathematics with visual design,
              front-end craft, and a long-term goal to study Computer Science internationally.
            </p>

            <div className="group rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] aspect-[16/10]">
              {!deskImgError ? (
                <img
                  src={SITE_CONFIG.studyDeskSrc}
                  alt="Minimalist student designer and developer study desk with wireframe sketchbook, mathematical diagrams, pen, and closed laptop."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setDeskImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F1F5F9]">
                  <BookOpen className="h-8 w-8 text-[#64748B] mb-2" aria-hidden="true" />
                  <p className="text-xs font-mono text-[#64748B]">
                    Study &amp; Design Workspace
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0] text-sm">
              <div>
                <p className="font-mono text-[11px] text-[#64748B]">Current Focus</p>
                <p className="mt-1 font-medium text-[#111827]">
                  Python, C &amp; Web Foundations
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#64748B]">Long-Term Interests</p>
                <p className="mt-1 font-medium text-[#111827]">
                  AI, Cybersecurity &amp; SWE
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right First-Person Narrative */}
          <div className="lg:col-span-7 space-y-5 text-[15.5px] sm:text-[16px] leading-[1.75] text-[#334155]">
            {STORY_PARAGRAPHS.map((paragraph, index) => (
              <ScrollReveal key={index} delay={Math.min(index * 45, 220)}>
                <p className="max-w-[65ch]">{paragraph}</p>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={160}>
              <div className="pt-6 mt-8 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs text-[#2563EB]">01. Academic</p>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Strong Science &amp; Mathematics foundation with consistent GPA 5.00 results.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#0D9488]">02. Creative</p>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Brand identity, typography, and visual communication explorations.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#111827]">03. Technical</p>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Developing front-end projects while preparing for CS fundamentals.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <BirdsAndSignature />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
