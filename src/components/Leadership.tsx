import { useRef, useState } from 'react';
import { Download, Eye, FileText, Upload, Users, X } from 'lucide-react';
import { LEADERSHIP_DATA } from '../data/portfolioData';
import { Modal } from './Modal';
import { ScrollReveal } from './ScrollReveal';

export function Leadership() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localPdfUrl, setLocalPdfUrl] = useState<string | null>(null);
  const [localPdfName, setLocalPdfName] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const configuredPath = LEADERSHIP_DATA.pdfDocument.filePath.trim();
  const activePdfUrl = localPdfUrl || configuredPath || '';
  const hasDocument = Boolean(activePdfUrl);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== 'application/pdf') return;
    if (localPdfUrl) {
      URL.revokeObjectURL(localPdfUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setLocalPdfUrl(objectUrl);
    setLocalPdfName(file.name);
  };

  const clearLocalFile = () => {
    if (localPdfUrl) {
      URL.revokeObjectURL(localPdfUrl);
    }
    setLocalPdfUrl(null);
    setLocalPdfName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-3 mb-12 sm:mb-14">
          <p className="font-mono text-xs text-[#64748B]">
            08 · Leadership &amp; Extracurricular Activities
          </p>
          <h2
            id="leadership-heading"
            className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
          >
            Beyond Academics
          </h2>
          <p className="text-[15px] leading-relaxed text-[#64748B]">
            Community involvement and educational organization supporting younger students
            through structured scholarship programme operations.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Leadership Narrative & Responsibilities */}
          <ScrollReveal className="lg:col-span-7">
            <article className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6 transition-shadow duration-250 hover:shadow-[0_14px_32px_-24px_rgba(17,24,39,0.16)]">
              <div className="flex items-start gap-3.5 pb-5 border-b border-[#E2E8F0]">
                <Users className="h-5 w-5 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111827]">
                    {LEADERSHIP_DATA.organization}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#64748B]">
                    <span className="text-[#0D9488] font-medium">
                      {LEADERSHIP_DATA.role}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{LEADERSHIP_DATA.period}</span>
                  </div>
                </div>
              </div>

              <p className="text-[15px] leading-relaxed text-[#334155]">
                {LEADERSHIP_DATA.summary}
              </p>

              <div>
                <h4 className="font-mono text-xs text-[#64748B] mb-3">
                  Core Responsibilities
                </h4>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  {LEADERSHIP_DATA.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="font-mono text-xs text-[#64748B] mt-1 tabular-nums shrink-0"
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>

          {/* Mandatory PDF Document Component */}
          <ScrollReveal delay={120} className="lg:col-span-5">
            <aside className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 space-y-5 transition-shadow duration-250 hover:shadow-[0_14px_32px_-24px_rgba(17,24,39,0.16)]">
            <div className="flex items-start gap-3 pb-4 border-b border-[#E2E8F0]">
              <FileText className="h-5 w-5 text-[#111827] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#64748B]">
                  Supporting Document · PDF
                </p>
                <h3 className="text-lg font-bold text-[#111827] mt-0.5 leading-snug">
                  {LEADERSHIP_DATA.pdfDocument.title}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#475569]">
              {LEADERSHIP_DATA.pdfDocument.description}
            </p>

            <div className="rounded-lg bg-[#F8FAFC] border border-dashed border-[#CBD5E1] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] text-[#475569] truncate">
                  {localPdfName
                    ? `Local preview: ${localPdfName}`
                    : configuredPath || LEADERSHIP_DATA.pdfDocument.placeholderPath}
                </p>
                {localPdfName && (
                  <button
                    type="button"
                    onClick={clearLocalFile}
                    aria-label="Remove local PDF preview"
                    className="text-[#64748B] hover:text-[#111827] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="text-xs text-[#64748B]">
                {hasDocument
                  ? localPdfName
                    ? 'Loaded privately in your browser only — nothing is uploaded to a server.'
                    : 'Document linked and ready for preview or download.'
                  : 'No public PDF has been linked yet. Use the local preview selector below to test how your PDF renders.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                disabled={!hasDocument}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-medium hover:bg-[#2563EB] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview PDF
              </button>

              {hasDocument ? (
                <a
                  href={activePdfUrl}
                  download={localPdfName || 'leadership-evidence.pdf'}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#E2E8F0] text-[#111827] text-sm font-medium hover:border-[#111827] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#E2E8F0] text-[#111827] text-sm font-medium hover:border-[#111827] transition-colors cursor-pointer"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Select Local PDF
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Select a local PDF file to preview privately"
              />
            </div>

            <p className="text-[11px] text-[#64748B] leading-relaxed">
              Privacy note: Do not publish documents containing personal phone numbers,
              addresses, or third-party student records without permission.
            </p>
            </aside>
          </ScrollReveal>
        </div>
      </div>

      {/* PDF Preview Modal */}
      <Modal
        isOpen={previewOpen && hasDocument}
        onClose={() => setPreviewOpen(false)}
        title={LEADERSHIP_DATA.pdfDocument.title}
        subtitle={localPdfName || configuredPath}
        maxWidthClass="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="w-full h-[65vh] rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
            <iframe
              src={activePdfUrl}
              title={LEADERSHIP_DATA.pdfDocument.title}
              className="w-full h-full"
            />
          </div>
          <div className="flex justify-end gap-3">
            <a
              href={activePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#111827] hover:bg-[#F8FAFC]"
            >
              Open in New Tab
            </a>
            <a
              href={activePdfUrl}
              download={localPdfName || 'leadership-evidence.pdf'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium hover:bg-[#2563EB]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </Modal>
    </section>
  );
}
