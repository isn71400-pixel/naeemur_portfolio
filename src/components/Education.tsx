import { FileLock2, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-3 mb-12 sm:mb-16">
          <p className="font-mono text-xs text-[#64748B]">03 · Education</p>
          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
          >
            Academic Background
          </h2>
          <p className="text-[15px] leading-relaxed text-[#64748B]">
            Verified secondary and higher secondary qualifications in Science, preparing
            for undergraduate study in Computer Science.
          </p>
        </ScrollReveal>

        {/* Refined Animated Timeline Layout */}
        <div className="relative divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {EDUCATION_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 120}>
              <article className="group py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start transition-colors duration-200 hover:bg-white/60 lg:px-3 lg:-mx-3 rounded-lg">
                <div className="lg:col-span-3 space-y-1 flex lg:flex-col items-baseline lg:items-start gap-3 lg:gap-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border-2 border-[#2563EB] bg-[#F8FAFC] transition-colors duration-200 group-hover:bg-[#2563EB]"
                    />
                    <p className="font-mono text-sm font-medium text-[#2563EB] tabular-nums">
                      {item.year}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-[#64748B] lg:pl-5">
                    {item.shortCode} · {item.group}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="h-5 w-5 text-[#111827] shrink-0 mt-1 transition-transform duration-200 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111827] leading-snug">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium text-[#334155]">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#64748B] pl-8 max-w-[60ch]">
                    {item.note}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right space-y-3 pl-8 lg:pl-0">
                  <div>
                    <p className="font-mono text-xs text-[#64748B]">Grade Point Average</p>
                    <p className="text-2xl font-extrabold text-[#111827] tabular-nums">
                      {item.gpa}
                    </p>
                  </div>

                  {/* Privacy-conscious editable document slots */}
                  <div className="flex flex-wrap lg:justify-end gap-x-4 gap-y-1.5 text-xs text-[#64748B]">
                    {item.transcriptLink ? (
                      <a
                        href={item.transcriptLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline underline-offset-4"
                      >
                        View Transcript
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <FileLock2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Transcript private
                      </span>
                    )}
                    {item.certificateLink ? (
                      <a
                        href={item.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline underline-offset-4"
                      >
                        View Certificate
                      </a>
                    ) : (
                      <span className="font-mono text-[11px]">[ADD_CERT_LINK]</span>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={140}>
          <p className="mt-6 text-xs text-[#64748B] leading-relaxed">
            Privacy notice: Official academic transcripts and certificates are intentionally
            not published publicly by default. Verified copies can be shared directly with
            authorized university admissions or scholarship committees upon request.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
