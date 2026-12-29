import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Edit3,
  Globe,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  TESTIMONIAL_CATEGORY_META,
  TESTIMONIALS,
  type TestimonialCategoryMeta,
  type TestimonialFilter,
  type TestimonialItem,
} from '../data/portfolioData';
import { Modal } from './Modal';

const EXIT_DURATION_MS = 320;

interface EditDraft {
  id: string;
  name: string;
  role: string;
  organization: string;
  country: string;
  serviceOrProject: string;
  quote: string;
  avatarSrc: string;
  isDemo: boolean;
}

/**
 * Organic cutout-framed profile portrait overlapping the editorial panel edge.
 * Renders an approved photograph whenever `avatarSrc` is provided; otherwise
 * renders a neutral architectural placeholder silhouette with crisp monogram
 * initials (never fabricated real-person photos).
 */
function OrganicProfilePortrait({
  item,
  align,
}: {
  item: TestimonialItem;
  align: 'left' | 'right';
}) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(item.avatarSrc.trim()) && !imgError;

  return (
    <div
      className={`t-portrait-wrap relative shrink-0 ${
        align === 'right' ? 'lg:order-2' : ''
      }`}
    >
      {/* Subtle decorative offset outline behind the organic frame */}
      <span
        aria-hidden="true"
        className={`t-portrait-backframe pointer-events-none absolute -inset-1.5 ${
          align === 'left'
            ? 'rounded-[38%_62%_56%_44%/42%_38%_62%_58%] -rotate-6'
            : 'rounded-[62%_38%_44%_56%/38%_42%_58%_62%] rotate-6'
        }`}
      />

      {/* Organic cutout frame border matching expanded section background */}
      <div
        className={`t-portrait-frame relative h-[92px] w-[92px] sm:h-[108px] sm:w-[108px] lg:h-[126px] lg:w-[126px] overflow-hidden shadow-[0_18px_36px_-18px_rgba(16,24,32,0.34)] ${
          align === 'left'
            ? 'rounded-[38%_62%_56%_44%/42%_38%_62%_58%]'
            : 'rounded-[62%_38%_44%_56%/38%_42%_58%_62%]'
        }`}
      >
        {hasImage ? (
          <img
            src={item.avatarSrc}
            alt={`Approved portrait of ${item.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="t-portrait-placeholder relative flex h-full w-full flex-col items-center justify-center select-none"
          >
            {/* Subtle stylized silhouette contour for neutral placeholder */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full opacity-[0.18]"
              fill="none"
            >
              <circle cx="50" cy="36" r="16" stroke="currentColor" strokeWidth="2.5" />
              <path
                d="M20 88 C22 65 36 58 50 58 C64 58 78 65 80 88"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="relative z-10 font-mono text-base sm:text-lg font-bold tracking-wider t-cat-accent">
              {item.initials}
            </span>
            <span className="relative z-10 mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] opacity-70">
              Demo
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Single alternating rounded editorial testimonial panel with scroll-triggered
 * IntersectionObserver staggered entrance (Stage 2 -> Stage 3).
 */
function EditorialReviewPanel({
  item,
  index,
  align,
  onEdit,
}: {
  item: TestimonialItem;
  index: number;
  align: 'left' | 'right';
  onEdit: (entry: TestimonialItem) => void;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const staggerMs = Math.min((index % 5) * 90, 320);

  return (
    <article
      ref={panelRef}
      data-revealed={revealed ? 'true' : 'false'}
      style={{ '--t-delay': `${staggerMs}ms` } as CSSProperties}
      className={`t-editorial-item relative flex w-full ${
        align === 'left' ? 'lg:justify-start' : 'lg:justify-end'
      }`}
    >
      {/* Large Rounded Rectangular Panel with overlapping side/upper-edge portrait */}
      <figure
        className={`t-editorial-panel group relative w-full lg:w-[82%] rounded-[28px] border border-[#DCE4EE] bg-white pt-14 pb-7 px-6 sm:pt-16 sm:pb-9 sm:px-9 lg:py-10 shadow-[0_22px_50px_-32px_rgba(16,24,32,0.22)] ${
          align === 'left'
            ? 'lg:pl-24 lg:pr-12'
            : 'lg:pr-24 lg:pl-12'
        }`}
      >
        {/* Overlapping organic portrait — sits across upper-left edge on mobile, alternating left/right side edge on desktop */}
        <div
          className={`absolute -top-11 left-6 sm:-top-12 sm:left-8 lg:top-1/2 lg:-translate-y-1/2 ${
            align === 'left'
              ? 'lg:left-[-54px]'
              : 'lg:left-auto lg:right-[-54px]'
          }`}
        >
          <OrganicProfilePortrait item={item} align={align} />
        </div>

        {/* Header Row: Prominent Name, Designation, Company · Country + subtle edit */}
        <figcaption
          className={`flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0] ${
            align === 'right' ? 'lg:flex-row-reverse lg:text-right' : ''
          }`}
        >
          <div className="space-y-1 min-w-0">
            <h4 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#111827] leading-snug">
              {item.name}
            </h4>
            <p className="text-sm font-medium t-cat-accent">{item.role}</p>
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] ${
                align === 'right' ? 'lg:justify-end' : ''
              }`}
            >
              <span>{item.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                {item.country}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onEdit(item)}
            aria-label={`Edit local preview for ${item.name}`}
            title="Edit preview or copy JSON"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-[#94A3B8] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#111827] transition-colors cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </figcaption>

        {/* Comfortable Editorial Quotation Body */}
        <div
          className={`relative pt-5 space-y-4 ${
            align === 'right' ? 'lg:text-right' : ''
          }`}
        >
          <span
            aria-hidden="true"
            className={`t-cat-accent block font-serif text-5xl leading-[0.6] opacity-40 select-none ${
              align === 'right' ? 'lg:ml-auto' : ''
            }`}
          >
            &ldquo;
          </span>
          <blockquote
            className={`text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#334155] max-w-[60ch] ${
              align === 'right' ? 'lg:ml-auto' : ''
            }`}
          >
            {item.quote}
          </blockquote>

          {/* Quiet Unboxed Reference & Demo Metadata */}
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 font-mono text-[11px] text-[#64748B] ${
              align === 'right' ? 'lg:justify-end' : ''
            }`}
          >
            <span>Reference: {item.serviceOrProject}</span>
            {item.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span className="t-cat-accent">Fictional Demo Entry</span>
              </>
            )}
          </div>
        </div>
      </figure>
    </article>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [items, setItems] = useState<TestimonialItem[]>(() => TESTIMONIALS);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<TestimonialFilter>('all');
  const [editingItem, setEditingItem] = useState<EditDraft | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleOpen = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setIsOpen(true);

    // Move keyboard focus smoothly to the Close control once revealed
    window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 180);
  };

  const handleClose = () => {
    if (!isOpen || isClosing) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsOpen(false);
      setIsClosing(false);
      triggerBtnRef.current?.focus({ preventScroll: true });
      sectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
      triggerBtnRef.current?.focus({ preventScroll: true });
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, EXIT_DURATION_MS);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Escape key closes expanded reviews (unless the Edit modal is currently open)
  useEffect(() => {
    if (!isOpen || editingItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const visibleCategories: TestimonialCategoryMeta[] =
    activeFilter === 'all'
      ? TESTIMONIAL_CATEGORY_META
      : TESTIMONIAL_CATEGORY_META.filter((cat) => cat.id === activeFilter);

  const activeCategoryIdx = TESTIMONIAL_CATEGORY_META.findIndex(
    (cat) => cat.id === activeFilter
  );

  const handleOpenEdit = (item: TestimonialItem) => {
    setEditingItem({
      id: item.id,
      name: item.name,
      role: item.role,
      organization: item.organization,
      country: item.country,
      serviceOrProject: item.serviceOrProject,
      quote: item.quote,
      avatarSrc: item.avatarSrc,
      isDemo: item.isDemo,
    });
    setCopiedId(null);
  };

  const handleSavePreview = () => {
    if (!editingItem) return;
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === editingItem.id
          ? {
              ...entry,
              name: editingItem.name.trim() || entry.name,
              role: editingItem.role.trim() || entry.role,
              organization: editingItem.organization.trim() || entry.organization,
              country: editingItem.country.trim() || entry.country,
              serviceOrProject: editingItem.serviceOrProject.trim() || entry.serviceOrProject,
              quote: editingItem.quote.trim() || entry.quote,
              avatarSrc: editingItem.avatarSrc.trim(),
              isDemo: editingItem.isDemo,
            }
          : entry
      )
    );
    setEditingItem(null);
  };

  const handleCopySnippet = async () => {
    if (!editingItem) return;
    const original = items.find((i) => i.id === editingItem.id);
    if (!original) return;
    const snippet = JSON.stringify(
      {
        id: editingItem.id,
        categoryId: original.categoryId,
        initials: original.initials,
        name: editingItem.name,
        role: editingItem.role,
        organization: editingItem.organization,
        country: editingItem.country,
        quote: editingItem.quote,
        serviceOrProject: editingItem.serviceOrProject,
        avatarSrc: editingItem.avatarSrc,
        isDemo: editingItem.isDemo,
      },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(editingItem.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const hasLocalEdits = items.some((entry, idx) => entry !== TESTIMONIALS[idx]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      data-expanded={isOpen && !isClosing ? 'true' : 'false'}
      className="t-section border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28 transition-colors duration-500"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* ---------------- INITIAL STATE: STRICTLY MINIMAL PRESENTATION ---------------- */}
        <div
          className={`flex flex-col items-center text-center mx-auto max-w-2xl transition-all duration-300 ${
            isOpen && !isClosing ? 'mb-14 sm:mb-16' : 'py-8 sm:py-14'
          }`}
        >
          <p className="font-mono text-xs text-[#64748B] tracking-[0.12em] uppercase">
            12 · Client Feedback
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111827] leading-[1.08]"
          >
            TESTIMONIALS
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-base leading-relaxed text-[#64748B] max-w-[54ch]">
            Real experiences and feedback from people I&apos;ve had the opportunity to work with.
          </p>

          {!isOpen && (
            <div className="mt-9">
              <button
                ref={triggerBtnRef}
                type="button"
                onClick={handleOpen}
                aria-expanded={isOpen}
                aria-controls="testimonials-editorial-collection"
                data-cursor="button"
                className="t-cta-btn group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-xs sm:text-[13px] font-bold tracking-[0.12em] uppercase cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6F23A]"
              >
                <span aria-hidden="true" className="t-cta-glow pointer-events-none absolute inset-0" />
                <span className="relative z-10">ACTUAL CLIENTS REVIEWS</span>
                <ArrowDownRight
                  className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </div>

        {/* ---------------- EXPANDED STATE: ALTERNATING EDITORIAL COLLECTION ---------------- */}
        {isOpen && (
          <div
            id="testimonials-editorial-collection"
            data-closing={isClosing ? 'true' : 'false'}
            className="t-collection-stage"
          >
            {/* Controls Bar: Category Navigation + Clearly Visible Close Control */}
            <div className="t-controls-bar mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#D6DFEA]">
              <div
                role="tablist"
                aria-label="Filter testimonial categories"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === 'all'}
                  onClick={() => setActiveFilter('all')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    activeFilter === 'all'
                      ? 'testimonial-filter-active bg-[#101820] text-[#F4F7F5] shadow-xs'
                      : 'bg-white border border-[#DCE4EE] text-[#475569] hover:border-[#94A3B8] hover:text-[#111827]'
                  }`}
                >
                  All ({items.length})
                </button>
                {TESTIMONIAL_CATEGORY_META.map((cat) => {
                  const isSelected = activeFilter === cat.id;
                  const count = items.filter((e) => e.categoryId === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveFilter(cat.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer tabular-nums ${
                        isSelected
                          ? 'testimonial-filter-active bg-[#101820] text-[#F4F7F5] shadow-xs'
                          : 'bg-white border border-[#DCE4EE] text-[#475569] hover:border-[#94A3B8] hover:text-[#111827]'
                      }`}
                    >
                      {cat.index}. {cat.shortTitle} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
                {hasLocalEdits && (
                  <button
                    type="button"
                    onClick={() => setItems(TESTIMONIALS)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:border-[#111827] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close client reviews and return to minimal view"
                  className="inline-flex items-center gap-2 rounded-full border border-[#101820] bg-[#101820] px-4 py-2 text-xs font-semibold text-[#F4F7F5] hover:bg-[#B6F23A] hover:text-[#101820] hover:border-[#B6F23A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close Reviews
                </button>
              </div>
            </div>

            {/* Three Separated Categories with Alternating Left-Right Panels */}
            <div className="space-y-20 sm:space-y-24">
              {visibleCategories.map((category) => {
                const categoryItems = items.filter((entry) => entry.categoryId === category.id);
                return (
                  <section
                    key={category.id}
                    id={`testimonials-${category.id}`}
                    aria-labelledby={`heading-${category.id}`}
                    style={
                      {
                        '--cat-accent': category.accentHex,
                        '--cat-accent-dark': category.accentDarkHex,
                      } as CSSProperties
                    }
                    className="scroll-mt-24 space-y-12 sm:space-y-14"
                  >
                    {/* Category Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-[#D6DFEA]">
                      <div className="space-y-1.5 max-w-2xl">
                        <p className="font-mono text-xs font-semibold t-cat-accent tabular-nums">
                          Category {category.index} · {categoryItems.length} Entries
                        </p>
                        <h3
                          id={`heading-${category.id}`}
                          className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#111827]"
                        >
                          {category.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#64748B]">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Vertically Arranged Alternating Left-Right Collection */}
                    <div className="space-y-16 sm:space-y-20 lg:space-y-14 lg:px-14 pt-6">
                      {categoryItems.map((item, idx) => (
                        <EditorialReviewPanel
                          key={item.id}
                          item={item}
                          index={idx}
                          align={idx % 2 === 0 ? 'left' : 'right'}
                          onEdit={handleOpenEdit}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Category Previous/Next Links when viewing a single category */}
            {activeFilter !== 'all' && activeCategoryIdx !== -1 && (
              <div className="mt-14 pt-6 border-t border-[#D6DFEA] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (activeCategoryIdx - 1 + TESTIMONIAL_CATEGORY_META.length) %
                      TESTIMONIAL_CATEGORY_META.length;
                    setActiveFilter(TESTIMONIAL_CATEGORY_META[prevIdx].id);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous:{' '}
                  {
                    TESTIMONIAL_CATEGORY_META[
                      (activeCategoryIdx - 1 + TESTIMONIAL_CATEGORY_META.length) %
                        TESTIMONIAL_CATEGORY_META.length
                    ].shortTitle
                  }
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="font-mono text-xs text-[#64748B] hover:text-[#111827] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Show All 15 Reviews
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeCategoryIdx + 1) % TESTIMONIAL_CATEGORY_META.length;
                    setActiveFilter(TESTIMONIAL_CATEGORY_META[nextIdx].id);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Next:{' '}
                  {
                    TESTIMONIAL_CATEGORY_META[
                      (activeCategoryIdx + 1) % TESTIMONIAL_CATEGORY_META.length
                    ].shortTitle
                  }
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Bottom Close Control & Transparent Demo Notice */}
            <div className="mt-16 pt-8 border-t border-[#D6DFEA] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-xs text-[#64748B] max-w-[72ch] leading-relaxed">
                <span className="font-semibold text-[#111827]">Authenticity Note:</span> All 15
                profiles displayed here are clearly marked fictional demonstration entries with
                neutral placeholder portraits — no real clients, companies, or endorsements have
                been invented. Replace them anytime in{' '}
                <code className="font-mono text-[#111827]">src/data/portfolioData.ts</code>.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#101820] bg-[#101820] px-5 py-2.5 text-xs font-semibold text-[#F4F7F5] hover:bg-[#B6F23A] hover:text-[#101820] hover:border-[#B6F23A] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Close Reviews
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Local Preview Editor Modal (exports JSON snippet for src/data/portfolioData.ts) */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Edit Testimonial Preview"
        subtitle="Preview changes locally, then copy the JSON into src/data/portfolioData.ts"
        maxWidthClass="max-w-xl"
      >
        {editingItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">Full Name</span>
                <input
                  type="text"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">Designation / Role</span>
                <input
                  type="text"
                  value={editingItem.role}
                  onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">Company / Organisation</span>
                <input
                  type="text"
                  value={editingItem.organization}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, organization: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">Country</span>
                <input
                  type="text"
                  value={editingItem.country}
                  onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">Service / Project</span>
                <input
                  type="text"
                  value={editingItem.serviceOrProject}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, serviceOrProject: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-[#64748B]">
                  Avatar URL (optional approved photo)
                </span>
                <input
                  type="url"
                  placeholder="https://... or /assets/..."
                  value={editingItem.avatarSrc}
                  onChange={(e) => setEditingItem({ ...editingItem, avatarSrc: e.target.value })}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] text-[#64748B]">Testimonial Text</span>
              <textarea
                rows={4}
                value={editingItem.quote}
                onChange={(e) => setEditingItem({ ...editingItem, quote: e.target.value })}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm leading-relaxed text-[#111827] focus:border-[var(--accent-color)] focus:outline-none"
              />
            </label>

            <label className="flex items-center gap-2.5 text-xs text-[#475569] cursor-pointer">
              <input
                type="checkbox"
                checked={editingItem.isDemo}
                onChange={(e) => setEditingItem({ ...editingItem, isDemo: e.target.checked })}
                className="h-4 w-4 rounded border-[#CBD5E1]"
              />
              <span>Mark this entry as a fictional demonstration placeholder</span>
            </label>

            <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium text-[#111827] hover:border-[#111827] transition-colors cursor-pointer"
              >
                {copiedId === editingItem.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    Copied JSON
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy JSON Entry
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePreview}
                  className="px-4 py-2 rounded-lg bg-[#101820] text-[#F4F7F5] text-xs font-semibold hover:bg-[#B6F23A] hover:text-[#101820] transition-colors cursor-pointer"
                >
                  Apply Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
