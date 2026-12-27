import type { Metadata } from 'next';
import { TextEditorPlayground } from '@/components/playground/TextEditorPlayground';
import { ToolShell } from '@/components/playground/ToolShell';
import { ToolJsonLd } from '@/components/seo/ToolJsonLd';
import { ToolSeoContent } from '@/components/seo/ToolSeoContent';
import { SITE_URL, getSeoPage } from '@/data/seoPages';

const seoPage = getSeoPage('text-editor');

export const metadata: Metadata = seoPage
  ? {
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
      keywords: seoPage.keywords,
      alternates: { canonical: '/text-editor' },
      openGraph: {
        title: seoPage.metaTitle,
        description: seoPage.metaDescription,
        url: `${SITE_URL}/text-editor`,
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
      title: 'Text Editor & Document Playground — Eluntra',
      description:
        'Paste or write text, customize fonts and formatting, and download directly as PDF, Word (.docx), or PowerPoint (.pptx).',
      alternates: { canonical: '/text-editor' },
    };

export default function TextEditorPage() {
  return (
    <ToolShell>
      {seoPage && <ToolJsonLd page={seoPage} />}
      <TextEditorPlayground />
      {seoPage && <ToolSeoContent page={seoPage} />}
    </ToolShell>
  );
}
