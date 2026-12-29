import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ArrowUpRight, Camera, Disc3, FileText, User, X } from 'lucide-react';
import { OFF_THE_CLOCK_DATA, type PersonalMomentItem } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

import mistyHillsImg from '../assets/images/sample_misty_hills_1798581955914.jpg';
import coffeeBookImg from '../assets/images/sample_coffee_book_1798581955052.jpg';
import architectureLightImg from '../assets/images/sample_architecture_light_1798581957717.jpg';
import nightDeskImg from '../assets/images/sample_night_desk_1798581957909.jpg';
import studyDeskImg from '../assets/images/editorial_study_desk_1798568249662.jpg';
import albumMidnightImg from '../assets/images/album_cover_midnight_1798581989697.jpg';
import albumSynthwaveImg from '../assets/images/album_cover_synthwave_1798581988584.jpg';
import albumSereneImg from '../assets/images/album_cover_serene_1798581989092.jpg';

type FolderId = 'photos' | 'me' | 'albums' | 'feed';

interface FolderDef {
  id: FolderId;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  meta: string;
  /** Subtle accent used only for icon badge tint, micro label, and faint hover aura */
  accentHex: string;
  accentLightBg: string;
  glowRgba: string;
  borderRgba: string;
  darkAccent: string;
  /** Two sample images/covers peeking out from inside the white layered 3D folder */
  peekBack: { src: string; alt: string };
  peekFront: { src: string; alt: string };
  floatDuration: string;
  floatDelay: string;
  baseRotX: number;
  baseRotY: number;
}

interface SampleAlbumItem {
  id: string;
  slotLabel: string;
  title: string;
  mood: string;
  format: string;
  coverSrc: string;
  coverAlt: string;
}

interface MeSnapshotItem {
  id: string;
  title: string;
  label: string;
  caption: string;
  imageSrc: string;
  altText: string;
}

const SAMPLE_PHOTOS: PersonalMomentItem[] = [
  {
    id: 'photo-01',
    title: 'Misty Morning Hills',
    category: 'Sample Visual',
    locationOrDate: 'Replaceable Frame 01',
    caption: 'Sample atmospheric landscape image — replace anytime with your own photography.',
    imageSrc: mistyHillsImg,
    altText: 'Sample photograph of misty morning hills above calm water',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-02',
    title: 'Sketchbook & Coffee',
    category: 'Sample Visual',
    locationOrDate: 'Replaceable Frame 02',
    caption: 'Sample sunlit table study — swap with a personal desk, cafe, or travel shot.',
    imageSrc: coffeeBookImg,
    altText: 'Sample photograph of a sunlit sketchbook, pen, and coffee cup on linen',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-03',
    title: 'Golden Light Courtyard',
    category: 'Sample Visual',
    locationOrDate: 'Replaceable Frame 03',
    caption: 'Sample minimalist architectural light frame for the archive gallery.',
    imageSrc: architectureLightImg,
    altText: 'Sample photograph of minimalist concrete and glass architecture in warm light',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-04',
    title: 'Late-Night Workspace',
    category: 'Sample Visual',
    locationOrDate: 'Replaceable Frame 04',
    caption: 'Sample evening desk atmosphere — swap in your own favourite setup photo.',
    imageSrc: nightDeskImg,
    altText: 'Sample photograph of a calm dusk desk with warm lamp and headphones',
    aspectClass: 'aspect-[4/3]',
  },
];

const ME_SNAPSHOTS: MeSnapshotItem[] = [
  {
    id: 'me-snap-01',
    title: 'Morning Reading & Notes',
    label: 'Sample Snapshot',
    caption: 'Placeholder lifestyle frame representing quiet study and creative sketching.',
    imageSrc: coffeeBookImg,
    altText: 'Sample image of sketchbook and coffee in morning light',
  },
  {
    id: 'me-snap-02',
    title: 'Evening Build Sessions',
    label: 'Sample Snapshot',
    caption: 'Placeholder atmosphere representing late-night frontend exploration.',
    imageSrc: nightDeskImg,
    altText: 'Sample image of a developer desk lit by a warm lamp at dusk',
  },
  {
    id: 'me-snap-03',
    title: 'Focused Study Desk',
    label: 'Sample Snapshot',
    caption: 'Editorial studio frame representing structured CS learning and note-taking.',
    imageSrc: studyDeskImg,
    altText: 'Editorial photograph of a clean study desk with notebooks and laptop',
  },
];

const SAMPLE_ALBUMS: SampleAlbumItem[] = [
  {
    id: 'album-01',
    slotLabel: 'Sample Slot 01',
    title: 'Midnight Horizon',
    mood: 'Atmospheric · Lo-Fi Texture',
    format: 'Editable Cover Art',
    coverSrc: albumMidnightImg,
    coverAlt: 'Sample abstract album cover showing a deep indigo horizon and thin cyan line',
  },
  {
    id: 'album-02',
    slotLabel: 'Sample Slot 02',
    title: 'Prism Drift',
    mood: 'Electronic · Layered Synth',
    format: 'Editable Cover Art',
    coverSrc: albumSynthwaveImg,
    coverAlt: 'Sample abstract album cover with translucent violet and amber glass waves',
  },
  {
    id: 'album-03',
    slotLabel: 'Sample Slot 03',
    title: 'Still Water Echo',
    mood: 'Indie · Calm Instrumental',
    format: 'Editable Cover Art',
    coverSrc: albumSereneImg,
    coverAlt: 'Sample risograph album cover of a pale teal sun reflected in ripples',
  },
];

const FEED_THUMBNAILS = [
  { src: architectureLightImg, alt: 'Sample architectural light study thumbnail' },
  { src: mistyHillsImg, alt: 'Sample calm landscape thumbnail' },
  { src: albumSereneImg, alt: 'Sample minimalist graphic art thumbnail' },
];

const ARCHIVE_FOLDERS: FolderDef[] = [
  {
    id: 'photos',
    code: '01',
    title: 'PHOTOS',
    subtitle: 'Visual Memories',
    summary: 'Personal photography, places, light studies, and creative snapshots.',
    meta: '4 Sample Frames',
    accentHex: '#0284C7',
    accentLightBg: '#F0F9FF',
    glowRgba: 'rgba(14, 165, 233, 0.24)',
    borderRgba: 'rgba(14, 165, 233, 0.48)',
    darkAccent: '#38BDF8',
    peekBack: { src: mistyHillsImg, alt: 'Misty hills preview inside Photos folder' },
    peekFront: { src: architectureLightImg, alt: 'Architecture light preview inside Photos folder' },
    floatDuration: '6.2s',
    floatDelay: '0s',
    baseRotX: 9,
    baseRotY: -12,
  },
  {
    id: 'me',
    code: '02',
    title: 'ME',
    subtitle: 'Beyond the Portfolio',
    summary: 'Personal interests, creative routines, curiosity habits, and everyday life.',
    meta: '3 Confirmed · Samples',
    accentHex: '#7C3AED',
    accentLightBg: '#F5F3FF',
    glowRgba: 'rgba(124, 58, 237, 0.22)',
    borderRgba: 'rgba(139, 92, 246, 0.48)',
    darkAccent: '#A78BFA',
    peekBack: { src: coffeeBookImg, alt: 'Sketchbook and coffee preview inside Me folder' },
    peekFront: { src: nightDeskImg, alt: 'Evening workspace preview inside Me folder' },
    floatDuration: '7.0s',
    floatDelay: '-1.7s',
    baseRotX: 8,
    baseRotY: -6,
  },
  {
    id: 'albums',
    code: '03',
    title: 'FAVOURITE ALBUMS',
    subtitle: 'Music Collection',
    summary: 'Favourite album artwork, artists, and personal listening discoveries.',
    meta: '3 Sample Covers',
    accentHex: '#A21CAF',
    accentLightBg: '#FDF4FF',
    glowRgba: 'rgba(192, 38, 211, 0.22)',
    borderRgba: 'rgba(217, 70, 239, 0.46)',
    darkAccent: '#E879F9',
    peekBack: { src: albumMidnightImg, alt: 'Midnight horizon sample album sleeve' },
    peekFront: { src: albumSynthwaveImg, alt: 'Prism drift sample album sleeve' },
    floatDuration: '6.6s',
    floatDelay: '-3.2s',
    baseRotX: 8,
    baseRotY: 6,
  },
  {
    id: 'feed',
    code: '04',
    title: 'FEED',
    subtitle: 'Curiosity Stream',
    summary: 'Technology discoveries, design inspiration, and ideas currently being explored.',
    meta: '3 Notes · Previews',
    accentHex: '#0F766E',
    accentLightBg: '#F0FDFA',
    glowRgba: 'rgba(20, 184, 166, 0.24)',
    borderRgba: 'rgba(45, 212, 191, 0.48)',
    darkAccent: '#2DD4BF',
    peekBack: { src: albumSereneImg, alt: 'Minimal graphic preview inside Feed folder' },
    peekFront: { src: studyDeskImg, alt: 'Study desk preview inside Feed folder' },
    floatDuration: '7.4s',
    floatDelay: '-2.3s',
    baseRotX: 9,
    baseRotY: 12,
  },
];

const FOLDER_ICONS: Record<FolderId, typeof Camera> = {
  photos: Camera,
  me: User,
  albums: Disc3,
  feed: FileText,
};

/**
 * Shared White Floating Layered 3D Folder geometry used across all 4 Off the
 * Clock items. Crisp pearl-white back shell, two fanned inner photo/album
 * cards, and a glossy frosted white front flap that stays white in both light
 * and dark themes.
 */
function Layered3DFolder({ folder }: { folder: FolderDef }) {
  const Icon = FOLDER_ICONS[folder.id];
  const isAlbumFolder = folder.id === 'albums';

  return (
    <div
      aria-hidden="true"
      className="f3d-viewport relative mx-auto h-[148px] w-[192px] md:h-[100px] md:w-[130px] lg:h-[132px] lg:w-[172px] xl:h-[158px] xl:w-[206px] select-none"
    >
      <div
        className="f3d-float relative h-full w-full"
        style={{
          animationDuration: folder.floatDuration,
          animationDelay: folder.floatDelay,
        }}
      >
        <div className="f3d-rig relative h-full w-full">
          {/* Layer 0: Soft grounded ambient shadow */}
          <span className="f3d-shadow pointer-events-none absolute inset-x-[4%] bottom-[-7px] h-[30%] rounded-full" />

          {/* Layer 1: Rear white tabbed folder shell */}
          <div className="f3d-layer f3d-back absolute inset-0">
            <svg viewBox="0 0 180 136" className="h-full w-full overflow-visible" fill="none">
              <defs>
                <linearGradient
                  id={`lf-back-${folder.id}`}
                  x1="0"
                  y1="0"
                  x2="180"
                  y2="136"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#F5F7FA" />
                  <stop offset="100%" stopColor="#E5EBF3" />
                </linearGradient>
              </defs>
              <path
                d="M18 10 H62 C69 10 73 14 77 21 L81 26 C84 30 88 32 93 32 H162 C171 32 178 39 178 48 V114 C178 124 170 132 160 132 H20 C10 132 2 124 2 114 V26 C2 17 9 10 18 10 Z"
                fill={`url(#lf-back-${folder.id})`}
                stroke="#CFD8E3"
                strokeWidth="1.25"
              />
              <path
                d="M18 11.75 H60 C66.5 11.75 70.5 15 74.5 21.5"
                stroke="#FFFFFF"
                strokeOpacity="0.95"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Subtle internal aura between separated white layers */}
          <span className="f3d-inner-glow pointer-events-none absolute inset-x-[10%] top-[24%] bottom-[16%] rounded-2xl" />

          {/* Layer 2: Rear peeking photo / album sleeve */}
          <div className="f3d-layer f3d-sheet-a f3d-sheet-frame absolute left-[9%] top-[12%] h-[64%] w-[54%] overflow-hidden rounded-[9px] p-[3px]">
            <img
              src={folder.peekBack.src}
              alt=""
              loading="lazy"
              className="h-full w-full rounded-[6px] object-cover"
            />
          </div>

          {/* Layer 3: Front peeking photo / album sleeve (+ subtle vinyl disc edge for Albums) */}
          {isAlbumFolder && (
            <span className="f3d-layer f3d-vinyl absolute right-[13%] top-[20%] h-[50%] aspect-square rounded-full" />
          )}
          <div className="f3d-layer f3d-sheet-b f3d-sheet-frame absolute right-[9%] top-[15%] h-[64%] w-[54%] overflow-hidden rounded-[9px] p-[3px]">
            <img
              src={folder.peekFront.src}
              alt=""
              loading="lazy"
              className="h-full w-full rounded-[6px] object-cover"
            />
          </div>

          {/* Layer 4: Front crisp frosted-white rounded folder cover flap */}
          <div className="f3d-layer f3d-front absolute inset-0">
            <svg viewBox="0 0 180 136" className="h-full w-full overflow-visible" fill="none">
              <defs>
                <linearGradient
                  id={`lf-front-${folder.id}`}
                  x1="4"
                  y1="44"
                  x2="176"
                  y2="132"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                  <stop offset="52%" stopColor="#F9FBFD" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#EDF2F7" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient
                  id={`lf-gloss-${folder.id}`}
                  x1="0"
                  y1="44"
                  x2="140"
                  y2="130"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.16" />
                </linearGradient>
              </defs>
              <rect
                x="2"
                y="46"
                width="176"
                height="86"
                rx="17"
                fill={`url(#lf-front-${folder.id})`}
                stroke="#D6DFEA"
                strokeWidth="1.25"
              />
              <rect
                x="3.5"
                y="47.5"
                width="173"
                height="83"
                rx="15.5"
                fill={`url(#lf-gloss-${folder.id})`}
              />
              <path
                d="M20 47.6 H160"
                stroke="#FFFFFF"
                strokeOpacity="0.98"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Subtle moulded grip ridge on white front cover */}
              <rect x="74" y="54" width="32" height="3" rx="1.5" fill="#DCE4EE" />
            </svg>

            {/* Cursor-tracked soft pearl highlight across the white front cover */}
            <span className="f3d-sheen pointer-events-none absolute left-[1.5%] right-[1.5%] top-[34%] bottom-[3%] rounded-[16px]" />

            {/* Subtle icon badge & folder numeral on white flap */}
            <div className="pointer-events-none absolute left-[10%] right-[10%] bottom-[13%] flex items-end justify-between">
              <span
                className="f3d-front-badge inline-flex h-7 w-7 lg:h-9 lg:w-9 items-center justify-center rounded-xl shadow-xs"
                style={{
                  backgroundColor: folder.accentLightBg,
                  color: folder.accentHex,
                  border: '1px solid #E2E8F0',
                }}
              >
                <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] lg:text-xs font-semibold tracking-wider text-slate-400">
                {folder.code}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OffTheClock() {
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [activeFolder, setActiveFolder] = useState<FolderId | null>(null);
  const [selectedMoment, setSelectedMoment] = useState<PersonalMomentItem | null>(null);
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanHoverTilt(mqFine.matches && !mqReduced.matches);
    sync();
    mqFine.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqFine.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  // Body scroll lock & Escape close for expanded folder modal & photo lightbox
  useEffect(() => {
    if (!activeFolder && !selectedMoment) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedMoment) setSelectedMoment(null);
        else setActiveFolder(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeFolder, selectedMoment]);

  // Restrained cursor-driven 3D tilt & sheen via CSS variables (zero React re-renders)
  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>, folder: FolderDef) => {
    if (!canHoverTilt || e.pointerType === 'touch') return;
    const el = cardRefs.current[folder.id];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    const rotY = (nx - 0.5) * 18;
    const rotX = (0.5 - ny) * 15;

    el.style.setProperty('--f3d-rx', `${rotX.toFixed(2)}deg`);
    el.style.setProperty('--f3d-ry', `${rotY.toFixed(2)}deg`);
    el.style.setProperty('--f3d-fx', `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty('--f3d-fy', `${(ny * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = (folder: FolderDef) => {
    const el = cardRefs.current[folder.id];
    if (!el) return;
    el.style.setProperty('--f3d-rx', `${folder.baseRotX}deg`);
    el.style.setProperty('--f3d-ry', `${folder.baseRotY}deg`);
    el.style.setProperty('--f3d-fx', '35%');
    el.style.setProperty('--f3d-fy', '28%');
  };

  const currentFolder = ARCHIVE_FOLDERS.find((f) => f.id === activeFolder) ?? null;

  return (
    <section
      id="off-the-clock"
      aria-labelledby="off-the-clock-heading"
      className="bg-white border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#64748B]">11 · {OFF_THE_CLOCK_DATA.heading}</p>
            <h2
              id="off-the-clock-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
            >
              {OFF_THE_CLOCK_DATA.subheading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#64748B]">
              {OFF_THE_CLOCK_DATA.intro}
            </p>
          </div>
          <p className="font-mono text-xs text-[#64748B] shrink-0">
            Personal Archive · 4 White Folders
          </p>
        </ScrollReveal>

        {/* ---------------- ONE-ROW 4-FOLDER SHOWCASE ---------------- */}
        {/* Mobile: smooth horizontal snap scroll without page overflow | Tablet & Desktop: 1 centered 4-column row */}
        <div className="f3d-row -mx-4 flex overflow-x-auto snap-x snap-mandatory gap-5 px-4 pb-6 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:gap-4 md:px-0 md:pb-0 lg:gap-6 items-stretch">
          {ARCHIVE_FOLDERS.map((folder, idx) => (
            <ScrollReveal
              key={folder.id}
              delay={idx * 65}
              className="w-[260px] shrink-0 snap-center md:w-auto md:shrink h-full"
            >
              <button
                ref={(el) => {
                  cardRefs.current[folder.id] = el;
                }}
                type="button"
                onClick={() => setActiveFolder(folder.id)}
                onPointerMove={(e) => handlePointerMove(e, folder)}
                onPointerLeave={() => handlePointerLeave(folder)}
                data-cursor="button"
                aria-label={`Open ${folder.title} folder — ${folder.subtitle}`}
                style={
                  {
                    '--f3d-glow': folder.glowRgba,
                    '--f3d-border': folder.borderRgba,
                    '--folder-accent': folder.accentHex,
                    '--folder-accent-dark': folder.darkAccent,
                    '--f3d-rx': `${folder.baseRotX}deg`,
                    '--f3d-ry': `${folder.baseRotY}deg`,
                    '--f3d-fx': '35%',
                    '--f3d-fy': '28%',
                  } as CSSProperties
                }
                className="f3d-card group relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-[#EEF2F6] px-4 py-6 md:px-3.5 md:py-5 lg:px-5 lg:py-7 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]"
              >
                {/* Upper stage: Big White Floating Layered 3D Folder with peeking images/albums */}
                <div className="flex flex-1 flex-col items-center justify-center">
                  <div className="pt-3 pb-5 lg:pb-6 w-full flex items-center justify-center">
                    <Layered3DFolder folder={folder} />
                  </div>

                  <p className="archive-folder-label font-mono text-[10px] lg:text-[10.5px] font-medium tracking-[0.12em] uppercase">
                    {folder.subtitle}
                  </p>
                  <h3 className="mt-1 text-base lg:text-lg font-extrabold tracking-[-0.02em] text-[#111827] leading-snug">
                    {folder.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] line-clamp-2 max-w-[26ch]">
                    {folder.summary}
                  </p>
                </div>

                {/* Bottom metadata / action */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#D8E0EA] pt-3.5 font-mono text-[10.5px]">
                  <span className="text-[#64748B] truncate">{folder.meta}</span>
                  <span className="archive-folder-label inline-flex shrink-0 items-center gap-0.5 font-semibold transition-transform duration-200 group-hover:translate-x-0.5">
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-4 md:mt-8 text-xs text-[#64748B] max-w-[70ch] leading-relaxed">
          <span className="md:hidden">Swipe horizontally to browse all four folders. </span>
          Hover any white folder to fan out the previews inside. Sample photography and abstract
          album covers are placeholder visuals you can swap anytime with your own items in{' '}
          <code className="font-mono text-[#111827]">src/data/portfolioData.ts</code>.
        </p>
      </div>

      {/* ---------------- Classic Expanded Folder Modal ---------------- */}
      {currentFolder && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="folder-expanded-title"
        >
          <div
            className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-[3px] transition-opacity"
            onClick={() => setActiveFolder(null)}
            aria-hidden="true"
          />

          <div className="animate-modal-in relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.35)]">
            <div
              aria-hidden="true"
              className="h-[3px] w-full"
              style={{ backgroundColor: currentFolder.accentHex }}
            />

            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 sm:px-8">
              <div className="space-y-1">
                <p
                  className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase"
                  style={{ color: currentFolder.accentHex }}
                >
                  Folder {currentFolder.code} · {currentFolder.subtitle}
                </p>
                <h3
                  id="folder-expanded-title"
                  className="text-2xl font-bold tracking-tight text-[#111827]"
                >
                  {currentFolder.title}
                </h3>
                <p className="text-sm text-[#64748B]">{currentFolder.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFolder(null)}
                aria-label="Close folder"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-[#111827] hover:text-white hover:border-[#111827] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {currentFolder.id === 'photos' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SAMPLE_PHOTOS.map((moment) => (
                      <button
                        key={moment.id}
                        type="button"
                        onClick={() => setSelectedMoment(moment)}
                        className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-left transition-all hover:border-[#0284C7] hover:shadow-md cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                          <img
                            src={moment.imageSrc}
                            alt={moment.altText}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 space-y-1">
                          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#64748B]">
                            <span>{moment.category}</span>
                            <span className="text-[#0284C7]">Inspect →</span>
                          </div>
                          <p className="text-sm font-semibold text-[#111827]">{moment.title}</p>
                          <p className="text-xs leading-relaxed text-[#64748B] line-clamp-2">
                            {moment.caption}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    Sample placeholder frames shown above — replace them with your personal photos
                    anytime.
                  </p>
                </div>
              )}

              {currentFolder.id === 'me' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {ME_SNAPSHOTS.map((snap) => (
                      <button
                        key={snap.id}
                        type="button"
                        onClick={() =>
                          setSelectedMoment({
                            id: snap.id,
                            title: snap.title,
                            category: snap.label,
                            locationOrDate: 'Replaceable Frame',
                            caption: snap.caption,
                            imageSrc: snap.imageSrc,
                            altText: snap.altText,
                            aspectClass: 'aspect-[4/3]',
                          })
                        }
                        className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-left transition-all hover:border-[#7C3AED] hover:shadow-md cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                          <img
                            src={snap.imageSrc}
                            alt={snap.altText}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <p className="font-mono text-[10px] text-[#7C3AED]">{snap.label}</p>
                          <p className="text-xs font-semibold text-[#111827] mt-0.5 truncate">
                            {snap.title}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <ul className="divide-y divide-[#E2E8F0]">
                    {OFF_THE_CLOCK_DATA.enjoyments.map((item) => (
                      <li key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p
                            className={`font-semibold ${
                              item.verified
                                ? 'text-base text-[#111827]'
                                : 'font-mono text-sm text-[#7C3AED]'
                            }`}
                          >
                            {item.title}
                          </p>
                          <span
                            className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                            style={{
                              borderColor: item.verified ? '#DDD6FE' : '#CBD5E1',
                              color: item.verified ? '#7C3AED' : '#64748B',
                              backgroundColor: item.verified ? '#F5F3FF' : 'transparent',
                            }}
                          >
                            {item.verified ? 'Confirmed Interest' : 'Editable'}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#475569]">{item.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentFolder.id === 'albums' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {SAMPLE_ALBUMS.map((album) => (
                      <button
                        key={album.id}
                        type="button"
                        onClick={() =>
                          setSelectedMoment({
                            id: album.id,
                            title: album.title,
                            category: album.slotLabel,
                            locationOrDate: album.mood,
                            caption:
                              'Original abstract sample album artwork. Replace with your own favourite album cover and artist details anytime.',
                            imageSrc: album.coverSrc,
                            altText: album.coverAlt,
                            aspectClass: 'aspect-square',
                          })
                        }
                        className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-left transition-all hover:border-[#A21CAF] hover:shadow-md cursor-pointer"
                      >
                        <div className="relative aspect-square w-full overflow-hidden bg-[#0F172A]">
                          <img
                            src={album.coverSrc}
                            alt={album.coverAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#A21CAF]">
                            {album.slotLabel}
                          </p>
                          <p className="text-sm font-bold text-[#111827]">{album.title}</p>
                          <p className="text-xs text-[#64748B]">{album.mood}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    These are custom sample abstract covers so you can preview the vinyl collection
                    layout — swap in your own favourite albums and artists anytime in{' '}
                    <code className="font-mono text-[#111827]">src/data/portfolioData.ts</code>.
                  </p>
                </div>
              )}

              {currentFolder.id === 'feed' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {OFF_THE_CLOCK_DATA.curiosityNotes.map((item, idx) => {
                      const thumb = FEED_THUMBNAILS[idx % FEED_THUMBNAILS.length];
                      return (
                        <article
                          key={item.id}
                          className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0]">
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="p-4 space-y-2 flex-1">
                            <p className="font-mono text-[10.5px] text-[#0F766E]">{item.label}</p>
                            <h4 className="font-mono text-xs font-semibold text-[#111827] break-words">
                              {item.title}
                            </h4>
                            <p className="text-xs leading-relaxed text-[#475569]">{item.note}</p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    Thumbnails above are sample visual previews paired with your editable curiosity
                    notes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Individual Photo / Cover Lightbox */}
      {selectedMoment && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedMoment.title}
        >
          <div
            className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-xs"
            onClick={() => setSelectedMoment(null)}
            aria-hidden="true"
          />
          <div className="animate-modal-in relative z-10 w-full max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] text-[#2563EB]">
                  {selectedMoment.category} · {selectedMoment.locationOrDate}
                </p>
                <h4 className="text-lg font-bold text-[#111827] mt-0.5">{selectedMoment.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMoment(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedMoment.imageSrc ? (
              <img
                src={selectedMoment.imageSrc}
                alt={selectedMoment.altText}
                className="max-h-[58vh] w-full rounded-xl object-contain bg-[#F1F5F9]"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center space-y-2">
                <Camera className="h-8 w-8 text-[#2563EB]/75 mx-auto" aria-hidden="true" />
                <p className="font-mono text-sm text-[#111827]">{selectedMoment.title}</p>
                <p className="text-xs text-[#64748B]">
                  Editable photograph slot in{' '}
                  <code className="font-mono text-[#111827]">src/data/portfolioData.ts</code>
                </p>
              </div>
            )}

            <p className="text-sm leading-relaxed text-[#475569]">{selectedMoment.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
