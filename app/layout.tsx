import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/lib/language-context';

export const metadata: Metadata = {
  metadataBase: new URL('https://yara-alsiamy.dev'),
  title: {
    default: 'Yara Ismail Alsiamy — Artificial Intelligence Graduate & ML Engineer',
    template: '%s — Yara Ismail Alsiamy',
  },
  description:
    'Yara Ismail Alsiamy is an Artificial Intelligence graduate and Machine Learning engineer building intelligent systems that solve real-world problems across computer vision, NLP, and generative AI.',
  keywords: [
    'Yara Ismail Alsiamy',
    'يارا إسماعيل السيامي',

    'Artificial Intelligence',
    'Machine Learning Engineer',
    'Computer Vision',
    'Natural Language Processing',
    'Generative AI',
    'Digital Twin',
    'Business Analyst',
    'Umm Al-Qura University',
  ],
  authors: [{ name: 'Yara Ismail Alsiamy' }],
  creator: 'Yara Ismail Alsiamy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yara-alsiamy.dev',
    siteName: 'Yara Ismail Alsiamy',
    title: 'Yara Ismail Alsiamy — Artificial Intelligence Graduate',
    description:
      'Building intelligent systems that solve real-world problems across machine learning, computer vision, and generative AI.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yara Ismail Alsiamy — Artificial Intelligence Graduate',
    description:
      'Building intelligent systems that solve real-world problems across machine learning, computer vision, and generative AI.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

