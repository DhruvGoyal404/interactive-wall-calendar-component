import { Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Interactive Wall Calendar | Date Range Picker & Notes',
    template: '%s | Wall Calendar',
  },
  description:
    'A stunning, interactive wall calendar component featuring date range selection, integrated notes, seasonal themes with AI-generated hero images, page-flip animations, Indian public holiday markers, dark mode, and a skeuomorphic physical calendar aesthetic. Built with Next.js & React.',
  keywords: [
    'interactive calendar',
    'wall calendar',
    'date range picker',
    'React calendar component',
    'Next.js calendar',
    'seasonal themes',
    'Indian holidays calendar',
    'date picker UI',
    'calendar notes',
    'responsive calendar',
    'dark mode calendar',
    'frontend challenge',
  ],
  authors: [{ name: 'Wall Calendar' }],
  creator: 'Wall Calendar',
  publisher: 'Vercel',
  metadataBase: new URL('https://interactive-wall-calendar.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Interactive Wall Calendar — Seasonal Themes & Date Range Picker',
    description:
      'A premium, interactive wall calendar with date range selection, integrated notes, 12 AI-generated hero images, page-flip animation, Indian holiday markers, and responsive dark/light mode design.',
    url: 'https://interactive-wall-calendar.vercel.app',
    siteName: 'Interactive Wall Calendar',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interactive Wall Calendar — Date Range Picker & Notes',
    description:
      'A stunning physical wall calendar brought to life in the browser. Season-aware themes, flip animations, holiday markers, and integrated notes.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0ede6' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1117' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>{children}</body>
    </html>
  );
}
