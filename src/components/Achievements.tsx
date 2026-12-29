import { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENTS,
  type AchievementCategory,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function Achievements() {
  const [activeCategory, setActiveCategory] = useState<AchievementCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-white border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#64748B]">04 · Achievements</p>
            <h2
              id="achievements-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
            >
              Milestones &amp; Achievements
            </h2>
            <p className="text-[15px] leading-relaxed text-[#64748B]">
              Documented academic milestones alongside clearly labeled editable slots for
              future verified awards, distinctions, and competitions.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter achievements by category"
          className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#E2E8F0]"
        >
          {ACHIEVEMENT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#111827] text-white shadow-sm'
                    : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#111827]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Achievement Gallery */}
        {filtered.length === 0 ? (
          <div className="py-12 px-6 text-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC]">
            <p className="text-sm font-medium text-[#111827]">
              No verified entries recorded under &ldquo;{activeCategory}&rdquo; yet.
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              Add verified credentials in <code className="font-mono">src/data/portfolioData.ts</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 70, 260)} className="h-full">
                <article
                  className={`h-full rounded-xl p-6 flex flex-col justify-between gap-4 border transition-all duration-200 hover:-translate-y-0.5 ${
                    item.verified
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#94A3B8] hover:shadow-[0_14px_30px_-20px_rgba(17,24,39,0.16)]'
                      : 'bg-white border-dashed border-[#CBD5E1] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#64748B]">
                      <span className={item.verified ? 'text-[#0D9488] font-medium' : 'text-[#64748B]'}>
                        {item.verified ? 'Verified Milestone' : 'Editable Placeholder'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>

                    <div className="flex items-start gap-3">
                      <Award
                        className={`h-5 w-5 shrink-0 mt-0.5 ${
                          item.verified ? 'text-[#2563EB]' : 'text-[#94A3B8]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3
                          className={`font-bold leading-snug break-words ${
                            item.verified ? 'text-lg text-[#111827]' : 'text-[#475569] font-mono text-sm'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#64748B] mt-1">{item.organization}</p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-mono text-[11px]">{item.evidenceLabel}</span>
                    {item.documentUrl && (
                      <a
                        href={item.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#2563EB] font-medium hover:underline"
                      >
                        Evidence
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
