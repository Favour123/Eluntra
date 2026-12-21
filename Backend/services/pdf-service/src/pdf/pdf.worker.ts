import { Injectable } from '@nestjs/common';
import { PDFDocument, PageSizes, degrees } from 'pdf-lib';

export interface PdfWorkerResult {
  buffer: Buffer;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
  pageCount: number;
}

export interface ImageInput {
  buffer: Buffer;
  mimeType: string;
}

@Injectable()
export class PdfWorker {
  async compressPdf(
    inputBuffer: Buffer,
    options?: { quality?: 'low' | 'medium' | 'high'; stripMetadata?: boolean },
  ): Promise<PdfWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const pdfDoc = await PDFDocument.load(inputBuffer, {
      ignoreEncryption: true,
      updateMetadata: false,
    });

    if (options?.stripMetadata !== false) {
      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setKeywords([]);
      pdfDoc.setProducer('Eluntra PDF Engine');
      pdfDoc.setCreator('Eluntra');
    }

    const objectsPerTick =
      options?.quality === 'low' ? 100 : options?.quality === 'high' ? 20 : 50;

    const compressedBytes = await pdfDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick,
    });

    const buffer = Buffer.from(compressedBytes);
    const processedSizeBytes = buffer.length;
    const reductionPercent =
      originalSizeBytes > 0
        ? Number((((originalSizeBytes - processedSizeBytes) / originalSizeBytes) * 100).toFixed(2))
        : 0;

    return {
      buffer,
      originalSizeBytes,
      processedSizeBytes,
      reductionPercent,
      pageCount: pdfDoc.getPageCount(),
    };
  }

  async mergePdfs(inputBuffers: Buffer[]): Promise<PdfWorkerResult> {
    if (inputBuffers.length === 0) {
      throw new Error('At least one PDF buffer is required to merge');
    }

    const originalSizeBytes = inputBuffers.reduce((acc, buf) => acc + buf.length, 0);
    const mergedDoc = await PDFDocument.create();

    for (const buf of inputBuffers) {
      const sourceDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
      const copiedPages = await mergedDoc.copyPages(sourceDoc, sourceDoc.getPageIndices());
      for (const page of copiedPages) {
        mergedDoc.addPage(page);
      }
    }

    const mergedBytes = await mergedDoc.save({ useObjectStreams: true });
    const buffer = Buffer.from(mergedBytes);

    return {
      buffer,
      originalSizeBytes,
      processedSizeBytes: buffer.length,
      reductionPercent: 0,
      pageCount: mergedDoc.getPageCount(),
    };
  }

  async splitPdf(
    inputBuffer: Buffer,
    options: { ranges?: string; pages?: number[] },
  ): Promise<PdfWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const sourceDoc = await PDFDocument.load(inputBuffer, { ignoreEncryption: true });
    const totalPages = sourceDoc.getPageCount();

    const selectedIndices = this.resolvePageIndices(totalPages, options.pages, options.ranges);
    const targetDoc = await PDFDocument.create();
    const copiedPages = await targetDoc.copyPages(sourceDoc, selectedIndices);
    for (const page of copiedPages) {
      targetDoc.addPage(page);
    }

    const splitBytes = await targetDoc.save({ useObjectStreams: true });
    const buffer = Buffer.from(splitBytes);

    return {
      buffer,
      originalSizeBytes,
      processedSizeBytes: buffer.length,
      reductionPercent:
        originalSizeBytes > 0
          ? Number((((originalSizeBytes - buffer.length) / originalSizeBytes) * 100).toFixed(2))
          : 0,
      pageCount: targetDoc.getPageCount(),
    };
  }

  async imagesToPdf(
    images: ImageInput[],
    pageSize: 'A4' | 'LETTER' | 'FIT' = 'A4',
  ): Promise<PdfWorkerResult> {
    if (images.length === 0) {
      throw new Error('At least one image is required to build a PDF');
    }

    const originalSizeBytes = images.reduce((acc, img) => acc + img.buffer.length, 0);
    const pdfDoc = await PDFDocument.create();

    for (const img of images) {
      const isPng = img.mimeType.toLowerCase().includes('png');
      const embedded = isPng
        ? await pdfDoc.embedPng(img.buffer)
        : await pdfDoc.embedJpg(img.buffer);

      const dims = embedded.scale(1);
      let pageWidth: number;
      let pageHeight: number;

      if (pageSize === 'FIT') {
        pageWidth = dims.width;
        pageHeight = dims.height;
      } else if (pageSize === 'LETTER') {
        [pageWidth, pageHeight] = PageSizes.Letter;
      } else {
        [pageWidth, pageHeight] = PageSizes.A4;
      }

      const page = pdfDoc.addPage([pageWidth, pageHeight]);
      const margin = pageSize === 'FIT' ? 0 : 24;
      const availWidth = pageWidth - margin * 2;
      const availHeight = pageHeight - margin * 2;
      const scale = Math.min(availWidth / dims.width, availHeight / dims.height, 1);
      const drawWidth = dims.width * scale;
      const drawHeight = dims.height * scale;

      page.drawImage(embedded, {
        x: (pageWidth - drawWidth) / 2,
        y: (pageHeight - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
      });
    }

    const outputBytes = await pdfDoc.save({ useObjectStreams: true });
    const buffer = Buffer.from(outputBytes);

    return {
      buffer,
      originalSizeBytes,
      processedSizeBytes: buffer.length,
      reductionPercent: 0,
      pageCount: pdfDoc.getPageCount(),
    };
  }

  async rotatePdf(
    inputBuffer: Buffer,
    angle: number,
    pages?: number[],
  ): Promise<PdfWorkerResult> {
    const normalizedAngle = ((angle % 360) + 360) % 360;
    if (![0, 90, 180, 270].includes(normalizedAngle)) {
      throw new Error('Rotation angle must be a multiple of 90 degrees');
    }

    const originalSizeBytes = inputBuffer.length;
    const pdfDoc = await PDFDocument.load(inputBuffer, { ignoreEncryption: true });
    const totalPages = pdfDoc.getPageCount();
    const targetIndices =
      pages && pages.length > 0
        ? this.resolvePageIndices(totalPages, pages)
        : pdfDoc.getPageIndices();

    for (const idx of targetIndices) {
      const page = pdfDoc.getPage(idx);
      const currentRotation = page.getRotation().angle;
      page.setRotation(degrees((currentRotation + normalizedAngle) % 360));
    }

    const rotatedBytes = await pdfDoc.save({ useObjectStreams: true });
    const buffer = Buffer.from(rotatedBytes);

    return {
      buffer,
      originalSizeBytes,
      processedSizeBytes: buffer.length,
      reductionPercent: 0,
      pageCount: totalPages,
    };
  }

  private resolvePageIndices(totalPages: number, pages?: number[], ranges?: string): number[] {
    const indexSet = new Set<number>();

    if (pages && pages.length > 0) {
      for (const p of pages) {
        if (p >= 1 && p <= totalPages) {
          indexSet.add(p - 1);
        }
      }
    }

    if (ranges && ranges.trim().length > 0) {
      for (const part of ranges.split(',')) {
        const trimmed = part.trim();
        if (trimmed.includes('-')) {
          const [startStr, endStr] = trimmed.split('-');
          const start = Math.max(1, parseInt(startStr, 10));
          const end = Math.min(totalPages, parseInt(endStr, 10));
          if (!Number.isNaN(start) && !Number.isNaN(end)) {
            for (let i = start; i <= end; i++) {
              indexSet.add(i - 1);
            }
          }
        } else {
          const single = parseInt(trimmed, 10);
          if (!Number.isNaN(single) && single >= 1 && single <= totalPages) {
            indexSet.add(single - 1);
          }
        }
      }
    }

    if (indexSet.size === 0) {
      return Array.from({ length: totalPages }, (_, i) => i);
    }

    return Array.from(indexSet).sort((a, b) => a - b);
  }
}
