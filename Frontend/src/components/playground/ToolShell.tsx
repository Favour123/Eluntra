'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { SeoToolItem } from '@/data/seoTools';
import { useTheme } from '@/hooks/useTheme';
import type { WorkspaceModuleId } from '@/types/eluntra';
import { BackToTopButton } from '../landing/BackToTopButton';
import { Footer } from '../landing/Footer';
import { Navbar } from '../landing/Navbar';

interface ToolShellProps {
  children: ReactNode;
}

export function ToolShell({ children }: ToolShellProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  function handleLaunchTool(tool: SeoToolItem) {
    if (tool.href) {
      router.push(tool.href);
      return;
    }
    router.push('/#contact');
  }

  function handleOpenWorkspace(module?: WorkspaceModuleId) {
    if (module === 'pdf') {
      router.push('/compress-pdf');
    } else if (module === 'video') {
      router.push('/compress-video');
    } else if (module === 'image') {
      router.push('/compress-image');
    } else if (module === 'present' || module === 'design') {
      router.push('/text-editor');
    } else {
      router.push('/text-editor');
    }
  }

  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-[#F5F8FB] text-slate-900 transition-colors duration-200 dark:bg-[#050C16] dark:text-slate-100"
    >
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenWorkspace={handleOpenWorkspace}
        onLaunchTool={handleLaunchTool}
      />
      <main className="flex flex-1 flex-col pt-4">{children}</main>
      <Footer
        onOpenWorkspace={handleOpenWorkspace}
        onLaunchTool={handleLaunchTool}
      />
      <BackToTopButton showAfter={420} />
    </div>
  );
}
