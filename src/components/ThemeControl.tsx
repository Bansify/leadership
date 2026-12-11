import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type ThemePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'leadership-theme';
const LEGACY_STORAGE_KEY = 'ceo-profile-theme';
const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)';
const THEME_EVENT = 'bansify-theme-change';

const DARK_THEME_COLOR = '#111116';
const LIGHT_THEME_COLOR = '#f3f4fa';

function getStoredPreference(): ThemePreference {
  try {
    const value =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (value === 'light' || value === 'dark' || value === 'system') return value;
  } catch {
    // If storage is unavailable, the site still follows the system theme.
  }
  return 'system';
}

function updateThemeColor(preference: ThemePreference) {
  const followsDark =
    preference === 'dark' ||
    (preference === 'system' && window.matchMedia(SYSTEM_THEME_QUERY).matches);
  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute('content', followsDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
}

function applyPreference(preference: ThemePreference, persist = true) {
  if (preference === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', preference);
  }

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Keep the current choice for this visit if storage is unavailable.
    }
    window.dispatchEvent(new CustomEvent<ThemePreference>(THEME_EVENT, { detail: preference }));
  }

  updateThemeColor(preference);
}

interface ThemeControlProps {
  className?: string;
}

export function ThemeControl({ className = '' }: ThemeControlProps) {
  const [preference, setPreference] = useState<ThemePreference>('system');

  useEffect(() => {
    const storedPreference = getStoredPreference();
    setPreference(storedPreference);
    applyPreference(storedPreference, false);

    const handleSync = (event: Event) => {
      const customEvent = event as CustomEvent<ThemePreference>;
      if (customEvent.detail) {
        setPreference(customEvent.detail);
      }
    };
    window.addEventListener(THEME_EVENT, handleSync);
    return () => window.removeEventListener(THEME_EVENT, handleSync);
  }, []);

  useEffect(() => {
    updateThemeColor(preference);
    if (preference !== 'system') return undefined;

    const systemTheme = window.matchMedia(SYSTEM_THEME_QUERY);
    const syncThemeColor = () => updateThemeColor('system');
    syncThemeColor();
    systemTheme.addEventListener('change', syncThemeColor);
    return () => systemTheme.removeEventListener('change', syncThemeColor);
  }, [preference]);

  const toggleTheme = () => {
    const isDark =
      preference === 'dark' ||
      (preference === 'system' && window.matchMedia(SYSTEM_THEME_QUERY).matches);
    const nextPreference: ThemePreference = isDark ? 'light' : 'dark';
    setPreference(nextPreference);
    applyPreference(nextPreference);
  };

  return (
    <button
      className={`theme-trigger${className ? ` ${className}` : ''}`}
      type="button"
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      onClick={toggleTheme}
    >
      <Sun className="theme-icon-sun" size={18} strokeWidth={1.9} aria-hidden="true" />
      <Moon className="theme-icon-moon" size={18} strokeWidth={1.9} aria-hidden="true" />
    </button>
  );
}
