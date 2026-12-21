export const SUPPORTED_GEMINI_MODELS = [
  'gemini-4-hydrogen',
  'gemini-4-neon',
  'gemini-4-carbon',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
] as const;

export type SupportedGeminiModel = (typeof SUPPORTED_GEMINI_MODELS)[number];

export const DEFAULT_GEMINI_MODEL: SupportedGeminiModel = 'gemini-4-hydrogen';

const DEPRECATED_MODEL_PATTERNS = [
  /^gemini-2\.5/i,
  /^gemini-2\.0/i,
  /^gemini-1\.5/i,
  /^gemini-1\.0/i,
  /^gemini-4-argon/i,
];

export interface ModelResolution {
  model: string;
  substitutedFrom?: string;
}

export function resolveGeminiModel(requested?: string): ModelResolution {
  const envDefault = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
  const candidate = requested?.trim() || envDefault;

  if (DEPRECATED_MODEL_PATTERNS.some((pattern) => pattern.test(candidate))) {
    return {
      model: DEFAULT_GEMINI_MODEL,
      substitutedFrom: candidate,
    };
  }

  return { model: candidate };
}

export interface ServiceUrlsConfig {
  pdfServiceUrl: string;
  imageServiceUrl: string;
  videoServiceUrl: string;
  presentationServiceUrl: string;
  jobServiceUrl: string;
  fileServiceUrl: string;
}

export interface AppEnvConfig {
  port: number;
  nodeEnv: string;
  databaseUrl?: string;
  dbSsl: boolean;
  autoMigrate: boolean;
  geminiApiKey?: string;
  defaultGeminiModel: string;
  serviceTimeoutMs: number;
  services: ServiceUrlsConfig;
}

export function loadEnvConfig(): AppEnvConfig {
  const databaseUrl = process.env.DATABASE_URL || process.env.AI_DATABASE_URL;
  const dbSsl =
    process.env.DB_SSL === 'true' ||
    Boolean(databaseUrl && (databaseUrl.includes('neon.tech') || databaseUrl.includes('sslmode=require')));

  return {
    port: Number(process.env.PORT || 4008),
    nodeEnv: process.env.NODE_ENV || 'development',
    databaseUrl,
    dbSsl,
    autoMigrate: process.env.AUTO_MIGRATE !== 'false',
    geminiApiKey: process.env.GEMINI_API_KEY,
    defaultGeminiModel: resolveGeminiModel(process.env.GEMINI_MODEL).model,
    serviceTimeoutMs: Number(process.env.INTERNAL_SERVICE_TIMEOUT_MS || 8000),
    services: {
      pdfServiceUrl: (process.env.PDF_SERVICE_URL || 'http://pdf-service:4004').replace(/\/+$/, ''),
      imageServiceUrl: (process.env.IMAGE_SERVICE_URL || 'http://image-service:4005').replace(/\/+$/, ''),
      videoServiceUrl: (process.env.VIDEO_SERVICE_URL || 'http://video-service:4006').replace(/\/+$/, ''),
      presentationServiceUrl: (
        process.env.PRESENTATION_SERVICE_URL || 'http://presentation-service:4007'
      ).replace(/\/+$/, ''),
      jobServiceUrl: (process.env.JOB_SERVICE_URL || 'http://job-service:4003').replace(/\/+$/, ''),
      fileServiceUrl: (process.env.FILE_SERVICE_URL || 'http://file-service:4002').replace(/\/+$/, ''),
    },
  };
}
