'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Heading1,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Loader2,
  Presentation,
  RotateCcw,
  Type,
  Underline,
  X,
} from 'lucide-react';
import { downloadBlob } from '@/lib/processors/mediaProcessors';
import {
  exportTextAsDocx,
  exportTextAsPdf,
  exportTextAsPptx,
  type TextAlignment,
} from '@/lib/processors/textExportProcessors';

const FONT_FAMILIES = [
  { label: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans' },
  { label: 'Arial / Sans', value: 'Arial' },
  { label: 'Georgia (Serif)', value: 'Georgia' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Courier New (Mono)', value: 'Courier New' },
];

const FONT_SIZES = [12, 14, 16, 18, 20, 22, 24];

const COLOR_SWATCHES = ['#0F172A', '#0A2239', '#088395', '#1E3A8A', '#7C3AED', '#B91C1C'];

const DEFAULT_HTML = `<h1>Executive Summary</h1><p>Paste or write your content here. Use the toolbar above to switch fonts, adjust sizing, add headings or bullet points, and export cleanly to PDF, Word, or PowerPoint.</p><h2>Key Highlights</h2><ul><li>Format text instantly with zero sign-up required.</li><li>Download as a print-ready PDF document, editable Word (.docx) file, or 16:9 PowerPoint (.pptx) presentation.</li><li>Every heading automatically creates a fresh slide when exporting to PowerPoint.</li></ul>`;

export function TextEditorPlayground() {
  const editorRef = useRef<HTMLDivElement>(null);

  const [title, setTitle] = useState('Untitled Document');
  const [fontFamily, setFontFamily] = useState('Plus Jakarta Sans');
  const [fontSize, setFontSize] = useState(15);
  const [textColor, setTextColor] = useState('#0F172A');
  const [alignment, setAlignment] = useState<TextAlignment>('left');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const [exporting, setExporting] = useState<'pdf' | 'docx' | 'pptx' | null>(null);
  const [lastExport, setLastExport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML.trim() === '') {
      editorRef.current.innerHTML = DEFAULT_HTML;
      syncCounts();
    }
  }, []);

  useEffect(() => {
    if (!lastExport) return;
    const timer = window.setTimeout(() => {
      setLastExport(null);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [lastExport]);

  function syncCounts() {
    const text = editorRef.current?.innerText ?? '';
    const trimmed = text.trim();
    setCharCount(trimmed.length);
    setWordCount(trimmed ? trimmed.split(/\s+/).length : 0);
  }

  function execFormat(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncCounts();
  }

  function handleClear() {
    if (editorRef.current) {
      editorRef.current.innerHTML = '<p><br></p>';
      editorRef.current.focus();
      syncCounts();
    }
    setLastExport(null);
  }

  async function handleExport(format: 'pdf' | 'docx' | 'pptx') {
    const html = editorRef.current?.innerHTML ?? '';
    const plainText = editorRef.current?.innerText ?? '';
    if (!plainText.trim() && !title.trim()) {
      setError('Add some text or a title before exporting.');
      return;
    }

    setExporting(format);
    setError(null);
    setLastExport(null);

    const payload = {
      title,
      html,
      plainText,
      fontFamily,
      fontSize,
      textColor,
      alignment,
      lineHeight: 1.6,
    };

    try {
      const result =
        format === 'pdf'
          ? await exportTextAsPdf(payload)
          : format === 'docx'
            ? await exportTextAsDocx(payload)
            : await exportTextAsPptx(payload);

      downloadBlob(result.blob, result.filename);
      setLastExport(`Downloaded ${result.filename}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to export as ${format.toUpperCase()}.`);
    } finally {
      setExporting(null);
    }
  }

  return (
    <section className="flex flex-1 flex-col border-t border-slate-200/80 lg:flex-row dark:border-white/10">
      {/* Left Canvas: Rich Text Toolbar + Document Sheet */}
      <div className="eluntra-dot-grid flex flex-1 flex-col">
        {/* Sticky Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200/80 bg-white/95 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#081322]/95">
          {/* Font Family */}
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 dark:border-white/10 dark:bg-white/5">
            <Type className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
            <select
              aria-label="Font family"
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="bg-transparent text-xs font-medium text-[#0A2239] outline-none dark:text-white cursor-pointer"
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.value} value={f.value} className="text-slate-900">
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size */}
          <select
            aria-label="Font size"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-[#0A2239] outline-none dark:border-white/10 dark:bg-white/5 dark:text-white cursor-pointer"
          >
            {FONT_SIZES.map((sz) => (
              <option key={sz} value={sz} className="text-slate-900">
                {sz}px
              </option>
            ))}
          </select>

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

          {/* Inline formatting */}
          <button
            type="button"
            onClick={() => execFormat('bold')}
            title="Bold"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Bold className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => execFormat('italic')}
            title="Italic"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Italic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => execFormat('underline')}
            title="Underline"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Underline className="h-4 w-4" />
          </button>

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

          {/* Headings & Lists */}
          <button
            type="button"
            onClick={() => execFormat('formatBlock', 'h1')}
            title="Heading 1 (also starts a new PPT slide)"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Heading1 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => execFormat('formatBlock', 'h2')}
            title="Heading 2 (also starts a new PPT slide)"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Heading2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => execFormat('insertUnorderedList')}
            title="Bullet list"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => execFormat('insertOrderedList')}
            title="Numbered list"
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <ListOrdered className="h-4 w-4" />
          </button>

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

          {/* Alignment */}
          {(
            [
              { value: 'left', icon: AlignLeft, label: 'Align left' },
              { value: 'center', icon: AlignCenter, label: 'Align center' },
              { value: 'right', icon: AlignRight, label: 'Align right' },
            ] as const
          ).map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setAlignment(value)}
              title={label}
              className={`rounded-lg p-1.5 cursor-pointer ${
                alignment === value
                  ? 'bg-[#088395]/15 text-[#088395] dark:bg-cyan-400/20 dark:text-cyan-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
              }`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

          {/* Color swatches */}
          <div className="flex items-center gap-1">
            {COLOR_SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={`Set text color ${hex}`}
                onClick={() => setTextColor(hex)}
                className={`h-5 w-5 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                  textColor === hex ? 'ring-2 ring-[#088395] ring-offset-1' : 'border-slate-300'
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleClear}
            title="Clear document"
            className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>

        {/* Paper Sheet Canvas */}
        <div className="flex flex-1 justify-center overflow-y-auto px-4 py-8 sm:px-8">
          <div className="w-full max-w-[820px] rounded-2xl border border-slate-200/90 bg-white p-7 shadow-lg sm:p-12 dark:border-white/10">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Document title..."
              className="w-full border-b border-slate-200 pb-3 text-2xl font-extrabold tracking-tight text-[#0A2239] outline-none placeholder:text-slate-400 sm:text-3xl"
              style={{ fontFamily, textAlign: alignment }}
            />

            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={syncCounts}
              aria-label="Document content editor"
              className="mt-6 min-h-[420px] outline-none [&_h1]:mt-5 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2.5 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6"
              style={{
                fontFamily,
                fontSize: `${fontSize}px`,
                color: textColor,
                textAlign: alignment,
                lineHeight: 1.65,
              }}
            />
          </div>
        </div>
      </div>

      {/* Right Export Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-t border-slate-200/80 bg-white lg:w-[340px] lg:border-t-0 lg:border-l dark:border-white/10 dark:bg-[#081322]">
        <div className="p-6">
          <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
            <h2 className="text-center text-lg font-bold text-[#0A2239] dark:text-white">
              Export Document
            </h2>
            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} characters
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {/* Export PDF */}
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('pdf')}
              className="group flex w-full items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as PDF
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Print-ready A4 `.pdf` file
                  </p>
                </div>
              </div>
              {exporting === 'pdf' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>

            {/* Export Word */}
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('docx')}
              className="group flex w-full items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/12 text-blue-600 dark:text-blue-400">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as Word
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Editable Microsoft `.docx`
                  </p>
                </div>
              </div>
              {exporting === 'docx' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>

            {/* Export PowerPoint */}
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('pptx')}
              className="group flex w-full items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:text-amber-400">
                  <Presentation className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as PowerPoint
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    16:9 slide deck `.pptx`
                  </p>
                </div>
              </div>
              {exporting === 'pptx' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
            </div>
          )}
        </div>

        <div className="border-t border-slate-200/80 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-500 dark:border-white/10 dark:bg-[#060E1A] dark:text-slate-400">
          <strong className="font-semibold text-[#0A2239] dark:text-slate-200">Tip:</strong> Use{' '}
          <span className="font-semibold">H1</span> or <span className="font-semibold">H2</span>{' '}
          headings to split your document into separate slides automatically when exporting to PowerPoint.
        </div>
      </aside>

      {/* Auto-dismissing Download Toast (5 seconds) */}
      {lastExport && (
        <div
          role="status"
          aria-live="polite"
          className="animate-dropdown-in fixed right-5 bottom-6 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-emerald-500/35 bg-white/95 px-4 py-3 text-xs font-medium text-emerald-800 shadow-2xl backdrop-blur-md sm:right-8 sm:bottom-8 dark:border-emerald-400/30 dark:bg-[#061F1E]/95 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
          <span className="truncate">{lastExport}</span>
          <button
            type="button"
            onClick={() => setLastExport(null)}
            aria-label="Dismiss notification"
            className="ml-1 shrink-0 rounded-md p-0.5 text-emerald-600/70 transition-colors hover:text-emerald-900 dark:text-emerald-300/70 dark:hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
