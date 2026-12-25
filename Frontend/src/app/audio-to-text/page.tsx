import type { Metadata } from 'next';
import { AudioToTextPlayground } from '@/components/playground/AudioToTextPlayground';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'Audio to Transcript & Structured Notes — Eluntra',
  description:
    'Transcribe meetings, lectures, and videos into clean transcripts, summaries, and action items, then export directly to PDF, Word (.docx), or PowerPoint (.pptx).',
};

export default function AudioToTextPage() {
  return (
    <ToolShell>
      <AudioToTextPlayground />
    </ToolShell>
  );
}
