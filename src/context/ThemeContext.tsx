import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AppearanceMode = 'light' | 'dark';

export type AccentKey =
  | 'blue'
  | 'teal'
  | 'violet'
  | 'emerald'
  | 'orange'
  | 'rose';

export interface AccentDefinition {
  key: AccentKey;
  label: string;
  color: string;
  hover: string;
  darkColor: string;
  darkHover: string;
  softLight: string;
  softDark: string;
  contrast: string;
}

export const ACCENT_OPTIONS: AccentDefinition[] = [
  {
    key: 'blue',
    label: 'Electric Blue',
    color: '#2563EB',
    hover: '#1D4ED8',
    darkColor: '#60A5FA',
    darkHover: '#93C5FD',
    softLight: 'rgba(37, 99, 235, 0.1)',
    softDark: 'rgba(96, 165, 250, 0.16)',
    contrast: '#FFFFFF',
  },
  {
    key: 'teal',
    label: 'Teal',
    color: '#0D9488',
    hover: '#0F766E',
    darkColor: '#2DD4BF',
    darkHover: '#5EEAD4',
    softLight: 'rgba(13, 148, 136, 0.11)',
    softDark: 'rgba(45, 212, 191, 0.16)',
    contrast: '#FFFFFF',
  },
  {
    key: 'violet',
    label: 'Violet',
    color: '#7C3AED',
    hover: '#6D28D9',
    darkColor: '#A78BFA',
    darkHover: '#C4B5FD',
    softLight: 'rgba(124, 58, 237, 0.11)',
    softDark: 'rgba(167, 139, 250, 0.17)',
    contrast: '#FFFFFF',
  },
  {
    key: 'emerald',
    label: 'Emerald Green',
    color: '#059669',
    hover: '#047857',
    darkColor: '#34D399',
    darkHover: '#6EE7B7',
    softLight: 'rgba(5, 150, 105, 0.11)',
    softDark: 'rgba(52, 211, 153, 0.16)',
    contrast: '#FFFFFF',
  },
  {
    key: 'orange',
    label: 'Warm Orange',
    color: '#EA580C',
    hover: '#C2410C',
    darkColor: '#FB923C',
    darkHover: '#FDBA74',
    softLight: 'rgba(234, 88, 12, 0.11)',
    softDark: 'rgba(251, 146, 60, 0.16)',
    contrast: '#FFFFFF',
  },
  {
    key: 'rose',
    label: 'Rose Pink',
    color: '#E11D48',
    hover: '#BE123C',
    darkColor: '#FB7185',
    darkHover: '#FDA4AF',
    softLight: 'rgba(225, 29, 72, 0.11)',
    softDark: 'rgba(251, 113, 133, 0.16)',
    contrast: '#FFFFFF',
  },
];

const STORAGE_APPEARANCE = 'naeemur-appearance';
const STORAGE_ACCENT = 'naeemur-accent';

interface ThemeContextValue {
  appearance: AppearanceMode;
  accent: AccentKey;
  accentDef: AccentDefinition;
  toggleAppearance: () => void;
  setAppearance: (mode: AppearanceMode) => void;
  setAccent: (key: AccentKey) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialAppearance(): AppearanceMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_APPEARANCE);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialAccent(): AccentKey {
  if (typeof window === 'undefined') return 'blue';
  try {
    const saved = window.localStorage.getItem(STORAGE_ACCENT);
    if (ACCENT_OPTIONS.some((o) => o.key === saved)) {
      return saved as AccentKey;
    }
  } catch {
    // ignore storage errors
  }
  return 'blue';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [appearance, setAppearanceState] = useState<AppearanceMode>(getInitialAppearance);
  const [accent, setAccentState] = useState<AccentKey>(getInitialAccent);

  const accentDef = useMemo(
    () => ACCENT_OPTIONS.find((o) => o.key === accent) ?? ACCENT_OPTIONS[0],
    [accent]
  );

  // Sync DOM attributes, CSS variables, theme-color meta, and localStorage
  useEffect(() => {
    const root = document.documentElement;
    const isDark = appearance === 'dark';

    root.classList.toggle('dark', isDark);
    root.dataset.theme = appearance;
    root.dataset.accent = accent;

    const mainColor = isDark ? accentDef.darkColor : accentDef.color;
    const hoverColor = isDark ? accentDef.darkHover : accentDef.hover;
    const softColor = isDark ? accentDef.softDark : accentDef.softLight;
    // Ensure strong button text contrast in dark mode where accents are brighter pastels
    const contrastColor = isDark ? '#0B1120' : '#FFFFFF';

    root.style.setProperty('--accent-color', mainColor);
    root.style.setProperty('--accent-solid', accentDef.color);
    root.style.setProperty('--accent-hover', hoverColor);
    root.style.setProperty('--accent-soft', softColor);
    root.style.setProperty('--accent-contrast', contrastColor);
    root.style.setProperty('--accent-blue', mainColor);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0B1120' : '#F8FAFC');
    }

    try {
      window.localStorage.setItem(STORAGE_APPEARANCE, appearance);
      window.localStorage.setItem(STORAGE_ACCENT, accent);
    } catch {
      // ignore storage errors
    }
  }, [appearance, accent, accentDef]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      appearance,
      accent,
      accentDef,
      toggleAppearance: () => setAppearanceState((prev) => (prev === 'dark' ? 'light' : 'dark')),
      setAppearance: setAppearanceState,
      setAccent: setAccentState,
    }),
    [appearance, accent, accentDef]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
