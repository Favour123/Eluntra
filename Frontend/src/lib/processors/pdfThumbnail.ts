export interface PdfThumbnailResult {
  dataUrl: string;
  pageCount: number;
}

export async function renderPdfFirstPageThumbnail(
  file: File,
  targetWidth = 320
): Promise<PdfThumbnailResult> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

  try {
    const page = await pdf.getPage(1);
    const unscaledViewport = page.getViewport({ scale: 1 });
    const scale = Math.max(0.25, Math.min(2, targetWidth / unscaledViewport.width));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable.');
    }

    // Crisp white paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvasContext: ctx,
      canvas,
      viewport,
    }).promise;

    const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    page.cleanup();

    return {
      dataUrl,
      pageCount: pdf.numPages,
    };
  } finally {
    await loadingTask.destroy();
  }
}
