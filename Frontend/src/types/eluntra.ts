export type AppView = 'landing' | 'workspace';

export type WorkspaceModuleId =
  | 'overview'
  | 'present'
  | 'pdf'
  | 'image'
  | 'video'
  | 'design'
  | 'ai'
  | 'jobs';

export type BillingCadence = 'monthly' | 'annual';

export type CompressionPreset = 'balanced' | 'compact' | 'archive';

export type JobStatus =
  | 'PENDING'
  | 'QUEUED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

export interface JobStep {
  label: string;
  state: 'completed' | 'processing' | 'pending' | 'failed';
}

export interface WorkspaceJob {
  id: string;
  title: string;
  module: Exclude<WorkspaceModuleId, 'overview' | 'jobs'>;
  status: JobStatus;
  progress: number;
  currentStep: string;
  steps: JobStep[];
  createdAt: string;
  executionMode: 'deterministic' | 'ai_assisted';
  creditsUsed: number;
  outputSummary?: string;
}

export interface SlideItem {
  id: string;
  kicker: string;
  title: string;
  keyMessage: string;
  layout: 'title' | 'two-column' | 'metric' | 'agenda' | 'summary';
  bullets: string[];
  metricValue?: string;
  metricLabel?: string;
  speakerNotes: string;
}

export interface CorporateTemplate {
  id: string;
  name: string;
  organisation: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceColor: string;
  textColor: string;
  headingFont: string;
  bodyFont: string;
  aspectRatio: '16:9';
  masterLayouts: number;
  logoUrl?: string;
}

export interface PresentationDeck {
  id: string;
  title: string;
  sourceFile: string;
  templateId: string;
  audience: string;
  tone: string;
  updatedAt: string;
  slides: SlideItem[];
}

export interface BrandProfile {
  id: string;
  name: string;
  industry: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceColor: string;
  typography: string;
  logoUrl?: string;
  guidelines: string;
}

export interface DesignArtifact {
  id: string;
  brandId: string;
  format: 'Presentation Cover' | 'Executive Flyer' | 'Social Announcement' | 'Company Profile Cover';
  kicker: string;
  headline: string;
  subheadline: string;
  footerNote: string;
  layoutStyle: 'editorial-split' | 'centered-monolith' | 'band-accent';
  rationale: string;
}

export interface WorkspaceFile {
  id: string;
  name: string;
  folder: string;
  type: 'PPTX' | 'PDF' | 'DOCX' | 'PNG' | 'JPG' | 'WEBP' | 'MP4' | 'GIF' | 'WAV';
  sizeBytes: number;
  updatedAt: string;
  module: Exclude<WorkspaceModuleId, 'overview' | 'jobs' | 'ai'>;
  status: 'Ready' | 'Compressed' | 'Exported';
  reductionPercent?: number;
}

export interface CreditLedgerEntry {
  id: string;
  idempotencyKey: string;
  timestamp: string;
  type: 'ALLOCATION' | 'RESERVE' | 'CAPTURE' | 'RELEASE';
  amount: number;
  description: string;
  jobId?: string;
}

export interface CreditLedgerState {
  allowance: number;
  used: number;
  reserved: number;
  entries: CreditLedgerEntry[];
}

export interface MicroserviceSpec {
  id: string;
  name: string;
  category: 'Core Platform' | 'Media & Document Workers' | 'AI & Billing';
  database: string;
  publicRoute: string;
  scalingPolicy: string;
  summary: string;
  endpoints: string[];
  tables: string[];
  events: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number | null;
  priceLabel?: string;
  description: string;
  ctaLabel: string;
  featured?: boolean;
  limits: {
    aiCredits: string;
    storage: string;
    templates: string;
    seats: string;
    workers: string;
  };
}

export interface AiRoutePlan {
  targetModule: Exclude<WorkspaceModuleId, 'overview' | 'jobs' | 'ai'> | 'workspace';
  operationName: string;
  requiresAi: boolean;
  estimatedCredits: number;
  servicePath: string;
  summary: string;
  steps: string[];
}

export interface LeadFormInput {
  fullName: string;
  email: string;
  organisation: string;
  moduleInterest: string;
  teamSize: string;
}

export interface LeadValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof LeadFormInput, string>>;
}
