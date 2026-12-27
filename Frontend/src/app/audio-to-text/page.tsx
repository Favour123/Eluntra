import type { Metadata } from 'next';
import { AudioToTextPlayground } from '@/components/playground/AudioToTextPlayground';
import { ToolShell } from '@/components/playground/ToolShell';
import { ToolJsonLd } from '@/components/seo/ToolJsonLd';
import { ToolSeoContent } from '@/components/seo/ToolSeoContent';
import { SITE_URL, getSeoPage } from '@/data/seoPages';

const seoPage = getSeoPage('audio-to-text');

export const metadata: Metadata = seoPage
  ? {
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
      keywords: seoPage.keywords,
      alternates: { canonical: '/audio-to-text' },
      openGraph: {
        title: seoPage.metaTitle,
        description: seoPage.metaDescription,
        url: `${SITE_URL}/audio-to-text`,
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
      title: 'Audio to Transcript & Structured Notes — Eluntra',
      description:
        'Transcribe meetings, lectures, and videos into clean transcripts, summaries, and action items, then export directly to PDF, Word (.docx), or PowerPoint (.pptx).',
      alternates: { canonical: '/audio-to-text' },
    };

export default function AudioToTextPage() {
  return (
    <ToolShell>
      {seoPage && <ToolJsonLd page={seoPage} />}
      <AudioToTextPlayground />
      {seoPage && <ToolSeoContent page={seoPage} />}
    </ToolShell>
  );
}
