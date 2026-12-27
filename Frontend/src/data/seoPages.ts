import { PLAYGROUND_SLUGS, type PlaygroundToolSlug } from './toolRoutes';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://eluntra.vercel.app'
).replace(/\/+$/, '');

export interface SeoPageEntry {
  slug: string;
  baseToolSlug?: PlaygroundToolSlug;
  title: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  keywords: string[];
  h1: string;
  subtitle: string;
  category: string;
  howToSteps: Array<{ title: string; description: string }>;
  benefits: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
}

const STUDIO_SLUGS = new Set(['text-editor', 'audio-to-text', 'pdf-to-audio']);

export const SEO_PAGES: Record<string, SeoPageEntry> = {
  // =========================================================================
  // Core 16 Playground Tools
  // =========================================================================
  'compress-pdf': {
    slug: 'compress-pdf',
    baseToolSlug: 'compress-pdf',
    title: 'Compress PDF',
    metaTitle: 'Compress PDF Online Free — Shrink PDF Size Without Losing Quality | Eluntra',
    metaDescription:
      'Compress PDF files online for free right in your browser. Choose extreme, recommended, or light compression with zero watermarks and private local processing.',
    targetKeyword: 'compress pdf',
    keywords: [
      'compress pdf',
      'reduce pdf size',
      'pdf compressor online free',
      'shrink pdf file',
      'browser pdf compression',
    ],
    h1: 'Compress PDF Online',
    subtitle:
      'Reduce PDF file size directly in your browser while preserving crisp text, tables, and charts.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Add your PDF files',
        description:
          'Drag and drop one or more PDF documents from your device or import directly via a Google Drive link.',
      },
      {
        title: 'Choose a compression level',
        description:
          'Pick Extreme for maximum size reduction, Recommended for balanced clarity, or Less for print-grade fidelity.',
      },
      {
        title: 'Download your smaller PDF',
        description:
          'Click Compress PDF to optimize locally in seconds, inspect the percentage saved, and download instantly.',
      },
    ],
    benefits: [
      {
        title: 'Private browser-side processing',
        description:
          'Your PDFs stay on your device during compression—no third-party server retention or account signup required.',
      },
      {
        title: 'Sharp text & readable layouts',
        description:
          'Smart object-stream and image optimization shrinks bloated scans without turning crisp typography blurry.',
      },
      {
        title: 'Instant size-reduction metrics',
        description:
          'Compare original size, compressed size, and exact percentage saved before downloading.',
      },
    ],
    faqs: [
      {
        question: 'Is Eluntra PDF compression really free and watermark-free?',
        answer:
          'Yes. You can compress PDF files online for free with no watermarks, no sign-up wall, and instant downloads.',
      },
      {
        question: 'Are my PDF documents uploaded to a remote server?',
        answer:
          'No. Eluntra compresses PDFs directly inside your browser using local processing, keeping confidential contracts and reports private.',
      },
      {
        question: 'Which compression preset should I choose?',
        answer:
          'Use Recommended for everyday sharing and email attachments, Extreme when hitting strict 1 MB–2 MB portal limits, and Less for high-resolution print proofs.',
      },
      {
        question: 'Can I compress multiple PDFs at once?',
        answer:
          'Yes. Drop multiple PDF files into the workspace and Eluntra will compress each file in one batch.',
      },
    ],
    relatedSlugs: [
      'compress-pdf-under-1mb',
      'compress-pdf-for-email',
      'merge-pdf',
      'image-to-pdf',
    ],
  },

  'merge-pdf': {
    slug: 'merge-pdf',
    baseToolSlug: 'merge-pdf',
    title: 'Merge PDF',
    metaTitle: 'Merge PDF Online Free — Combine Multiple PDF Files in Order | Eluntra',
    metaDescription:
      'Combine two or more PDF files into one clean document in seconds. Reorder pages visually, keep original formatting, and merge privately in your browser.',
    targetKeyword: 'merge pdf',
    keywords: [
      'merge pdf',
      'combine pdf files',
      'join pdf online',
      'pdf merger free',
      'merge multiple pdfs into one',
    ],
    h1: 'Merge PDF Files Online',
    subtitle:
      'Combine multiple PDF documents in the exact sequence you need into a single, ready-to-share file.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Select 2 or more PDFs',
        description:
          'Drop contracts, invoices, or reports into the workspace or import PDFs from Google Drive.',
      },
      {
        title: 'Arrange the exact order',
        description:
          'Preview Page 1 thumbnails and reorder files so your cover sheet, body, and appendices land in sequence.',
      },
      {
        title: 'Merge and download',
        description:
          'Click Merge PDF to stitch all pages into one unified PDF document with zero quality loss.',
      },
    ],
    benefits: [
      {
        title: 'Exact page fidelity',
        description:
          'Preserves vector text, embedded fonts, hyperlinks, and original page orientations across every merged document.',
      },
      {
        title: 'Visual Page 1 previews',
        description:
          'Verify you are combining the right files in the right order before generating your final PDF.',
      },
      {
        title: '100% client-side privacy',
        description:
          'Sensitive financial statements, legal packets, and HR forms are merged locally in your browser.',
      },
    ],
    faqs: [
      {
        question: 'How many PDF files can I merge at once?',
        answer:
          'You can combine multiple PDF files in a single session—whether stitching 2 invoices or assembling a 15-file board packet.',
      },
      {
        question: 'Does merging PDFs reduce document quality?',
        answer:
          'No. Merging copies the original PDF pages intact without re-compressing text or images.',
      },
      {
        question: 'Can I compress the merged PDF afterward?',
        answer:
          'Yes. After downloading your combined file, open Eluntra Compress PDF to shrink it for email or portal uploads.',
      },
    ],
    relatedSlugs: [
      'merge-pdf-online-free',
      'compress-pdf',
      'image-to-pdf',
      'pdf-to-audio',
    ],
  },

  'image-to-pdf': {
    slug: 'image-to-pdf',
    baseToolSlug: 'image-to-pdf',
    title: 'Image to PDF',
    metaTitle: 'Image to PDF Converter Free — Turn JPG, PNG & WebP into PDF | Eluntra',
    metaDescription:
      'Convert JPG, PNG, and WebP images into a clean, print-ready PDF document online. Reorder photos, choose page layout, and export locally in your browser.',
    targetKeyword: 'image to pdf',
    keywords: [
      'image to pdf',
      'convert image to pdf',
      'jpg to pdf',
      'png to pdf',
      'photos to pdf online free',
    ],
    h1: 'Convert Image to PDF',
    subtitle:
      'Turn JPG, PNG, and WebP photos, receipts, and scans into a clean, multi-page PDF document.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Upload your images',
        description:
          'Select one or multiple JPG, PNG, or WebP images from your computer, phone, or Google Drive.',
      },
      {
        title: 'Set page order and layout',
        description:
          'Check image thumbnails, arrange the page sequence, and choose how images fit each PDF page.',
      },
      {
        title: 'Export as a single PDF',
        description:
          'Click Convert to PDF to assemble a print-ready, shareable PDF document in seconds.',
      },
    ],
    benefits: [
      {
        title: 'Supports JPG, PNG, and WebP',
        description:
          'Mix different image formats in the same batch and output one consistent PDF file.',
      },
      {
        title: 'Clean margins & aspect ratio',
        description:
          'Automatically scales photos and document scans without stretching or clipping edges.',
      },
      {
        title: 'No watermarks or file limits',
        description:
          'Create professional expense packets, portfolios, and homework submissions locally for free.',
      },
    ],
    faqs: [
      {
        question: 'Can I combine multiple photos into one PDF?',
        answer:
          'Yes. Add as many JPG, PNG, or WebP images as you need and Eluntra places each image onto its own page in one PDF.',
      },
      {
        question: 'Does this work for scanned receipts and IDs?',
        answer:
          'Yes. Because conversion happens locally in your browser, sensitive receipts, IDs, and signed forms never leave your device.',
      },
      {
        question: 'Will my PNG transparency be handled cleanly?',
        answer:
          'Yes. Transparent PNGs are cleanly composited onto a crisp white PDF page for universal printing and viewing.',
      },
    ],
    relatedSlugs: [
      'jpg-to-pdf-converter',
      'compress-pdf',
      'compress-image',
      'convert-image',
    ],
  },

  'compress-video': {
    slug: 'compress-video',
    baseToolSlug: 'compress-video',
    title: 'Compress Video',
    metaTitle: 'Compress Video Online Free — Reduce MP4, MOV & WebM File Size | Eluntra',
    metaDescription:
      'Compress large MP4, MOV, and WebM videos online without installing software. Shrink video size for email, Slack, WhatsApp, and Discord directly in your browser.',
    targetKeyword: 'compress video',
    keywords: [
      'compress video',
      'reduce video size',
      'video compressor online free',
      'shrink mp4 file',
      'compress video without losing quality',
    ],
    h1: 'Compress Video Online',
    subtitle:
      'Shrink heavy MP4, MOV, and WebM recordings right in your browser for effortless sharing on email, Slack, and chat.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Drop your video clip',
        description:
          'Add an MP4, MOV, or WebM file from your device or import a public video link from Google Drive.',
      },
      {
        title: 'Pick your compression preset',
        description:
          'Select Extreme for tight upload caps, Recommended for balanced HD clarity, or Less for minimal re-encoding.',
      },
      {
        title: 'Compress and download',
        description:
          'Preview your video, run browser-side compression, and save the lighter video file immediately.',
      },
    ],
    benefits: [
      {
        title: 'Zero cloud upload wait times',
        description:
          'Skip slow multi-minute uploads—compression runs locally in your browser with real-time progress.',
      },
      {
        title: 'Playable preview before export',
        description:
          'Inspect your clip right inside the workspace and verify file size savings after compression.',
      },
      {
        title: 'Built for everyday share limits',
        description:
          'Easily bring screen recordings and phone clips under Slack, email, Discord, and WhatsApp limits.',
      },
    ],
    faqs: [
      {
        question: 'Which video formats can I compress?',
        answer:
          'Eluntra supports MP4, WebM, and Apple QuickTime MOV files directly in modern desktop and mobile browsers.',
      },
      {
        question: 'Will compressing my video remove the audio track?',
        answer:
          'No. Audio is preserved and kept in sync with the compressed video stream.',
      },
      {
        question: 'How much smaller will my video become?',
        answer:
          'Depending on source bitrate and preset choice, Recommended and Extreme presets typically reduce video size by 40% to 80%.',
      },
    ],
    relatedSlugs: [
      'compress-video-for-whatsapp',
      'compress-video-for-discord',
      'mp4-converter',
      'video-to-gif',
    ],
  },

  'mp4-converter': {
    slug: 'mp4-converter',
    baseToolSlug: 'mp4-converter',
    title: 'MP4 Converter',
    metaTitle: 'MP4 Converter Online Free — Convert MOV, WebM & MKV to MP4 | Eluntra',
    metaDescription:
      'Convert MOV, WebM, and MKV clips into clean, universally playable MP4 video files right in your browser. Fast, private, and free with no watermarks.',
    targetKeyword: 'mp4 converter',
    keywords: [
      'mp4 converter',
      'convert to mp4',
      'online mp4 converter free',
      'webm to mp4',
      'mkv to mp4',
    ],
    h1: 'MP4 Video Converter',
    subtitle:
      'Convert MOV, WebM, or MKV recordings into lightweight, universally compatible MP4 video files.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Load your source video',
        description:
          'Drop an MOV, WebM, MKV, or MP4 file into the converter workspace.',
      },
      {
        title: 'Select MP4 output settings',
        description:
          'Choose your target output container and quality balance for web playback or presentations.',
      },
      {
        title: 'Convert and save',
        description:
          'Click Convert to MP4 and download a clean, watermark-free video playable on every device.',
      },
    ],
    benefits: [
      {
        title: 'Universal device playback',
        description:
          'MP4 plays reliably across Windows, macOS, iPhone, Android, PowerPoint, and every web browser.',
      },
      {
        title: 'Browser-local conversion',
        description:
          'Keep unreleased product demos and internal recordings off third-party conversion servers.',
      },
      {
        title: 'Fast preset workflow',
        description:
          'No complicated codec menus—pick your preset and export in seconds.',
      },
    ],
    faqs: [
      {
        question: 'Can I convert iPhone MOV videos to MP4?',
        answer:
          'Yes. Drop any QuickTime .mov file from iPhone or macOS and export it as a standard MP4.',
      },
      {
        question: 'Are there any watermarks added to converted MP4 files?',
        answer:
          'Never. Every converted video is 100% clean and watermark-free.',
      },
      {
        question: 'Can I extract just the audio from my MP4 instead?',
        answer:
          'Yes. Use Eluntra MP4 to MP3 to pull the audio track cleanly without re-encoding video.',
      },
    ],
    relatedSlugs: [
      'mov-to-mp4',
      'video-converter',
      'compress-video',
      'mp4-to-mp3',
    ],
  },

  'mov-to-mp4': {
    slug: 'mov-to-mp4',
    baseToolSlug: 'mov-to-mp4',
    title: 'MOV to MP4',
    metaTitle: 'MOV to MP4 Converter Free — Convert QuickTime Videos Online | Eluntra',
    metaDescription:
      'Convert Apple QuickTime (.mov) videos from iPhone or Mac into universal MP4 format right in your browser. Fast, private, and watermark-free.',
    targetKeyword: 'mov to mp4',
    keywords: [
      'mov to mp4',
      'convert mov to mp4',
      'quicktime to mp4',
      'iphone mov to mp4 online',
      'mac screen recording to mp4',
    ],
    h1: 'Convert MOV to MP4',
    subtitle:
      'Turn Apple QuickTime (.mov) videos and Mac screen recordings into universally playable MP4 files.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Add your MOV file',
        description:
          'Drop a QuickTime .mov recording from your iPhone, iPad, or Mac into the workspace.',
      },
      {
        title: 'Choose output quality',
        description:
          'Pick your desired MP4 quality preset to balance visual crispness and file size.',
      },
      {
        title: 'Download your MP4',
        description:
          'Click Convert MOV to MP4 and save a smaller, share-ready MP4 playable on Windows, Android, and the web.',
      },
    ],
    benefits: [
      {
        title: 'Fixes QuickTime compatibility issues',
        description:
          'Share Mac and iPhone clips seamlessly on Windows PCs, LMS portals, and slide decks.',
      },
      {
        title: 'Often reduces file size too',
        description:
          'Re-encoding heavy QuickTime screen captures to MP4 frequently cuts file weight substantially.',
      },
      {
        title: 'Private local processing',
        description:
          'Your personal videos and product walkthroughs convert directly inside your browser.',
      },
    ],
    faqs: [
      {
        question: 'Why won’t my .mov file play on Windows or upload to a portal?',
        answer:
          'Many web portals and older Windows players expect standard MP4 containers rather than Apple QuickTime MOV. Converting to MP4 solves this immediately.',
      },
      {
        question: 'Does MOV to MP4 keep my original audio?',
        answer:
          'Yes. Voiceovers and video audio tracks are preserved during conversion.',
      },
      {
        question: 'Do I need to install QuickTime or FFmpeg on my computer?',
        answer:
          'No. Everything runs right inside your web browser with zero software installs.',
      },
    ],
    relatedSlugs: [
      'mp4-converter',
      'compress-video',
      'video-converter',
      'video-to-gif',
    ],
  },

  'video-converter': {
    slug: 'video-converter',
    baseToolSlug: 'video-converter',
    title: 'Video Converter',
    metaTitle: 'Video Converter Online Free — Convert MP4, MOV, WebM & MKV | Eluntra',
    metaDescription:
      'Convert video files between MP4 and WebM online with selectable quality presets. Fast browser-based conversion with zero watermarks and complete privacy.',
    targetKeyword: 'video converter',
    keywords: [
      'video converter',
      'online video converter free',
      'convert video format',
      'mp4 to webm',
      'webm to mp4 converter',
    ],
    h1: 'Online Video Converter',
    subtitle:
      'Re-encode and convert video clips between MP4 and WebM with clean quality presets right in your browser.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Upload any supported video',
        description:
          'Select an MP4, MOV, WebM, or MKV clip from your device or Google Drive.',
      },
      {
        title: 'Choose target format & quality',
        description:
          'Pick MP4 for universal playback or WebM for lightweight web embedding, plus your preferred quality level.',
      },
      {
        title: 'Export your converted video',
        description:
          'Click Convert Video and download the finished file directly to your device.',
      },
    ],
    benefits: [
      {
        title: 'MP4 & WebM output support',
        description:
          'Generate lightweight WebM videos for fast websites or standard MP4s for presentations and social sharing.',
      },
      {
        title: 'No account or watermark',
        description:
          'Convert clips freely without branding overlays or forced registrations.',
      },
      {
        title: 'On-device privacy',
        description:
          'Video conversion stays inside your browser session so private footage is never stored on external servers.',
      },
    ],
    faqs: [
      {
        question: 'When should I convert to WebM instead of MP4?',
        answer:
          'Choose WebM for lightweight web embeds and documentation sites, and choose MP4 for maximum compatibility across phones, TVs, and PowerPoint.',
      },
      {
        question: 'Can I convert a video directly into an animated GIF?',
        answer:
          'Yes. Switch to Eluntra Video to GIF to create smooth looping GIFs from short clips.',
      },
      {
        question: 'Does the converter work on both Mac and Windows?',
        answer:
          'Yes. It runs in any modern Chrome, Edge, Safari, or Firefox browser on macOS, Windows, and Linux.',
      },
    ],
    relatedSlugs: [
      'mp4-converter',
      'mov-to-mp4',
      'compress-video',
      'video-to-mp3',
    ],
  },

  'video-to-gif': {
    slug: 'video-to-gif',
    baseToolSlug: 'video-to-gif',
    title: 'Video to GIF',
    metaTitle: 'Video to GIF Converter Free — Turn MP4 & MOV Clips into GIFs | Eluntra',
    metaDescription:
      'Convert short MP4, MOV, and WebM videos into crisp, looping animated GIFs right in your browser. Ideal for product demos, docs, Slack, and social posts.',
    targetKeyword: 'video to gif',
    keywords: [
      'video to gif',
      'mp4 to gif',
      'convert video to gif online free',
      'gif maker from video',
      'mov to gif',
    ],
    h1: 'Convert Video to GIF',
    subtitle:
      'Turn short MP4, MOV, or WebM clips into smooth, looping animated GIFs directly in your browser.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Load a short video clip',
        description:
          'Drop an MP4, MOV, or WebM clip—such as a UI walkthrough, reaction, or demo snippet—into the workspace.',
      },
      {
        title: 'Adjust GIF settings',
        description:
          'Pick frame rate and output dimensions to balance smooth motion with a lightweight GIF file size.',
      },
      {
        title: 'Create and download your GIF',
        description:
          'Click Create Animated GIF and save a clean, looping GIF ready for Notion, GitHub PRs, Slack, or slides.',
      },
    ],
    benefits: [
      {
        title: 'Built for product demos & PRs',
        description:
          'Auto-playing GIFs showcase UI interactions inline in GitHub pull requests, Jira tickets, and help docs.',
      },
      {
        title: 'No watermark or branding',
        description:
          'Export clean animations without corner logos or trial badges.',
      },
      {
        title: 'Fast local encoding',
        description:
          'Encode GIFs directly in your browser without waiting on cloud queues.',
      },
    ],
    faqs: [
      {
        question: 'What is the best video length for a GIF?',
        answer:
          'Clips between 2 and 12 seconds produce the sharpest, fastest-loading animated GIFs for docs, email, and chat.',
      },
      {
        question: 'Can I turn a Mac screen recording (.mov) into a GIF?',
        answer:
          'Yes. Drop your .mov recording directly into Video to GIF and export a looping GIF in one step.',
      },
      {
        question: 'Why does a GIF have no sound?',
        answer:
          'The GIF image format supports looping silent animations only. If you need sound, use Compress Video to create a lightweight MP4 instead.',
      },
    ],
    relatedSlugs: [
      'compress-video',
      'mp4-converter',
      'mov-to-mp4',
      'compress-image',
    ],
  },

  'compress-image': {
    slug: 'compress-image',
    baseToolSlug: 'compress-image',
    title: 'Compress Image',
    metaTitle: 'Compress Image Online Free — Reduce JPG, PNG & WebP File Size | Eluntra',
    metaDescription:
      'Compress JPG, PNG, and WebP images online without visible quality loss. Batch shrink photos for faster websites, email, and upload portals right in your browser.',
    targetKeyword: 'compress image',
    keywords: [
      'compress image',
      'image compressor online free',
      'reduce image file size',
      'compress jpg',
      'compress png',
    ],
    h1: 'Compress Images Online',
    subtitle:
      'Reduce JPG, PNG, and WebP file size cleanly in your browser while preserving sharp visual detail.',
    category: 'Image Tools',
    howToSteps: [
      {
        title: 'Drop your images',
        description:
          'Add single or multiple JPG, PNG, or WebP photos from your computer, phone, or Google Drive.',
      },
      {
        title: 'Select compression strength',
        description:
          'Choose Extreme for ultra-lightweight web assets, Recommended for invisible savings, or Less for archival clarity.',
      },
      {
        title: 'Download optimized images',
        description:
          'Click Compress Images, review the exact kilobyte savings, and download every optimized file.',
      },
    ],
    benefits: [
      {
        title: 'Faster websites & Core Web Vitals',
        description:
          'Smaller hero banners and product photos improve LCP and page load speed across desktop and mobile.',
      },
      {
        title: 'Batch compression in one click',
        description:
          'Optimize an entire folder of screenshots or product shots together without repeating steps.',
      },
      {
        title: 'Local browser privacy',
        description:
          'Your photos and brand assets never leave your browser during optimization.',
      },
    ],
    faqs: [
      {
        question: 'Will compressing my JPG or PNG make it look pixelated?',
        answer:
          'The Recommended preset trims redundant metadata and optimizes encoding so images look virtually identical at a fraction of the file size.',
      },
      {
        question: 'Which image formats are supported?',
        answer:
          'You can compress JPG/JPEG, PNG, and WebP images directly in Eluntra.',
      },
      {
        question: 'Can I shrink an image below 100 KB for an application form?',
        answer:
          'Yes. Use the Extreme or Recommended preset (or our dedicated Compress Image Under 100KB workflow) to meet strict form limits.',
      },
    ],
    relatedSlugs: [
      'compress-image-under-100kb',
      'convert-image',
      'webp-to-jpg-converter',
      'image-to-pdf',
    ],
  },

  'convert-image': {
    slug: 'convert-image',
    baseToolSlug: 'convert-image',
    title: 'Convert Image',
    metaTitle: 'Image Converter Online Free — Convert WebP, PNG & JPG Instantly | Eluntra',
    metaDescription:
      'Convert images between JPG, PNG, and WebP formats online for free. Batch convert photos locally in your browser with instant previews and zero uploads.',
    targetKeyword: 'convert image',
    keywords: [
      'convert image',
      'image format converter',
      'png to jpg',
      'jpg to webp',
      'webp to png',
    ],
    h1: 'Convert Image Format',
    subtitle:
      'Switch seamlessly between WebP, JPG, and PNG right in your browser with batch support.',
    category: 'Image Tools',
    howToSteps: [
      {
        title: 'Add your image files',
        description:
          'Drop JPG, PNG, WebP, or GIF images into the workspace in single or batch mode.',
      },
      {
        title: 'Pick your output format',
        description:
          'Choose WebP for modern web speed, PNG for crisp UI graphics, or JPG for universal compatibility.',
      },
      {
        title: 'Convert and download',
        description:
          'Click Convert Images to re-encode locally in milliseconds and save your ready-to-use files.',
      },
    ],
    benefits: [
      {
        title: 'Modern WebP & universal JPG/PNG',
        description:
          'Convert heavy PNG screenshots to compact WebP or turn WebP downloads into standard JPGs for legacy apps.',
      },
      {
        title: 'Batch convert multiple files',
        description:
          'Process an entire set of marketing visuals or blog images in one pass.',
      },
      {
        title: 'Instant zero-upload speed',
        description:
          'Uses native browser canvas encoding so conversion completes almost instantaneously.',
      },
    ],
    faqs: [
      {
        question: 'Should I choose WebP, JPG, or PNG?',
        answer:
          'Choose WebP for the smallest web file sizes, JPG for photographs and email compatibility, and PNG when you need lossless text or transparency.',
      },
      {
        question: 'Can I convert WebP images to JPG?',
        answer:
          'Yes. Drop any .webp file, pick JPG as the output format, and download a universally compatible JPEG.',
      },
      {
        question: 'Does converting PNG to JPG keep transparency?',
        answer:
          'JPG does not support alpha transparency, so transparent pixels are cleanly filled with a solid white background.',
      },
    ],
    relatedSlugs: [
      'webp-to-jpg-converter',
      'compress-image',
      'image-to-pdf',
      'jpg-to-pdf-converter',
    ],
  },

  'compress-audio': {
    slug: 'compress-audio',
    baseToolSlug: 'compress-audio',
    title: 'Compress Audio',
    metaTitle: 'Compress Audio Online Free — Reduce MP3, WAV & M4A File Size | Eluntra',
    metaDescription:
      'Compress MP3, WAV, M4A, OGG, and FLAC audio files online for free. Choose extreme, recommended, or light bitrate presets with private browser-side processing.',
    targetKeyword: 'compress audio',
    keywords: [
      'compress audio',
      'reduce audio file size',
      'mp3 compressor online free',
      'shrink wav file',
      'compress voice recording',
    ],
    h1: 'Compress Audio Online',
    subtitle:
      'Shrink heavy MP3, WAV, M4A, and OGG audio files cleanly right in your browser with selectable bitrate presets.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Add your audio files',
        description:
          'Drop MP3, WAV, M4A, OGG, WebM, or FLAC recordings into the workspace.',
      },
      {
        title: 'Choose a compression preset',
        description:
          'Select Extreme for compact voice notes, Recommended for podcasts and meetings, or Less for music fidelity.',
      },
      {
        title: 'Download your smaller audio',
        description:
          'Click Compress Audio, preview playback, check percentage saved, and download instantly.',
      },
    ],
    benefits: [
      {
        title: 'Huge savings on WAV & FLAC',
        description:
          'Turn massive uncompressed studio WAV recordings into lightweight, shareable audio files in seconds.',
      },
      {
        title: 'Clear speech preservation',
        description:
          'Bitrate and sample-rate presets keep voices crisp for podcasts, lectures, and client updates.',
      },
      {
        title: '100% private local processing',
        description:
          'Confidential voice memos, interviews, and meeting audio stay strictly on your device.',
      },
    ],
    faqs: [
      {
        question: 'Which audio formats can I compress?',
        answer:
          'Eluntra compresses MP3, WAV, M4A, OGG, WebM, and FLAC files directly in your browser.',
      },
      {
        question: 'Which preset is best for voice recordings or podcasts?',
        answer:
          'Recommended delivers crisp speech with major file size savings, while Extreme is ideal when sending long voice notes on WhatsApp or email.',
      },
      {
        question: 'Can I also remove background noise from my audio?',
        answer:
          'Yes. Use Eluntra Audio Cleaner & Trimmer (/enhance-audio) to reduce background hum and trim silence.',
      },
    ],
    relatedSlugs: [
      'compress-audio-for-whatsapp',
      'enhance-audio',
      'mp3-converter',
      'audio-converter',
    ],
  },

  'mp3-converter': {
    slug: 'mp3-converter',
    baseToolSlug: 'mp3-converter',
    title: 'MP3 Converter',
    metaTitle: 'MP3 Converter Online Free — Convert WAV, M4A, OGG & Video to MP3 | Eluntra',
    metaDescription:
      'Convert WAV, M4A, OGG, FLAC, or video files into portable MP3-compatible audio online. Fast, private browser-based conversion with zero sign-up.',
    targetKeyword: 'mp3 converter',
    keywords: [
      'mp3 converter',
      'convert to mp3',
      'wav to mp3',
      'm4a to mp3',
      'online mp3 converter free',
    ],
    h1: 'MP3 & Audio Converter',
    subtitle:
      'Convert audio recordings or extract clean audio tracks from videos directly in your browser.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Drop your audio or video file',
        description:
          'Add WAV, M4A, OGG, FLAC, MP4, MOV, or WebM files from your device or Google Drive.',
      },
      {
        title: 'Pick your output format',
        description:
          'Select MP3-compatible, WAV, or WebM audio along with your preferred quality setting.',
      },
      {
        title: 'Convert and download',
        description:
          'Click Convert Audio to process locally and download a portable audio file immediately.',
      },
    ],
    benefits: [
      {
        title: 'Works with both audio and video',
        description:
          'Convert voice memos (M4A/WAV) or pull soundtracks straight from MP4/MOV clips in one tool.',
      },
      {
        title: 'Batch conversion support',
        description:
          'Convert multiple tracks or lecture recordings in a single pass.',
      },
      {
        title: 'Zero server uploads',
        description:
          'Conversion runs locally inside your browser for instant speed and full confidentiality.',
      },
    ],
    faqs: [
      {
        question: 'Can I convert iPhone Voice Memos (.m4a) with this tool?',
        answer:
          'Yes. Drop your .m4a Voice Memo and convert it to a universally playable audio format in seconds.',
      },
      {
        question: 'Can I convert a WAV file to a smaller format?',
        answer:
          'Yes. Converting uncompressed WAV to MP3-compatible or WebM Opus dramatically shrinks file size.',
      },
      {
        question: 'Do I need to install desktop software?',
        answer:
          'No. Eluntra converts audio entirely inside your web browser.',
      },
    ],
    relatedSlugs: [
      'mp4-to-mp3',
      'audio-converter',
      'compress-audio',
      'audio-to-text',
    ],
  },

  'mp4-to-mp3': {
    slug: 'mp4-to-mp3',
    baseToolSlug: 'mp4-to-mp3',
    title: 'MP4 to MP3',
    metaTitle: 'MP4 to MP3 Converter Free — Extract Audio from MP4 Videos Online | Eluntra',
    metaDescription:
      'Extract crisp audio tracks from MP4 videos instantly in your browser. Free MP4 to MP3 converter with zero server uploads, no watermarks, and batch support.',
    targetKeyword: 'mp4 to mp3',
    keywords: [
      'mp4 to mp3',
      'extract audio from mp4',
      'convert mp4 to mp3 online free',
      'mp4 audio extractor',
      'video to audio',
    ],
    h1: 'MP4 to MP3 Audio Extractor',
    subtitle:
      'Extract crisp audio tracks from MP4 videos instantly right in your browser without uploading.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Select your MP4 video',
        description:
          'Drop one or more MP4, MOV, or WebM video files into the extractor.',
      },
      {
        title: 'Choose audio output settings',
        description:
          'Pick your target audio format and sample rate for podcasts, transcripts, or offline listening.',
      },
      {
        title: 'Extract and download',
        description:
          'Click Extract Audio and save the standalone audio track in seconds.',
      },
    ],
    benefits: [
      {
        title: 'Instant local extraction',
        description:
          'Pull audio out of large MP4 lectures or webinars without waiting to upload gigabytes to a cloud server.',
      },
      {
        title: 'Ready for transcription & podcasts',
        description:
          'Pair extracted audio directly with Eluntra Audio to Transcript to turn recorded meetings into structured notes.',
      },
      {
        title: 'Clean, full-fidelity sound',
        description:
          'Captures the full audio track cleanly with zero artificial clipping or watermarks.',
      },
    ],
    faqs: [
      {
        question: 'How fast is MP4 to MP3 extraction?',
        answer:
          'Because decoding happens locally in your browser without uploading the video file, short clips extract in seconds.',
      },
      {
        question: 'Can I extract audio from multiple MP4 videos at once?',
        answer:
          'Yes. Add multiple MP4 files to the queue and extract each audio track in one batch.',
      },
      {
        question: 'Can I turn the extracted audio into a written summary?',
        answer:
          'Yes. Open Eluntra Audio to Transcript (/audio-to-text) to generate transcripts, action items, and DOCX/PDF exports.',
      },
    ],
    relatedSlugs: [
      'video-to-mp3',
      'mp3-converter',
      'audio-to-text',
      'compress-audio',
    ],
  },

  'video-to-mp3': {
    slug: 'video-to-mp3',
    baseToolSlug: 'video-to-mp3',
    title: 'Video to MP3',
    metaTitle: 'Video to MP3 Converter Free — Extract Audio from Any Video | Eluntra',
    metaDescription:
      'Pull clean audio from MP4, MOV, and WebM videos in seconds right in your browser. Ideal for lectures, interviews, and screen recordings—private and free.',
    targetKeyword: 'video to mp3',
    keywords: [
      'video to mp3',
      'extract audio from video',
      'mov to mp3',
      'webm to mp3',
      'rip audio from video online',
    ],
    h1: 'Video to MP3 Extractor',
    subtitle:
      'Pull clean audio out of any MP4, MOV, or WebM video file in seconds right in your browser.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Drop your video file',
        description:
          'Add an MP4, MOV, or WebM lecture, interview, or screen recording.',
      },
      {
        title: 'Select output audio format',
        description:
          'Choose your preferred audio format and quality preset in the sidebar.',
      },
      {
        title: 'Extract and save audio',
        description:
          'Click Extract Audio to isolate the sound track locally and download immediately.',
      },
    ],
    benefits: [
      {
        title: 'Supports MP4, MOV, and WebM',
        description:
          'Extract audio from phone recordings, Zoom downloads, and browser captures in one place.',
      },
      {
        title: 'Dramatically smaller files',
        description:
          'Strip away heavy video frames when you only need the spoken recording for review or archival.',
      },
      {
        title: 'Private by design',
        description:
          'Private interviews and internal town halls are processed locally on your machine.',
      },
    ],
    faqs: [
      {
        question: 'Can I extract audio from an Apple MOV file?',
        answer:
          'Yes. Drop your .mov file directly into Video to MP3 and download the isolated audio track.',
      },
      {
        question: 'Will the audio lose clarity during extraction?',
        answer:
          'No. Eluntra preserves crisp voice and music quality with selectable output presets.',
      },
      {
        question: 'What if the extracted audio has background hum?',
        answer:
          'Run the extracted track through Eluntra Audio Cleaner (/enhance-audio) to reduce hum and normalize loudness.',
      },
    ],
    relatedSlugs: [
      'mp4-to-mp3',
      'enhance-audio',
      'audio-to-text',
      'compress-audio',
    ],
  },

  'audio-converter': {
    slug: 'audio-converter',
    baseToolSlug: 'audio-converter',
    title: 'Audio Converter',
    metaTitle: 'Audio Converter Online Free — Convert WAV, MP3, M4A, OGG & WebM | Eluntra',
    metaDescription:
      'Convert between WAV, MP3-compatible audio, and WebM Opus with custom sample rate control. Fast, private browser-side audio conversion with batch support.',
    targetKeyword: 'audio converter',
    keywords: [
      'audio converter',
      'online audio converter free',
      'convert wav to mp3',
      'convert m4a to wav',
      'audio format converter',
    ],
    h1: 'Online Audio Converter',
    subtitle:
      'Convert between WAV, MP3-compatible audio, and WebM Opus with sample rate control right in your browser.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Upload your audio tracks',
        description:
          'Drop MP3, WAV, M4A, OGG, FLAC, or WebM files into the workspace.',
      },
      {
        title: 'Choose output format & sample rate',
        description:
          'Pick WAV for lossless editing, MP3-compatible for universal sharing, or WebM Opus for compact web audio.',
      },
      {
        title: 'Convert and download',
        description:
          'Click Convert Audio to process locally and download your converted files.',
      },
    ],
    benefits: [
      {
        title: 'Flexible format switching',
        description:
          'Bridge incompatibility between mobile voice memos, studio DAWs, and web players in seconds.',
      },
      {
        title: 'Batch track conversion',
        description:
          'Convert an entire playlist of sound effects or voice clips in one operation.',
      },
      {
        title: 'Zero cloud storage',
        description:
          'Audio decoding and encoding run directly inside your browser.',
      },
    ],
    faqs: [
      {
        question: 'When should I convert to WAV vs WebM or MP3?',
        answer:
          'Use WAV when importing into video editors or DAWs that prefer uncompressed PCM audio; use MP3-compatible or WebM for compact sharing.',
      },
      {
        question: 'Does Eluntra support FLAC and OGG input files?',
        answer:
          'Yes. You can drop FLAC, OGG, M4A, WAV, MP3, and WebM files directly into the converter.',
      },
      {
        question: 'Is there any sign-up or daily limit?',
        answer:
          'No. You can convert audio files freely in your browser with no account required.',
      },
    ],
    relatedSlugs: [
      'mp3-converter',
      'compress-audio',
      'enhance-audio',
      'mp4-to-mp3',
    ],
  },

  'enhance-audio': {
    slug: 'enhance-audio',
    baseToolSlug: 'enhance-audio',
    title: 'Enhance Audio',
    metaTitle: 'Audio Cleaner & Silence Trimmer Free — Enhance Voice Recordings | Eluntra',
    metaDescription:
      'Clean up voice recordings online for free. Remove low-frequency background hum, normalize loudness, and trim dead silence automatically right in your browser.',
    targetKeyword: 'enhance audio',
    keywords: [
      'enhance audio',
      'audio cleaner online',
      'remove background noise from audio',
      'normalize audio loudness',
      'trim silence from audio',
    ],
    h1: 'Audio Cleaner & Silence Trimmer',
    subtitle:
      'Remove background hum, normalize voice loudness, and trim dead silence automatically in your browser.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Load your voice recording',
        description:
          'Drop an MP3, WAV, M4A, OGG, or video recording with background noise or uneven volume.',
      },
      {
        title: 'Toggle cleanup options',
        description:
          'Enable background hum filtering, automatic loudness normalization, and leading/trailing silence trimming.',
      },
      {
        title: 'Clean and download',
        description:
          'Click Clean & Trim Audio to process locally and export a crisp, broadcast-ready recording.',
      },
    ],
    benefits: [
      {
        title: 'Cleaner podcasts & voiceovers',
        description:
          'Cuts low-end room rumble and AC hum so spoken voices sound focused and professional.',
      },
      {
        title: 'Consistent loudness',
        description:
          'Automatically brings quiet recordings up to a comfortable listening level without harsh clipping.',
      },
      {
        title: 'Instant dead-air removal',
        description:
          'Trims awkward pauses at the start and end of recordings automatically.',
      },
    ],
    faqs: [
      {
        question: 'What types of background noise can this tool reduce?',
        answer:
          'It targets low-frequency hum, fan rumble, and room noise while preserving vocal clarity and trimming silent gaps.',
      },
      {
        question: 'Can I clean the audio inside an MP4 video?',
        answer:
          'Yes. Drop an MP4 or WebM video and Eluntra will extract, clean, normalize, and export the enhanced audio track.',
      },
      {
        question: 'Are my recordings sent to an external server?',
        answer:
          'No. All DSP filtering, normalization, and silence trimming run locally inside your browser.',
      },
    ],
    relatedSlugs: [
      'remove-background-noise-from-audio',
      'compress-audio',
      'audio-to-text',
      'audio-converter',
    ],
  },

  // =========================================================================
  // 3 Custom Studio Pages
  // =========================================================================
  'text-editor': {
    slug: 'text-editor',
    title: 'Text Editor & Document Exporter',
    metaTitle: 'Online Text Editor — Export Styled Text to PDF, Word (DOCX) & PPTX | Eluntra',
    metaDescription:
      'Write or paste text in a clean rich-text studio, style headings, fonts, and colors, and export directly to PDF, Word (DOCX), or PowerPoint (PPTX) for free.',
    targetKeyword: 'online text editor to pdf word ppt',
    keywords: [
      'online text editor',
      'text to pdf',
      'text to word docx',
      'text to powerpoint pptx',
      'document exporter studio',
    ],
    h1: 'Text Editor & Multi-Format Studio',
    subtitle:
      'Write or paste content, style typography and headings, and export polished PDF, Word (DOCX), or PowerPoint (PPTX) files in one click.',
    category: 'Presentations & Design',
    howToSteps: [
      {
        title: 'Write or paste your content',
        description:
          'Draft directly in the rich-text canvas or paste notes, briefs, and AI drafts cleanly.',
      },
      {
        title: 'Style headings, lists, and fonts',
        description:
          'Format sections with headings, bullet lists, emphasis, alignment, and clean typography.',
      },
      {
        title: 'Export to PDF, DOCX, or PPTX',
        description:
          'Choose your target format and download a print-ready PDF, editable Word document, or slide deck.',
      },
    ],
    benefits: [
      {
        title: 'One draft, three formats',
        description:
          'Stop reformatting the same document—export to PDF, Word (.docx), and PowerPoint (.pptx) from a single canvas.',
      },
      {
        title: 'Distraction-free writing',
        description:
          'Clean light and dark studio workspace designed for speed without cluttered toolbars.',
      },
      {
        title: 'Zero software lock-in',
        description:
          'Create editable Office documents and PDFs in any browser without Microsoft Office installed.',
      },
    ],
    faqs: [
      {
        question: 'Can I export my written document directly to PowerPoint slides?',
        answer:
          'Yes. Headings and structured sections convert cleanly into editable PPTX slides ready for PowerPoint or Google Slides.',
      },
      {
        question: 'Are the exported Word (.docx) files fully editable?',
        answer:
          'Yes. Exported DOCX files preserve headings, paragraphs, and lists so you or your team can keep editing in Microsoft Word or Google Docs.',
      },
      {
        question: 'Is there any watermark on exported PDFs?',
        answer:
          'No. Every PDF, DOCX, and PPTX export is completely clean and watermark-free.',
      },
    ],
    relatedSlugs: [
      'compress-pdf',
      'merge-pdf',
      'audio-to-text',
      'pdf-to-audio',
    ],
  },

  'audio-to-text': {
    slug: 'audio-to-text',
    title: 'Audio to Transcript & Notes',
    metaTitle: 'Audio to Text & AI Meeting Notes — Transcribe & Export DOCX/PDF/PPTX | Eluntra',
    metaDescription:
      'Transcribe audio or video recordings into accurate transcripts, executive summaries, and action items, then export directly to Word (DOCX), PDF, or PowerPoint.',
    targetKeyword: 'audio to text',
    keywords: [
      'audio to text',
      'transcribe audio online',
      'video to transcript',
      'ai meeting notes',
      'audio to docx pdf pptx',
    ],
    h1: 'Audio to Transcript & Structured Notes',
    subtitle:
      'Turn lectures, interviews, and meeting recordings into clean transcripts, summaries, action items, and DOCX/PDF/PPTX exports.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Upload an audio or video recording',
        description:
          'Drop an MP3, WAV, M4A, OGG, or MP4 file from a meeting, lecture, or podcast interview.',
      },
      {
        title: 'Generate transcript & insights',
        description:
          'Eluntra transcribes speech and organizes key takeaways, chapter highlights, and clear action items.',
      },
      {
        title: 'Export your finished notes',
        description:
          'Copy the text or export directly into a formatted Word document, PDF brief, or presentation deck.',
      },
    ],
    benefits: [
      {
        title: 'More than a raw wall of text',
        description:
          'Automatically distills long recordings into structured summaries and actionable next steps.',
      },
      {
        title: 'Direct DOCX, PDF & PPTX export',
        description:
          'Move from recorded conversation to shareable executive deliverables in one workflow.',
      },
      {
        title: 'Works with audio and video clips',
        description:
          'Drop phone voice memos or recorded Zoom/Meet videos without pre-converting.',
      },
    ],
    faqs: [
      {
        question: 'Which file formats work with Audio to Transcript?',
        answer:
          'You can upload MP3, WAV, M4A, OGG, WebM, and MP4 video files directly into the studio.',
      },
      {
        question: 'Can I export the transcript as a Word document or PDF?',
        answer:
          'Yes. Export your transcript and summary notes directly to DOCX, PDF, or PPTX in one click.',
      },
      {
        question: 'What if my audio recording is noisy?',
        answer:
          'For best transcription accuracy on noisy room recordings, run the file through Eluntra Audio Cleaner (/enhance-audio) first.',
      },
    ],
    relatedSlugs: [
      'pdf-to-audio',
      'enhance-audio',
      'mp4-to-mp3',
      'text-editor',
    ],
  },

  'pdf-to-audio': {
    slug: 'pdf-to-audio',
    title: 'PDF to Audio Podcast',
    metaTitle: 'PDF to Audio Podcast — Turn Any PDF Report into Spoken Audio | Eluntra',
    metaDescription:
      'Transform dense PDF reports, research papers, and study guides into a spoken executive briefing or 2-speaker AI podcast you can listen to anywhere.',
    targetKeyword: 'pdf to audio',
    keywords: [
      'pdf to audio',
      'pdf to podcast',
      'read pdf aloud ai',
      'convert pdf to speech',
      'document to audio briefing',
    ],
    h1: 'PDF to Audio & Executive Podcast',
    subtitle:
      'Turn any PDF report, whitepaper, or study guide into a natural spoken briefing or engaging 2-speaker podcast.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Upload your PDF document',
        description:
          'Drop a report, research paper, board memo, or textbook chapter into the studio.',
      },
      {
        title: 'Choose briefing or 2-speaker podcast',
        description:
          'Select a concise solo executive summary or a conversational two-host deep dive.',
      },
      {
        title: 'Listen and download audio',
        description:
          'Stream your generated audio right in the browser or download it for your commute.',
      },
    ],
    benefits: [
      {
        title: 'Absorb long reports hands-free',
        description:
          'Turn 40-page PDFs into crisp audio briefings you can listen to while walking or commuting.',
      },
      {
        title: '2-speaker conversational mode',
        description:
          'Transforms dense technical material into an engaging back-and-forth podcast dialogue.',
      },
      {
        title: 'Script review alongside audio',
        description:
          'Read along with the generated script and jump straight to the key insights.',
      },
    ],
    faqs: [
      {
        question: 'What kinds of PDFs work best with PDF to Audio?',
        answer:
          'Text-based PDFs—including business reports, academic papers, articles, and ebooks—produce the clearest scripts and audio.',
      },
      {
        question: 'Can I download the generated podcast audio?',
        answer:
          'Yes. You can play it directly in the studio or download the audio file for offline listening.',
      },
      {
        question: 'Can I combine multiple PDFs before turning them into a podcast?',
        answer:
          'Yes. Use Eluntra Merge PDF (/merge-pdf) to stitch multiple documents together first, then drop the merged PDF here.',
      },
    ],
    relatedSlugs: [
      'audio-to-text',
      'merge-pdf',
      'compress-pdf',
      'text-editor',
    ],
  },

  // =========================================================================
  // 10 High-Intent Programmatic Long-Tail Pages
  // =========================================================================
  'compress-pdf-under-1mb': {
    slug: 'compress-pdf-under-1mb',
    baseToolSlug: 'compress-pdf',
    title: 'Compress PDF Under 1MB',
    metaTitle: 'Compress PDF Under 1MB Online Free — Meet Strict Portal Limits | Eluntra',
    metaDescription:
      'Shrink large PDFs under 1MB online for free to pass visa, job, university, and government portal upload caps. Fast, private browser compression with zero watermarks.',
    targetKeyword: 'compress pdf under 1mb',
    keywords: [
      'compress pdf under 1mb',
      'reduce pdf size to 1mb',
      'pdf under 1mb online free',
      'shrink pdf below 1mb',
      'compress pdf for portal upload',
    ],
    h1: 'Compress PDF Under 1MB',
    subtitle:
      'Shrink oversized PDFs below 1 MB for job applications, government portals, and university uploads without losing legibility.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Drop your oversized PDF',
        description:
          'Add your resume, scanned application, or portfolio PDF from your device or Google Drive.',
      },
      {
        title: 'Select Extreme or Recommended',
        description:
          'Choose Extreme compression for maximum size reduction on image-heavy scans, or Recommended for crisp text documents.',
      },
      {
        title: 'Verify size & download',
        description:
          'Check the new file size badge to confirm it sits comfortably under 1 MB, then download immediately.',
      },
    ],
    benefits: [
      {
        title: 'Built for strict upload portals',
        description:
          'Pass 1 MB and 2 MB limits on ATS job boards, immigration portals, and scholarship forms effortlessly.',
      },
      {
        title: 'Private local processing',
        description:
          'Passports, transcripts, and tax forms stay inside your browser and are never uploaded to unknown servers.',
      },
      {
        title: 'Legible signatures & fine print',
        description:
          'Keeps stamps, signatures, and small text readable even at aggressive compression levels.',
      },
    ],
    faqs: [
      {
        question: 'How do I get a scanned 10 MB PDF under 1 MB?',
        answer:
          'Select the Extreme compression preset in the sidebar. It aggressively optimizes embedded scan images while preserving readable text.',
      },
      {
        question: 'Is it safe to compress my passport or visa documents here?',
        answer:
          'Yes. Compression runs locally inside your browser session—your files are never stored on third-party servers.',
      },
      {
        question: 'What if my PDF is still slightly above 1 MB?',
        answer:
          'Switch from Recommended to Extreme compression, or compress embedded photos before assembling with Image to PDF.',
      },
    ],
    relatedSlugs: [
      'compress-pdf',
      'compress-pdf-for-email',
      'merge-pdf-online-free',
      'jpg-to-pdf-converter',
    ],
  },

  'compress-pdf-for-email': {
    slug: 'compress-pdf-for-email',
    baseToolSlug: 'compress-pdf',
    title: 'Compress PDF for Email',
    metaTitle: 'Compress PDF for Email Free — Shrink Attachments for Gmail & Outlook | Eluntra',
    metaDescription:
      'Compress large PDFs for Gmail, Outlook, and Apple Mail attachments in seconds. Reduce file size below 25MB/10MB limits privately in your browser.',
    targetKeyword: 'compress pdf for email',
    keywords: [
      'compress pdf for email',
      'reduce pdf size for gmail',
      'shrink pdf for outlook',
      'email pdf attachment too large',
      'compress pdf online free',
    ],
    h1: 'Compress PDF for Email',
    subtitle:
      'Shrink heavy pitch decks, proposals, and scanned contracts so they send cleanly through Gmail, Outlook, and corporate mail servers.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Upload your PDF attachment',
        description:
          'Drop the PDF that bounced or exceeded your email attachment limit.',
      },
      {
        title: 'Pick Recommended compression',
        description:
          'Use Recommended to keep client-facing proposals sharp while cutting file size dramatically.',
      },
      {
        title: 'Download and attach',
        description:
          'Save your lightweight PDF and attach it directly in Gmail, Outlook, or Apple Mail.',
      },
    ],
    benefits: [
      {
        title: 'Clears Gmail & Outlook caps',
        description:
          'Easily stays below Outlook’s 20 MB and Gmail’s 25 MB attachment ceilings—plus stricter corporate 10 MB gateways.',
      },
      {
        title: 'Client-ready visual polish',
        description:
          'Charts, logos, and brand typography stay sharp when recipients open your attachment.',
      },
      {
        title: 'Confidential business privacy',
        description:
          'Contracts, NDAs, and invoices are compressed locally in your browser with zero cloud storage.',
      },
    ],
    faqs: [
      {
        question: 'What is the maximum PDF attachment size for Gmail and Outlook?',
        answer:
          'Gmail caps attachments at 25 MB and Outlook caps at 20 MB, while many corporate mail filters block attachments over 10 MB. Compressing below 5–10 MB ensures reliable delivery.',
      },
      {
        question: 'Will links inside my PDF still work after compression?',
        answer:
          'Yes. Standard PDF structure and document readability are preserved while redundant bloat is stripped.',
      },
      {
        question: 'Can I compress several attachments at once?',
        answer:
          'Yes. Drop all of your PDF attachments together and optimize them in a single batch.',
      },
    ],
    relatedSlugs: [
      'compress-pdf',
      'compress-pdf-under-1mb',
      'merge-pdf',
      'compress-video',
    ],
  },

  'merge-pdf-online-free': {
    slug: 'merge-pdf-online-free',
    baseToolSlug: 'merge-pdf',
    title: 'Merge PDF Online Free',
    metaTitle: 'Merge PDF Online Free — No Sign-Up, No Watermark PDF Combiner | Eluntra',
    metaDescription:
      'Merge PDF files online 100% free with no account, no watermarks, and no server uploads. Combine contracts, notes, and forms in exact order right in your browser.',
    targetKeyword: 'merge pdf online free',
    keywords: [
      'merge pdf online free',
      'free pdf combiner no watermark',
      'combine pdfs online no signup',
      'join pdf files free',
      'merge pdf browser',
    ],
    h1: 'Merge PDF Online Free',
    subtitle:
      'Combine unlimited PDF files into one document with zero watermarks, no sign-up wall, and complete browser privacy.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Add your PDF documents',
        description:
          'Drop two or more PDF files into the workspace or import directly from Google Drive.',
      },
      {
        title: 'Verify thumbnails & order',
        description:
          'Review Page 1 previews and adjust file order until your document flows exactly right.',
      },
      {
        title: 'Download your merged PDF',
        description:
          'Click Merge PDF to generate and save your combined PDF instantly—no email or login required.',
      },
    ],
    benefits: [
      {
        title: 'Truly free & watermark-free',
        description:
          'No paywall surprises at the download button and zero branding stamped onto your pages.',
      },
      {
        title: 'Zero file uploads',
        description:
          'Merging runs natively inside your browser so private files never leave your computer.',
      },
      {
        title: 'Works on desktop & mobile',
        description:
          'Combine PDFs on Windows, Mac, Chromebook, iPhone, or Android with no app install.',
      },
    ],
    faqs: [
      {
        question: 'Do I have to create an account to merge PDFs?',
        answer:
          'No. You can combine and download merged PDFs immediately without signing up or entering an email.',
      },
      {
        question: 'Are merged PDFs stamped with an Eluntra watermark?',
        answer:
          'Never. Your output PDF is 100% clean and preserves your original formatting.',
      },
      {
        question: 'Can I merge images and PDFs together?',
        answer:
          'First convert your images to PDF with Eluntra Image to PDF (/image-to-pdf), then combine them with your existing PDFs here.',
      },
    ],
    relatedSlugs: [
      'merge-pdf',
      'compress-pdf-under-1mb',
      'jpg-to-pdf-converter',
      'compress-pdf',
    ],
  },

  'jpg-to-pdf-converter': {
    slug: 'jpg-to-pdf-converter',
    baseToolSlug: 'image-to-pdf',
    title: 'JPG to PDF Converter',
    metaTitle: 'JPG to PDF Converter Online Free — Combine JPG Photos into PDF | Eluntra',
    metaDescription:
      'Convert JPG and JPEG photos into a single clean PDF document online for free. Reorder images, fit pages cleanly, and export locally with no watermarks.',
    targetKeyword: 'jpg to pdf converter',
    keywords: [
      'jpg to pdf converter',
      'convert jpg to pdf',
      'jpeg to pdf online free',
      'combine jpg into one pdf',
      'photos to pdf',
    ],
    h1: 'JPG to PDF Converter',
    subtitle:
      'Convert JPG and JPEG photos, phone scans, and receipts into one clean, print-ready PDF file.',
    category: 'PDF Tools',
    howToSteps: [
      {
        title: 'Select your JPG images',
        description:
          'Drop one or dozens of JPG/JPEG photos from your phone, computer, or Google Drive.',
      },
      {
        title: 'Arrange page order',
        description:
          'Preview every thumbnail and place your JPGs in the exact sequence you want them to appear.',
      },
      {
        title: 'Export to PDF',
        description:
          'Click Convert to PDF to create a sharp, unified PDF ready for printing or emailing.',
      },
    ],
    benefits: [
      {
        title: 'Perfect for phone scans & homework',
        description:
          'Turn multiple camera photos of pages or receipts into one tidy PDF attachment.',
      },
      {
        title: 'Preserves crisp photo detail',
        description:
          'Maintains clean aspect ratios and balanced margins without distorting images.',
      },
      {
        title: 'Instant browser conversion',
        description:
          'No uploads, no waiting in server queues, and zero watermarks.',
      },
    ],
    faqs: [
      {
        question: 'Can I combine 10+ JPG photos into a single PDF?',
        answer:
          'Yes. Drop all of your JPG files at once and Eluntra builds a single multi-page PDF with one photo per page.',
      },
      {
        question: 'Can I mix PNG or WebP images with my JPGs?',
        answer:
          'Yes. You can include JPG, JPEG, PNG, and WebP images in the exact same PDF batch.',
      },
      {
        question: 'How do I make the resulting PDF smaller for email?',
        answer:
          'Drop the finished PDF into Eluntra Compress PDF (/compress-pdf) or shrink the photos first with Compress Image.',
      },
    ],
    relatedSlugs: [
      'image-to-pdf',
      'compress-pdf-under-1mb',
      'compress-image',
      'webp-to-jpg-converter',
    ],
  },

  'compress-video-for-whatsapp': {
    slug: 'compress-video-for-whatsapp',
    baseToolSlug: 'compress-video',
    title: 'Compress Video for WhatsApp',
    metaTitle: 'Compress Video for WhatsApp Free — Shrink Videos Under 16MB | Eluntra',
    metaDescription:
      'Compress large MP4 and MOV videos for WhatsApp without losing clarity. Shrink clips below WhatsApp video limits right in your browser for free.',
    targetKeyword: 'compress video for whatsapp',
    keywords: [
      'compress video for whatsapp',
      'reduce video size for whatsapp',
      'shrink video under 16mb',
      'whatsapp video compressor online',
      'send large video on whatsapp',
    ],
    h1: 'Compress Video for WhatsApp',
    subtitle:
      'Shrink heavy phone recordings and MP4 clips so they send fast and stay crisp in WhatsApp chats and statuses.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Add your video clip',
        description:
          'Select your MP4, MOV, or WebM video from your phone or computer.',
      },
      {
        title: 'Choose Recommended or Extreme',
        description:
          'Pick Recommended for short clips or Extreme for longer videos that need to fit under WhatsApp’s standard media limit.',
      },
      {
        title: 'Download and share on WhatsApp',
        description:
          'Click Compress Video, check the new file size, and send smoothly on WhatsApp without forced trimming.',
      },
    ],
    benefits: [
      {
        title: 'Avoids WhatsApp’s harsh auto-blur',
        description:
          'Pre-compressing cleanly gives you better visual quality than letting WhatsApp aggressively re-encode oversized files.',
      },
      {
        title: 'Faster uploads on mobile data',
        description:
          'Smaller videos send in seconds instead of stalling on cellular connections.',
      },
      {
        title: 'Private family & work clips',
        description:
          'Videos stay strictly on your device during compression—never uploaded to external servers.',
      },
    ],
    faqs: [
      {
        question: 'What is the WhatsApp video size limit?',
        answer:
          'Standard inline WhatsApp media videos are capped around 16 MB for instant playback (larger files must be sent as documents). Compressing under 16 MB ensures smooth inline playback.',
      },
      {
        question: 'Does this work for iPhone MOV videos?',
        answer:
          'Yes. Drop your iPhone .mov recording and Eluntra compresses it into a share-ready video file.',
      },
      {
        question: 'Can I also compress voice notes or audio for WhatsApp?',
        answer:
          'Yes. Use Eluntra Compress Audio for WhatsApp (/compress-audio-for-whatsapp) to shrink heavy audio files.',
      },
    ],
    relatedSlugs: [
      'compress-video',
      'compress-video-for-discord',
      'compress-audio-for-whatsapp',
      'mov-to-mp4',
    ],
  },

  'compress-video-for-discord': {
    slug: 'compress-video-for-discord',
    baseToolSlug: 'compress-video',
    title: 'Compress Video for Discord',
    metaTitle: 'Compress Video for Discord Free — Shrink Clips Under 10MB | Eluntra',
    metaDescription:
      'Compress gaming clips, screen captures, and MP4 videos under Discord’s 10MB free upload limit right in your browser. Fast, private, and watermark-free.',
    targetKeyword: 'compress video for discord',
    keywords: [
      'compress video for discord',
      'discord video compressor 10mb',
      'shrink clip for discord',
      'reduce video size under 10mb',
      'discord 8mb 10mb compressor',
    ],
    h1: 'Compress Video for Discord',
    subtitle:
      'Shrink gaming highlights, bug repros, and screen recordings below Discord’s 10 MB free upload cap—no Nitro required.',
    category: 'Video Tools',
    howToSteps: [
      {
        title: 'Drop your clip or recording',
        description:
          'Add your MP4, MOV, or WebM highlight or screen capture into the workspace.',
      },
      {
        title: 'Select Extreme or Recommended',
        description:
          'Pick Extreme for longer 1080p clips or Recommended for short highlights that need sharp motion.',
      },
      {
        title: 'Download and post in Discord',
        description:
          'Verify the compressed file sits under 10 MB and drop it straight into any Discord channel.',
      },
    ],
    benefits: [
      {
        title: 'Skip the “Your files are too powerful” error',
        description:
          'Hit Discord’s 10 MB non-Nitro upload limit without paying for upgrades or hosting external links.',
      },
      {
        title: 'Instant inline Discord embeds',
        description:
          'Outputs clean video streams that play inline across Discord desktop and mobile.',
      },
      {
        title: 'Zero cloud queue delays',
        description:
          'Compresses locally right in your browser so you can share highlights while the chat is still live.',
      },
    ],
    faqs: [
      {
        question: 'What is Discord’s current file size limit without Nitro?',
        answer:
          'Free Discord accounts can upload files up to 10 MB per message. Compressing clips below 10 MB lets them embed and play inline immediately.',
      },
      {
        question: 'Will my clip keep its game audio and voice chat?',
        answer:
          'Yes. Audio stays intact and synchronized with the video.',
      },
      {
        question: 'Should I turn a very short meme clip into a GIF instead?',
        answer:
          'If your clip is under 6 seconds and doesn’t need sound, Eluntra Video to GIF (/video-to-gif) creates an auto-looping GIF.',
      },
    ],
    relatedSlugs: [
      'compress-video',
      'compress-video-for-whatsapp',
      'video-to-gif',
      'mp4-converter',
    ],
  },

  'compress-audio-for-whatsapp': {
    slug: 'compress-audio-for-whatsapp',
    baseToolSlug: 'compress-audio',
    title: 'Compress Audio for WhatsApp',
    metaTitle: 'Compress Audio for WhatsApp Free — Shrink MP3 & WAV Voice Files | Eluntra',
    metaDescription:
      'Compress large MP3, WAV, and M4A audio recordings so they send quickly on WhatsApp. Private browser-side audio compression with clear speech presets.',
    targetKeyword: 'compress audio for whatsapp',
    keywords: [
      'compress audio for whatsapp',
      'reduce audio size for whatsapp',
      'shrink voice recording for whatsapp',
      'compress wav for whatsapp',
      'whatsapp audio compressor',
    ],
    h1: 'Compress Audio for WhatsApp',
    subtitle:
      'Shrink long voice recordings, podcasts, and uncompressed WAV clips so they send effortlessly over WhatsApp.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Add your audio recording',
        description:
          'Drop your MP3, WAV, M4A, or OGG file into the audio compressor.',
      },
      {
        title: 'Pick Extreme or Recommended',
        description:
          'Choose Extreme for long spoken meetings or Recommended for crisp music and voice clarity.',
      },
      {
        title: 'Download and share',
        description:
          'Click Compress Audio, preview playback, and send your lightweight track on WhatsApp immediately.',
      },
    ],
    benefits: [
      {
        title: 'Massive WAV & M4A reduction',
        description:
          'Turn 50 MB uncompressed recordings into compact, fast-sending files in seconds.',
      },
      {
        title: 'Voice-first clarity',
        description:
          'Keeps spoken words clear and easy to understand even at compact bitrates.',
      },
      {
        title: 'End-to-end local privacy',
        description:
          'Personal voice notes and business updates never leave your browser during compression.',
      },
    ],
    faqs: [
      {
        question: 'Why are my WAV or M4A recordings too big for WhatsApp?',
        answer:
          'Uncompressed WAV files consume roughly 10 MB per minute. Compressing them reduces file size by up to 80–90% while keeping voices clear.',
      },
      {
        question: 'Can I compress multiple audio tracks before sharing?',
        answer:
          'Yes. Drop multiple files into the workspace and compress them together in one batch.',
      },
      {
        question: 'Can I also clean up background noise before sending?',
        answer:
          'Yes. Run your recording through Remove Background Noise (/remove-background-noise-from-audio) first for crystal-clear speech.',
      },
    ],
    relatedSlugs: [
      'compress-audio',
      'remove-background-noise-from-audio',
      'compress-video-for-whatsapp',
      'mp3-converter',
    ],
  },

  'remove-background-noise-from-audio': {
    slug: 'remove-background-noise-from-audio',
    baseToolSlug: 'enhance-audio',
    title: 'Remove Background Noise from Audio',
    metaTitle: 'Remove Background Noise from Audio Free — Clean Voice Recordings | Eluntra',
    metaDescription:
      'Remove background hum, room rumble, and dead silence from MP3, WAV, and M4A voice recordings online for free. Private browser-side audio cleanup.',
    targetKeyword: 'remove background noise from audio',
    keywords: [
      'remove background noise from audio',
      'audio noise reducer online free',
      'clean voice recording',
      'remove hum from audio',
      'podcast audio cleaner',
    ],
    h1: 'Remove Background Noise from Audio',
    subtitle:
      'Clean up hum, fan rumble, and uneven volume in interviews, podcasts, and voiceovers directly in your browser.',
    category: 'Audio Tools',
    howToSteps: [
      {
        title: 'Upload your noisy recording',
        description:
          'Drop an MP3, WAV, M4A, OGG, or video recording with unwanted room noise or hum.',
      },
      {
        title: 'Enable noise & silence cleanup',
        description:
          'Keep background hum reduction, voice loudness normalization, and silence trimming enabled.',
      },
      {
        title: 'Export crisp, clean audio',
        description:
          'Click Clean & Trim Audio to filter locally and download your polished voice track.',
      },
    ],
    benefits: [
      {
        title: 'Studio-like speech focus',
        description:
          'Attenuates low-end AC hum and desk rumble while keeping vocal presence natural.',
      },
      {
        title: 'Automatic volume leveling',
        description:
          'Normalizes quiet mic recordings so listeners don’t have to crank up their speakers.',
      },
      {
        title: '100% browser-local privacy',
        description:
          'Sensitive interviews, client calls, and unreleased episodes stay privately on your device.',
      },
    ],
    faqs: [
      {
        question: 'Does this work on iPhone Voice Memos and Zoom recordings?',
        answer:
          'Yes. Drop M4A, MP3, WAV, or MP4 recordings from phones, laptops, or meeting apps directly into the cleaner.',
      },
      {
        question: 'Will noise removal make my voice sound robotic?',
        answer:
          'Eluntra uses clean high-pass filtering, gentle noise reduction, and balanced normalization to preserve natural vocal tone.',
      },
      {
        question: 'Can I transcribe the cleaned audio afterward?',
        answer:
          'Yes. Open Eluntra Audio to Transcript (/audio-to-text) to generate accurate transcripts and meeting summaries.',
      },
    ],
    relatedSlugs: [
      'enhance-audio',
      'audio-to-text',
      'compress-audio',
      'video-to-mp3',
    ],
  },

  'compress-image-under-100kb': {
    slug: 'compress-image-under-100kb',
    baseToolSlug: 'compress-image',
    title: 'Compress Image Under 100KB',
    metaTitle: 'Compress Image Under 100KB Online Free — JPG, PNG & WebP | Eluntra',
    metaDescription:
      'Shrink JPG, PNG, and WebP photos below 100KB online for passport portals, exam applications, avatars, and fast web pages. Free, private browser compression.',
    targetKeyword: 'compress image under 100kb',
    keywords: [
      'compress image under 100kb',
      'reduce photo size to 100kb',
      'jpg under 100kb online free',
      'compress passport photo under 100kb',
      'shrink image below 100kb',
    ],
    h1: 'Compress Image Under 100KB',
    subtitle:
      'Quickly shrink JPG, PNG, and WebP photos under 100 KB for government forms, exam portals, and ultra-fast web assets.',
    category: 'Image Tools',
    howToSteps: [
      {
        title: 'Upload your photo or scan',
        description:
          'Drop a JPG, PNG, or WebP portrait, signature scan, or product image into the workspace.',
      },
      {
        title: 'Select Extreme or Recommended',
        description:
          'Pick Extreme for strict 50 KB–100 KB form portals or Recommended for balanced clarity.',
      },
      {
        title: 'Check size & download',
        description:
          'Verify the exact KB count in the results panel and download your ready-to-upload image.',
      },
    ],
    benefits: [
      {
        title: 'Pass strict portal checks',
        description:
          'Ideal for passport photos, university admissions, civil service exams, and profile avatars.',
      },
      {
        title: 'Exact KB savings preview',
        description:
          'See before-and-after file size down to the kilobyte before uploading to your target portal.',
      },
      {
        title: 'Private ID & portrait handling',
        description:
          'Personal ID photos and signatures are compressed locally inside your browser.',
      },
    ],
    faqs: [
      {
        question: 'How do I make a 3 MB phone photo smaller than 100 KB?',
        answer:
          'Select the Extreme compression preset to aggressively optimize image quality and dimensions into a crisp sub-100 KB file.',
      },
      {
        question: 'Can I compress PNG screenshots under 100 KB?',
        answer:
          'Yes. You can compress PNGs directly, or convert heavy PNGs to JPG/WebP first with Convert Image for even smaller file sizes.',
      },
      {
        question: 'Is my passport photo stored on Eluntra servers?',
        answer:
          'No. Everything runs locally in your browser with zero server storage.',
      },
    ],
    relatedSlugs: [
      'compress-image',
      'webp-to-jpg-converter',
      'convert-image',
      'compress-pdf-under-1mb',
    ],
  },

  'webp-to-jpg-converter': {
    slug: 'webp-to-jpg-converter',
    baseToolSlug: 'convert-image',
    title: 'WebP to JPG Converter',
    metaTitle: 'WebP to JPG Converter Online Free — Convert WebP Images Instantly | Eluntra',
    metaDescription:
      'Convert WebP images to universally compatible JPG/JPEG files online in milliseconds. Batch support, crisp quality, and 100% private browser-side conversion.',
    targetKeyword: 'webp to jpg converter',
    keywords: [
      'webp to jpg converter',
      'convert webp to jpg',
      'webp to jpeg online free',
      'save webp as jpg',
      'batch webp to jpg',
    ],
    h1: 'WebP to JPG Converter',
    subtitle:
      'Turn modern WebP downloads into universally compatible JPG images for PowerPoint, Word, email, and legacy software.',
    category: 'Image Tools',
    howToSteps: [
      {
        title: 'Drop your WebP files',
        description:
          'Select one or multiple .webp images from your device or Google Drive.',
      },
      {
        title: 'Choose JPG as output format',
        description:
          'Select JPG/JPEG in the output format panel for universal compatibility across every app.',
      },
      {
        title: 'Convert and download',
        description:
          'Click Convert Images and save clean .jpg files locally in milliseconds.',
      },
    ],
    benefits: [
      {
        title: 'Works everywhere',
        description:
          'Open converted JPGs effortlessly in older Office versions, print shops, CMS portals, and photo editors.',
      },
      {
        title: 'Batch WebP conversion',
        description:
          'Convert dozens of downloaded WebP assets to JPG in one single click.',
      },
      {
        title: 'Instant zero-upload processing',
        description:
          'Runs natively in your browser with no waiting, no watermarks, and no sign-up.',
      },
    ],
    faqs: [
      {
        question: 'Why do some apps reject WebP images?',
        answer:
          'WebP is a modern web format that older desktop tools, email clients, and print portals sometimes fail to open. Converting to JPG fixes compatibility instantly.',
      },
      {
        question: 'What happens if my WebP image has a transparent background?',
        answer:
          'Because JPG does not support transparency, transparent areas are cleanly filled with white. If you need transparency, choose PNG as the output format instead.',
      },
      {
        question: 'Can I convert WebP images into a PDF document?',
        answer:
          'Yes. Drop your WebP files directly into Eluntra Image to PDF (/image-to-pdf) to build a PDF in one step.',
      },
    ],
    relatedSlugs: [
      'convert-image',
      'compress-image',
      'compress-image-under-100kb',
      'jpg-to-pdf-converter',
    ],
  },
};

export const SEO_PAGE_LIST: SeoPageEntry[] = Object.values(SEO_PAGES);

/**
 * All 26 slugs dynamically served by `Frontend/src/app/[tool]/page.tsx`
 * (16 core playground tools + 10 programmatic long-tail landing pages).
 */
export const PROGRAMMATIC_TOOL_SLUGS: string[] = SEO_PAGE_LIST.filter(
  (entry) => Boolean(entry.baseToolSlug) && !STUDIO_SLUGS.has(entry.slug),
).map((entry) => entry.slug);

export function getSeoPage(slug: string): SeoPageEntry | undefined {
  return SEO_PAGES[slug];
}

export function resolveBaseToolSlug(slug: string): PlaygroundToolSlug | undefined {
  const entry = SEO_PAGES[slug];
  if (entry?.baseToolSlug) {
    return entry.baseToolSlug;
  }
  if (PLAYGROUND_SLUGS.includes(slug as PlaygroundToolSlug)) {
    return slug as PlaygroundToolSlug;
  }
  return undefined;
}
