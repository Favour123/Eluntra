'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SeoToolItem } from '@/data/seoTools';
import { useTheme } from '@/hooks/useTheme';
import type { WorkspaceModuleId } from '@/types/eluntra';
import { BackToTopButton } from './BackToTopButton';
import { CapabilityMarquee } from './CapabilityMarquee';
import { FlagshipWorkflow } from './FlagshipWorkflow';
import { Footer } from './Footer';
import { HeroSection } from './HeroSection';
import { ModulesBento } from './ModulesBento';
import { Navbar } from './Navbar';
import { PricingAndContact } from './PricingAndContact';
import { ToolsDirectory } from './ToolsDirectory';

function mapModuleToInterest(module?: WorkspaceModuleId): string {
  switch (module) {
    case 'present':
      return 'Eluntra Present';
    case 'pdf':
      return 'Eluntra PDF';
    case 'design':
      return 'Eluntra Design';
    case 'image':
    case 'video':
      return 'Eluntra Image & Video';
    default:
      return 'Full Platform';
  }
}

export function LandingPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [selectedInterest, setSelectedInterest] = useState<string>('Eluntra Present');
  const [selectedContextNote, setSelectedContextNote] = useState<string | null>(null);

  function scrollToOnboarding(interest: string, contextNote: string | null) {
    setSelectedInterest(interest);
    setSelectedContextNote(contextNote);
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleOpenWorkspace(module: WorkspaceModuleId = 'overview', initialPrompt?: string) {
    const interest = mapModuleToInterest(module);
    const note = initialPrompt
      ? `Selected prompt: “${initialPrompt}”`
      : module === 'overview'
        ? 'Requesting access to the full Eluntra Workspace'
        : `Selected studio: ${interest}`;
    scrollToOnboarding(interest, note);
  }

  function handleLaunchTool(tool: SeoToolItem) {
    if (tool.href) {
      router.push(tool.href);
      return;
    }
    const interest = mapModuleToInterest(tool.targetModule);
    scrollToOnboarding(interest, `Selected tool: ${tool.label}`);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#050C16] dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenWorkspace={(m) => handleOpenWorkspace(m)}
        onLaunchTool={handleLaunchTool}
      />
      <main>
        <HeroSection
          onOpenWorkspace={handleOpenWorkspace}
          onLaunchTool={handleLaunchTool}
        />
        <CapabilityMarquee />
        <ToolsDirectory onLaunchTool={handleLaunchTool} />
        <ModulesBento onOpenWorkspace={handleOpenWorkspace} />
        <FlagshipWorkflow onOpenWorkspace={(m) => handleOpenWorkspace(m)} />
        <PricingAndContact
          onOpenWorkspace={(m) => handleOpenWorkspace(m)}
          selectedModuleInterest={selectedInterest}
          selectedContextNote={selectedContextNote}
          onClearContextNote={() => setSelectedContextNote(null)}
        />
      </main>
      <Footer
        onOpenWorkspace={(m) => handleOpenWorkspace(m)}
        onLaunchTool={handleLaunchTool}
      />
      <BackToTopButton showAfter={480} />
    </div>
  );
}
