'use client';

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

export function LandingPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  function handleOpenWorkspace(module: WorkspaceModuleId = 'overview') {
    if (module === 'pdf') {
      router.push('/compress-pdf');
    } else if (module === 'video') {
      router.push('/compress-video');
    } else if (module === 'image') {
      router.push('/compress-image');
    } else if (module === 'present' || module === 'design') {
      router.push('/text-editor');
    } else {
      router.push('/compress-pdf');
    }
  }

  function handleLaunchTool(tool: SeoToolItem) {
    if (tool.href) {
      router.push(tool.href);
      return;
    }
    router.push('/contact');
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
        <PricingAndContact onOpenWorkspace={(m) => handleOpenWorkspace(m)} />
      </main>
      <Footer
        onOpenWorkspace={(m) => handleOpenWorkspace(m)}
        onLaunchTool={handleLaunchTool}
      />
      <BackToTopButton showAfter={480} />
    </div>
  );
}
