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
  | 'vid-convert'
  | 'vid-trim'
  | 'vid-gif'
  | 'vid-audio'
  | 'audio-compress'
  | 'audio-convert'
  | 'audio-enhance'
  | 'audio-transcribe'
  | 'pdf-audio'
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
  category: 'PDF Tools' | 'Image Tools' | 'Video Tools' | 'Audio Tools' | 'Presentations & Design';
  targetModule: Exclude<WorkspaceModuleId, 'overview' | 'jobs' | 'ai'>;
  subAction: ToolSubAction;
  popular?: boolean;
}

export const SEO_TOOL_CATEGORIES: Array<SeoToolItem['category']> = [
  'PDF Tools',
  'Image Tools',
  'Video Tools',
  'Audio Tools',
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
    id: 'tool-mp4-converter',
    label: 'MP4 Converter',
    slug: '#mp4-converter',
    href: '/mp4-converter',
    shortDesc: 'Convert recordings and clips into lightweight MP4 or WebM video files.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-convert',
    popular: true,
  },
  {
    id: 'tool-video-gif',
    label: 'Video to GIF',
    slug: '#video-to-gif',
    href: '/video-to-gif',
    shortDesc: 'Turn short product demos and clips into smooth looping animated GIFs.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-gif',
  },
  {
    id: 'tool-mov-to-mp4',
    label: 'MOV to MP4',
    slug: '#mov-to-mp4',
    href: '/mov-to-mp4',
    shortDesc: 'Convert Apple QuickTime (.mov) videos into universal MP4 format.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-convert',
  },
  {
    id: 'tool-video-converter',
    label: 'Video Converter',
    slug: '#video-converter',
    href: '/video-converter',
    shortDesc: 'Re-encode and convert video clips with selectable quality presets.',
    category: 'Video Tools',
    targetModule: 'video',
    subAction: 'vid-convert',
  },

  // Audio Tools
  {
    id: 'tool-compress-audio',
    label: 'Compress Audio',
    slug: '#compress-audio',
    href: '/compress-audio',
    shortDesc: 'Shrink MP3, WAV, M4A, and OGG audio files with extreme, recommended, or light presets.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'audio-compress',
    popular: true,
  },
  {
    id: 'tool-mp3-converter',
    label: 'MP3 Converter',
    slug: '#mp3-converter',
    href: '/mp3-converter',
    shortDesc: 'Convert audio recordings into portable MP3-compatible, WAV, or WebM audio.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'audio-convert',
    popular: true,
  },
  {
    id: 'tool-mp4-to-mp3',
    label: 'MP4 to MP3',
    slug: '#mp4-to-mp3',
    href: '/mp4-to-mp3',
    shortDesc: 'Extract crisp audio tracks directly from MP4 videos in your browser.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'vid-audio',
    popular: true,
  },
  {
    id: 'tool-video-to-mp3',
    label: 'Video to MP3',
    slug: '#video-to-mp3',
    href: '/video-to-mp3',
    shortDesc: 'Pull clean audio from lectures, interviews, or screen recordings.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'vid-audio',
  },
  {
    id: 'tool-audio-converter',
    label: 'Audio Converter',
    slug: '#audio-converter',
    href: '/audio-converter',
    shortDesc: 'Convert between WAV, MP3-compatible, and WebM audio with sample rate control.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'audio-convert',
  },
  {
    id: 'tool-enhance-audio',
    label: 'Audio Cleaner & Trimmer',
    slug: '#enhance-audio',
    href: '/enhance-audio',
    shortDesc: 'Remove background hum, normalize voice loudness, and trim dead silence.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'audio-enhance',
    popular: true,
  },
  {
    id: 'tool-audio-to-text',
    label: 'Audio to Transcript & Notes',
    slug: '#audio-to-text',
    href: '/audio-to-text',
    shortDesc: 'Transcribe audio or video into summaries, action items, and DOCX/PDF/PPTX exports.',
    category: 'Audio Tools',
    targetModule: 'video',
    subAction: 'audio-transcribe',
    popular: true,
  },
  {
    id: 'tool-pdf-to-audio',
    label: 'PDF to Audio Podcast',
    slug: '#pdf-to-audio',
    href: '/pdf-to-audio',
    shortDesc: 'Turn any PDF report into a spoken executive briefing or 2-speaker podcast.',
    category: 'Audio Tools',
    targetModule: 'pdf',
    subAction: 'pdf-audio',
    popular: true,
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
