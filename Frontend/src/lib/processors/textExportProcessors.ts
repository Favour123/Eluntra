import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  PageOrientation as DocxPageOrientation,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';

export type TextAlignment = 'left' | 'center' | 'right' | 'justify';
export type PageMarginPreset = 'narrow' | 'normal' | 'wide';
export type PageOrientation = 'portrait' | 'landscape';

export interface TextRunSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  color?: string; // 6-char hex without '#'
  highlight?: string; // 6-char hex without '#'
}

export interface ParsedTextBlock {
  type: 'h1' | 'h2' | 'h3' | 'p' | 'li' | 'blockquote' | 'hr' | 'table';
  text: string;
  runs: TextRunSpan[];
  alignment?: TextAlignment;
  ordered?: boolean;
  listIndex?: number;
  rows?: TextRunSpan[][][]; // rows -> cells -> runs
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
}

export interface TextDocumentPayload {
  title: string;
  html: string;
  plainText: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
  alignment: TextAlignment;
  lineHeight: number;
  margins?: PageMarginPreset;
  orientation?: PageOrientation;
}

function normalizeColorToHex(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed === 'transparent' || trimmed === 'inherit' || trimmed === 'initial' || trimmed === 'none') {
    return undefined;
  }

  if (trimmed.startsWith('#')) {
    const clean = trimmed.slice(1);
    if (clean.length === 3 && /^[0-9a-f]{3}$/i.test(clean)) {
      return clean
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase();
    }
    if (clean.length === 6 && /^[0-9a-f]{6}$/i.test(clean)) {
      return clean.toUpperCase();
    }
    return undefined;
  }

  const rgbMatch = trimmed.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/);
  if (rgbMatch) {
    const alpha = rgbMatch[4] !== undefined ? parseFloat(rgbMatch[4]) : 1;
    if (alpha === 0) return undefined;
    const r = Math.max(0, Math.min(255, parseInt(rgbMatch[1], 10)));
    const g = Math.max(0, Math.min(255, parseInt(rgbMatch[2], 10)));
    const b = Math.max(0, Math.min(255, parseInt(rgbMatch[3], 10)));
    return [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  return undefined;
}

function hexToRgb01(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 0.06, g: 0.09, b: 0.16 };
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

function parseBlockAlignment(el: Element): TextAlignment | undefined {
  const htmlEl = el as HTMLElement;
  const raw = (htmlEl.style?.textAlign || el.getAttribute('align') || '').trim().toLowerCase();
  if (raw === 'left' || raw === 'start') return 'left';
  if (raw === 'center') return 'center';
  if (raw === 'right' || raw === 'end') return 'right';
  if (raw === 'justify') return 'justify';
  return undefined;
}

interface InlineFormatState {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  color?: string;
  highlight?: string;
}

function mergeAdjacentRuns(runs: TextRunSpan[]): TextRunSpan[] {
  const merged: TextRunSpan[] = [];
  for (const run of runs) {
    if (!run.text) continue;
    const prev = merged[merged.length - 1];
    if (
      prev &&
      Boolean(prev.bold) === Boolean(run.bold) &&
      Boolean(prev.italic) === Boolean(run.italic) &&
      Boolean(prev.underline) === Boolean(run.underline) &&
      Boolean(prev.strike) === Boolean(run.strike) &&
      prev.color === run.color &&
      prev.highlight === run.highlight
    ) {
      prev.text += run.text;
    } else {
      merged.push({ ...run });
    }
  }
  return merged;
}

function extractInlineRuns(root: Node, inherited: InlineFormatState = {}): TextRunSpan[] {
  const out: TextRunSpan[] = [];

  const visit = (node: Node, fmt: InlineFormatState) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const raw = node.textContent ?? '';
      if (raw.length > 0) {
        out.push({ text: raw, ...fmt });
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();

    if (tag === 'br') {
      out.push({ text: '\n', ...fmt });
      return;
    }

    const nextFmt: InlineFormatState = { ...fmt };

    if (tag === 'b' || tag === 'strong') nextFmt.bold = true;
    if (tag === 'i' || tag === 'em') nextFmt.italic = true;
    if (tag === 'u') nextFmt.underline = true;
    if (tag === 's' || tag === 'strike' || tag === 'del') nextFmt.strike = true;
    if (tag === 'mark') nextFmt.highlight = nextFmt.highlight || 'FEF08A';

    if (tag === 'font') {
      const fontColor = normalizeColorToHex(el.getAttribute('color'));
      if (fontColor) nextFmt.color = fontColor;
    }

    const style = el.style;
    if (style) {
      if (style.fontWeight) {
        const fw = style.fontWeight.toLowerCase();
        if (fw === 'bold' || fw === 'bolder' || parseInt(fw, 10) >= 600) {
          nextFmt.bold = true;
        } else if (fw === 'normal' || parseInt(fw, 10) < 500) {
          nextFmt.bold = false;
        }
      }
      if (style.fontStyle === 'italic') nextFmt.italic = true;
      const td = `${style.textDecoration || ''} ${style.textDecorationLine || ''}`.toLowerCase();
      if (td.includes('underline')) nextFmt.underline = true;
      if (td.includes('line-through')) nextFmt.strike = true;

      const textHex = normalizeColorToHex(style.color);
      if (textHex) nextFmt.color = textHex;

      const bgHex = normalizeColorToHex(style.backgroundColor);
      if (bgHex && bgHex !== 'FFFFFF') nextFmt.highlight = bgHex;
    }

    Array.from(el.childNodes).forEach((child) => visit(child, nextFmt));
  };

  Array.from(root.childNodes).forEach((child) => visit(child, inherited));
  return mergeAdjacentRuns(out);
}

function runsToPlainText(runs: TextRunSpan[]): string {
  return runs
    .map((r) => r.text)
    .join('')
    .replace(/\u00A0/g, ' ')
    .trim();
}

function summarizeRunFlags(runs: TextRunSpan[]) {
  return {
    bold: runs.some((r) => r.bold),
    italic: runs.some((r) => r.italic),
    underline: runs.some((r) => r.underline),
  };
}

export function parseEditorHtmlToBlocks(html: string, plainText: string): ParsedTextBlock[] {
  if (typeof DOMParser === 'undefined') {
    return plainText
      .split(/\n+/)
      .filter((line) => line.trim().length > 0)
      .map((text) => ({
        type: 'p',
        text: text.trim(),
        runs: [{ text: text.trim() }],
      }));
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return [];

  const blocks: ParsedTextBlock[] = [];
  const blockTags = new Set(['p', 'div', 'h1', 'h2', 'h3', 'ul', 'ol', 'blockquote', 'table', 'hr']);

  const pushRunsBlock = (
    type: 'h1' | 'h2' | 'h3' | 'p' | 'li' | 'blockquote',
    el: Element,
    extra: Partial<ParsedTextBlock> = {},
    inherited: InlineFormatState = {}
  ) => {
    const runs = extractInlineRuns(el, inherited);
    const text = runsToPlainText(runs);
    if (!text) return;
    blocks.push({
      type,
      text,
      runs,
      alignment: parseBlockAlignment(el),
      ...summarizeRunFlags(runs),
      ...extra,
    });
  };

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) {
        blocks.push({ type: 'p', text, runs: [{ text }] });
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as Element;
    const tag = el.tagName.toLowerCase();

    if (tag === 'h1') {
      pushRunsBlock('h1', el, { bold: true }, { bold: true });
    } else if (tag === 'h2') {
      pushRunsBlock('h2', el, { bold: true }, { bold: true });
    } else if (tag === 'h3') {
      pushRunsBlock('h3', el, { bold: true }, { bold: true });
    } else if (tag === 'hr') {
      blocks.push({ type: 'hr', text: '', runs: [] });
    } else if (tag === 'blockquote') {
      pushRunsBlock('blockquote', el, {}, { italic: true });
    } else if (tag === 'ul' || tag === 'ol') {
      const ordered = tag === 'ol';
      const listItems = Array.from(el.children).filter((c) => c.tagName.toLowerCase() === 'li');
      listItems.forEach((li, idx) => {
        pushRunsBlock('li', li, { ordered, listIndex: idx + 1 });
      });
    } else if (tag === 'table') {
      const rows: TextRunSpan[][][] = [];
      el.querySelectorAll('tr').forEach((tr) => {
        const rowCells: TextRunSpan[][] = [];
        tr.querySelectorAll('th, td').forEach((cell) => {
          const isHeader = cell.tagName.toLowerCase() === 'th';
          const cellRuns = extractInlineRuns(cell, isHeader ? { bold: true } : {});
          rowCells.push(cellRuns.length > 0 ? cellRuns : [{ text: '' }]);
        });
        if (rowCells.length > 0) rows.push(rowCells);
      });
      if (rows.length > 0) {
        const flatText = rows
          .map((r) => r.map((c) => runsToPlainText(c)).join(' | '))
          .join('\n');
        blocks.push({
          type: 'table',
          text: flatText,
          runs: [{ text: flatText }],
          rows,
        });
      }
    } else if (tag === 'p' || tag === 'div') {
      const hasBlockChildren = Array.from(el.children).some((c) =>
        blockTags.has(c.tagName.toLowerCase())
      );
      if (hasBlockChildren) {
        Array.from(el.childNodes).forEach(walk);
      } else {
        pushRunsBlock('p', el);
      }
    } else {
      pushRunsBlock('p', el);
    }
  };

  Array.from(root.childNodes).forEach(walk);

  if (blocks.length === 0 && plainText.trim()) {
    return plainText
      .split(/\n+/)
      .filter((line) => line.trim().length > 0)
      .map((text) => ({
        type: 'p',
        text: text.trim(),
        runs: [{ text: text.trim() }],
      }));
  }

  return blocks;
}

function sanitizeForWinAnsi(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, '--')
    .replace(/\u2013/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '*')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ');
}

function pickPdfFontSet(fontFamily: string) {
  const lower = fontFamily.toLowerCase();
  if (lower.includes('georgia') || lower.includes('times') || lower.includes('serif')) {
    return {
      regular: StandardFonts.TimesRoman,
      bold: StandardFonts.TimesRomanBold,
      italic: StandardFonts.TimesRomanItalic,
      boldItalic: StandardFonts.TimesRomanBoldItalic,
    };
  }
  if (lower.includes('mono') || lower.includes('courier')) {
    return {
      regular: StandardFonts.Courier,
      bold: StandardFonts.CourierBold,
      italic: StandardFonts.CourierOblique,
      boldItalic: StandardFonts.CourierBoldOblique,
    };
  }
  return {
    regular: StandardFonts.Helvetica,
    bold: StandardFonts.HelveticaBold,
    italic: StandardFonts.HelveticaOblique,
    boldItalic: StandardFonts.HelveticaBoldOblique,
  };
}

interface StyledWordToken {
  text: string;
  font: PDFFont;
  color: ReturnType<typeof rgb>;
  highlight?: ReturnType<typeof rgb>;
  underline?: boolean;
  strike?: boolean;
  isLineBreak?: boolean;
}

export async function exportTextAsPdf(doc: TextDocumentPayload): Promise<{ blob: Blob; filename: string }> {
  const pdfDoc = await PDFDocument.create();
  const fontSet = pickPdfFontSet(doc.fontFamily);
  const regularFont = await pdfDoc.embedFont(fontSet.regular);
  const boldFont = await pdfDoc.embedFont(fontSet.bold);
  const italicFont = await pdfDoc.embedFont(fontSet.italic);
  const boldItalicFont = await pdfDoc.embedFont(fontSet.boldItalic);

  const isLandscape = doc.orientation === 'landscape';
  const pageWidth = isLandscape ? 841.89 : 595.28;
  const pageHeight = isLandscape ? 595.28 : 841.89;

  const marginMap: Record<PageMarginPreset, number> = {
    narrow: 36,
    normal: 56,
    wide: 80,
  };
  const marginX = marginMap[doc.margins || 'normal'];
  const marginY = marginMap[doc.margins || 'normal'];
  const maxLineWidth = pageWidth - marginX * 2;

  const defaultRgb = hexToRgb01(doc.textColor || '#0F172A');
  const defaultColor = rgb(defaultRgb.r, defaultRgb.g, defaultRgb.b);

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let cursorY = pageHeight - marginY;

  const ensureSpace = (needed: number) => {
    if (cursorY - needed < marginY) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      cursorY = pageHeight - marginY;
    }
  };

  const resolveFont = (bold?: boolean, italic?: boolean) => {
    if (bold && italic) return boldItalicFont;
    if (bold) return boldFont;
    if (italic) return italicFont;
    return regularFont;
  };

  const drawStyledRuns = (
    runs: TextRunSpan[],
    size: number,
    spaceAfter: number,
    blockAlign?: TextAlignment,
    indent = 0,
    leftBarColor?: ReturnType<typeof rgb>
  ) => {
    const tokens: StyledWordToken[] = [];
    for (const run of runs) {
      const font = resolveFont(run.bold, run.italic);
      const runRgb = run.color ? hexToRgb01(run.color) : defaultRgb;
      const color = rgb(runRgb.r, runRgb.g, runRgb.b);
      const hiRgb = run.highlight ? hexToRgb01(run.highlight) : null;
      const highlight = hiRgb ? rgb(hiRgb.r, hiRgb.g, hiRgb.b) : undefined;

      const segments = run.text.split('\n');
      segments.forEach((seg, segIdx) => {
        if (segIdx > 0) {
          tokens.push({ text: '', font, color, isLineBreak: true });
        }
        const safe = sanitizeForWinAnsi(seg);
        const words = safe.split(/\s+/).filter(Boolean);
        for (const w of words) {
          tokens.push({
            text: w,
            font,
            color,
            highlight,
            underline: run.underline,
            strike: run.strike,
          });
        }
      });
    }

    if (tokens.length === 0) return;

    const availWidth = maxLineWidth - indent;
    const spaceWidth = regularFont.widthOfTextAtSize(' ', size);
    const lines: StyledWordToken[][] = [];
    let currentLine: StyledWordToken[] = [];
    let currentWidth = 0;

    for (const token of tokens) {
      if (token.isLineBreak) {
        lines.push(currentLine);
        currentLine = [];
        currentWidth = 0;
        continue;
      }
      const wWidth = token.font.widthOfTextAtSize(token.text, size);
      const needed = currentLine.length > 0 ? spaceWidth + wWidth : wWidth;
      if (currentLine.length > 0 && currentWidth + needed > availWidth) {
        lines.push(currentLine);
        currentLine = [token];
        currentWidth = wWidth;
      } else {
        currentLine.push(token);
        currentWidth += needed;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);

    const lineStep = size * (doc.lineHeight || 1.5);
    const effectiveAlign = blockAlign || doc.alignment || 'left';

    lines.forEach((lineTokens, lineIdx) => {
      ensureSpace(lineStep);
      const isLastLine = lineIdx === lines.length - 1;

      if (leftBarColor) {
        page.drawRectangle({
          x: marginX + indent - 10,
          y: cursorY - lineStep + 2,
          width: 3,
          height: lineStep,
          color: leftBarColor,
        });
      }

      const tokenWidths = lineTokens.map((t) => t.font.widthOfTextAtSize(t.text, size));
      const totalWordsWidth = tokenWidths.reduce((a, b) => a + b, 0);
      const totalLineWidth = totalWordsWidth + Math.max(0, lineTokens.length - 1) * spaceWidth;

      let x = marginX + indent;
      let gap = spaceWidth;

      if (effectiveAlign === 'center') {
        x = marginX + indent + Math.max(0, (availWidth - totalLineWidth) / 2);
      } else if (effectiveAlign === 'right') {
        x = marginX + indent + Math.max(0, availWidth - totalLineWidth);
      } else if (effectiveAlign === 'justify' && !isLastLine && lineTokens.length > 1) {
        gap = (availWidth - totalWordsWidth) / (lineTokens.length - 1);
      }

      const baselineY = cursorY - size;
      lineTokens.forEach((tok, idx) => {
        const w = tokenWidths[idx];
        if (tok.highlight) {
          page.drawRectangle({
            x: x - 1,
            y: baselineY - 2,
            width: w + 2,
            height: size + 3,
            color: tok.highlight,
          });
        }
        page.drawText(tok.text, { x, y: baselineY, size, font: tok.font, color: tok.color });
        if (tok.underline) {
          page.drawLine({
            start: { x, y: baselineY - 1.5 },
            end: { x: x + w, y: baselineY - 1.5 },
            thickness: 0.75,
            color: tok.color,
          });
        }
        if (tok.strike) {
          page.drawLine({
            start: { x, y: baselineY + size * 0.32 },
            end: { x: x + w, y: baselineY + size * 0.32 },
            thickness: 0.75,
            color: tok.color,
          });
        }
        x += w + gap;
      });

      cursorY -= lineStep;
    });

    cursorY -= spaceAfter;
  };

  // Document title header
  if (doc.title.trim()) {
    drawStyledRuns(
      [{ text: doc.title.trim(), bold: true }],
      Math.max(doc.fontSize + 8, 20),
      14,
      doc.alignment
    );
  }

  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);
  for (const block of blocks) {
    if (block.type === 'h1') {
      drawStyledRuns(block.runs, doc.fontSize + 6, 10, block.alignment);
    } else if (block.type === 'h2') {
      drawStyledRuns(block.runs, doc.fontSize + 3, 8, block.alignment);
    } else if (block.type === 'h3') {
      drawStyledRuns(block.runs, doc.fontSize + 1.5, 6, block.alignment);
    } else if (block.type === 'hr') {
      ensureSpace(16);
      page.drawLine({
        start: { x: marginX, y: cursorY - 6 },
        end: { x: pageWidth - marginX, y: cursorY - 6 },
        thickness: 0.8,
        color: rgb(0.8, 0.84, 0.88),
      });
      cursorY -= 16;
    } else if (block.type === 'blockquote') {
      drawStyledRuns(
        block.runs,
        doc.fontSize,
        10,
        block.alignment,
        18,
        rgb(0.03, 0.51, 0.58)
      );
    } else if (block.type === 'li') {
      const marker = block.ordered ? `${block.listIndex ?? 1}. ` : '• ';
      const prefixed: TextRunSpan[] = [{ text: marker, bold: true }, ...block.runs];
      drawStyledRuns(prefixed, doc.fontSize, 5, block.alignment, 14);
    } else if (block.type === 'table' && block.rows && block.rows.length > 0) {
      const colCount = Math.max(...block.rows.map((r) => r.length), 1);
      const colWidth = maxLineWidth / colCount;
      const cellPad = 6;
      const cellFontSize = Math.max(10, doc.fontSize - 1);

      for (let rIdx = 0; rIdx < block.rows.length; rIdx++) {
        const row = block.rows[rIdx];
        const rowHeight = cellFontSize * 2.1;
        ensureSpace(rowHeight + 4);

        for (let cIdx = 0; cIdx < colCount; cIdx++) {
          const cellX = marginX + cIdx * colWidth;
          const cellY = cursorY - rowHeight;
          if (rIdx === 0) {
            page.drawRectangle({
              x: cellX,
              y: cellY,
              width: colWidth,
              height: rowHeight,
              color: rgb(0.95, 0.97, 0.99),
            });
          }
          page.drawRectangle({
            x: cellX,
            y: cellY,
            width: colWidth,
            height: rowHeight,
            borderWidth: 0.6,
            borderColor: rgb(0.78, 0.83, 0.88),
          });
          const cellRuns = row[cIdx] ?? [];
          const cellText = sanitizeForWinAnsi(runsToPlainText(cellRuns));
          const cellFont = rIdx === 0 || cellRuns.some((cr) => cr.bold) ? boldFont : regularFont;
          const truncated =
            cellText.length > 36 ? `${cellText.slice(0, 33)}...` : cellText;
          page.drawText(truncated, {
            x: cellX + cellPad,
            y: cellY + rowHeight / 2 - cellFontSize / 3,
            size: cellFontSize,
            font: cellFont,
            color: defaultColor,
          });
        }
        cursorY -= rowHeight;
      }
      cursorY -= 12;
    } else {
      drawStyledRuns(block.runs, doc.fontSize, 8, block.alignment);
    }
  }

  const bytes = await pdfDoc.save({ useObjectStreams: true });
  const safeName = (doc.title.trim() || 'eluntra-document').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
  return {
    blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
    filename: `${safeName}.pdf`,
  };
}

export async function exportTextAsDocx(doc: TextDocumentPayload): Promise<{ blob: Blob; filename: string }> {
  const alignMap: Record<TextAlignment, (typeof AlignmentType)[keyof typeof AlignmentType]> = {
    left: AlignmentType.LEFT,
    center: AlignmentType.CENTER,
    right: AlignmentType.RIGHT,
    justify: AlignmentType.JUSTIFIED,
  };
  const defaultAlignment = alignMap[doc.alignment || 'left'];
  const defaultColorHex = (doc.textColor || '#0F172A').replace('#', '').toUpperCase();
  const halfPtSize = Math.round((doc.fontSize || 14) * 2);
  const lineSpacingTwips = Math.round((doc.lineHeight || 1.5) * 240);

  const marginTwipsMap: Record<PageMarginPreset, number> = {
    narrow: 720,
    normal: 1440,
    wide: 2160,
  };
  const marginTwips = marginTwipsMap[doc.margins || 'normal'];

  const buildDocxRuns = (runs: TextRunSpan[], sizeOverride?: number, forceBold?: boolean): TextRun[] =>
    runs.map(
      (run) =>
        new TextRun({
          text: run.text,
          bold: forceBold ? true : run.bold,
          italics: run.italic,
          underline: run.underline ? {} : undefined,
          strike: run.strike,
          font: doc.fontFamily,
          size: sizeOverride ?? halfPtSize,
          color: run.color || defaultColorHex,
          shading: run.highlight
            ? {
                type: ShadingType.CLEAR,
                color: 'auto',
                fill: run.highlight,
              }
            : undefined,
        })
    );

  const children: Array<Paragraph | Table> = [];

  if (doc.title.trim()) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.TITLE,
        alignment: defaultAlignment,
        spacing: { after: 240 },
        children: [
          new TextRun({
            text: doc.title.trim(),
            bold: true,
            font: doc.fontFamily,
            size: halfPtSize + 16,
            color: defaultColorHex,
          }),
        ],
      })
    );
  }

  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);
  for (const block of blocks) {
    const paraAlign = block.alignment ? alignMap[block.alignment] : defaultAlignment;

    if (block.type === 'h1') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment: paraAlign,
          spacing: { before: 220, after: 120 },
          children: buildDocxRuns(block.runs, halfPtSize + 10, true),
        })
      );
    } else if (block.type === 'h2') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          alignment: paraAlign,
          spacing: { before: 180, after: 100 },
          children: buildDocxRuns(block.runs, halfPtSize + 6, true),
        })
      );
    } else if (block.type === 'h3') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          alignment: paraAlign,
          spacing: { before: 140, after: 80 },
          children: buildDocxRuns(block.runs, halfPtSize + 3, true),
        })
      );
    } else if (block.type === 'hr') {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 120 },
          border: {
            bottom: {
              style: BorderStyle.SINGLE,
              size: 6,
              color: 'CBD5E1',
            },
          },
          children: [],
        })
      );
    } else if (block.type === 'blockquote') {
      children.push(
        new Paragraph({
          alignment: paraAlign,
          indent: { left: 480 },
          spacing: { before: 120, after: 140, line: lineSpacingTwips },
          border: {
            left: {
              style: BorderStyle.SINGLE,
              size: 18,
              color: '088395',
              space: 10,
            },
          },
          children: buildDocxRuns(block.runs),
        })
      );
    } else if (block.type === 'li') {
      if (block.ordered) {
        children.push(
          new Paragraph({
            alignment: paraAlign,
            indent: { left: 360 },
            spacing: { after: 80, line: lineSpacingTwips },
            children: [
              new TextRun({
                text: `${block.listIndex ?? 1}. `,
                bold: true,
                font: doc.fontFamily,
                size: halfPtSize,
                color: defaultColorHex,
              }),
              ...buildDocxRuns(block.runs),
            ],
          })
        );
      } else {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            alignment: paraAlign,
            spacing: { after: 80, line: lineSpacingTwips },
            children: buildDocxRuns(block.runs),
          })
        );
      }
    } else if (block.type === 'table' && block.rows && block.rows.length > 0) {
      const tableRows = block.rows.map(
        (row, rIdx) =>
          new TableRow({
            tableHeader: rIdx === 0,
            children: row.map(
              (cellRuns) =>
                new TableCell({
                  shading:
                    rIdx === 0
                      ? { type: ShadingType.CLEAR, color: 'auto', fill: 'F1F5F9' }
                      : undefined,
                  margins: { top: 100, bottom: 100, left: 140, right: 140 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                    left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                    right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                  },
                  children: [
                    new Paragraph({
                      spacing: { after: 40 },
                      children: buildDocxRuns(cellRuns, halfPtSize - 2, rIdx === 0),
                    }),
                  ],
                })
            ),
          })
      );

      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: tableRows,
        })
      );
      children.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
    } else {
      children.push(
        new Paragraph({
          alignment: paraAlign,
          spacing: { after: 140, line: lineSpacingTwips },
          children: buildDocxRuns(block.runs),
        })
      );
    }
  }

  const wordDoc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              orientation:
                doc.orientation === 'landscape'
                  ? DocxPageOrientation.LANDSCAPE
                  : DocxPageOrientation.PORTRAIT,
            },
            margin: {
              top: marginTwips,
              bottom: marginTwips,
              left: marginTwips,
              right: marginTwips,
            },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(wordDoc);
  const safeName = (doc.title.trim() || 'eluntra-document').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
  return { blob, filename: `${safeName}.docx` };
}

export async function exportTextAsPptx(doc: TextDocumentPayload): Promise<{ blob: Blob; filename: string }> {
  const PptxGenJS = (await import('pptxgenjs')).default;
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Eluntra Playground';
  pptx.title = doc.title || 'Eluntra Presentation';

  const defaultColorHex = (doc.textColor || '#0F172A').replace('#', '').toUpperCase();
  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);
  const pptxAlign = (doc.alignment === 'justify' ? 'left' : doc.alignment) as 'left' | 'center' | 'right';

  // Slide 1: Cover slide
  const cover = pptx.addSlide();
  cover.background = { color: '0A2239' };
  cover.addText(doc.title.trim() || 'Untitled Presentation', {
    x: 0.8,
    y: 1.9,
    w: 8.4,
    h: 1.5,
    fontFace: doc.fontFamily,
    fontSize: 34,
    bold: true,
    color: 'FFFFFF',
    align: pptxAlign,
  });
  cover.addText('Created with Eluntra Document Studio', {
    x: 0.8,
    y: 3.6,
    w: 8.4,
    h: 0.6,
    fontFace: doc.fontFamily,
    fontSize: 14,
    color: '22D3EE',
    align: pptxAlign,
  });

  // Group content blocks into slides
  const slidesData: Array<{ heading: string; items: ParsedTextBlock[] }> = [];
  let currentSlide: { heading: string; items: ParsedTextBlock[] } | null = null;

  for (const block of blocks) {
    if (block.type === 'hr') continue;
    if (block.type === 'h1' || block.type === 'h2') {
      currentSlide = { heading: block.text, items: [] };
      slidesData.push(currentSlide);
    } else {
      if (!currentSlide || currentSlide.items.length >= 5) {
        currentSlide = {
          heading: slidesData.length === 0 ? doc.title.trim() || 'Overview' : `Section ${slidesData.length + 1}`,
          items: [],
        };
        slidesData.push(currentSlide);
      }
      currentSlide.items.push(block);
    }
  }

  for (const slideInfo of slidesData) {
    const slide = pptx.addSlide();
    slide.background = { color: 'FFFFFF' };
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.12,
      fill: { color: '088395' },
    });

    slide.addText(slideInfo.heading, {
      x: 0.7,
      y: 0.45,
      w: 8.6,
      h: 0.8,
      fontFace: doc.fontFamily,
      fontSize: 24,
      bold: true,
      color: '0A2239',
      align: pptxAlign,
    });

    const tableBlock = slideInfo.items.find((i) => i.type === 'table' && i.rows);
    const textBlocks = slideInfo.items.filter((i) => i.type !== 'table');

    if (textBlocks.length > 0) {
      const textProps: Array<{
        text: string;
        options: {
          bullet?: boolean;
          bold?: boolean;
          italic?: boolean;
          underline?: { style: 'sng' };
          strike?: boolean;
          fontFace: string;
          fontSize: number;
          color: string;
          breakLine?: boolean;
          paraSpaceAfter?: number;
        };
      }> = [];

      const baseSize = Math.max(13, Math.min(doc.fontSize + 1, 20));
      for (const item of textBlocks) {
        const runs = item.runs.length > 0 ? item.runs : [{ text: item.text }];
        runs.forEach((run, runIdx) => {
          const isFirst = runIdx === 0;
          const isLast = runIdx === runs.length - 1;
          const prefix =
            isFirst && item.type === 'li' && item.ordered ? `${item.listIndex ?? 1}. ` : '';
          textProps.push({
            text: `${prefix}${run.text}`,
            options: {
              bullet: isFirst && item.type === 'li' && !item.ordered,
              bold: Boolean(run.bold || item.type === 'h3'),
              italic: Boolean(run.italic || item.type === 'blockquote'),
              underline: run.underline ? { style: 'sng' } : undefined,
              strike: Boolean(run.strike),
              fontFace: doc.fontFamily,
              fontSize: item.type === 'h3' ? baseSize + 2 : baseSize,
              color: run.color || (item.type === 'blockquote' ? '088395' : defaultColorHex),
              breakLine: isLast,
              paraSpaceAfter: isLast ? 10 : 0,
            },
          });
        });
      }

      slide.addText(textProps, {
        x: 0.7,
        y: 1.4,
        w: 8.6,
        h: tableBlock ? 1.8 : 3.7,
        valign: 'top',
        align: pptxAlign,
      });
    }

    if (tableBlock && tableBlock.rows) {
      const pptxRows = tableBlock.rows.map((row, rIdx) =>
        row.map((cellRuns) => ({
          text: runsToPlainText(cellRuns),
          options: {
            bold: rIdx === 0,
            fill: rIdx === 0 ? { color: 'F1F5F9' } : undefined,
            color: defaultColorHex,
            fontFace: doc.fontFamily,
            fontSize: 12,
          },
        }))
      );
      slide.addTable(pptxRows, {
        x: 0.7,
        y: textBlocks.length > 0 ? 3.3 : 1.5,
        w: 8.6,
        border: { type: 'solid', color: 'CBD5E1', pt: 0.75 },
      });
    }
  }

  const output = await pptx.write({ outputType: 'blob' });
  const blob =
    output instanceof Blob
      ? output
      : new Blob([output as ArrayBuffer], {
          type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        });

  const safeName = (doc.title.trim() || 'eluntra-presentation').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
  return { blob, filename: `${safeName}.pptx` };
}
