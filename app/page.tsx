'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { calcsByCategory, categoryOrder, calculators } from '@/lib/calculators';
import {
  BrandMark,
  CategoryIcon,
  categoryColor,
  ChevronRight,
  ExternalLink,
  SearchIcon,
} from '@/components/icons';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const [query, setQuery] = useState('');
  const grouped = calcsByCategory();
  const total = calculators.length;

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

  const noMatches = categoryOrder.every((cat) => filtered[cat].length === 0);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Decorative aura blobs */}
      <div
        className="aura"
        style={{ width: 500, height: 500, top: -180, left: -100, background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
      />
      <div
        className="aura"
        style={{ width: 420, height: 420, top: -120, right: -80, background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)' }}
      />
      <div
        className="aura"
        style={{ width: 380, height: 380, top: 240, left: '50%', transform: 'translateX(-50%)', background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />

      {/* Top nav */}
      <header className="relative z-20 sticky top-0 backdrop-blur-xl bg-slate-50/70 dark:bg-[#0b1020]/70 border-b border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <BrandMark className="h-8 w-8 transition-transform duration-300 ease-smooth group-hover:rotate-[-6deg]" />
            <div className="leading-tight">
              <div className="text-[13px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Sandeep Kafle
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:block">
                calculators
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="https://sandeepkafle.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[12px] link-muted"
            >
              sandeepkafle.com.np
              <ExternalLink className="h-3 w-3" />
            </a>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-16 animate-fade-up">
        <div className="flex justify-center mb-8">
          <span className="pill">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-pulse-soft" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            v1 · {total} calculators · free forever
          </span>
        </div>

        <h1 className="text-center text-[44px] sm:text-[72px] leading-[1.02] tracking-[-0.035em] font-bold text-slate-900 dark:text-slate-50">
          Engineering calculators<br />
          that <span className="gradient-text">just work</span>.
        </h1>
        <p className="mx-auto mt-6 text-center text-slate-600 dark:text-slate-400 max-w-xl text-[16px] sm:text-[17px] leading-relaxed">
          Crack-width checks, head loss, pumps, population forecasts — fast, bookmarkable,
          dark-mode ready. No signup. No tracking.
        </p>

        {/* Search */}
        <div className="mx-auto mt-10 max-w-xl">
          <div className="relative group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 transition-colors duration-200 group-focus-within:text-brand-500" />
            <input
              type="search"
              placeholder="Search across all calculators…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input pl-12 pr-4 py-3.5 text-[15px] rounded-2xl shadow-soft"
            />
          </div>
        </div>

        {/* Category quick tiles */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {categoryOrder.map((cat, i) => {
            const c = categoryColor[cat];
            const count = grouped[cat].length;
            return (
              <a
                key={cat}
                href={`#cat-${i}`}
                className={[
                  'card-glow card p-3 group cursor-pointer',
                  'hover:shadow-lift hover:border-slate-300 dark:hover:border-slate-700',
                  'animate-fade-up',
                ].join(' ')}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={['inline-flex h-8 w-8 items-center justify-center rounded-lg ring-1', c.bg, c.ring, c.text].join(' ')}
                  >
                    <CategoryIcon category={cat} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {cat}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">{count} tools</div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Calculator sections */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pb-24">
        {noMatches ? (
          <div className="py-20 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-900 mb-4">
              <SearchIcon className="h-7 w-7 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-[15px]">
              No calculators match <span className="font-semibold text-slate-900 dark:text-slate-100">&ldquo;{query}&rdquo;</span>
            </p>
            <button onClick={() => setQuery('')} className="mt-4 btn-ghost">
              Clear search
            </button>
          </div>
        ) : (
          categoryOrder.map((cat, ci) => {
            const list = filtered[cat];
            if (list.length === 0) return null;
            const c = categoryColor[cat];
            return (
              <section
                key={cat}
                id={`cat-${ci}`}
                className="pt-12 sm:pt-16 scroll-mt-20 animate-fade-up"
                style={{ animationDelay: `${ci * 30}ms` }}
              >
                <div className="flex items-end justify-between mb-6 gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={['inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1', c.bg, c.ring, c.text].join(' ')}
                    >
                      <CategoryIcon category={cat} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        {cat}
                      </h2>
                      <p className="text-[13px] text-slate-500 dark:text-slate-400">
                        {list.length} {list.length === 1 ? 'calculator' : 'calculators'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {list.map((calc, i) => (
                    <Link
                      key={calc.slug}
                      href={`/calculators/${calc.slug}/`}
                      className="card card-glow p-5 group relative overflow-hidden
                                 hover:shadow-lift hover:border-slate-300 dark:hover:border-slate-700
                                 animate-fade-up"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      {/* Decorative accent stripe */}
                      <div
                        className={['absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300', c.bg.replace('bg-', 'bg-').replace('/20', '/80').replace('/30', '/80')].join(' ')}
                      />

                      <div className="flex items-start justify-between gap-3 mb-3">
                        <span
                          className={['inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 ease-smooth group-hover:scale-110', c.bg, c.ring, c.text].join(' ')}
                        >
                          <CategoryIcon category={cat} className="h-5 w-5" />
                        </span>
                        <ChevronRight className="chev-drift h-4 w-4 mt-3 text-slate-300 dark:text-slate-600 group-hover:text-slate-700 dark:group-hover:text-slate-300" />
                      </div>

                      <h3 className="text-[15px] font-semibold text-slate-900 dark:text-slate-100 tracking-tight leading-snug">
                        {calc.short}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-3">
                        {calc.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      <footer className="relative z-10 border-t border-subtle bg-white/30 dark:bg-slate-900/20 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 grid gap-6 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <BrandMark className="h-7 w-7" />
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Sandeep Kafle Calculators
              </span>
            </div>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
              A free, growing collection of civil and water-supply engineering tools.
            </p>
          </div>
          <div>
            <div className="smallcaps text-slate-500 dark:text-slate-400 mb-2">Author</div>
            <a
              href="https://sandeepkafle.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium link-muted"
            >
              sandeepkafle.com.np
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div>
            <div className="smallcaps text-slate-500 dark:text-slate-400 mb-2">About</div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              © {new Date().getFullYear()} Sandeep Kafle. Verify against the relevant design code before use.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
