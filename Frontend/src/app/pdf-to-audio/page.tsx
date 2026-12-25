import type { Metadata } from 'next';
import { PdfToAudioPlayground } from '@/components/playground/PdfToAudioPlayground';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'PDF to Audio Podcast & Briefing — Eluntra',
  description:
    'Turn any PDF report, research paper, or document into a spoken executive audio briefing or 2-speaker AI podcast.',
};

export default function PdfToAudioPage() {
  return (
    <ToolShell>
      <PdfToAudioPlayground />
    </ToolShell>
  );
}
