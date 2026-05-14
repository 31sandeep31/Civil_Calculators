'use client';

import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon, MonitorIcon } from './icons';

type Theme = 'light' | 'dark' | 'system';

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('dark', isDark);
  root.dataset.theme = theme;
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as Theme | null) ?? 'system';
    setTheme(stored);
    setMounted(true);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if ((localStorage.getItem('theme') as Theme | null) === 'system' || !localStorage.getItem('theme')) {
        applyTheme('system');
      }
    };
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const update = (next: Theme) => {
    setTheme(next);
    localStorage.setItem('theme', next);
    applyTheme(next);
  };

  const opts: { value: Theme; label: string; Icon: typeof SunIcon }[] = [
    { value: 'light', label: 'Light', Icon: SunIcon },
    { value: 'system', label: 'System', Icon: MonitorIcon },
    { value: 'dark', label: 'Dark', Icon: MoonIcon },
  ];

  if (!mounted) {
    return <div className={compact ? 'h-8 w-[88px]' : 'h-9 w-[140px]'} aria-hidden />;
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={[
        'inline-flex items-center rounded-full border bg-white p-0.5 shadow-sm',
        'border-slate-200 dark:border-slate-700 dark:bg-slate-900',
      ].join(' ')}
    >
      {opts.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => update(value)}
            className={[
              compact ? 'h-7 w-7' : 'h-8 px-2.5',
              'inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-medium transition',
              active
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200',
            ].join(' ')}
          >
            <Icon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
