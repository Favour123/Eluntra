import { PDFDocument, PageSizes } from 'pdf-lib';
import type { CompressionLevel, ProcessedFileResult } from './mediaProcessors';
import { stripExtension } from './mediaProcessors';

export async function compressPdfFile(
  file: File,
  level: CompressionLevel
): Promise<ProcessedFileResult> {
  const inputBytes = await file.arrayBuffer();
  const srcDoc = await PDFDocument.load(inputBytes, { ignoreEncryption: true });

  // Rebuild into a clean PDFDocument to drop unreferenced objects and bloat
  const outDoc = await PDFDocument.create();
  const pageIndices = srcDoc.getPageIndices();
  const copiedPages = await outDoc.copyPages(srcDoc, pageIndices);
  copiedPages.forEach((page) => outDoc.addPage(page));

  // Strip heavy metadata on extreme/recommended compression
  if (level === 'extreme' || level === 'recommended') {
    outDoc.setTitle('');
    outDoc.setAuthor('');
    outDoc.setSubject('');
    outDoc.setKeywords([]);
    outDoc.setProducer('Eluntra PDF Optimizer');
    outDoc.setCreator('');
  } else {
    const title = srcDoc.getTitle();
    if (title) outDoc.setTitle(title);
  }

  const outBytes = await outDoc.save({
    useObjectStreams: true,
    addDefaultPage: false,
    objectsPerTick: level === 'extreme' ? 100 : 50,
  });

  const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });
  const levelLabel =
    level === 'extreme'
      ? 'Extreme compression'
      : level === 'recommended'
        ? 'Recommended compression'
        : 'Less compression';

  return {
    blob,
    filename: `${stripExtension(file.name)}-compressed.pdf`,
    originalSize: file.size,
    processedSize: blob.size,
    mimeType: 'application/pdf',
    summary: `${pageIndices.length} ${pageIndices.length === 1 ? 'page' : 'pages'} · ${levelLabel}`,
  };
}

export async function mergePdfFiles(files: File[]): Promise<ProcessedFileResult> {
  if (files.length === 0) {
    throw new Error('Please upload at least one PDF file to merge.');
  }

  const mergedDoc = await PDFDocument.create();
  let totalOriginalSize = 0;
  let totalPages = 0;

  for (const file of files) {
    totalOriginalSize += file.size;
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const indices = doc.getPageIndices();
    const pages = await mergedDoc.copyPages(doc, indices);
    pages.forEach((p) => mergedDoc.addPage(p));
    totalPages += indices.length;
  }

  const outBytes = await mergedDoc.save({ useObjectStreams: true });
  const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });

  return {
    blob,
    filename: `eluntra-merged-${files.length}-files.pdf`,
    originalSize: totalOriginalSize,
    processedSize: blob.size,
    mimeType: 'application/pdf',
    summary: `${files.length} PDFs merged · ${totalPages} total pages`,
  };
}

export interface ImageToPdfOptions {
  pageSize: 'a4' | 'letter' | 'fit';
  orientation: 'portrait' | 'landscape';
  margin: number;
}

async function fileToPngOrJpegBytes(file: File): Promise<{ bytes: ArrayBuffer; isPng: boolean }> {
  if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
    return { bytes: await file.arrayBuffer(), isPng: false };
  }
  if (file.type === 'image/png') {
    return { bytes: await file.arrayBuffer(), isPng: true };
  }

  // Convert WebP or other formats to PNG via canvas
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Could not decode ${file.name}`));
      el.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');
    ctx.drawImage(img, 0, 0);
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG conversion failed'))), 'image/png');
    });
    return { bytes: await pngBlob.arrayBuffer(), isPng: true };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function imagesToPdf(
  files: File[],
  options: ImageToPdfOptions
): Promise<ProcessedFileResult> {
  const pdfDoc = await PDFDocument.create();
  let totalOriginalSize = 0;

  for (const file of files) {
    totalOriginalSize += file.size;
    const { bytes, isPng } = await fileToPngOrJpegBytes(file);
    const embedded = isPng ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);
    const { width: imgW, height: imgH } = embedded.scale(1);

    if (options.pageSize === 'fit') {
      const page = pdfDoc.addPage([imgW + options.margin * 2, imgH + options.margin * 2]);
      page.drawImage(embedded, {
        x: options.margin,
        y: options.margin,
        width: imgW,
        height: imgH,
      });
    } else {
      const base = options.pageSize === 'letter' ? PageSizes.Letter : PageSizes.A4;
      const [pageW, pageH] =
        options.orientation === 'landscape' ? [base[1], base[0]] : [base[0], base[1]];
      const page = pdfDoc.addPage([pageW, pageH]);

      const maxW = Math.max(20, pageW - options.margin * 2);
      const maxH = Math.max(20, pageH - options.margin * 2);
      const scale = Math.min(maxW / imgW, maxH / imgH, 1);
      const drawW = imgW * scale;
      const drawH = imgH * scale;

      page.drawImage(embedded, {
        x: (pageW - drawW) / 2,
        y: (pageH - drawH) / 2,
        width: drawW,
        height: drawH,
      });
    }
  }

  const outBytes = await pdfDoc.save({ useObjectStreams: true });
  const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });

  return {
    blob,
    filename: `${files.length === 1 ? stripExtension(files[0].name) : 'eluntra-images'}.pdf`,
    originalSize: totalOriginalSize,
    processedSize: blob.size,
    mimeType: 'application/pdf',
    summary: `${files.length} ${files.length === 1 ? 'image' : 'images'} · ${options.pageSize.toUpperCase()} (${options.orientation})`,
  };
}
