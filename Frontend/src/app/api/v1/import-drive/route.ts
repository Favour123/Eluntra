import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_IMPORT_BYTES = 100 * 1024 * 1024; // 100 MB safety guard

function isBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal') ||
    lower.endsWith('.localhost')
  ) {
    return true;
  }

  // Block private/link-local/loopback IPv4 ranges
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  // Block IPv6 private / link-local literals
  if (lower.includes(':') && (lower.startsWith('fe80') || lower.startsWith('fc') || lower.startsWith('fd'))) {
    return true;
  }

  return false;
}

interface ResolvedTarget {
  urls: string[];
  fallbackFilename: string;
  isGoogleDrive: boolean;
}

function resolveImportTarget(rawUrl: string): ResolvedTarget {
  const parsed = new URL(rawUrl);
  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;

  // Google Docs -> PDF export
  if (host === 'docs.google.com') {
    const docMatch = path.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
    if (docMatch?.[1]) {
      return {
        urls: [`https://docs.google.com/document/d/${docMatch[1]}/export?format=pdf`],
        fallbackFilename: 'google-document.pdf',
        isGoogleDrive: true,
      };
    }

    const slideMatch = path.match(/\/presentation\/d\/([a-zA-Z0-9_-]+)/);
    if (slideMatch?.[1]) {
      return {
        urls: [`https://docs.google.com/presentation/d/${slideMatch[1]}/export/pdf`],
        fallbackFilename: 'google-slides.pdf',
        isGoogleDrive: true,
      };
    }

    const sheetMatch = path.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if (sheetMatch?.[1]) {
      return {
        urls: [`https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=pdf`],
        fallbackFilename: 'google-spreadsheet.pdf',
        isGoogleDrive: true,
      };
    }
  }

  // Google Drive file links (/file/d/<id>, /d/<id>, ?id=<id>)
  if (host === 'drive.google.com' || host === 'drive.usercontent.google.com') {
    const fileId =
      path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)?.[1] ||
      path.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1] ||
      parsed.searchParams.get('id');

    if (fileId && /^[a-zA-Z0-9_-]+$/.test(fileId)) {
      return {
        urls: [
          `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`,
          `https://drive.google.com/uc?export=download&id=${fileId}&confirm=t`,
        ],
        fallbackFilename: `drive-${fileId.slice(0, 8)}`,
        isGoogleDrive: true,
      };
    }
  }

  // Direct HTTPS file URL
  const pathSegment = path.split('/').filter(Boolean).pop();
  return {
    urls: [parsed.toString()],
    fallbackFilename: pathSegment ? decodeURIComponent(pathSegment) : 'imported-file',
    isGoogleDrive: false,
  };
}

function parseFilenameFromContentDisposition(header: string | null): string | null {
  if (!header) return null;

  // RFC 5987 filename*=UTF-8''...
  const starMatch = header.match(/filename\*\s*=\s*(?:UTF-8''|utf-8'')([^;\r\n]+)/i);
  if (starMatch?.[1]) {
    try {
      return decodeURIComponent(starMatch[1].trim().replace(/^["']|["']$/g, ''));
    } catch {
      return starMatch[1].trim().replace(/^["']|["']$/g, '');
    }
  }

  const plainMatch = header.match(/filename\s*=\s*"([^"]+)"|filename\s*=\s*([^;\r\n]+)/i);
  const raw = (plainMatch?.[1] || plainMatch?.[2] || '').trim();
  return raw || null;
}

function extensionForMime(mime: string): string {
  const lower = mime.toLowerCase().split(';')[0].trim();
  const map: Record<string, string> = {
    'application/pdf': 'pdf',
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/avif': 'avif',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
  };
  return map[lower] || '';
}

function inferMimeFromFilenameOrBytes(filename: string, bytes: Uint8Array, rawMime: string): string {
  const cleanMime = rawMime.split(';')[0].trim().toLowerCase();
  if (cleanMime && cleanMime !== 'application/octet-stream' && cleanMime !== 'binary/octet-stream') {
    return cleanMime;
  }

  // Magic-byte sniffing for reliable preview rendering
  if (bytes.length >= 4) {
    if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) {
      return 'application/pdf';
    }
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
      return 'image/png';
    }
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
      return 'image/jpeg';
    }
    if (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    ) {
      return 'image/webp';
    }
    if (bytes.length >= 8 && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) {
      return 'video/mp4';
    }
  }

  const lowerName = filename.toLowerCase();
  if (lowerName.endsWith('.pdf')) return 'application/pdf';
  if (lowerName.endsWith('.png')) return 'image/png';
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) return 'image/jpeg';
  if (lowerName.endsWith('.webp')) return 'image/webp';
  if (lowerName.endsWith('.gif')) return 'image/gif';
  if (lowerName.endsWith('.mp4')) return 'video/mp4';
  if (lowerName.endsWith('.webm')) return 'video/webm';
  if (lowerName.endsWith('.mov')) return 'video/quicktime';

  return cleanMime || 'application/octet-stream';
}

function sanitizeFilename(name: string, mime: string): string {
  const cleaned = name.replace(/[\r\n"\\/:*?<>|]+/g, '-').trim() || 'imported-file';
  if (/\.[a-z0-9]{2,5}$/i.test(cleaned)) {
    return cleaned;
  }
  const ext = extensionForMime(mime);
  return ext ? `${cleaned}.${ext}` : cleaned;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { url?: string };
    const rawUrl = typeof body.url === 'string' ? body.url.trim() : '';

    if (!rawUrl) {
      return NextResponse.json(
        { error: 'Please paste a Google Drive or direct HTTPS file link.' },
        { status: 400 }
      );
    }

    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format. Please paste a valid https:// link.' },
        { status: 400 }
      );
    }

    if (parsed.protocol !== 'https:') {
      return NextResponse.json(
        { error: 'Only secure https:// links are supported.' },
        { status: 400 }
      );
    }

    if (isBlockedHostname(parsed.hostname)) {
      return NextResponse.json(
        { error: 'Private or local network URLs are not allowed.' },
        { status: 400 }
      );
    }

    const target = resolveImportTarget(rawUrl);
    let upstream: Response | null = null;
    let lastErrorStatus = 0;

    for (const candidateUrl of target.urls) {
      const res = await fetch(candidateUrl, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; EluntraImporter/1.0)',
          Accept: '*/*',
        },
        signal: AbortSignal.timeout(30_000),
      });

      // Validate final redirected URL against SSRF as well
      if (res.url) {
        try {
          const finalParsed = new URL(res.url);
          if (finalParsed.protocol !== 'https:' || isBlockedHostname(finalParsed.hostname)) {
            return NextResponse.json(
              { error: 'Redirect target is not allowed.' },
              { status: 400 }
            );
          }
        } catch {
          // Ignore unparseable res.url
        }
      }

      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && !contentType.includes('text/html')) {
        upstream = res;
        break;
      }

      lastErrorStatus = res.status;
      upstream = res;
    }

    if (!upstream) {
      return NextResponse.json(
        { error: 'Unable to reach the file link. Please verify the URL and try again.' },
        { status: 502 }
      );
    }

    const upstreamContentType = (upstream.headers.get('content-type') || '').toLowerCase();
    if (upstreamContentType.includes('text/html')) {
      return NextResponse.json(
        {
          error:
            "This Google Drive file isn't publicly accessible. Set sharing to 'Anyone with the link' and try again.",
        },
        { status: 400 }
      );
    }

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            lastErrorStatus === 403 || lastErrorStatus === 404
              ? "This Google Drive file isn't publicly accessible. Set sharing to 'Anyone with the link' and try again."
              : `Could not download file (HTTP ${upstream.status}).`,
        },
        { status: 400 }
      );
    }

    const contentLengthHeader = upstream.headers.get('content-length');
    if (contentLengthHeader && Number(contentLengthHeader) > MAX_IMPORT_BYTES) {
      return NextResponse.json(
        { error: 'File exceeds the 100 MB remote import limit.' },
        { status: 413 }
      );
    }

    const arrayBuffer = await upstream.arrayBuffer();
    if (arrayBuffer.byteLength === 0) {
      return NextResponse.json(
        { error: 'The remote file is empty.' },
        { status: 400 }
      );
    }
    if (arrayBuffer.byteLength > MAX_IMPORT_BYTES) {
      return NextResponse.json(
        { error: 'File exceeds the 100 MB remote import limit.' },
        { status: 413 }
      );
    }

    const bytes = new Uint8Array(arrayBuffer);
    const headerFilename = parseFilenameFromContentDisposition(
      upstream.headers.get('content-disposition')
    );
    const provisionalName = headerFilename || target.fallbackFilename;
    const resolvedMime = inferMimeFromFilenameOrBytes(provisionalName, bytes, upstreamContentType);
    const finalFilename = sanitizeFilename(provisionalName, resolvedMime);

    return new NextResponse(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': resolvedMime,
        'Content-Length': String(arrayBuffer.byteLength),
        'X-Imported-Filename': encodeURIComponent(finalFilename),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error while importing file.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
