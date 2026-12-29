import {
  CURRENTLY_EXPLORING,
  FUTURE_LEARNING_INTERESTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { SkillIcon } from './SkillIcons';
import { HelperPropsTray } from './little-birds/HelperProps';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#64748B]">05 · Capabilities &amp; Stack</p>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
            >
              My Skills &amp; Expertise
            </h2>
            <p className="text-[15px] leading-relaxed text-[#64748B]">
              A combination of creative thinking, visual design and technical development.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#64748B] shrink-0">
            <span className="text-[#0F766E] font-medium">Verified</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB] font-medium">Active Focus</span>
            <span aria-hidden="true">·</span>
            <span>Editable</span>
          </div>
        </ScrollReveal>

        {/* 4 Category-Based Capability Cards (Clean Editorial Grid, Zero Progress Bars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {SKILL_GROUPS.map((group, idx) => (
            <ScrollReveal key={group.id} delay={idx * 70} className="h-full">
              <article className="skill-category-card group h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col gap-6 transition-all duration-200 hover:border-[#94A3B8] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(16,24,32,0.18)]">
                {/* Category Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                        {group.index}.
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#111827]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#64748B] max-w-[44ch]">
                      {group.summary}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] text-[#94A3B8] tabular-nums shrink-0 pt-1"
                  >
                    {group.items.length} skills
                  </span>
                </div>

                {/* Natural-Flow Skill Rows with Authentic Icons */}
                <ul className="divide-y divide-[#F1F5F9] flex-1">
                  {group.items.map((skill) => (
                    <li
                      key={`${group.id}-${skill.name}`}
                      className="skill-item-row py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3 transition-transform duration-150 ease-out hover:translate-x-1"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="skill-icon-box mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#101820] transition-colors duration-150 group-hover:border-[#CBD5E1]">
                          <SkillIcon name={skill.name} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-semibold text-[#111827] leading-snug">
                            {skill.name}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                            {skill.note}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10.5px] shrink-0 pt-0.5 ${
                          skill.status === 'Verified'
                            ? 'text-[#0F766E]'
                            : skill.status === 'Active Focus'
                              ? 'text-[#2563EB]'
                              : 'text-[#64748B]'
                        }`}
                      >
                        {skill.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Distinct Subsection: Currently Exploring (Python & Cybersecurity) */}
        <ScrollReveal delay={140} className="mt-12 pt-10 border-t border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#64748B]">
                Distinguished from Established Skills
              </p>
              <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111827]">
                Currently Exploring
              </h3>
            </div>
            <HelperPropsTray cluster="skills" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {CURRENTLY_EXPLORING.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-4 rounded-xl border border-dashed border-[#CBD5E1] bg-white/80 p-5 sm:p-6 transition-colors duration-150 hover:border-[#94A3B8]"
              >
                <span className="skill-icon-box inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#101820]">
                  <SkillIcon name={item.name} className="h-5 w-5" />
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <p className="text-base font-bold text-[#111827]">{item.name}</p>
                    <span className="font-mono text-[11px] text-[#64748B]">{item.focus}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#64748B]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Broader Undergraduate Academic Interests */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E2E8F0]">
            {FUTURE_LEARNING_INTERESTS.map((interest) => (
              <div key={interest.title} className="space-y-1.5">
                <p className="text-[14.5px] font-semibold text-[#111827]">{interest.title}</p>
                <p className="text-xs leading-relaxed text-[#64748B]">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#64748B] max-w-[70ch] leading-relaxed">
            No invented proficiency percentages or skill bars — all categories, notes, and
            verification statuses remain editable in{' '}
            <code className="font-mono text-[#111827]">src/data/portfolioData.ts</code>.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
