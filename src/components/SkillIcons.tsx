import {
  Code2,
  Compass,
  Grid2x2,
  Layers,
  LayoutTemplate,
  MonitorSmartphone,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Terminal,
  Video,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
  className?: string;
}

/**
 * Lightweight inline SVG marks for key technologies and tools, paired with
 * clean Lucide icons for design capabilities. Zero external requests, full
 * light/dark legibility.
 */
export function SkillIcon({ name, className = 'h-4.5 w-4.5' }: SkillIconProps) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 7.5h8l-.4 3.5H8.5l.3 3.3 3.2 1 3.2-1 .3-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M7.8 7.8h8.4l-1 4.2H9.2l-.3 2.5 3.1 1 3.1-1 .4-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 9.5v6.2c0 1.2-.7 1.8-1.7 1.8-.7 0-1.2-.3-1.5-.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.7 10.7c-.4-.7-1-1-1.9-1-1 0-1.7.5-1.7 1.4 0 .8.6 1.2 1.7 1.5l.6.2c1.1.3 1.7.8 1.7 1.8 0 1.1-.9 1.9-2.2 1.9-1.1 0-1.9-.5-2.3-1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 8.7v6.6M9.2 7c2.4 0 3.2 2.5 5.6 2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5.4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 3.5 5.4 3.8 5.4 3.8a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 10.2c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 4L21 19.5H3L12 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="currentColor" fillOpacity="0.12" />
        </svg>
      );

    case 'Visual Studio Code':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M16.5 3.5l4 1.9v13.2l-4 1.9L4 9.2l2-1.8 10.5 7.7V3.5z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M16.5 3.5L4 14.8l2 1.8 10.5-7.7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'Adobe Photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.5 16V8.2h2.4c1.3 0 2.1.7 2.1 1.9s-.8 1.9-2.1 1.9H7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.8 11.4c-.3-.5-.8-.8-1.5-.8-.8 0-1.3.4-1.3 1s.5.9 1.3 1.1c1 .3 1.6.7 1.6 1.5s-.7 1.4-1.7 1.4c-.8 0-1.4-.3-1.7-.9" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        </svg>
      );

    case 'Adobe Illustrator':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.2 16l2.8-7.8 2.8 7.8M8.1 13.5h3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.8 10.8V16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15.8" cy="8.2" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'CapCut':
      return <Video className={className} aria-hidden="true" />;

    case 'Microsoft Office':
      return <Grid2x2 className={className} aria-hidden="true" />;

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3.5c-2.6 0-3.2 1.1-3.2 2.5V8h6.4v1H6.5C5.1 9 4 10.1 4 12s1.1 3 2.5 3H8v-1.8c0-1.4 1.1-2.5 2.5-2.5h4.2c1.2 0 2.1-.9 2.1-2.1V6c0-1.4-1.1-2.5-4.8-2.5z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
          <path d="M12 20.5c2.6 0 3.2-1.1 3.2-2.5V16H8.8v-1h8.7c1.4 0 2.5-1.1 2.5-3s-1.1-3-2.5-3H16v1.8c0 1.4-1.1 2.5-2.5 2.5H9.3c-1.2 0-2.1.9-2.1 2.1V18c0 1.4 1.1 2.5 4.8 2.5z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        </svg>
      );

    case 'Cybersecurity':
      return <ShieldCheck className={className} aria-hidden="true" />;

    case 'C':
      return <Terminal className={className} aria-hidden="true" />;

    case 'Responsive Web Design':
      return <MonitorSmartphone className={className} aria-hidden="true" />;

    case 'Frontend Development':
      return <Code2 className={className} aria-hidden="true" />;

    case 'Logo Design':
      return <PenTool className={className} aria-hidden="true" />;

    case 'Brand Identity Design':
      return <Compass className={className} aria-hidden="true" />;

    case 'Graphic Design':
      return <Palette className={className} aria-hidden="true" />;

    case 'Web Design':
      return <LayoutTemplate className={className} aria-hidden="true" />;

    case 'UI Design':
    case 'Interface Design':
      return <Layers className={className} aria-hidden="true" />;

    case 'Visual Design':
      return <Sparkles className={className} aria-hidden="true" />;

    case 'Layout Design':
      return <Grid2x2 className={className} aria-hidden="true" />;

    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
