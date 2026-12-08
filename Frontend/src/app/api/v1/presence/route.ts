import { NextResponse, type NextRequest } from 'next/server';

export interface GlobalVisitorPoint {
  id: string;
  city: string;
  country: string;
  countryIso3: string;
  lat: number;
  lng: number;
  lastSeen: number;
  isCurrentUser?: boolean;
}

export interface CountryUsageStat {
  code: string;
  count: number;
  percentage: number;
}

const ISO2_TO_ISO3: Record<string, string> = {
  NG: 'NGA',
  KE: 'KEN',
  ZA: 'ZAF',
  EG: 'EGY',
  GH: 'GHA',
  GB: 'GBR',
  DE: 'DEU',
  FR: 'FRA',
  US: 'USA',
  CA: 'CAN',
  BR: 'BRA',
  AE: 'ARE',
  IN: 'IND',
  SG: 'SGP',
  JP: 'JPN',
  AU: 'AUS',
  NL: 'NLD',
  ES: 'ESP',
  IT: 'ITA',
  SE: 'SWE',
  NO: 'NOR',
  PL: 'POL',
  TR: 'TUR',
  MX: 'MEX',
  AR: 'ARG',
  CO: 'COL',
  CN: 'CHN',
  KR: 'KOR',
  ID: 'IDN',
  PH: 'PHL',
  PK: 'PAK',
  BD: 'BGD',
  VN: 'VNM',
  TH: 'THA',
  MY: 'MYS',
  NZ: 'NZL',
  IE: 'IRL',
  CH: 'CHE',
  AT: 'AUT',
  BE: 'BEL',
  PT: 'PRT',
  SA: 'SAU',
  QA: 'QAT',
  MA: 'MAR',
  TN: 'TUN',
  ET: 'ETH',
  TZ: 'TZA',
  UG: 'UGA',
  RW: 'RWA',
  CM: 'CMR',
  SN: 'SEN',
  CI: 'CIV',
};

const SESSION_TTL_MS = 5 * 60 * 1000; // 5 minutes

// Persist across hot reloads in dev while staying per-instance in production.
// For multi-region serverless scale, swap this Map for Redis (e.g. Upstash Redis).
const globalForPresence = globalThis as unknown as {
  __eluntraPresenceStore?: Map<string, GlobalVisitorPoint>;
};

const presenceStore =
  globalForPresence.__eluntraPresenceStore ?? new Map<string, GlobalVisitorPoint>();
globalForPresence.__eluntraPresenceStore = presenceStore;

const TIMEZONE_FALLBACKS: Record<string, { city: string; country: string; lat: number; lng: number }> = {
  'Africa/Lagos': { city: 'Lagos', country: 'NG', lat: 6.5244, lng: 3.3792 },
  'Africa/Nairobi': { city: 'Nairobi', country: 'KE', lat: -1.2921, lng: 36.8219 },
  'Africa/Johannesburg': { city: 'Johannesburg', country: 'ZA', lat: -26.2041, lng: 28.0473 },
  'Africa/Cairo': { city: 'Cairo', country: 'EG', lat: 30.0444, lng: 31.2357 },
  'Africa/Accra': { city: 'Accra', country: 'GH', lat: 5.6037, lng: -0.187 },
  'Europe/London': { city: 'London', country: 'GB', lat: 51.5074, lng: -0.1278 },
  'Europe/Berlin': { city: 'Berlin', country: 'DE', lat: 52.52, lng: 13.405 },
  'Europe/Paris': { city: 'Paris', country: 'FR', lat: 48.8566, lng: 2.3522 },
  'America/New_York': { city: 'New York', country: 'US', lat: 40.7128, lng: -74.006 },
  'America/Chicago': { city: 'Chicago', country: 'US', lat: 41.8781, lng: -87.6298 },
  'America/Los_Angeles': { city: 'San Francisco', country: 'US', lat: 37.7749, lng: -122.4194 },
  'America/Toronto': { city: 'Toronto', country: 'CA', lat: 43.6532, lng: -79.3832 },
  'America/Sao_Paulo': { city: 'São Paulo', country: 'BR', lat: -23.5505, lng: -46.6333 },
  'Asia/Dubai': { city: 'Dubai', country: 'AE', lat: 25.2048, lng: 55.2708 },
  'Asia/Kolkata': { city: 'Bengaluru', country: 'IN', lat: 12.9716, lng: 77.5946 },
  'Asia/Singapore': { city: 'Singapore', country: 'SG', lat: 1.3521, lng: 103.8198 },
  'Asia/Tokyo': { city: 'Tokyo', country: 'JP', lat: 35.6762, lng: 139.6503 },
  'Australia/Sydney': { city: 'Sydney', country: 'AU', lat: -33.8688, lng: 151.2093 },
};

function pruneExpired(now: number) {
  for (const [key, entry] of presenceStore.entries()) {
    if (now - entry.lastSeen > SESSION_TTL_MS) {
      presenceStore.delete(key);
    }
  }
}

function resolveLocation(req: NextRequest, timezone?: string) {
  // 1. Vercel Edge / Cloudflare geolocation headers (real production IP geo, zero external API calls)
  const latHeader = req.headers.get('x-vercel-ip-latitude') ?? req.headers.get('cf-iplatitude');
  const lngHeader = req.headers.get('x-vercel-ip-longitude') ?? req.headers.get('cf-iplongitude');
  const cityHeader = req.headers.get('x-vercel-ip-city') ?? req.headers.get('cf-ipcity');
  const countryHeader = req.headers.get('x-vercel-ip-country') ?? req.headers.get('cf-ipcountry');

  if (latHeader && lngHeader) {
    const lat = Number(latHeader);
    const lng = Number(lngHeader);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      return {
        city: cityHeader ? decodeURIComponent(cityHeader) : 'Active Region',
        country: countryHeader || 'GL',
        lat,
        lng,
      };
    }
  }

  // 2. Local development fallback via browser timezone
  if (timezone && TIMEZONE_FALLBACKS[timezone]) {
    return TIMEZONE_FALLBACKS[timezone];
  }

  // 3. Generic region match by timezone prefix
  if (timezone?.startsWith('Africa/')) return TIMEZONE_FALLBACKS['Africa/Lagos'];
  if (timezone?.startsWith('Europe/')) return TIMEZONE_FALLBACKS['Europe/London'];
  if (timezone?.startsWith('America/')) return TIMEZONE_FALLBACKS['America/New_York'];
  if (timezone?.startsWith('Asia/')) return TIMEZONE_FALLBACKS['Asia/Singapore'];
  if (timezone?.startsWith('Australia/')) return TIMEZONE_FALLBACKS['Australia/Sydney'];

  return { city: 'London', country: 'GB', lat: 51.5074, lng: -0.1278 };
}

function buildSummary(currentSessionId?: string) {
  const now = Date.now();
  pruneExpired(now);

  const visitors = Array.from(presenceStore.values()).map((v) => ({
    ...v,
    isCurrentUser: currentSessionId ? v.id === currentSessionId : false,
  }));

  const countries = new Set(visitors.map((v) => v.countryIso3));
  const you = visitors.find((v) => v.isCurrentUser) ?? null;

  const countsByIso3: Record<string, number> = {};
  for (const v of visitors) {
    countsByIso3[v.countryIso3] = (countsByIso3[v.countryIso3] ?? 0) + 1;
  }

  const total = visitors.length;
  const countryStats: Record<string, CountryUsageStat> = {};
  for (const [code, count] of Object.entries(countsByIso3)) {
    countryStats[code] = {
      code,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  }

  return {
    activeCount: total,
    countryCount: countries.size,
    visitors,
    countryStats,
    you,
  };
}

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('sessionId') ?? undefined;
  return NextResponse.json(buildSummary(sessionId));
}

export async function POST(req: NextRequest) {
  let body: { sessionId?: string; timezone?: string } = {};
  try {
    body = (await req.json()) as { sessionId?: string; timezone?: string };
  } catch {
    // Allow empty body
  }

  const sessionId =
    typeof body.sessionId === 'string' && body.sessionId.trim().length > 0
      ? body.sessionId.slice(0, 64)
      : crypto.randomUUID();

  const loc = resolveLocation(req, body.timezone);
  const countryUpper = loc.country.toUpperCase();
  const countryIso3 = ISO2_TO_ISO3[countryUpper] ?? countryUpper;

  presenceStore.set(sessionId, {
    id: sessionId,
    city: loc.city,
    country: countryUpper,
    countryIso3,
    lat: loc.lat,
    lng: loc.lng,
    lastSeen: Date.now(),
  });

  return NextResponse.json(buildSummary(sessionId));
}
