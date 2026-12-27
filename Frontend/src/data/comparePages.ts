export interface CompareRow {
  feature: string;
  eluntra: string;
  competitor: string;
  highlight?: 'eluntra' | 'competitor' | 'tie';
}

export interface ComparePageEntry {
  slug: string;
  competitorName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  tldrVerdict: string;
  comparisonRows: CompareRow[];
  chooseEluntraIf: string[];
  chooseCompetitorIf: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedToolSlugs: string[];
}

export const COMPARE_PAGES: Record<string, ComparePageEntry> = {
  'eluntra-vs-ilovepdf': {
    slug: 'eluntra-vs-ilovepdf',
    competitorName: 'iLovePDF',
    title: 'Eluntra vs iLovePDF',
    metaTitle: 'Eluntra vs iLovePDF (2026) — Privacy, PDF, Video, Audio & AI Tools Compared | Eluntra',
    metaDescription:
      'Honest side-by-side comparison of Eluntra vs iLovePDF: browser-local privacy, PDF compress & merge, video/audio tools, AI audio studios, rich text editor, and pricing.',
    keywords: [
      'eluntra vs ilovepdf',
      'ilovepdf alternative',
      'free pdf compressor without upload',
      'private pdf tools online',
      'all in one pdf video audio tool',
    ],
    tldrVerdict:
      'Choose Eluntra if you want a privacy-first, all-in-one browser workspace covering PDFs, video, audio, images, a Word-grade text editor, and AI audio studios—with local browser processing and zero watermarks. Choose iLovePDF if you specifically need a mature desktop installer or legacy scanned-PDF OCR workflows.',
    comparisonRows: [
      {
        feature: 'Privacy & File Processing',
        eluntra: 'Browser-local processing for core PDF, image, video & audio tools—files stay on your device',
        competitor: 'Uploads files to cloud servers for processing (auto-deleted after a retention window)',
        highlight: 'eluntra',
      },
      {
        feature: 'PDF Compression, Merge & Image-to-PDF',
        eluntra: 'Compress PDF (Extreme/Recommended/Less), drag-to-merge with Page 1 previews, Image-to-PDF',
        competitor: 'Full PDF suite including compress, merge, split, rotate, and Office conversions',
        highlight: 'tie',
      },
      {
        feature: 'Video & Audio Processing Tools',
        eluntra: 'Built-in Video Compressor, MP4/MOV/GIF converters, Audio Compressor, MP4-to-MP3 & Audio Cleaner',
        competitor: 'PDF-only platform (no video or audio compression/conversion tools)',
        highlight: 'eluntra',
      },
      {
        feature: 'AI Audio & Document Studios',
        eluntra: 'Audio-to-Transcript (DOCX/PDF/PPTX export) & PDF-to-Audio Executive Podcast studio',
        competitor: 'No audio transcription or PDF-to-podcast audio studio',
        highlight: 'eluntra',
      },
      {
        feature: 'Rich Text Editor & Multi-Format Export',
        eluntra: 'Word-grade browser Text Editor exporting directly to PDF, DOCX, and PPTX',
        competitor: 'Basic PDF annotation/editing; no standalone multi-format document authoring studio',
        highlight: 'eluntra',
      },
      {
        feature: 'Built-in AI Assistant',
        eluntra: 'Floating Eluntra AI Chat that routes natural-language requests straight to tools',
        competitor: 'No unified conversational tool-routing assistant',
        highlight: 'eluntra',
      },
      {
        feature: 'Watermarks & Sign-Up Friction',
        eluntra: 'Zero watermarks and no account required for core browser tools',
        competitor: 'Free tier has task/file limits; unlimited batching requires a paid subscription',
        highlight: 'eluntra',
      },
      {
        feature: 'Desktop App & Legacy OCR',
        eluntra: 'Web-first platform (works in any desktop or mobile browser, no install needed)',
        competitor: 'Mature standalone Windows/macOS desktop app and dedicated scanned-PDF OCR',
        highlight: 'competitor',
      },
    ],
    chooseEluntraIf: [
      'You handle sensitive contracts, HR packets, or financial PDFs and prefer browser-local processing over cloud uploads.',
      'You want one clean workspace for PDFs, videos, audio, images, and rich-text authoring instead of juggling four separate websites.',
      'You want AI studios that turn meetings into DOCX/PDF/PPTX notes or turn long PDF reports into spoken podcasts.',
      'You want fast, watermark-free exports with Page 1 merge previews and zero sign-up walls.',
    ],
    chooseCompetitorIf: [
      'You specifically need an installable native desktop application for offline PDF workflows.',
      'Your workflow relies heavily on legacy scanned-PDF OCR or specialized PDF-to-Excel table extraction.',
      'Your organization already pays for an existing iLovePDF team seat.',
    ],
    faqs: [
      {
        question: 'Is Eluntra more private than iLovePDF for confidential PDFs?',
        answer:
          'For core PDF compression, merging, and image-to-PDF conversion, Eluntra processes files directly inside your browser so your documents do not need to be uploaded to remote conversion servers.',
      },
      {
        question: 'Does Eluntra add watermarks to compressed or merged PDFs?',
        answer:
          'Never. All Eluntra PDF, image, video, audio, and Text Editor exports are 100% watermark-free.',
      },
      {
        question: 'Can iLovePDF compress videos or clean audio recordings like Eluntra?',
        answer:
          'No. iLovePDF focuses strictly on PDF documents, whereas Eluntra combines PDF tools with video compression, MOV-to-MP4, Video-to-GIF, audio compression, Audio Cleaner, and AI Audio Studios.',
      },
      {
        question: 'Can I import Google Drive PDFs directly into Eluntra?',
        answer:
          'Yes. Paste a public Google Drive link (including Google Docs, Sheets, or Slides) into Eluntra to fetch real binary bytes and preview Page 1 immediately.',
      },
    ],
    relatedToolSlugs: [
      'compress-pdf',
      'merge-pdf',
      'image-to-pdf',
      'pdf-to-audio',
      'text-editor',
      'compress-video',
    ],
  },

  'eluntra-vs-freeconvert': {
    slug: 'eluntra-vs-freeconvert',
    competitorName: 'FreeConvert',
    title: 'Eluntra vs FreeConvert',
    metaTitle: 'Eluntra vs FreeConvert (2026) — Speed, Daily Limits, Audio & Video Compared | Eluntra',
    metaDescription:
      'Compare Eluntra vs FreeConvert: unlimited browser-local tools vs 20 conversion-minute daily caps, video/GIF/audio tools, Audio Cleaner, PDF & AI studios.',
    keywords: [
      'eluntra vs freeconvert',
      'freeconvert alternative',
      'free video compressor no daily limit',
      'browser audio and video converter',
      'freeconvert 20 minutes limit alternative',
    ],
    tldrVerdict:
      'Choose Eluntra for fast, private, browser-local PDF, video, image, and audio tools without FreeConvert’s 20 conversion-minutes/day free cap—plus built-in Audio Cleaner, a rich Text Editor, and AI Audio Studios. Choose FreeConvert if you need server-side cloud conversion for 1 GB+ files or obscure legacy codecs.',
    comparisonRows: [
      {
        feature: 'Daily Free Limits & Queues',
        eluntra: 'Unlimited browser-local runs for core tools with zero cloud conversion-minute meters',
        competitor: 'Free tier caps usage at 20 conversion minutes per day with cloud queue waits',
        highlight: 'eluntra',
      },
      {
        feature: 'Privacy & Upload Speed',
        eluntra: 'Runs locally in your browser—no waiting to upload large recordings to remote servers',
        competitor: 'Requires uploading files to FreeConvert servers before conversion starts',
        highlight: 'eluntra',
      },
      {
        feature: 'Video, Audio & GIF Tools',
        eluntra: 'Compress Video, MP4/MOV/WebM converters, Video-to-GIF, Compress Audio, MP4-to-MP3 & Audio Converter',
        competitor: 'Broad cloud converter supporting MP4, MKV, AVI, MP3, WAV, GIF, and more',
        highlight: 'tie',
      },
      {
        feature: 'Audio Cleaner & Silence Trimmer',
        eluntra: 'Built-in hum removal, voice loudness normalization, and automatic dead-silence trimming',
        competitor: 'Format/bitrate conversion only; no dedicated voice cleanup & silence trimmer',
        highlight: 'eluntra',
      },
      {
        feature: 'PDF Suite, Text Editor & AI Studios',
        eluntra: 'PDF Compress/Merge, Word-grade Text Editor (PDF/DOCX/PPTX), Audio-to-Transcript & PDF-to-Podcast',
        competitor: 'Basic file-format conversion without AI transcription, podcast studio, or rich document editor',
        highlight: 'eluntra',
      },
      {
        feature: 'Google Drive Import',
        eluntra: 'Server-proxied Google Drive & Workspace Docs/Sheets/Slides import with instant file previews',
        competitor: 'Cloud picker integration for Google Drive and Dropbox',
        highlight: 'tie',
      },
      {
        feature: '1 GB+ Files & Legacy Format Matrix',
        eluntra: 'Optimized for fast, everyday browser files (PDF, MP4, MOV, WebM, JPG, PNG, WebP, MP3, WAV, M4A)',
        competitor: 'Handles 1 GB+ server-side jobs and rare legacy containers (FLV, WMV, 3GP, archaic archive formats)',
        highlight: 'competitor',
      },
    ],
    chooseEluntraIf: [
      'You are tired of hitting FreeConvert’s 20 conversion-minute daily cap or waiting in cloud upload/download queues.',
      'You want an ad-free, uncluttered workspace that handles PDFs, video, images, and audio locally in your browser.',
      'You need voice cleanup (Audio Cleaner & Silence Trimmer), AI Audio-to-Transcript notes, or PDF-to-Audio podcasts.',
      'You want to write or paste styled text and export cleanly to PDF, Word (DOCX), or PowerPoint (PPTX).',
    ],
    chooseCompetitorIf: [
      'You regularly convert multi-gigabyte raw footage that exceeds typical browser memory limits.',
      'You need a rare legacy codec or niche container format (such as FLV, WMV, AMR, or 3GP) not used on the modern web.',
    ],
    faqs: [
      {
        question: 'Does Eluntra have a 20 conversion-minute daily limit like FreeConvert?',
        answer:
          'No. Because Eluntra runs core PDF, video, image, and audio processing locally in your browser, there is no server conversion-minute meter throttling your daily work.',
      },
      {
        question: 'Is Eluntra faster than FreeConvert for everyday clips and PDFs?',
        answer:
          'Yes for typical web files—you skip uploading your file to a remote server and waiting in a shared queue, because processing begins immediately on your device.',
      },
      {
        question: 'Does Eluntra work for WhatsApp and Discord video compression?',
        answer:
          'Yes. Eluntra includes dedicated Extreme, Recommended, and Less compression presets tailored for WhatsApp, Discord (10 MB cap), Slack, and email.',
      },
      {
        question: 'When is FreeConvert still a better fit?',
        answer:
          'If you need to transcode 1 GB+ raw video files or convert obscure legacy formats like WMV/FLV/3GP in the cloud, FreeConvert’s server-side format matrix is a strong fallback.',
      },
    ],
    relatedToolSlugs: [
      'compress-video',
      'compress-audio',
      'enhance-audio',
      'video-to-gif',
      'mp4-to-mp3',
      'audio-to-text',
    ],
  },

  'best-free-pdf-and-video-tools': {
    slug: 'best-free-pdf-and-video-tools',
    competitorName: 'iLovePDF & FreeConvert',
    title: 'Best Free Online PDF, Video & Audio Tools (2026)',
    metaTitle: 'Best Free Online PDF, Video & Audio Tools (2026) — Eluntra vs iLovePDF vs FreeConvert',
    metaDescription:
      'A practical 2026 guide comparing Eluntra, iLovePDF, and FreeConvert across PDF compression, video & audio conversion, privacy, daily limits, and AI productivity studios.',
    keywords: [
      'best free online pdf tools 2026',
      'best free video compressor online',
      'eluntra vs ilovepdf vs freeconvert',
      'private browser file converter',
      'free pdf video audio tools no watermark',
    ],
    tldrVerdict:
      'For most everyday creators, students, and teams in 2026, Eluntra is the best all-in-one free starting point because it combines browser-local PDF, video, image, and audio tools with AI transcription, PDF-to-podcast, and a Word-grade text editor—with zero watermarks or daily conversion-minute meters. Pair it with iLovePDF for desktop OCR or FreeConvert for 1 GB+ legacy codecs.',
    comparisonRows: [
      {
        feature: 'All-in-One Scope',
        eluntra: 'PDF + Video + Audio + Image + Rich Text Editor + AI Audio Studios in one workspace',
        competitor: 'iLovePDF is PDF-only; FreeConvert is format conversion only (no AI studios or editor)',
        highlight: 'eluntra',
      },
      {
        feature: 'Browser-Local Privacy',
        eluntra: 'Core file tools process locally in your browser without uploading to remote servers',
        competitor: 'Both iLovePDF and FreeConvert upload files to cloud servers for processing',
        highlight: 'eluntra',
      },
      {
        feature: 'Free Tier Friction',
        eluntra: 'No watermarks, no forced sign-up, no 20-minute daily conversion cap',
        competitor: 'iLovePDF limits free batch size; FreeConvert meters 20 conversion minutes/day',
        highlight: 'eluntra',
      },
      {
        feature: 'Voice & Audio Workflows',
        eluntra: 'Compress Audio, MP4/Video-to-MP3, Audio Cleaner & Silence Trimmer, Audio-to-Transcript',
        competitor: 'iLovePDF has none; FreeConvert converts formats without voice cleanup or transcription',
        highlight: 'eluntra',
      },
      {
        feature: 'Document Creation & Repurposing',
        eluntra: 'Write & export PDF/DOCX/PPTX in Text Editor; convert PDFs into spoken podcasts',
        competitor: 'Focused on static file manipulation rather than multi-format authoring or AI audio',
        highlight: 'eluntra',
      },
      {
        feature: 'Specialized Edge Cases',
        eluntra: 'Modern web formats (PDF, MP4, MOV, WebM, GIF, JPG, PNG, WebP, MP3, WAV, M4A, OGG)',
        competitor: 'iLovePDF excels at desktop OCR; FreeConvert excels at 1 GB+ legacy cloud codecs',
        highlight: 'competitor',
      },
    ],
    chooseEluntraIf: [
      'You want one fast, ad-free bookmark for PDF compression, merging, video/audio compression, GIF creation, and image conversion.',
      'You care about privacy and prefer browser-local processing for contracts, IDs, voice memos, and internal screen recordings.',
      'You want modern AI productivity studios (Audio-to-Transcript notes, PDF-to-Audio podcasts, and a floating AI assistant).',
    ],
    chooseCompetitorIf: [
      'Use iLovePDF when you need an installed desktop app or heavy scanned-PDF OCR.',
      'Use FreeConvert when you need server-side cloud conversion for 1 GB+ files or legacy containers like WMV/FLV.',
    ],
    faqs: [
      {
        question: 'What is the best free online tool for both PDFs and videos without watermarks?',
        answer:
          'Eluntra is built specifically to cover PDFs, videos, images, and audio in one uncluttered browser workspace with zero watermarks and no sign-up wall.',
      },
      {
        question: 'Which tool is safest for private documents and recordings?',
        answer:
          'Tools that process files locally inside your browser—like Eluntra’s core PDF, image, video, and audio playground—minimize exposure because your files do not need to be stored on third-party conversion servers.',
      },
      {
        question: 'Can I shrink a PDF under 1 MB and a video under 10 MB in the same place?',
        answer:
          'Yes. Use Eluntra Compress PDF Under 1MB (/compress-pdf-under-1mb) for strict document portals and Compress Video for Discord (/compress-video-for-discord) for 10 MB clips.',
      },
    ],
    relatedToolSlugs: [
      'compress-pdf-under-1mb',
      'compress-video-for-discord',
      'compress-audio',
      'enhance-audio',
      'audio-to-text',
      'pdf-to-audio',
    ],
  },
};

export const COMPARE_SLUGS: string[] = Object.keys(COMPARE_PAGES);

export const COMPARE_PAGE_LIST: ComparePageEntry[] = Object.values(COMPARE_PAGES);

export function getComparePage(slug: string): ComparePageEntry | undefined {
  return COMPARE_PAGES[slug];
}
