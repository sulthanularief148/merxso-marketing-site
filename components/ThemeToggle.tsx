'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Pref = 'light' | 'dark' | 'system';

function resolve(pref: Pref): 'light' | 'dark' {
  if (pref !== 'system') return pref;
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
  const [pref, setPref] = useState<Pref>('system');

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') setPref(stored);
  }, []);

  const theme = resolve(pref);

  const toggle = () => {
    const next: Pref = theme === 'dark' ? 'light' : 'dark';
    setPref(next);
    localStorage.setItem('theme', next);
    document.documentElement.dataset.theme = next;
    document.documentElement.dataset.themePref = next;
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="relative grid h-9 w-9 place-items-center rounded-full text-ink-secondary transition-colors hover:text-ink"
    >
      <Sun
        aria-hidden="true"
        className="theme-toggle-icon absolute h-[18px] w-[18px]"
        data-shown={theme === 'light'}
        strokeWidth={1.75}
      />
      <Moon
        aria-hidden="true"
        className="theme-toggle-icon absolute h-[18px] w-[18px]"
        data-shown={theme === 'dark'}
        strokeWidth={1.75}
      />
    </button>
  );
}
