'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useMemo } from 'react';
import { calcsByCategory, categoryOrder } from '@/lib/calculators';
import {
  BrandMark,
  MenuIcon,
  ArrowLeft,
  ExternalLink,
  SearchIcon,
  CategoryIcon,
  categoryColor,
} from './icons';
import ThemeToggle from './ThemeToggle';

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const grouped = calcsByCategory();

  const filtered = useMemo(() => {
    if (!query.trim()) return grouped;
    const q = query.toLowerCase();
    const out: typeof grouped = {} as typeof grouped;
    for (const cat of categoryOrder) {
      out[cat] = grouped[cat].filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.short.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }
    return out;
  }, [grouped, query]);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-3 left-3 z-40 surface-elev border border-subtle rounded-xl p-2.5 shadow-soft
                   transition-transform duration-200 ease-smooth hover:scale-[1.05]"
        aria-label="Toggle sidebar"
      >
        <MenuIcon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 animate-fade-in"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={[
          'fixed lg:sticky top-0 left-0 z-30 h-screen w-72 shrink-0',
          'surface border-r border-subtle',
          'overflow-y-auto flex flex-col',
          'transition-transform duration-300 ease-smooth',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        <div className="px-5 pt-5 pb-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <BrandMark className="h-8 w-8 transition-transform duration-300 ease-smooth group-hover:rotate-[-6deg]" />
            <div className="leading-tight">
              <div className="text-[13px] font-semibold text-slate-900 dark:text-slate-100">
                Sandeep Kafle
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">calculators</div>
            </div>
          </Link>
        </div>

        <div className="px-3">
          <div className="relative">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="search"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input pl-9 py-2 text-[13px] rounded-lg"
            />
          </div>
        </div>

        <nav className="px-3 py-4 flex-1">
          <Link
            href="/"
            className={[
              'flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] mb-4',
              'transition-colors duration-200 ease-smooth',
              pathname === '/'
                ? 'bg-brand-50 text-brand-700 font-medium dark:bg-brand-950/50 dark:text-brand-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100/60 dark:hover:bg-slate-800/40',
            ].join(' ')}
            onClick={() => setOpen(false)}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All calculators
          </Link>

          {categoryOrder.map((cat) => {
            const list = filtered[cat];
            if (list.length === 0) return null;
            const color = categoryColor[cat];
            return (
              <div key={cat} className="mb-5">
                <div className="flex items-center gap-2 px-3 mb-1.5">
                  <span className={['inline-flex h-5 w-5 items-center justify-center rounded-md ring-1', color.bg, color.ring, color.text].join(' ')}>
                    <CategoryIcon category={cat} className="h-3 w-3" />
                  </span>
                  <span className="smallcaps text-slate-500 dark:text-slate-400">
                    {cat}
                  </span>
                </div>
                <ul>
                  {list.map((c) => {
                    const href = `/calculators/${c.slug}/`;
                    const active = pathname === href || pathname === href.replace(/\/$/, '');
                    return (
                      <li key={c.slug} className="relative">
                        {active && (
                          <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-brand-600 dark:bg-brand-400" />
                        )}
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          className={[
                            'block rounded-lg pl-4 pr-3 py-1.5 text-[13px]',
                            'transition-colors duration-200 ease-smooth',
                            active
                              ? 'bg-brand-50 text-brand-700 font-medium dark:bg-brand-950/40 dark:text-brand-300'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100/60 dark:hover:bg-slate-800/40',
                          ].join(' ')}
                        >
                          {c.short}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          {query && categoryOrder.every((cat) => filtered[cat].length === 0) && (
            <div className="text-[13px] text-slate-500 dark:text-slate-400 px-3 py-6 text-center">
              No match for &ldquo;{query}&rdquo;.
            </div>
          )}
        </nav>

        <div className="px-3 py-4 border-t border-subtle space-y-3">
          <div className="flex justify-center">
            <ThemeToggle />
          </div>
          <a
            href="https://sandeepkafle.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[12px]
                       text-slate-500 hover:text-slate-900 hover:bg-slate-100/60
                       dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/40
                       transition-all duration-200 ease-smooth"
          >
            <span>sandeepkafle.com.np</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </aside>
    </>
  );
}
