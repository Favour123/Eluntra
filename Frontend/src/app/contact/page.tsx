import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/contact/ContactPageContent';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'Contact Us — Eluntra',
  description:
    'Get fast support from the Eluntra team or inquire about custom PowerPoint templates and team onboarding.',
};

export default function ContactPage() {
  return (
    <ToolShell>
      <ContactPageContent />
    </ToolShell>
  );
}
