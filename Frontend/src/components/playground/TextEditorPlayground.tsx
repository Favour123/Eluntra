'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  CheckCircle2,
  Download,
  Eraser,
  FileSpreadsheet,
  FileText,
  Highlighter,
  ImagePlus,
  Indent,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Outdent,
  Presentation,
  Printer,
  Redo2,
  RotateCcw,
  Search,
  Strikethrough,
  Table2,
  Type,
  Underline,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { downloadBlob } from '@/lib/processors/mediaProcessors';
import {
  exportTextAsDocx,
  exportTextAsPdf,
  exportTextAsPptx,
  type PageMarginPreset,
  type PageOrientation,
  type TextAlignment,
} from '@/lib/processors/textExportProcessors';

const DRAFT_STORAGE_KEY = 'eluntra_word_draft_v1';

const FONT_FAMILIES = [
  { label: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans' },
  { label: 'Calibri / Sans', value: 'Calibri, Arial, sans-serif' },
  { label: 'Arial', value: 'Arial' },
  { label: 'Georgia (Serif)', value: 'Georgia' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Courier New (Mono)', value: 'Courier New' },
];

const FONT_SIZES = [11, 12, 14, 15, 16, 18, 20, 24, 28, 32];

const LINE_SPACINGS = [
  { label: '1.15', value: 1.15 },
  { label: '1.5', value: 1.5 },
  { label: '1.75', value: 1.75 },
  { label: '2.0', value: 2.0 },
];

const ZOOM_LEVELS = [75, 90, 100, 115, 125];

const TEXT_COLOR_SWATCHES = ['#0F172A', '#0A2239', '#088395', '#1D4ED8', '#7C3AED', '#B91C1C', '#047857'];

const HIGHLIGHT_SWATCHES = [
  { label: 'None', value: 'transparent' },
  { label: 'Yellow', value: '#FEF08A' },
  { label: 'Cyan', value: '#CFFAFE' },
  { label: 'Green', value: '#DCFCE7' },
  { label: 'Pink', value: '#FCE7F3' },
  { label: 'Amber', value: '#FFEDD5' },
];

const PARAGRAPH_STYLES = [
  { label: 'Normal', tag: 'p' },
  { label: 'Heading 1', tag: 'h1' },
  { label: 'Heading 2', tag: 'h2' },
  { label: 'Heading 3', tag: 'h3' },
  { label: 'Quote', tag: 'blockquote' },
] as const;

const MARGIN_CLASSES: Record<PageMarginPreset, string> = {
  narrow: 'px-8 py-9 sm:px-10 sm:py-10',
  normal: 'px-10 py-12 sm:px-16 sm:py-16',
  wide: 'px-12 py-14 sm:px-24 sm:py-20',
};

const DEFAULT_HTML = `<h1>Executive Summary</h1><p>Welcome to the <b>Eluntra Document Studio</b>. Format text with <i>rich inline styles</i>, <u>underlines</u>, colors, tables, and headings, then export faithfully to <b>Word (.docx)</b>, <b>PDF</b>, or <b>PowerPoint (.pptx)</b>.</p><h2>Key Highlights</h2><ul><li>Live selection-aware Word ribbon with Undo/Redo, styles, lists, spacing, and Find &amp; Replace.</li><li>Insert editable tables, links, horizontal dividers, and local images directly on an A4 canvas.</li><li>Every <b>Heading 1</b> or <b>Heading 2</b> automatically creates a fresh slide when exporting to PowerPoint.</li></ul>`;

interface ActiveFormats {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikeThrough: boolean;
  align: TextAlignment;
  unorderedList: boolean;
  orderedList: boolean;
  blockTag: string;
}

const INITIAL_ACTIVE_FORMATS: ActiveFormats = {
  bold: false,
  italic: false,
  underline: false,
  strikeThrough: false,
  align: 'left',
  unorderedList: false,
  orderedList: false,
  blockTag: 'p',
};

export function TextEditorPlayground() {
  const editorRef = useRef<HTMLDivElement>(null);
  const pageSheetRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const saveTimerRef = useRef<number | null>(null);

  const [title, setTitle] = useState('Untitled Document');
  const [fontFamily, setFontFamily] = useState('Plus Jakarta Sans');
  const [fontSize, setFontSize] = useState(15);
  const [lineHeight, setLineHeight] = useState(1.5);
  const [textColor, setTextColor] = useState('#0F172A');
  const [highlightColor, setHighlightColor] = useState('transparent');
  const [alignment, setAlignment] = useState<TextAlignment>('left');
  const [margins, setMargins] = useState<PageMarginPreset>('normal');
  const [orientation, setOrientation] = useState<PageOrientation>('portrait');
  const [zoom, setZoom] = useState(100);

  const [activeFormats, setActiveFormats] = useState<ActiveFormats>(INITIAL_ACTIVE_FORMATS);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [estPages, setEstPages] = useState(1);
  const [savedLabel, setSavedLabel] = useState('Saved locally');

  // Popovers & Find/Replace
  const [showColorMenu, setShowColorMenu] = useState<'text' | 'highlight' | null>(null);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('https://');
  const [showFindBar, setShowFindBar] = useState(false);
  const [findQuery, setFindQuery] = useState('');
  const [replaceQuery, setReplaceQuery] = useState('');
  const [findStatus, setFindStatus] = useState<string | null>(null);

  const [exporting, setExporting] = useState<'pdf' | 'docx' | 'pptx' | null>(null);
  const [lastExport, setLastExport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateMetrics = useCallback(() => {
    const text = editorRef.current?.innerText ?? '';
    const trimmed = text.trim();
    setCharCount(trimmed.length);
    setWordCount(trimmed ? trimmed.split(/\s+/).length : 0);

    const sheetHeight = pageSheetRef.current?.scrollHeight ?? 1056;
    const pageUnit = orientation === 'landscape' ? 794 : 1056;
    setEstPages(Math.max(1, Math.ceil(sheetHeight / pageUnit)));
  }, [orientation]);

  const scheduleDraftSave = useCallback(
    (overrides?: {
      title?: string;
      fontFamily?: string;
      fontSize?: number;
      lineHeight?: number;
      margins?: PageMarginPreset;
      orientation?: PageOrientation;
    }) => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
      setSavedLabel('Saving...');
      saveTimerRef.current = window.setTimeout(() => {
        try {
          const draft = {
            title: overrides?.title ?? title,
            html: editorRef.current?.innerHTML ?? DEFAULT_HTML,
            fontFamily: overrides?.fontFamily ?? fontFamily,
            fontSize: overrides?.fontSize ?? fontSize,
            lineHeight: overrides?.lineHeight ?? lineHeight,
            margins: overrides?.margins ?? margins,
            orientation: overrides?.orientation ?? orientation,
            updatedAt: Date.now(),
          };
          window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
          const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          setSavedLabel(`Saved locally · ${now}`);
        } catch {
          setSavedLabel('Local storage full');
        }
      }, 650);
    },
    [title, fontFamily, fontSize, lineHeight, margins, orientation]
  );

  // Restore saved draft on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          title?: string;
          html?: string;
          fontFamily?: string;
          fontSize?: number;
          lineHeight?: number;
          margins?: PageMarginPreset;
          orientation?: PageOrientation;
        };
        if (parsed.title) setTitle(parsed.title);
        if (parsed.fontFamily) setFontFamily(parsed.fontFamily);
        if (parsed.fontSize) setFontSize(parsed.fontSize);
        if (parsed.lineHeight) setLineHeight(parsed.lineHeight);
        if (parsed.margins) setMargins(parsed.margins);
        if (parsed.orientation) setOrientation(parsed.orientation);
        if (editorRef.current && parsed.html) {
          editorRef.current.innerHTML = parsed.html;
          updateMetrics();
          return;
        }
      }
    } catch {
      // Ignore malformed draft
    }

    if (editorRef.current && editorRef.current.innerHTML.trim() === '') {
      editorRef.current.innerHTML = DEFAULT_HTML;
      updateMetrics();
    }
  }, [updateMetrics]);

  // Re-estimate pages when orientation or margins change
  useEffect(() => {
    updateMetrics();
  }, [orientation, margins, fontSize, lineHeight, updateMetrics]);

  // Auto-dismiss download toast after 5s
  useEffect(() => {
    if (!lastExport) return;
    const timer = window.setTimeout(() => setLastExport(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastExport]);

  // Detect live selection / cursor formatting
  const refreshActiveFormats = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || !editorRef.current || !editorRef.current.contains(sel.anchorNode)) {
      return;
    }

    let align: TextAlignment = 'left';
    if (document.queryCommandState('justifyCenter')) align = 'center';
    else if (document.queryCommandState('justifyRight')) align = 'right';
    else if (document.queryCommandState('justifyFull')) align = 'justify';

    let blockTag = 'p';
    let node: Node | null = sel.anchorNode;
    while (node && node !== editorRef.current) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = (node as HTMLElement).tagName.toLowerCase();
        if (['h1', 'h2', 'h3', 'blockquote', 'p'].includes(tag)) {
          blockTag = tag;
          break;
        }
      }
      node = node.parentNode;
    }

    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikeThrough: document.queryCommandState('strikeThrough'),
      align,
      unorderedList: document.queryCommandState('insertUnorderedList'),
      orderedList: document.queryCommandState('insertOrderedList'),
      blockTag,
    });
  }, []);

  useEffect(() => {
    document.addEventListener('selectionchange', refreshActiveFormats);
    return () => document.removeEventListener('selectionchange', refreshActiveFormats);
  }, [refreshActiveFormats]);

  // Keyboard shortcuts (Ctrl+F for Find & Replace, Escape to close popovers)
  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setShowFindBar(true);
      } else if (e.key === 'Escape') {
        setShowColorMenu(null);
        setShowLinkInput(false);
        setShowFindBar(false);
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  function execFormat(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    updateMetrics();
    refreshActiveFormats();
    scheduleDraftSave();
  }

  function handleApplyAlignment(nextAlign: TextAlignment) {
    setAlignment(nextAlign);
    const cmdMap: Record<TextAlignment, string> = {
      left: 'justifyLeft',
      center: 'justifyCenter',
      right: 'justifyRight',
      justify: 'justifyFull',
    };
    execFormat(cmdMap[nextAlign]);
  }

  function handleApplyTextColor(hex: string) {
    setTextColor(hex);
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && editorRef.current?.contains(sel.anchorNode)) {
      execFormat('foreColor', hex);
    }
    setShowColorMenu(null);
  }

  function handleApplyHighlight(hex: string) {
    setHighlightColor(hex);
    execFormat('hiliteColor', hex === 'transparent' ? 'transparent' : hex);
    setShowColorMenu(null);
  }

  function handleInsertTable() {
    const tableHtml = `
      <table style="width:100%;border-collapse:collapse;margin:14px 0;">
        <thead>
          <tr>
            <th style="border:1px solid #CBD5E1;background:#F8FAFC;padding:8px 10px;text-align:left;font-weight:700;">Column 1</th>
            <th style="border:1px solid #CBD5E1;background:#F8FAFC;padding:8px 10px;text-align:left;font-weight:700;">Column 2</th>
            <th style="border:1px solid #CBD5E1;background:#F8FAFC;padding:8px 10px;text-align:left;font-weight:700;">Column 3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Item A</td>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Details</td>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Status</td>
          </tr>
          <tr>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Item B</td>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Details</td>
            <td style="border:1px solid #CBD5E1;padding:8px 10px;">Status</td>
          </tr>
        </tbody>
      </table><p><br></p>`;
    execFormat('insertHTML', tableHtml);
  }

  function handleInsertDivider() {
    execFormat('insertHTML', '<hr style="border:none;border-top:1px solid #CBD5E1;margin:18px 0;" /><p><br></p>');
  }

  function handleInsertLinkSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = linkUrl.trim();
    if (!cleaned || cleaned === 'https://') {
      setShowLinkInput(false);
      return;
    }
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && editorRef.current?.contains(sel.anchorNode)) {
      execFormat('createLink', cleaned);
    } else {
      execFormat(
        'insertHTML',
        `<a href="${cleaned.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer" style="color:#088395;text-decoration:underline;">${cleaned}</a>&nbsp;`
      );
    }
    setLinkUrl('https://');
    setShowLinkInput(false);
  }

  function handleImagePicked(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        execFormat(
          'insertHTML',
          `<p><img src="${reader.result}" alt="${file.name.replace(/"/g, '')}" style="max-width:100%;height:auto;border-radius:8px;margin:10px 0;" /></p>`
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleFindNext() {
    if (!findQuery.trim() || !editorRef.current) {
      setFindStatus(null);
      return;
    }
    const text = editorRef.current.innerText;
    const regex = new RegExp(findQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const matches = text.match(regex);
    if (!matches || matches.length === 0) {
      setFindStatus('0 matches');
      return;
    }
    setFindStatus(`${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`);
    // Highlight via browser find when supported
    const win = window as Window & { find?: (q: string) => boolean };
    if (typeof win.find === 'function') {
      win.find(findQuery);
    }
  }

  function handleReplaceAll() {
    if (!findQuery.trim() || !editorRef.current) return;
    const escaped = findQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    let replacedCount = 0;

    const walker = document.createTreeWalker(editorRef.current, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    let current = walker.nextNode();
    while (current) {
      textNodes.push(current as Text);
      current = walker.nextNode();
    }

    for (const node of textNodes) {
      const value = node.nodeValue ?? '';
      const matches = value.match(regex);
      if (matches && matches.length > 0) {
        replacedCount += matches.length;
        node.nodeValue = value.replace(regex, replaceQuery);
      }
    }

    setFindStatus(replacedCount > 0 ? `Replaced ${replacedCount}` : '0 matches');
    updateMetrics();
    scheduleDraftSave();
  }

  function handleClear() {
    if (editorRef.current) {
      editorRef.current.innerHTML = '<p><br></p>';
      editorRef.current.focus();
      updateMetrics();
      scheduleDraftSave();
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
      lineHeight,
      margins,
      orientation,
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

  function stepZoom(delta: number) {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    const nextIdx = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, idx + delta));
    setZoom(ZOOM_LEVELS[nextIdx]);
  }

  const toolbarBtn = (active: boolean) =>
    `inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
      active
        ? 'bg-[#088395]/15 text-[#088395] ring-1 ring-[#088395]/30 dark:bg-cyan-400/20 dark:text-cyan-300 dark:ring-cyan-400/35'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
    }`;

  return (
    <section className="flex flex-1 flex-col border-t border-slate-200/80 lg:flex-row dark:border-white/10">
      {/* Left Main Word Workspace */}
      <div className="flex min-w-0 flex-1 flex-col bg-slate-100/90 dark:bg-[#060E1B]">
        {/* Word-Grade Ribbon Toolbar */}
        <div className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur-md print:hidden dark:border-white/10 dark:bg-[#081322]/95">
          {/* Row 1: History, Typography, Inline Formatting, Colors */}
          <div className="flex flex-wrap items-center gap-1 border-b border-slate-100 px-3 py-2 dark:border-white/8">
            {/* History */}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('undo')}
              title="Undo (Ctrl+Z)"
              className={toolbarBtn(false)}
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('redo')}
              title="Redo (Ctrl+Y)"
              className={toolbarBtn(false)}
            >
              <Redo2 className="h-4 w-4" />
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Paragraph Style */}
            <select
              aria-label="Paragraph style"
              value={activeFormats.blockTag}
              onChange={(e) => execFormat('formatBlock', e.target.value)}
              className="h-8 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-[#0A2239] outline-none hover:border-[#088395] dark:border-white/12 dark:bg-white/5 dark:text-white"
            >
              {PARAGRAPH_STYLES.map((style) => (
                <option key={style.tag} value={style.tag} className="text-slate-900">
                  {style.label}
                </option>
              ))}
            </select>

            {/* Font Family */}
            <div className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 dark:border-white/12 dark:bg-white/5">
              <Type className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              <select
                aria-label="Font family"
                value={fontFamily}
                onChange={(e) => {
                  setFontFamily(e.target.value);
                  scheduleDraftSave({ fontFamily: e.target.value });
                }}
                className="cursor-pointer bg-transparent text-xs font-medium text-[#0A2239] outline-none dark:text-white"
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
              onChange={(e) => {
                const next = Number(e.target.value);
                setFontSize(next);
                scheduleDraftSave({ fontSize: next });
              }}
              className="h-8 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-[#0A2239] outline-none dark:border-white/12 dark:bg-white/5 dark:text-white"
            >
              {FONT_SIZES.map((sz) => (
                <option key={sz} value={sz} className="text-slate-900">
                  {sz}px
                </option>
              ))}
            </select>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Inline Formatting */}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('bold')}
              title="Bold (Ctrl+B)"
              aria-pressed={activeFormats.bold}
              className={toolbarBtn(activeFormats.bold)}
            >
              <Bold className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('italic')}
              title="Italic (Ctrl+I)"
              aria-pressed={activeFormats.italic}
              className={toolbarBtn(activeFormats.italic)}
            >
              <Italic className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('underline')}
              title="Underline (Ctrl+U)"
              aria-pressed={activeFormats.underline}
              className={toolbarBtn(activeFormats.underline)}
            >
              <Underline className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('strikeThrough')}
              title="Strikethrough"
              aria-pressed={activeFormats.strikeThrough}
              className={toolbarBtn(activeFormats.strikeThrough)}
            >
              <Strikethrough className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('removeFormat')}
              title="Clear formatting"
              className={toolbarBtn(false)}
            >
              <Eraser className="h-4 w-4" />
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Text Color Dropdown */}
            <div className="relative">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowColorMenu((prev) => (prev === 'text' ? null : 'text'))}
                title="Text color"
                className="inline-flex h-8 cursor-pointer flex-col items-center justify-center rounded-lg px-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              >
                <span className="text-xs leading-none font-bold">A</span>
                <span
                  className="mt-0.5 h-1 w-4 rounded-full"
                  style={{ backgroundColor: textColor }}
                />
              </button>
              {showColorMenu === 'text' && (
                <div className="absolute top-full left-0 z-30 mt-1.5 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-white/15 dark:bg-[#0D1B2E]">
                  {TEXT_COLOR_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleApplyTextColor(hex)}
                      aria-label={`Set text color ${hex}`}
                      className="h-5 w-5 cursor-pointer rounded-full border border-slate-300 transition-transform hover:scale-110"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <label
                    title="Custom text color"
                    className="ml-1 flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-slate-300"
                  >
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => handleApplyTextColor(e.target.value)}
                      className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Highlight Color Dropdown */}
            <div className="relative">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowColorMenu((prev) => (prev === 'highlight' ? null : 'highlight'))}
                title="Highlight color"
                className="inline-flex h-8 cursor-pointer flex-col items-center justify-center rounded-lg px-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              >
                <Highlighter className="h-3.5 w-3.5" />
                <span
                  className="mt-0.5 h-1 w-4 rounded-full border border-slate-300"
                  style={{
                    backgroundColor: highlightColor === 'transparent' ? '#FFFFFF' : highlightColor,
                  }}
                />
              </button>
              {showColorMenu === 'highlight' && (
                <div className="absolute top-full left-0 z-30 mt-1.5 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-white/15 dark:bg-[#0D1B2E]">
                  {HIGHLIGHT_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleApplyHighlight(swatch.value)}
                      title={`Highlight: ${swatch.label}`}
                      className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-slate-300 text-[9px] font-bold text-slate-500 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: swatch.value === 'transparent' ? '#FFFFFF' : swatch.value,
                      }}
                    >
                      {swatch.value === 'transparent' ? '×' : ''}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Row 2: Paragraph & Layout, Insert, Document Controls */}
          <div className="flex flex-wrap items-center gap-1 px-3 py-1.5">
            {/* Alignment */}
            {(
              [
                { value: 'left', icon: AlignLeft, label: 'Align left' },
                { value: 'center', icon: AlignCenter, label: 'Align center' },
                { value: 'right', icon: AlignRight, label: 'Align right' },
                { value: 'justify', icon: AlignJustify, label: 'Justify' },
              ] as const
            ).map(({ value, icon: Icon, label }) => (
              <button
                key={value}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleApplyAlignment(value)}
                title={label}
                aria-pressed={activeFormats.align === value}
                className={toolbarBtn(activeFormats.align === value)}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Lists & Indentation */}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('insertUnorderedList')}
              title="Bullet list"
              aria-pressed={activeFormats.unorderedList}
              className={toolbarBtn(activeFormats.unorderedList)}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('insertOrderedList')}
              title="Numbered list"
              aria-pressed={activeFormats.orderedList}
              className={toolbarBtn(activeFormats.orderedList)}
            >
              <ListOrdered className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('outdent')}
              title="Decrease indent"
              className={toolbarBtn(false)}
            >
              <Outdent className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('indent')}
              title="Increase indent"
              className={toolbarBtn(false)}
            >
              <Indent className="h-4 w-4" />
            </button>

            {/* Line Spacing */}
            <select
              aria-label="Line spacing"
              title="Line spacing"
              value={lineHeight}
              onChange={(e) => {
                const next = Number(e.target.value);
                setLineHeight(next);
                scheduleDraftSave({ lineHeight: next });
              }}
              className="ml-0.5 h-7 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-medium text-[#0A2239] outline-none dark:border-white/12 dark:bg-white/5 dark:text-white"
            >
              {LINE_SPACINGS.map((ls) => (
                <option key={ls.value} value={ls.value} className="text-slate-900">
                  Spacing {ls.label}
                </option>
              ))}
            </select>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Insert Controls */}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleInsertTable}
              title="Insert 3×3 table"
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Table2 className="h-3.5 w-3.5 text-[#088395] dark:text-cyan-400" />
              <span className="hidden sm:inline">Table</span>
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleInsertDivider}
              title="Insert horizontal divider"
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Minus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Divider</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowLinkInput((prev) => !prev)}
                title="Insert link"
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              >
                <Link2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Link</span>
              </button>
              {showLinkInput && (
                <form
                  onSubmit={handleInsertLinkSubmit}
                  className="absolute top-full left-0 z-30 mt-1.5 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-white/15 dark:bg-[#0D1B2E]"
                >
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="h-7 w-48 rounded-lg border border-slate-200 px-2 text-xs text-slate-900 outline-none focus:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="inline-flex h-7 cursor-pointer items-center rounded-lg bg-[#088395] px-2.5 text-xs font-semibold text-white hover:bg-[#0A2239]"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImagePicked}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              title="Insert image from device"
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Image</span>
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" />

            {/* Page Layout Controls */}
            <select
              aria-label="Page margins"
              title="Page margins"
              value={margins}
              onChange={(e) => {
                const next = e.target.value as PageMarginPreset;
                setMargins(next);
                scheduleDraftSave({ margins: next });
              }}
              className="h-7 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-medium text-[#0A2239] outline-none dark:border-white/12 dark:bg-white/5 dark:text-white"
            >
              <option value="narrow" className="text-slate-900">Margins: Narrow</option>
              <option value="normal" className="text-slate-900">Margins: Normal</option>
              <option value="wide" className="text-slate-900">Margins: Wide</option>
            </select>

            <select
              aria-label="Page orientation"
              title="Page orientation"
              value={orientation}
              onChange={(e) => {
                const next = e.target.value as PageOrientation;
                setOrientation(next);
                scheduleDraftSave({ orientation: next });
              }}
              className="h-7 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-medium text-[#0A2239] outline-none dark:border-white/12 dark:bg-white/5 dark:text-white"
            >
              <option value="portrait" className="text-slate-900">Portrait</option>
              <option value="landscape" className="text-slate-900">Landscape</option>
            </select>

            {/* Right-aligned utilities: Find, Print, Clear */}
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowFindBar((prev) => !prev)}
                title="Find & Replace (Ctrl+F)"
                className={toolbarBtn(showFindBar)}
              >
                <Search className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                title="Print document"
                className={toolbarBtn(false)}
              >
                <Printer className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleClear}
                title="Clear document"
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>

          {/* Collapsible Find & Replace Mini-Bar */}
          {showFindBar && (
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/80 bg-slate-50/90 px-3 py-2 text-xs dark:border-white/10 dark:bg-[#0B192C]">
              <input
                type="text"
                value={findQuery}
                onChange={(e) => setFindQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleFindNext();
                }}
                placeholder="Find..."
                className="h-7 w-40 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 outline-none focus:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white"
                autoFocus
              />
              <input
                type="text"
                value={replaceQuery}
                onChange={(e) => setReplaceQuery(e.target.value)}
                placeholder="Replace with..."
                className="h-7 w-40 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 outline-none focus:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
              <button
                type="button"
                onClick={handleFindNext}
                className="h-7 cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 font-semibold text-slate-700 hover:border-[#088395] dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
              >
                Find
              </button>
              <button
                type="button"
                onClick={handleReplaceAll}
                className="h-7 cursor-pointer rounded-lg bg-[#088395] px-2.5 font-semibold text-white hover:bg-[#0A2239]"
              >
                Replace All
              </button>
              {findStatus && (
                <span className="text-[11px] font-medium text-[#088395] dark:text-cyan-300">
                  {findStatus}
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowFindBar(false)}
                aria-label="Close Find & Replace"
                className="ml-auto cursor-pointer rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* True A4 Paper Canvas */}
        <div className="flex flex-1 justify-center overflow-auto px-4 py-8 sm:px-8">
          <div
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
            }}
            className="transition-transform duration-150 ease-out"
          >
            <div
              ref={pageSheetRef}
              className={`rounded-md border border-slate-200/95 bg-white text-slate-900 shadow-[0_12px_40px_-14px_rgba(10,34,57,0.18)] print:border-0 print:shadow-none ${
                orientation === 'landscape'
                  ? 'w-[min(1056px,calc(100vw-2rem))] min-h-[794px]'
                  : 'w-[min(794px,calc(100vw-2rem))] min-h-[1056px]'
              } ${MARGIN_CLASSES[margins]}`}
            >
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  scheduleDraftSave({ title: e.target.value });
                }}
                placeholder="Document title..."
                className="w-full border-b border-slate-200 pb-3 text-2xl font-extrabold tracking-tight text-[#0A2239] outline-none placeholder:text-slate-400 sm:text-3xl"
                style={{ fontFamily, textAlign: alignment === 'justify' ? 'left' : alignment }}
              />

              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={() => {
                  updateMetrics();
                  scheduleDraftSave();
                }}
                onKeyUp={refreshActiveFormats}
                onMouseUp={refreshActiveFormats}
                aria-label="Document content editor"
                className="mt-6 min-h-[760px] outline-none [&_a]:text-[#088395] [&_a]:underline [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#088395] [&_blockquote]:bg-slate-50 [&_blockquote]:py-2 [&_blockquote]:pr-3 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-700 [&_h1]:mt-5 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-[#0A2239] [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0A2239] [&_h3]:mt-3.5 [&_h3]:mb-1.5 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#0A2239] [&_hr]:my-4 [&_hr]:border-slate-300 [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2.5 [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-300 [&_td]:p-2 [&_th]:border [&_th]:border-slate-300 [&_th]:bg-slate-50 [&_th]:p-2 [&_th]:text-left [&_th]:font-semibold [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6"
                style={{
                  fontFamily,
                  fontSize: `${fontSize}px`,
                  color: textColor,
                  lineHeight,
                }}
              />
            </div>
          </div>
        </div>

        {/* Word-Style Bottom Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/90 bg-white/95 px-4 py-2 text-[11px] font-medium text-slate-500 print:hidden dark:border-white/10 dark:bg-[#081322]/95 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span>
              Page <strong className="text-[#0A2239] dark:text-slate-200">1</strong> of{' '}
              <strong className="text-[#0A2239] dark:text-slate-200">{estPages}</strong>
            </span>
            <span className="text-slate-300 dark:text-white/15">|</span>
            <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
            <span className="text-slate-300 dark:text-white/15">|</span>
            <span>{charCount} characters</span>
            <span className="hidden text-slate-300 sm:inline dark:text-white/15">|</span>
            <span className="hidden items-center gap-1.5 text-emerald-700 sm:inline-flex dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {savedLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepZoom(-1)}
              disabled={zoom <= ZOOM_LEVELS[0]}
              aria-label="Zoom out"
              className="rounded p-1 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-white/10 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <select
              aria-label="Zoom level"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="cursor-pointer rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold text-[#0A2239] outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              {ZOOM_LEVELS.map((z) => (
                <option key={z} value={z} className="text-slate-900">
                  {z}%
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => stepZoom(1)}
              disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
              aria-label="Zoom in"
              className="rounded p-1 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-white/10 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Export Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-t border-slate-200/80 bg-white print:hidden lg:w-[340px] lg:border-t-0 lg:border-l dark:border-white/10 dark:bg-[#081322]">
        <div className="p-6">
          <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
            <h2 className="text-center text-lg font-bold text-[#0A2239] dark:text-white">
              Export Document
            </h2>
            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} characters · {estPages}{' '}
              {estPages === 1 ? 'page' : 'pages'}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {/* Export PDF */}
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('pdf')}
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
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
                    Print-ready A4 `.pdf` ({orientation})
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
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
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
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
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
          <span className="font-semibold">Heading 1</span> or{' '}
          <span className="font-semibold">Heading 2</span> to split your document into separate slides automatically when exporting to PowerPoint. Press{' '}
          <span className="font-semibold">Ctrl+F</span> for Find &amp; Replace.
        </div>
      </aside>

      {/* Auto-dismissing Download Toast (5 seconds) */}
      {lastExport && (
        <div
          role="status"
          aria-live="polite"
          className="animate-dropdown-in fixed right-5 bottom-20 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-emerald-500/35 bg-white/95 px-4 py-3 text-xs font-medium text-emerald-800 shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-22 dark:border-emerald-400/30 dark:bg-[#061F1E]/95 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
          <span className="truncate">{lastExport}</span>
          <button
            type="button"
            onClick={() => setLastExport(null)}
            aria-label="Dismiss notification"
            className="ml-1 shrink-0 cursor-pointer rounded-md p-0.5 text-emerald-600/70 transition-colors hover:text-emerald-900 dark:text-emerald-300/70 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
