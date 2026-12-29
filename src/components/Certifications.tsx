import { useState } from 'react';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import {
  CERTIFICATION_CATEGORIES,
  CERTIFICATIONS,
  type CertificationCategory,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<CertificationCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="bg-white border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-3 mb-10">
          <p className="font-mono text-xs text-[#64748B]">09 · Certifications</p>
          <h2
            id="certifications-heading"
            className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
          >
            Learning &amp; Certifications
          </h2>
          <p className="text-[15px] leading-relaxed text-[#64748B]">
            Reserved for completed and verified courses, workshops, and language
            proficiency credentials. Editable placeholders remain clearly labeled until
            certificates are issued.
          </p>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter certifications by category"
          className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#E2E8F0]"
        >
          {CERTIFICATION_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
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

        {filtered.length === 0 ? (
          <div className="py-12 px-6 text-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC]">
            <p className="text-sm font-medium text-[#111827]">
              No completed credentials listed under &ldquo;{selectedCategory}&rdquo; yet.
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              Update <code className="font-mono">CERTIFICATIONS</code> in{' '}
              <code className="font-mono">src/data/portfolioData.ts</code> once verified.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((cert, idx) => (
              <ScrollReveal key={cert.id} delay={Math.min(idx * 75, 250)} className="h-full">
                <article
                  className={`h-full rounded-xl p-6 flex flex-col justify-between gap-4 border transition-all duration-200 hover:-translate-y-0.5 ${
                    cert.verified
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#94A3B8] hover:shadow-[0_14px_30px_-20px_rgba(17,24,39,0.16)]'
                      : 'bg-white border-dashed border-[#CBD5E1] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#64748B]">
                      <span className={cert.verified ? 'text-[#0D9488]' : ''}>
                        {cert.verified ? 'Verified Credential' : 'Editable Slot'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.date}</span>
                    </div>

                    <div className="flex items-start gap-3">
                      <BadgeCheck
                        className={`h-5 w-5 shrink-0 mt-0.5 ${
                          cert.verified ? 'text-[#0D9488]' : 'text-[#94A3B8]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3
                          className={`font-bold leading-snug break-words ${
                            cert.verified
                              ? 'text-lg text-[#111827]'
                              : 'font-mono text-sm text-[#475569]'
                          }`}
                        >
                          {cert.title}
                        </h3>
                        <p className="text-xs font-mono text-[#64748B] mt-1">
                          {cert.organization}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#475569]">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#2563EB] font-medium hover:underline"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        [ADD_CERTIFICATE_URL]
                      </span>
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
