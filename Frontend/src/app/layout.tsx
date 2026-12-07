import type { Metadata } from 'next';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';
import '../components/fan-gallery.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eluntra — Convert Image to PDF, Merge PDF, Reduce Video Size & Slides',
  description:
    'Free online tools to convert image to PDF, merge and compress PDFs, reduce video size, convert Word to PowerPoint, and design branded visuals in one workspace.',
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
  '@type': 'WebApplication',
  name: 'Eluntra',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'All',
  description:
    'Online workspace to convert image to PDF, merge PDF, compress PDF, reduce video size, convert Word to PowerPoint, and create branded designs.',
  featureList: [
    'Convert Image to PDF',
    'Merge PDF',
    'Compress PDF',
    'Split and Extract PDF Pages',
    'Reduce Video Size',
    'Video to GIF',
    'Extract Audio from Video',
    'Compress and Convert Images',
    'Convert Word to PowerPoint',
    'AI Presentation Maker',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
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
      </body>
    </html>
  );
}
