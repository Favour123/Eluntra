import type { Metadata } from 'next';
import { PdfToAudioPlayground } from '@/components/playground/PdfToAudioPlayground';
import { ToolShell } from '@/components/playground/ToolShell';
import { ToolJsonLd } from '@/components/seo/ToolJsonLd';
import { ToolSeoContent } from '@/components/seo/ToolSeoContent';
import { SITE_URL, getSeoPage } from '@/data/seoPages';

const seoPage = getSeoPage('pdf-to-audio');

export const metadata: Metadata = seoPage
  ? {
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
      keywords: seoPage.keywords,
      alternates: { canonical: '/pdf-to-audio' },
      openGraph: {
        title: seoPage.metaTitle,
        description: seoPage.metaDescription,
        url: `${SITE_URL}/pdf-to-audio`,
        siteName: 'Eluntra',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: seoPage.metaTitle,
        description: seoPage.metaDescription,
      },
    }
  : {
      title: 'PDF to Audio Podcast & Briefing — Eluntra',
      description:
        'Turn any PDF report, research paper, or document into a spoken executive audio briefing or 2-speaker AI podcast.',
      alternates: { canonical: '/pdf-to-audio' },
    };

export default function PdfToAudioPage() {
  return (
    <ToolShell>
      {seoPage && <ToolJsonLd page={seoPage} />}
      <PdfToAudioPlayground />
      {seoPage && <ToolSeoContent page={seoPage} />}
    </ToolShell>
  );
}
