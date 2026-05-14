import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { ExternalLink } from '@/components/icons';

export default function CalculatorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-50/70 dark:bg-[#0b1020]/70 border-b border-subtle">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-end pl-16 lg:pl-8 gap-4">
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
        </header>

        <main className="flex-1">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">{children}</div>
        </main>

        <footer className="max-w-3xl mx-auto w-full px-5 sm:px-8 py-8">
          <div className="border-t border-subtle pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-slate-500 dark:text-slate-400">
            <div>
              © {new Date().getFullYear()}{' '}
              <a
                href="https://sandeepkafle.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 dark:text-slate-300 underline underline-offset-4 decoration-slate-300 dark:decoration-slate-700 hover:decoration-slate-700 dark:hover:decoration-slate-400 transition-colors"
              >
                Sandeep Kafle
              </a>
              . Verify against the relevant design code before use.
            </div>
            <Link href="/" className="link-muted">
              ← All calculators
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
