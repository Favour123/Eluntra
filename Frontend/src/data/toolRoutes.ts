export type PlaygroundToolSlug =
  | 'compress-pdf'
  | 'merge-pdf'
  | 'image-to-pdf'
  | 'compress-video'
  | 'compress-image'
  | 'convert-image';

export interface CompressionOption {
  id: 'extreme' | 'recommended' | 'less';
  title: string;
  description: string;
  badge?: string;
}

export interface PlaygroundToolConfig {
  slug: PlaygroundToolSlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: 'PDF Tools' | 'Image Tools' | 'Video Tools';
  accept: string;
  acceptLabel: string;
  multiple: boolean;
  actionLabel: string;
  processingLabel: string;
  sidebarTitle: string;
  accentColor: string;
}

export const COMPRESSION_OPTIONS: CompressionOption[] = [
  {
    id: 'extreme',
    title: 'Extreme compression',
    description: 'Smallest file size, lower visual quality',
  },
  {
    id: 'recommended',
    title: 'Recommended compression',
    description: 'Balanced quality and strong size reduction',
    badge: 'Recommended',
  },
  {
    id: 'less',
    title: 'Less compression',
    description: 'High visual fidelity, moderate size reduction',
  },
];

export const PLAYGROUND_TOOLS: Record<PlaygroundToolSlug, PlaygroundToolConfig> = {
  'compress-pdf': {
    slug: 'compress-pdf',
    title: 'Compress PDF',
    shortTitle: 'Compress PDF',
    subtitle: 'Reduce PDF file size right in your browser while preserving clean readability.',
    category: 'PDF Tools',
    accept: '.pdf,application/pdf',
    acceptLabel: 'PDF files up to 100 MB',
    multiple: true,
    actionLabel: 'Compress PDF',
    processingLabel: 'Compressing PDF…',
    sidebarTitle: 'Compression level',
    accentColor: '#088395',
  },
  'merge-pdf': {
    slug: 'merge-pdf',
    title: 'Merge PDF',
    shortTitle: 'Merge PDF',
    subtitle: 'Combine multiple PDF documents in the exact order you want into one file.',
    category: 'PDF Tools',
    accept: '.pdf,application/pdf',
    acceptLabel: 'Select 2 or more PDF files',
    multiple: true,
    actionLabel: 'Merge PDF',
    processingLabel: 'Merging PDFs…',
    sidebarTitle: 'Merge order',
    accentColor: '#088395',
  },
  'image-to-pdf': {
    slug: 'image-to-pdf',
    title: 'Convert Image to PDF',
    shortTitle: 'Image to PDF',
    subtitle: 'Turn JPG, PNG, or WebP images into a clean, print-ready PDF document.',
    category: 'PDF Tools',
    accept: 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp',
    acceptLabel: 'JPG, PNG, or WebP images',
    multiple: true,
    actionLabel: 'Convert to PDF',
    processingLabel: 'Building PDF…',
    sidebarTitle: 'Page layout',
    accentColor: '#088395',
  },
  'compress-video': {
    slug: 'compress-video',
    title: 'Compress Video',
    shortTitle: 'Compress Video',
    subtitle: 'Shrink heavy MP4 or WebM recordings directly in your browser for email and Slack.',
    category: 'Video Tools',
    accept: 'video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov',
    acceptLabel: 'MP4, WebM, or MOV videos',
    multiple: false,
    actionLabel: 'Compress Video',
    processingLabel: 'Compressing video…',
    sidebarTitle: 'Compression level',
    accentColor: '#0EA5B7',
  },
  'compress-image': {
    slug: 'compress-image',
    title: 'Compress Image',
    shortTitle: 'Compress Image',
    subtitle: 'Reduce JPG, PNG, and WebP file size cleanly without losing visual crispness.',
    category: 'Image Tools',
    accept: 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp',
    acceptLabel: 'JPG, PNG, or WebP images',
    multiple: true,
    actionLabel: 'Compress Images',
    processingLabel: 'Compressing images…',
    sidebarTitle: 'Compression level',
    accentColor: '#088395',
  },
  'convert-image': {
    slug: 'convert-image',
    title: 'Convert Image Format',
    shortTitle: 'Convert Image',
    subtitle: 'Convert between WebP, JPG, and PNG instantly in your browser.',
    category: 'Image Tools',
    accept: 'image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif',
    acceptLabel: 'JPG, PNG, WebP, or GIF images',
    multiple: true,
    actionLabel: 'Convert Images',
    processingLabel: 'Converting images…',
    sidebarTitle: 'Output format',
    accentColor: '#088395',
  },
};

export const PLAYGROUND_SLUGS = Object.keys(PLAYGROUND_TOOLS) as PlaygroundToolSlug[];
