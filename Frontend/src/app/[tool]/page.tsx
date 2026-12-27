import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FilePlayground } from '@/components/playground/FilePlayground';
import { ToolShell } from '@/components/playground/ToolShell';
import { ToolJsonLd } from '@/components/seo/ToolJsonLd';
import { ToolSeoContent } from '@/components/seo/ToolSeoContent';
import {
  PROGRAMMATIC_TOOL_SLUGS,
  SITE_URL,
  getSeoPage,
  resolveBaseToolSlug,
} from '@/data/seoPages';

interface ToolPageProps {
  params: Promise<{ tool: string }>;
}

export function generateStaticParams() {
  return PROGRAMMATIC_TOOL_SLUGS.map((tool) => ({ tool }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { tool } = await params;
  const seoPage = getSeoPage(tool);
  if (!seoPage) {
    return { title: 'Tool Not Found — Eluntra' };
  }

  return {
    title: seoPage.metaTitle,
    description: seoPage.metaDescription,
    keywords: seoPage.keywords,
    alternates: {
      canonical: `/${seoPage.slug}`,
    },
    openGraph: {
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
      url: `${SITE_URL}/${seoPage.slug}`,
      siteName: 'Eluntra',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
    },
  };
}

export default async function StandaloneToolPage({ params }: ToolPageProps) {
  const { tool } = await params;
  const baseSlug = resolveBaseToolSlug(tool);
  const seoPage = getSeoPage(tool);

  if (!baseSlug || !seoPage) {
    notFound();
  }

  return (
    <ToolShell>
      <ToolJsonLd page={seoPage} />
      <FilePlayground slug={baseSlug} />
      <ToolSeoContent page={seoPage} />
    </ToolShell>
  );
}
