import type {
  AiRoutePlan,
  BillingCadence,
  CompressionPreset,
  CreditLedgerState,
  LeadFormInput,
  LeadValidationResult,
  SlideItem,
} from '../types/eluntra';

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(mb >= 10 ? 1 : 2)} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}

export function calculatePlanPrice(
  monthlyPrice: number | null,
  cadence: BillingCadence
): { displayMonthly: number | null; annualTotal: number | null; yearlySavings: number } {
  if (monthlyPrice === null) {
    return { displayMonthly: null, annualTotal: null, yearlySavings: 0 };
  }
  if (monthlyPrice === 0) {
    return { displayMonthly: 0, annualTotal: 0, yearlySavings: 0 };
  }
  if (cadence === 'monthly') {
    return {
      displayMonthly: monthlyPrice,
      annualTotal: monthlyPrice * 12,
      yearlySavings: 0,
    };
  }
  const discountedMonthly = Math.round(monthlyPrice * 0.8);
  const annualTotal = discountedMonthly * 12;
  const yearlySavings = monthlyPrice * 12 - annualTotal;
  return {
    displayMonthly: discountedMonthly,
    annualTotal,
    yearlySavings,
  };
}

export interface CompressionEstimate {
  originalBytes: number;
  processedBytes: number;
  savedBytes: number;
  reductionPercent: number;
  qualityLabel: string;
}

export function estimatePdfCompression(
  originalBytes: number,
  preset: CompressionPreset
): CompressionEstimate {
  const safeOriginal = Math.max(originalBytes, 1024);
  const ratios: Record<CompressionPreset, { ratio: number; qualityLabel: string }> = {
    balanced: { ratio: 0.24, qualityLabel: '150 DPI images · Crisp typography' },
    compact: { ratio: 0.094, qualityLabel: '96 DPI images · Email & web ready' },
    archive: { ratio: 0.56, qualityLabel: '300 DPI images · Print-grade fidelity' },
  };
  const { ratio, qualityLabel } = ratios[preset];
  const processedBytes = Math.max(Math.round(safeOriginal * ratio), 512);
  const savedBytes = Math.max(safeOriginal - processedBytes, 0);
  const reductionPercent = Number(((savedBytes / safeOriginal) * 100).toFixed(1));
  return {
    originalBytes: safeOriginal,
    processedBytes,
    savedBytes,
    reductionPercent,
    qualityLabel,
  };
}

export function classifyEluntraCommand(rawPrompt: string): AiRoutePlan {
  const text = rawPrompt.trim();
  const lower = text.toLowerCase();

  if (
    lower.includes('flyer') ||
    lower.includes('cover') ||
    lower.includes('poster') ||
    lower.includes('social') ||
    lower.includes('brand kit') ||
    lower.includes('marketing material') ||
    (lower.includes('design') && !lower.includes('slide'))
  ) {
    return {
      targetModule: 'design',
      operationName: 'Generate Branded Visual Asset',
      requiresAi: true,
      estimatedCredits: 8,
      servicePath: 'API Gateway → Design Service → AI Gateway → Design Worker',
      summary:
        'Loads your active organisation brand profile (logo, palette, typography), builds a structured design brief through the AI Gateway, and renders export-ready artwork.',
      steps: [
        'Retrieve active brand kit assets, palette tokens, and typography rules',
        'Compose structured layout brief through AI Gateway',
        'Render branded composition preserving logo clear-space and contrast',
        'Publish preview and downloadable high-resolution asset',
      ],
    };
  }

  if (
    lower.includes('slide') ||
    lower.includes('pptx') ||
    lower.includes('powerpoint') ||
    lower.includes('presentation') ||
    lower.includes('deck') ||
    lower.includes('docx') ||
    lower.includes('word document')
  ) {
    const matchCount = lower.match(/(\d+)\s*slide/);
    const slides = matchCount ? Number(matchCount[1]) : 10;
    return {
      targetModule: 'present',
      operationName: lower.includes('rebrand') ? 'Rebrand Presentation Template' : `Generate ${slides}-Slide Deck`,
      requiresAi: true,
      estimatedCredits: Math.min(Math.max(Math.round(slides * 1.2), 6), 18),
      servicePath: 'API Gateway → Presentation Service → AI Gateway → Presentation Worker',
      summary:
        'Extracts document structure, plans slide hierarchy through the AI Gateway, maps content to your saved corporate OOXML template, and validates slide rendering before PPTX export.',
      steps: [
        'Extract headings, tables, and visual structure from source file',
        'Generate schema-validated slide outline and speaker notes via AI Gateway',
        'Map each slide to corporate master layouts and brand typography',
        'Build editable PPTX package and inspect rendered slide previews',
      ],
    };
  }

  if (
    lower.includes('pdf') ||
    lower.includes('merge') ||
    lower.includes('split') ||
    lower.includes('ocr') ||
    lower.includes('below 2 mb')
  ) {
    const isOcr = lower.includes('ocr') || lower.includes('scan') || lower.includes('extract');
    return {
      targetModule: 'pdf',
      operationName: lower.includes('merge')
        ? 'Merge PDF Documents'
        : lower.includes('split')
          ? 'Split PDF Pages'
          : isOcr
            ? 'PDF OCR & Text Extraction'
            : 'Compress PDF Document',
      requiresAi: false,
      estimatedCredits: 0,
      servicePath: 'API Gateway → PDF Service → Job Orchestration → PDF Worker',
      summary:
        'Routes directly to isolated deterministic PDF workers without consuming AI credits. Reports exact original file size, processed output size, and percentage reduction.',
      steps: [
        'Validate file signature and create private upload session',
        'Queue deterministic job in PDF Worker container',
        'Execute lossless stream optimization and object re-packing',
        'Store processed PDF and generate signed download link',
      ],
    };
  }

  if (
    lower.includes('video') ||
    lower.includes('mp4') ||
    lower.includes('gif') ||
    lower.includes('audio') ||
    lower.includes('trim') ||
    lower.includes('mute')
  ) {
    return {
      targetModule: 'video',
      operationName: lower.includes('gif')
        ? 'Convert Video to GIF'
        : lower.includes('audio')
          ? 'Extract Audio Track'
          : 'Transcode & Compress Video',
      requiresAi: false,
      estimatedCredits: 0,
      servicePath: 'API Gateway → Video Service → Job Orchestration → FFmpeg Worker',
      summary:
        'Dispatches media processing to resource-isolated Linux FFmpeg workers using standard processing quota rather than AI credits.',
      steps: [
        'Inspect video codec, bitrate, resolution, and frame rate',
        'Allocate isolated FFmpeg worker with CPU/memory caps',
        'Run transcoding pipeline and emit real-time milestone events',
        'Persist processed media to private object storage',
      ],
    };
  }

  if (
    lower.includes('image') ||
    lower.includes('png') ||
    lower.includes('jpg') ||
    lower.includes('webp') ||
    lower.includes('resize') ||
    lower.includes('crop') ||
    lower.includes('background')
  ) {
    const needsAi = lower.includes('background') || lower.includes('enhance');
    return {
      targetModule: 'image',
      operationName: needsAi ? 'AI Background Removal & Enhancement' : 'Batch Image Optimization',
      requiresAi: needsAi,
      estimatedCredits: needsAi ? 4 : 0,
      servicePath: needsAi
        ? 'API Gateway → Image Service → AI Gateway → Image Worker'
        : 'API Gateway → Image Service → Sharp Image Worker',
      summary: needsAi
        ? 'Uses semantic foreground segmentation combined with Sharp post-processing to isolate subjects cleanly.'
        : 'Executes deterministic Sharp image conversion, resizing, and compression with zero AI credit usage.',
      steps: [
        'Verify image dimensions and color profile',
        needsAi ? 'Run subject segmentation mask via AI model' : 'Apply Sharp encoding and target dimensions',
        'Calculate original vs. optimized byte reduction',
        'Deliver processed image asset to My Files',
      ],
    };
  }

  return {
    targetModule: 'present',
    operationName: 'AI Document Understanding & Workflow',
    requiresAi: true,
    estimatedCredits: 6,
    servicePath: 'API Gateway → AI Gateway → Workspace Orchestrator',
    summary:
      'Interprets your natural-language instruction through the central AI Gateway and prepares a structured workspace workflow.',
    steps: [
      'Parse intent and workspace permissions at API Gateway',
      'Reserve AI credits in append-only Billing Ledger',
      'Execute structured synthesis via AI Gateway',
      'Save output artifact and notify workspace activity feed',
    ],
  };
}

export function getAvailableCredits(state: CreditLedgerState): number {
  return Math.max(state.allowance - state.used - state.reserved, 0);
}

export function reserveCredits(
  state: CreditLedgerState,
  amount: number,
  description: string,
  idempotencyKey: string,
  jobId?: string
): { state: CreditLedgerState; ok: boolean; reason?: string } {
  if (amount <= 0) {
    return { state, ok: true };
  }
  if (state.entries.some((e) => e.idempotencyKey === idempotencyKey)) {
    return { state, ok: true };
  }
  if (getAvailableCredits(state) < amount) {
    return { state, ok: false, reason: 'Insufficient AI credits remaining for this operation.' };
  }
  const entry = {
    id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
    idempotencyKey,
    timestamp: new Date().toISOString(),
    type: 'RESERVE' as const,
    amount,
    description,
    jobId,
  };
  return {
    ok: true,
    state: {
      ...state,
      reserved: state.reserved + amount,
      entries: [entry, ...state.entries],
    },
  };
}

export function captureCredits(
  state: CreditLedgerState,
  amount: number,
  description: string,
  idempotencyKey: string,
  jobId?: string
): CreditLedgerState {
  if (amount <= 0) return state;
  if (state.entries.some((e) => e.idempotencyKey === idempotencyKey)) {
    return state;
  }
  const entry = {
    id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
    idempotencyKey,
    timestamp: new Date().toISOString(),
    type: 'CAPTURE' as const,
    amount,
    description,
    jobId,
  };
  return {
    ...state,
    reserved: Math.max(state.reserved - amount, 0),
    used: state.used + amount,
    entries: [entry, ...state.entries],
  };
}

export function releaseCredits(
  state: CreditLedgerState,
  amount: number,
  description: string,
  idempotencyKey: string,
  jobId?: string
): CreditLedgerState {
  if (amount <= 0) return state;
  if (state.entries.some((e) => e.idempotencyKey === idempotencyKey)) {
    return state;
  }
  const entry = {
    id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
    idempotencyKey,
    timestamp: new Date().toISOString(),
    type: 'RELEASE' as const,
    amount,
    description,
    jobId,
  };
  return {
    ...state,
    reserved: Math.max(state.reserved - amount, 0),
    entries: [entry, ...state.entries],
  };
}

export function reorderSlides(slides: SlideItem[], fromIndex: number, toIndex: number): SlideItem[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= slides.length ||
    toIndex >= slides.length ||
    fromIndex === toIndex
  ) {
    return slides;
  }
  const next = [...slides];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function duplicateSlide(slides: SlideItem[], index: number, newId: string): SlideItem[] {
  if (index < 0 || index >= slides.length) return slides;
  const source = slides[index];
  const copy: SlideItem = {
    ...source,
    id: newId,
    title: `${source.title} (Copy)`,
    bullets: [...source.bullets],
  };
  const next = [...slides];
  next.splice(index + 1, 0, copy);
  return next;
}

export function deleteSlide(slides: SlideItem[], index: number): SlideItem[] {
  if (slides.length <= 1 || index < 0 || index >= slides.length) return slides;
  return slides.filter((_, i) => i !== index);
}

export function validateLeadForm(input: LeadFormInput): LeadValidationResult {
  const errors: Partial<Record<keyof LeadFormInput, string>> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailRegex.test(input.email.trim())) {
    errors.email = 'Enter a valid work email address.';
  }
  if (!input.organisation.trim() || input.organisation.trim().length < 2) {
    errors.organisation = 'Enter your organisation or team name.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeEyeOffset(
  cursorX: number,
  cursorY: number,
  eyeX: number,
  eyeY: number,
  maxRadius = 3.2
): { x: number; y: number } {
  const dx = cursorX - eyeX;
  const dy = cursorY - eyeY;
  const distance = Math.hypot(dx, dy);
  if (!Number.isFinite(distance) || distance < 0.001) {
    return { x: 0, y: 0 };
  }
  const safeMax = Math.max(maxRadius, 0);
  const clamped = Math.min(distance / 28, safeMax);
  const angle = Math.atan2(dy, dx);
  return {
    x: Number((Math.cos(angle) * clamped).toFixed(2)),
    y: Number((Math.sin(angle) * clamped).toFixed(2)),
  };
}

