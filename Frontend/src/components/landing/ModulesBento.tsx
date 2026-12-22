'use client';

import { useEffect, useState } from 'react';
import type { WorkspaceModuleId } from '../../types/eluntra';
import { TacticalGlobe3D, type TacticalGlobeMarker } from '../ui/TacticalGlobe3D';
import { ScrollReveal } from './ScrollReveal';

interface ModulesBentoProps {
  onOpenWorkspace?: (module?: WorkspaceModuleId, initialPrompt?: string) => void;
}

interface PresenceResponse {
  activeCount: number;
  countryCount: number;
  visitors: Array<{
    id: string;
    city: string;
    country: string;
    countryIso3: string;
    lat: number;
    lng: number;
    isCurrentUser?: boolean;
  }>;
  countryStats: Record<string, { code: string; count: number; percentage: number }>;
  you: {
    city: string;
    country: string;
  } | null;
}

export function ModulesBento(_props: ModulesBentoProps) {
  const [presence, setPresence] = useState<PresenceResponse | null>(null);

  useEffect(() => {
    let active = true;
    const storageKey = 'eluntra_presence_session_id';
    let sessionId = window.sessionStorage.getItem(storageKey);
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      window.sessionStorage.setItem(storageKey, sessionId);
    }
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    async function sendHeartbeat() {
      try {
        const res = await fetch('/api/v1/presence', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, timezone }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as PresenceResponse;
        if (active) setPresence(data);
      } catch {
        // Ignore transient network errors
      }
    }

    sendHeartbeat();
    const interval = window.setInterval(sendHeartbeat, 30_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const countryStats = presence?.countryStats ?? {};

  const globeMarkers: TacticalGlobeMarker[] = (presence?.visitors ?? []).map((v) => {
    const pct = countryStats[v.countryIso3]?.percentage ?? 0;
    return {
      label: v.isCurrentUser ? `${v.city} (You)` : v.city,
      description: `${v.country} • ${pct}% of active users`,
      latitude: v.lat,
      longitude: v.lng,
      color: v.isCurrentUser ? '#34D399' : '#22D3EE',
    };
  });

  return (
    <section
      id="modules"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#050C16] lg:py-24"
    >
      {/* Subtle drifting ambient glow */}
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-cyan-200/25 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <ScrollReveal delay={80}>
          <div className="relative isolate h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A2239] via-[#07182B] to-[#040C17] shadow-xl sm:h-[480px] lg:h-[520px]">
            <TacticalGlobe3D markers={globeMarkers} countryStats={countryStats} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
