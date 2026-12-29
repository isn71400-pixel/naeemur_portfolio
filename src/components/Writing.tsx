import { useState } from 'react';
import { ArrowUpRight, BookOpen, Feather } from 'lucide-react';
import { ARTICLE_DRAFTS, type ArticleDraft } from '../data/articles';
import { LITERARY_CONTRIBUTION } from '../data/portfolioData';
import { Modal } from './Modal';
import { ScrollReveal } from './ScrollReveal';

export function Writing() {
  const [activeArticle, setActiveArticle] = useState<ArticleDraft | null>(null);

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-3 mb-12 sm:mb-14">
          <p className="font-mono text-xs text-[#64748B]">
            10 · Writing &amp; Publications
          </p>
          <h2
            id="writing-heading"
            className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
          >
            Words, Ideas &amp; Publications
          </h2>
          <p className="text-[15px] leading-relaxed text-[#64748B]">
            An existing literary contribution alongside three original article drafts
            written as personal learning notes.
          </p>
        </ScrollReveal>

        {/* Existing Literary Contribution */}
        <ScrollReveal delay={60}>
          <article className="mb-12 rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200 hover:border-[#94A3B8] hover:shadow-[0_14px_30px_-22px_rgba(17,24,39,0.16)]">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#64748B]">
                <span className="text-[#0D9488] font-medium">
                  {LITERARY_CONTRIBUTION.type}
                </span>
                <span aria-hidden="true">·</span>
                <span>Poetry</span>
              </div>
              <div className="flex items-start gap-3">
                <Feather className="h-5 w-5 text-[#111827] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold text-[#111827]">
                    {LITERARY_CONTRIBUTION.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    {LITERARY_CONTRIBUTION.publicationContext}
                  </p>
                  <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                    {LITERARY_CONTRIBUTION.note}
                  </p>
                </div>
              </div>
            </div>

            <div className="shrink-0 pl-8 md:pl-0">
              {LITERARY_CONTRIBUTION.publicationLink ? (
                <a
                  href={LITERARY_CONTRIBUTION.publicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#111827] transition-colors"
                >
                  View Publication
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-xs text-[#64748B]">
                  {LITERARY_CONTRIBUTION.placeholderLabel}
                </span>
              )}
            </div>
          </article>
        </ScrollReveal>

        {/* Three Original Article Drafts */}
        <div className="space-y-6">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
            <h3 className="text-xl font-bold text-[#111827]">
              Original Article Drafts
            </h3>
            <p className="font-mono text-xs text-[#64748B]">
              Drafts / Personal Learning Notes · Not yet formally published
            </p>
          </ScrollReveal>

          <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
            {ARTICLE_DRAFTS.map((article, index) => (
              <ScrollReveal key={article.id} delay={index * 80}>
                <article className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start transition-colors duration-200 hover:bg-white/70 lg:px-3 lg:-mx-3 rounded-lg">
                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-xs text-[#64748B] tabular-nums">
                      Draft 0{index + 1} · {article.category}
                    </p>
                    <p className="font-mono text-[11px] text-[#2563EB]">
                      {article.status}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-2">
                    <h4 className="text-xl font-bold text-[#111827] leading-snug transition-colors duration-200 group-hover:text-[#2563EB]">
                      {article.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] max-w-[62ch]">
                      {article.summary}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B] pt-1">
                      {article.readingTime} · {article.dateLabel}
                    </p>
                  </div>

                  <div className="lg:col-span-2 lg:text-right">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#2563EB] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Read Draft
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Article Reader Modal */}
      <Modal
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        subtitle={
          activeArticle
            ? `${activeArticle.status} · ${activeArticle.category} · ${activeArticle.readingTime}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {activeArticle && (
          <article className="space-y-6">
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 text-xs text-[#475569]">
              Editorial note: This essay is currently labeled as a{' '}
              <strong className="font-semibold text-[#111827]">
                {activeArticle.status}
              </strong>{' '}
              and can be edited in{' '}
              <code className="font-mono text-[#111827]">src/data/articles.ts</code> before
              final publication. Date: {activeArticle.dateLabel}.
            </div>

            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h3 className="text-xl font-bold text-[#111827]">{section.heading}</h3>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15.5px] leading-[1.75] text-[#334155] max-w-[68ch]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.codeExample && (
                  <pre className="rounded-lg bg-[#111827] text-[#F8FAFC] p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono">
                    <code>{section.codeExample}</code>
                  </pre>
                )}
              </section>
            ))}
          </article>
        )}
      </Modal>
    </section>
  );
}
