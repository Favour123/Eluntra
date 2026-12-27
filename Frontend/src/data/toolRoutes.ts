export type PlaygroundToolSlug =
  | 'compress-pdf'
  | 'merge-pdf'
  | 'image-to-pdf'
  | 'compress-video'
  | 'compress-image'
  | 'convert-image'
  | 'mp4-converter'
  | 'video-to-gif'
  | 'mov-to-mp4'
  | 'video-converter'
  | 'mp3-converter'
  | 'mp4-to-mp3'
  | 'video-to-mp3'
  | 'audio-converter'
  | 'enhance-audio'
  | 'compress-audio';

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
  category: 'PDF Tools' | 'Image Tools' | 'Video Tools' | 'Audio Tools';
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
  'mp4-converter': {
    slug: 'mp4-converter',
    title: 'MP4 Converter',
    shortTitle: 'MP4 Converter',
    subtitle: 'Convert MOV, WebM, or MP4 clips into clean, web-ready MP4 or WebM video.',
    category: 'Video Tools',
    accept: 'video/mp4,video/webm,video/quicktime,video/x-matroska,.mp4,.webm,.mov,.mkv',
    acceptLabel: 'MP4, MOV, WebM, or MKV videos',
    multiple: false,
    actionLabel: 'Convert to MP4',
    processingLabel: 'Converting video…',
    sidebarTitle: 'Video output',
    accentColor: '#0EA5B7',
  },
  'video-to-gif': {
    slug: 'video-to-gif',
    title: 'Video to GIF',
    shortTitle: 'Video to GIF',
    subtitle: 'Turn short MP4, MOV, or WebM clips into crisp looping animated GIFs right in your browser.',
    category: 'Video Tools',
    accept: 'video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov',
    acceptLabel: 'MP4, MOV, or WebM videos',
    multiple: false,
    actionLabel: 'Create Animated GIF',
    processingLabel: 'Building GIF…',
    sidebarTitle: 'GIF settings',
    accentColor: '#0EA5B7',
  },
  'mov-to-mp4': {
    slug: 'mov-to-mp4',
    title: 'MOV to MP4 Converter',
    shortTitle: 'MOV to MP4',
    subtitle: 'Convert Apple QuickTime MOV recordings into universally playable MP4 video.',
    category: 'Video Tools',
    accept: 'video/quicktime,video/mp4,video/webm,.mov,.mp4,.webm',
    acceptLabel: 'MOV, MP4, or WebM videos',
    multiple: false,
    actionLabel: 'Convert MOV to MP4',
    processingLabel: 'Converting MOV…',
    sidebarTitle: 'Video output',
    accentColor: '#0EA5B7',
  },
  'video-converter': {
    slug: 'video-converter',
    title: 'Video Converter',
    shortTitle: 'Video Converter',
    subtitle: 'Re-encode video files between MP4 and WebM with selectable quality presets.',
    category: 'Video Tools',
    accept: 'video/mp4,video/webm,video/quicktime,video/x-matroska,.mp4,.webm,.mov,.mkv',
    acceptLabel: 'MP4, MOV, WebM, or MKV videos',
    multiple: false,
    actionLabel: 'Convert Video',
    processingLabel: 'Converting video…',
    sidebarTitle: 'Video output',
    accentColor: '#0EA5B7',
  },
  'mp3-converter': {
    slug: 'mp3-converter',
    title: 'MP3 & Audio Converter',
    shortTitle: 'MP3 Converter',
    subtitle: 'Convert audio recordings or extract clean audio tracks from videos right in your browser.',
    category: 'Audio Tools',
    accept: 'audio/*,video/mp4,video/webm,video/quicktime,.mp3,.wav,.m4a,.ogg,.flac,.mp4,.webm,.mov',
    acceptLabel: 'MP3, WAV, M4A, OGG, or video files',
    multiple: true,
    actionLabel: 'Convert Audio',
    processingLabel: 'Converting audio…',
    sidebarTitle: 'Audio output',
    accentColor: '#088395',
  },
  'mp4-to-mp3': {
    slug: 'mp4-to-mp3',
    title: 'MP4 to MP3 Audio Extractor',
    shortTitle: 'MP4 to MP3',
    subtitle: 'Extract crisp audio tracks from MP4 videos instantly without uploading.',
    category: 'Audio Tools',
    accept: 'video/mp4,video/quicktime,video/webm,audio/*,.mp4,.mov,.webm,.m4a,.mp3,.wav',
    acceptLabel: 'MP4, MOV, or WebM video files',
    multiple: true,
    actionLabel: 'Extract Audio',
    processingLabel: 'Extracting audio…',
    sidebarTitle: 'Audio output',
    accentColor: '#088395',
  },
  'video-to-mp3': {
    slug: 'video-to-mp3',
    title: 'Video to MP3 Extractor',
    shortTitle: 'Video to MP3',
    subtitle: 'Pull clean audio out of any MP4, MOV, or WebM video file in seconds.',
    category: 'Audio Tools',
    accept: 'video/mp4,video/webm,video/quicktime,audio/*,.mp4,.webm,.mov,.mp3,.wav',
    acceptLabel: 'MP4, MOV, or WebM video files',
    multiple: true,
    actionLabel: 'Extract Audio',
    processingLabel: 'Extracting audio…',
    sidebarTitle: 'Audio output',
    accentColor: '#088395',
  },
  'audio-converter': {
    slug: 'audio-converter',
    title: 'Audio Converter',
    shortTitle: 'Audio Converter',
    subtitle: 'Convert between WAV, MP3-compatible audio, and WebM Opus with custom sample rates.',
    category: 'Audio Tools',
    accept: 'audio/*,video/mp4,video/webm,.mp3,.wav,.m4a,.ogg,.flac,.webm,.mp4',
    acceptLabel: 'MP3, WAV, M4A, OGG, or WebM audio',
    multiple: true,
    actionLabel: 'Convert Audio',
    processingLabel: 'Converting audio…',
    sidebarTitle: 'Audio output',
    accentColor: '#088395',
  },
  'enhance-audio': {
    slug: 'enhance-audio',
    title: 'Audio Cleaner & Silence Trimmer',
    shortTitle: 'Enhance Audio',
    subtitle: 'Remove background hum, normalize loudness, and trim dead silence automatically.',
    category: 'Audio Tools',
    accept: 'audio/*,video/mp4,video/webm,.mp3,.wav,.m4a,.ogg,.webm,.mp4',
    acceptLabel: 'MP3, WAV, M4A, OGG, or video files',
    multiple: true,
    actionLabel: 'Clean & Trim Audio',
    processingLabel: 'Enhancing audio…',
    sidebarTitle: 'Audio cleanup',
    accentColor: '#088395',
  },
  'compress-audio': {
    slug: 'compress-audio',
    title: 'Compress Audio',
    shortTitle: 'Compress Audio',
    subtitle: 'Reduce MP3, WAV, M4A, and OGG audio file size cleanly right in your browser.',
    category: 'Audio Tools',
    accept: 'audio/*,.mp3,.wav,.m4a,.ogg,.webm,.flac',
    acceptLabel: 'MP3, WAV, M4A, OGG, WebM, or FLAC audio',
    multiple: true,
    actionLabel: 'Compress Audio',
    processingLabel: 'Compressing audio…',
    sidebarTitle: 'Compression level',
    accentColor: '#088395',
  },
};

export const PLAYGROUND_SLUGS = Object.keys(PLAYGROUND_TOOLS) as PlaygroundToolSlug[];
