import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export type TextAlignment = 'left' | 'center' | 'right';

export interface ParsedTextBlock {
  type: 'h1' | 'h2' | 'p' | 'li';
  text: string;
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
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

export function parseEditorHtmlToBlocks(html: string, plainText: string): ParsedTextBlock[] {
  if (typeof DOMParser === 'undefined') {
    return plainText
      .split(/\n+/)
      .filter((line) => line.trim().length > 0)
      .map((text) => ({ type: 'p', text: text.trim() }));
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return [];

  const blocks: ParsedTextBlock[] = [];

  const extractInlineFlags = (el: Element) => {
    const bold = Boolean(el.querySelector('b, strong')) || el.tagName === 'B' || el.tagName === 'STRONG';
    const italic = Boolean(el.querySelector('i, em')) || el.tagName === 'I' || el.tagName === 'EM';
    const underline = Boolean(el.querySelector('u')) || el.tagName === 'U';
    return { bold, italic, underline };
  };

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) blocks.push({ type: 'p', text });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as Element;
    const tag = el.tagName.toLowerCase();

    if (tag === 'h1') {
      const text = el.textContent?.trim();
      if (text) blocks.push({ type: 'h1', text, ...extractInlineFlags(el), bold: true });
    } else if (tag === 'h2' || tag === 'h3') {
      const text = el.textContent?.trim();
      if (text) blocks.push({ type: 'h2', text, ...extractInlineFlags(el), bold: true });
    } else if (tag === 'ul' || tag === 'ol') {
      el.querySelectorAll('li').forEach((li) => {
        const text = li.textContent?.trim();
        if (text) blocks.push({ type: 'li', text, ...extractInlineFlags(li) });
      });
    } else if (tag === 'p' || tag === 'div' || tag === 'blockquote') {
      // If a div wraps other block elements, recurse instead of flattening
      const hasBlockChildren = Array.from(el.children).some((c) =>
        ['p', 'div', 'h1', 'h2', 'h3', 'ul', 'ol'].includes(c.tagName.toLowerCase())
      );
      if (hasBlockChildren) {
        Array.from(el.childNodes).forEach(walk);
      } else {
        const text = el.textContent?.trim();
        if (text) blocks.push({ type: 'p', text, ...extractInlineFlags(el) });
      }
    } else {
      const text = el.textContent?.trim();
      if (text) blocks.push({ type: 'p', text, ...extractInlineFlags(el) });
    }
  };

  Array.from(root.childNodes).forEach(walk);

  if (blocks.length === 0 && plainText.trim()) {
    return plainText
      .split(/\n+/)
      .filter((line) => line.trim().length > 0)
      .map((text) => ({ type: 'p', text: text.trim() }));
  }

  return blocks;
}

function sanitizeForWinAnsi(text: string): string {
  // pdf-lib StandardFonts use WinAnsi encoding; replace unsupported glyphs cleanly
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, '--')
    .replace(/\u2013/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '*')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ');
}

function pickPdfFontPair(fontFamily: string) {
  const lower = fontFamily.toLowerCase();
  if (lower.includes('georgia') || lower.includes('times') || lower.includes('serif')) {
    return {
      regular: StandardFonts.TimesRoman,
      bold: StandardFonts.TimesRomanBold,
      italic: StandardFonts.TimesRomanItalic,
    };
  }
  if (lower.includes('mono') || lower.includes('courier')) {
    return {
      regular: StandardFonts.Courier,
      bold: StandardFonts.CourierBold,
      italic: StandardFonts.CourierOblique,
    };
  }
  return {
    regular: StandardFonts.Helvetica,
    bold: StandardFonts.HelveticaBold,
    italic: StandardFonts.HelveticaOblique,
  };
}

export async function exportTextAsPdf(doc: TextDocumentPayload): Promise<{ blob: Blob; filename: string }> {
  const pdfDoc = await PDFDocument.create();
  const fontPair = pickPdfFontPair(doc.fontFamily);
  const regularFont = await pdfDoc.embedFont(fontPair.regular);
  const boldFont = await pdfDoc.embedFont(fontPair.bold);
  const italicFont = await pdfDoc.embedFont(fontPair.italic);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const marginX = 56;
  const marginY = 60;
  const maxLineWidth = pageWidth - marginX * 2;
  const { r, g, b } = hexToRgb01(doc.textColor || '#0F172A');
  const color = rgb(r, g, b);

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let cursorY = pageHeight - marginY;

  const ensureSpace = (needed: number) => {
    if (cursorY - needed < marginY) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      cursorY = pageHeight - marginY;
    }
  };

  const drawWrapped = (
    rawText: string,
    font: typeof regularFont,
    size: number,
    spaceAfter: number,
    indent = 0
  ) => {
    const text = sanitizeForWinAnsi(rawText);
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let current = '';
    const availWidth = maxLineWidth - indent;

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= availWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);

    const lineStep = size * (doc.lineHeight || 1.5);

    for (const line of lines) {
      ensureSpace(lineStep);
      const textWidth = font.widthOfTextAtSize(line, size);
      let x = marginX + indent;
      if (doc.alignment === 'center') {
        x = (pageWidth - textWidth) / 2;
      } else if (doc.alignment === 'right') {
        x = pageWidth - marginX - textWidth;
      }
      page.drawText(line, { x, y: cursorY - size, size, font, color });
      cursorY -= lineStep;
    }

    cursorY -= spaceAfter;
  };

  // Document title header
  if (doc.title.trim()) {
    drawWrapped(doc.title.trim(), boldFont, Math.max(doc.fontSize + 8, 20), 14);
  }

  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);
  for (const block of blocks) {
    if (block.type === 'h1') {
      drawWrapped(block.text, boldFont, doc.fontSize + 6, 10);
    } else if (block.type === 'h2') {
      drawWrapped(block.text, boldFont, doc.fontSize + 3, 8);
    } else if (block.type === 'li') {
      const font = block.bold ? boldFont : block.italic ? italicFont : regularFont;
      drawWrapped(`• ${block.text}`, font, doc.fontSize, 4, 14);
    } else {
      const font = block.bold ? boldFont : block.italic ? italicFont : regularFont;
      drawWrapped(block.text, font, doc.fontSize, 8);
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
  };
  const alignment = alignMap[doc.alignment];
  const colorHex = (doc.textColor || '#0F172A').replace('#', '');
  const halfPtSize = Math.round((doc.fontSize || 14) * 2);

  const paragraphs: Paragraph[] = [];

  if (doc.title.trim()) {
    paragraphs.push(
      new Paragraph({
        heading: HeadingLevel.TITLE,
        alignment,
        spacing: { after: 240 },
        children: [
          new TextRun({
            text: doc.title.trim(),
            bold: true,
            font: doc.fontFamily,
            size: halfPtSize + 16,
            color: colorHex,
          }),
        ],
      })
    );
  }

  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);
  for (const block of blocks) {
    if (block.type === 'h1') {
      paragraphs.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment,
          spacing: { before: 200, after: 120 },
          children: [
            new TextRun({
              text: block.text,
              bold: true,
              font: doc.fontFamily,
              size: halfPtSize + 10,
              color: colorHex,
            }),
          ],
        })
      );
    } else if (block.type === 'h2') {
      paragraphs.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          alignment,
          spacing: { before: 160, after: 100 },
          children: [
            new TextRun({
              text: block.text,
              bold: true,
              font: doc.fontFamily,
              size: halfPtSize + 6,
              color: colorHex,
            }),
          ],
        })
      );
    } else if (block.type === 'li') {
      paragraphs.push(
        new Paragraph({
          bullet: { level: 0 },
          alignment,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: block.text,
              bold: block.bold,
              italics: block.italic,
              underline: block.underline ? {} : undefined,
              font: doc.fontFamily,
              size: halfPtSize,
              color: colorHex,
            }),
          ],
        })
      );
    } else {
      paragraphs.push(
        new Paragraph({
          alignment,
          spacing: { after: 140 },
          children: [
            new TextRun({
              text: block.text,
              bold: block.bold,
              italics: block.italic,
              underline: block.underline ? {} : undefined,
              font: doc.fontFamily,
              size: halfPtSize,
              color: colorHex,
            }),
          ],
        })
      );
    }
  }

  const wordDoc = new Document({
    sections: [{ children: paragraphs }],
  });

  const blob = await Packer.toBlob(wordDoc);
  const safeName = (doc.title.trim() || 'eluntra-document').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
  return { blob, filename: `${safeName}.docx` };
}

export async function exportTextAsPptx(doc: TextDocumentPayload): Promise<{ blob: Blob; filename: string }> {
  // Dynamically import pptxgenjs on the client so SSR never touches browser globals
  const PptxGenJS = (await import('pptxgenjs')).default;
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Eluntra Playground';
  pptx.title = doc.title || 'Eluntra Presentation';

  const colorHex = (doc.textColor || '#0F172A').replace('#', '');
  const blocks = parseEditorHtmlToBlocks(doc.html, doc.plainText);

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
    align: doc.alignment,
  });
  cover.addText('Created with Eluntra Text Playground', {
    x: 0.8,
    y: 3.6,
    w: 8.4,
    h: 0.6,
    fontFace: doc.fontFamily,
    fontSize: 14,
    color: '22D3EE',
    align: doc.alignment,
  });

  // Group content blocks into slides: start a new slide on headings or every 5 paragraphs
  const slidesData: Array<{ heading: string; items: ParsedTextBlock[] }> = [];
  let currentSlide: { heading: string; items: ParsedTextBlock[] } | null = null;

  for (const block of blocks) {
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
      align: doc.alignment,
    });

    if (slideInfo.items.length > 0) {
      const textItems = slideInfo.items.map((item) => ({
        text: item.text,
        options: {
          bullet: item.type === 'li',
          bold: Boolean(item.bold),
          italic: Boolean(item.italic),
          underline: item.underline ? { style: 'sng' as const } : undefined,
          fontFace: doc.fontFamily,
          fontSize: Math.max(14, Math.min(doc.fontSize + 2, 22)),
          color: colorHex,
          breakLine: true,
          paraSpaceAfter: 10,
        },
      }));

      slide.addText(textItems, {
        x: 0.7,
        y: 1.45,
        w: 8.6,
        h: 3.7,
        valign: 'top',
        align: doc.alignment,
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
