import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FilePlayground } from '@/components/playground/FilePlayground';
import { ToolShell } from '@/components/playground/ToolShell';
import {
  PLAYGROUND_SLUGS,
  PLAYGROUND_TOOLS,
  type PlaygroundToolSlug,
} from '@/data/toolRoutes';

interface ToolPageProps {
  params: Promise<{ tool: string }>;
}

function isPlaygroundSlug(value: string): value is PlaygroundToolSlug {
  return PLAYGROUND_SLUGS.includes(value as PlaygroundToolSlug);
}

export function generateStaticParams() {
  return PLAYGROUND_SLUGS.map((tool) => ({ tool }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { tool } = await params;
  if (!isPlaygroundSlug(tool)) {
    return { title: 'Tool Not Found — Eluntra' };
  }
  const config = PLAYGROUND_TOOLS[tool];
  return {
    title: `${config.title} — Eluntra`,
    description: config.subtitle,
  };
}

export default async function StandaloneToolPage({ params }: ToolPageProps) {
  const { tool } = await params;
  if (!isPlaygroundSlug(tool)) {
    notFound();
  }

  return (
    <ToolShell>
      <FilePlayground slug={tool} />
    </ToolShell>
  );
}
