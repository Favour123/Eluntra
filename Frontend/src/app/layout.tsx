import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { EluntraChatWidget } from '@/components/chat/EluntraChat';
import { SITE_URL } from '@/data/seoPages';
import './globals.css';
import '../components/fan-gallery.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  title: 'Eluntra — Convert Image to PDF, Merge PDF, Reduce Video Size & Slides',
  description:
    'Free online tools to convert image to PDF, merge and compress PDFs, reduce video size, convert Word to PowerPoint, and design branded visuals in one workspace.',
  icons: {
    icon: [{ url: '/favicon-christmas.png', type: 'image/png' }],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Eluntra — Convert Image to PDF, Merge PDF, Reduce Video Size & Slides',
    description:
      'Convert image to PDF, merge PDF files, reduce video size, turn Word docs into PowerPoint slides, and edit images in one simple workspace.',
    siteName: 'Eluntra',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eluntra — Convert Image to PDF, Merge PDF, Reduce Video Size & Slides',
    description:
      'Convert image to PDF, merge PDFs, reduce video size, and build presentations in one simple workspace.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Eluntra',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      description:
        'Browser-local PDF, image, video, audio, document, and AI presentation productivity workspace with zero watermarks and no sign-up required.',
      sameAs: ['https://github.com/Favour123/Eluntra'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Eluntra',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'Eluntra',
      url: SITE_URL,
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'All',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      description:
        'Online workspace to convert image to PDF, merge and compress PDFs, compress and convert video & audio, clean audio, transcribe audio to Word/PDF/PPTX, turn PDFs into audio podcasts, and edit rich documents.',
      featureList: [
        'Convert Image to PDF',
        'Merge PDF',
        'Compress PDF',
        'Reduce Video Size & Convert Video (MP4, MOV, WebM, GIF)',
        'Compress & Convert Images (JPG, PNG, WebP)',
        'Audio Tools (Compress Audio, MP3 Converter, MP4/Video to MP3, Audio Converter)',
        'Audio Cleaner & Silence Trimmer',
        'AI Audio to Transcript & Structured Notes (PDF, Word, PowerPoint)',
        'AI PDF to Audio Podcast & Briefing',
        'Word-Grade Text Editor (PDF, DOCX, PPTX Export)',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-slate-900 antialiased selection:bg-cyan-100 selection:text-slate-950 dark:bg-[#050C16] dark:text-slate-100"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <EluntraChatWidget />
      </body>
    </html>
  );
}
