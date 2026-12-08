import type { WorkspaceModuleId } from '../types/eluntra';

export type ToolSubAction =
  | 'compress'
  | 'merge'
  | 'split'
  | 'image-to-pdf'
  | 'rotate'
  | 'extract'
  | 'img-compress'
  | 'img-convert'
  | 'img-resize'
  | 'vid-compress'
  | 'vid-trim'
  | 'vid-gif'
  | 'vid-audio'
  | 'docx-to-pptx'
  | 'ai-deck'
  | 'rebrand-pptx'
  | 'design-cover'
  | 'design-flyer'
  | 'design-social';

export interface SeoToolItem {
  id: string;
  label: string;
  slug: string;
  href?: string;
  shortDesc: string;
  category: 'PDF Tools' | 'Image Tools' | 'Video Tools' | 'Presentations & Design';
  targetModule: Exclude<WorkspaceModuleId, 'overview' | 'jobs' | 'ai'>;
  subAction: ToolSubAction;
  popular?: boolean;
}

export const SEO_TOOL_CATEGORIES: Array<SeoToolItem['category']> = [
  'PDF Tools',
  'Image Tools',
  'Video Tools',
  'Presentations & Design',
];

export const SEO_TOOLS: SeoToolItem[] = [
  // PDF Tools
  {
    id: 'tool-merge-pdf',
    label: 'Merge PDF',
    slug: '#merge-pdf',
    href: '/merge-pdf',
    shortDesc: 'Combine multiple PDF documents into one ordered file in seconds.',
    category: 'PDF Tools',
    targetModule: 'pdf',
    subAction: 'merge',
    popular: true,
  },
  {
    id: 'tool-compress-pdf',
    label: 'Compress PDF',
    slug: '#compress-pdf',
    href: '/compress-pdf',
    shortDesc: 'Shrink large PDFs below email limits while keeping text sharp.',
    category: 'PDF Tools',
    targetModule: 'pdf',
    subAction: 'compress',
    popular: true,
  },
  {
    id: 'tool-image-to-pdf',
    label: 'Convert Image to PDF',
    slug: '#image-to-pdf',
    href: '/image-to-pdf',
    shortDesc: 'Turn JPG, PNG, or WebP photos and scans into a single clean PDF.',
    category: 'PDF Tools',
    targetModule: 'pdf',
    subAction: 'image-to-pdf',
    popular: true,
  },
  {
    id: 'tool-split-pdf',
    label: 'Split & Extract PDF Pages',
    slug: '#split-pdf',
    shortDesc: 'Pull out specific pages or separate appendices from long PDFs.',
    category: 'PDF Tools',
    targetModule: 'pdf',
    subAction: 'extract',
  },
  {
    id: 'tool-rotate-pdf',
    label: 'Rotate PDF Pages',
    slug: '#rotate-pdf',
    shortDesc: 'Fix sideways scans and re-orient pages permanently.',
    category: 'PDF Tools',
    targetModule: 'pdf',
    subAction: 'rotate',
  },

  // Image Tools
  {
    id: 'tool-compress-image',
    label: 'Compress Image',
    slug: '#compress-image',
    href: '/compress-image',
    shortDesc: 'Reduce JPG, PNG, and WebP file size without visible quality loss.',
    category: 'Image Tools',
    targetModule: 'image',
    subAction: 'img-compress',
    popular: true,
  },
  {
    id: 'tool-convert-image',
    label: 'Convert JPG / PNG / WebP',
    slug: '#convert-image',
    href: '/convert-image',
    shortDesc: 'Switch images between WebP, PNG, and JPEG for faster web loading.',
    category: 'Image Tools',
    targetModule: 'image',
    subAction: 'img-convert',
  },
  {
    id: 'tool-resize-image',
    label: 'Resize & Rotate Image',
    slug: '#resize-image',
    shortDesc: 'Scale dimensions accurately for decks, web banners, and print.',
    category: 'Image Tools',
    targetModule: 'image',
    subAction: 'img-resize',
  },

  // Video Tools
  {
    id: 'tool-reduce-video',
    label: 'Compress Video',
    slug: '#reduce-video-size',
    href: '/compress-video',
    shortDesc: 'Compress heavy MP4 recordings for easy sharing on email and Slack.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-compress',
    popular: true,
  },
  {
    id: 'tool-video-gif',
    label: 'Video to GIF',
    slug: '#video-to-gif',
    shortDesc: 'Turn short product demos and clips into smooth looping GIFs.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-gif',
  },
  {
    id: 'tool-extract-audio',
    label: 'Extract Audio from Video',
    slug: '#extract-audio',
    shortDesc: 'Pull a clean audio track from meetings, interviews, or recordings.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-audio',
  },
  {
    id: 'tool-trim-video',
    label: 'Trim Video Clip',
    slug: '#trim-video',
    shortDesc: 'Cut start and end timestamps precisely without re-editing.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-trim',
  },

  // Presentations & Design
  {
    id: 'tool-text-editor',
    label: 'Text Editor (PDF / Word / PPT)',
    slug: '#text-editor',
    href: '/text-editor',
    shortDesc: 'Paste or write text, style fonts & headings, and export to PDF, DOCX, or PPTX.',
    category: 'Presentations & Design',
    targetModule: 'present',
    subAction: 'docx-to-pptx',
    popular: true,
  },
  {
    id: 'tool-word-pptx',
    label: 'Convert Word to PowerPoint',
    slug: '#word-to-powerpoint',
    shortDesc: 'Turn DOCX reports and briefs into editable branded slide decks.',
    category: 'Presentations & Design',
    targetModule: 'present',
    subAction: 'docx-to-pptx',
    popular: true,
  },
  {
    id: 'tool-ai-slides',
    label: 'AI Presentation Maker',
    slug: '#ai-presentation-maker',
    shortDesc: 'Draft structured slides and presenter notes using your company style.',
    category: 'Presentations & Design',
    targetModule: 'present',
    subAction: 'ai-deck',
  },
  {
    id: 'tool-cover-design',
    label: 'Presentation Cover Maker',
    slug: '#presentation-cover-maker',
    shortDesc: 'Design executive boardroom covers locked to your brand colours.',
    category: 'Presentations & Design',
    targetModule: 'design',
    subAction: 'design-cover',
  },
  {
    id: 'tool-flyer-design',
    label: 'Branded Flyer & Social Maker',
    slug: '#branded-flyer-maker',
    shortDesc: 'Create event flyers and social announcements from a single prompt.',
    category: 'Presentations & Design',
    targetModule: 'design',
    subAction: 'design-flyer',
  },
];
