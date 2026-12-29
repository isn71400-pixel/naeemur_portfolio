import { ArrowUpRight, GitBranch, Github } from 'lucide-react';
import { OPEN_SOURCE_REPOS, SITE_CONFIG } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function OpenSource() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="bg-[#111827] text-[#F8FAFC] border-b border-white/10 py-20 sm:py-24 lg:py-28 editorial-grid-dark"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-8 border-b border-white/10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-slate-400">07 · Open Source</p>
            <h2
              id="open-source-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
            >
              Building in the Open
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-300 tracking-[0.005em]">
              Tracking my GitHub profile, future public repositories, and open learning
              archives as I progress through programming fundamentals and web engineering.
            </p>
          </div>

          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#111827] text-sm font-semibold hover:bg-[#38BDF8] hover:text-[#0F172A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap self-start lg:self-auto"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Visit GitHub Profile
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </ScrollReveal>

        {/* Honest GitHub API inspection statement */}
        <ScrollReveal delay={80} className="mb-10 rounded-xl border border-white/12 bg-white/[0.03] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#2DD4BF]">
              GitHub Profile · github.com/isn71400-pixel
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-[70ch]">
              Automated check of the public GitHub API returned zero public repositories at
              build time. No contribution counts, stars, forks, or commit figures are
              fabricated here—below are editable slots for upcoming public releases.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400 shrink-0 tabular-nums">
            Public repos: 0 verified
          </span>
        </ScrollReveal>

        {/* Editable Repository List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OPEN_SOURCE_REPOS.map((repo, idx) => (
            <ScrollReveal key={repo.id} delay={120 + idx * 80} className="h-full">
              <article className="h-full rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-6 flex flex-col justify-between gap-5 transition-all duration-250 hover:border-white/40 hover:-translate-y-0.5 hover:bg-white/[0.04]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <GitBranch className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-slate-400">
                      {repo.status}
                    </span>
                  </div>
                  <h3 className="font-mono text-sm font-medium text-white break-words">
                    {repo.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                  <span>{repo.languages}</span>
                  {repo.url ? (
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:underline inline-flex items-center gap-1"
                    >
                      Repo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>Editable</span>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
