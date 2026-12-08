import type { Metadata } from 'next';
import { TextEditorPlayground } from '@/components/playground/TextEditorPlayground';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'Text Editor & Document Playground — Eluntra',
  description:
    'Paste or write text, customize fonts and formatting, and download directly as PDF, Word (.docx), or PowerPoint (.pptx).',
};

export default function TextEditorPage() {
  return (
    <ToolShell>
      <TextEditorPlayground />
    </ToolShell>
  );
}
