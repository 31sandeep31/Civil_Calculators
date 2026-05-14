import type { Metadata } from 'next';
import './globals.css';
import ThemeScript from '@/components/ThemeScript';

export const metadata: Metadata = {
  title: {
    default: 'Sandeep Kafle — Calculators',
    template: '%s · Sandeep Kafle',
  },
  description:
    'Civil, water-supply and hydraulics calculators for design work. Crack width, head loss, pump power, population forecast, and more.',
  metadataBase: new URL('https://calculator.sandeepkafle.com.np'),
  authors: [{ name: 'Sandeep Kafle', url: 'https://sandeepkafle.com.np' }],
  icons: {
    icon: [
      {
        url:
          'data:image/svg+xml;utf8,' +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#4338ca"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#g)"/><rect x="7" y="6.5" width="18" height="6" rx="1.5" fill="#fff" fill-opacity="0.95"/><circle cx="11" cy="18" r="1.5" fill="#fff"/><circle cx="16" cy="18" r="1.5" fill="#fff"/><circle cx="21" cy="18" r="1.5" fill="#fff"/><circle cx="11" cy="23" r="1.5" fill="#fff"/><circle cx="16" cy="23" r="1.5" fill="#fff"/><circle cx="21" cy="23" r="1.5" fill="#fff"/></svg>`
          ),
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen antialiased">{children}</body>
    </html>
  );
}
