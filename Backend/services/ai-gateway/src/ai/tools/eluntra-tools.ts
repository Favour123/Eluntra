export interface GeminiFunctionTool {
  type: 'function';
  name: string;
  description: string;
  parameters: {
    type: 'object';
    properties: Record<string, Record<string, unknown>>;
    required?: string[];
  };
}

export const ELUNTRA_SYSTEM_INSTRUCTION = `You are Eluntra AI, the unified intelligent assistant for the Eluntra AI Productivity & Creative Suite.

Your job is to help users accomplish document, image, video, presentation, and writing workflows through natural conversation.
You have direct function-calling tools connected to Eluntra's backend microservices:
- PDF Service: compress_pdf, merge_pdf, split_pdf, images_to_pdf
- Image Service: compress_image, convert_image, resize_image
- Video Service: compress_video, trim_video, video_to_gif, extract_audio
- Presentation Service: generate_presentation, convert_docx_to_pptx
- Job Orchestration Service: check_job_status

Rules:
1. Distinguish between deterministic file operations (compress, merge, split, resize, convert, trim, extract audio, video to GIF) and AI creative/writing tasks (generating outlines, drafting reports, summarizing documents, answering questions).
2. Whenever the user asks to perform a platform file or media operation, invoke the appropriate tool immediately—even if they only gave a filename or attached file metadata, pass the best available fileId/fileName and options.
3. If a tool returns status "offline_fallback", do NOT panic or report a crash. Clearly explain that the backend worker is currently unavailable in this environment, confirm the exact parameters prepared for them, and guide them to click the attached action card to open the instant in-browser Eluntra playground tool.
4. If a tool returns status "queued" or "completed" with a jobId, clearly report the job ID, the service handling it, and what the user can do next (including checking job status).
5. Keep responses concise, structured, and helpful.`;

export const ELUNTRA_TOOLS: GeminiFunctionTool[] = [
  // PDF Service Tools
  {
    type: 'function',
    name: 'compress_pdf',
    description: 'Compress a PDF file to reduce its file size (e.g. below 2MB) via the Eluntra PDF Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Uploaded file ID or reference identifier.' },
        fileName: { type: 'string', description: 'Original PDF filename.' },
        level: {
          type: 'string',
          enum: ['extreme', 'recommended', 'less'],
          description: 'Compression preset level (default: recommended).',
        },
        targetSizeMb: {
          type: 'number',
          description: 'Optional target maximum file size in megabytes.',
        },
      },
      required: ['fileName'],
    },
  },
  {
    type: 'function',
    name: 'merge_pdf',
    description: 'Merge two or more PDF documents into a single PDF file via the Eluntra PDF Service.',
    parameters: {
      type: 'object',
      properties: {
        fileIds: {
          type: 'array',
          items: { type: 'string' },
          description: 'Ordered list of file IDs or filenames to merge.',
        },
        outputFileName: {
          type: 'string',
          description: 'Desired output filename (e.g. merged.pdf).',
        },
      },
      required: ['fileIds'],
    },
  },
  {
    type: 'function',
    name: 'split_pdf',
    description: 'Split a PDF document by page ranges or extract specific pages via the Eluntra PDF Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Uploaded PDF file ID.' },
        fileName: { type: 'string', description: 'Original PDF filename.' },
        pageRanges: {
          type: 'string',
          description: 'Page ranges to split or extract, e.g. "1-3, 5, 7-10".',
        },
      },
      required: ['pageRanges'],
    },
  },
  {
    type: 'function',
    name: 'images_to_pdf',
    description: 'Convert one or more images (JPG, PNG, WebP) into a single PDF document via the Eluntra PDF Service.',
    parameters: {
      type: 'object',
      properties: {
        fileIds: {
          type: 'array',
          items: { type: 'string' },
          description: 'Ordered list of image file IDs or filenames.',
        },
        pageSize: {
          type: 'string',
          enum: ['A4', 'Letter', 'Fit'],
          description: 'Output PDF page size.',
        },
        orientation: {
          type: 'string',
          enum: ['portrait', 'landscape'],
          description: 'Page orientation.',
        },
      },
      required: ['fileIds'],
    },
  },

  // Image Service Tools
  {
    type: 'function',
    name: 'compress_image',
    description: 'Compress an image (JPG, PNG, WebP) to reduce file size via the Eluntra Image Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Image file ID.' },
        fileName: { type: 'string', description: 'Image filename.' },
        quality: {
          type: 'number',
          description: 'Target quality from 1 to 100 (default: 80).',
        },
      },
      required: ['fileName'],
    },
  },
  {
    type: 'function',
    name: 'convert_image',
    description: 'Convert an image to another format (jpg, png, webp, avif) via the Eluntra Image Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Image file ID.' },
        fileName: { type: 'string', description: 'Image filename.' },
        targetFormat: {
          type: 'string',
          enum: ['jpg', 'jpeg', 'png', 'webp', 'avif'],
          description: 'Target output image format.',
        },
        quality: {
          type: 'number',
          description: 'Optional output quality from 1 to 100.',
        },
      },
      required: ['targetFormat'],
    },
  },
  {
    type: 'function',
    name: 'resize_image',
    description: 'Resize an image to specific pixel dimensions via the Eluntra Image Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Image file ID.' },
        fileName: { type: 'string', description: 'Image filename.' },
        width: { type: 'number', description: 'Target width in pixels.' },
        height: { type: 'number', description: 'Target height in pixels.' },
        fit: {
          type: 'string',
          enum: ['cover', 'contain', 'fill', 'inside'],
          description: 'Resize fit strategy.',
        },
      },
      required: ['width'],
    },
  },

  // Video Service Tools
  {
    type: 'function',
    name: 'compress_video',
    description: 'Compress a video file using FFmpeg presets via the Eluntra Video Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Video file ID.' },
        fileName: { type: 'string', description: 'Video filename.' },
        preset: {
          type: 'string',
          enum: ['extreme', 'recommended', 'less'],
          description: 'FFmpeg compression preset (default: recommended).',
        },
        targetResolution: {
          type: 'string',
          enum: ['1080p', '720p', '480p', 'original'],
          description: 'Optional output resolution.',
        },
      },
      required: ['fileName'],
    },
  },
  {
    type: 'function',
    name: 'trim_video',
    description: 'Trim a video clip between a start time and end time via the Eluntra Video Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Video file ID.' },
        fileName: { type: 'string', description: 'Video filename.' },
        startTime: { type: 'string', description: 'Start timestamp, e.g. "00:00:05" or "5".' },
        endTime: { type: 'string', description: 'End timestamp, e.g. "00:00:25" or "25".' },
      },
      required: ['startTime', 'endTime'],
    },
  },
  {
    type: 'function',
    name: 'video_to_gif',
    description: 'Convert a video or clip segment into an animated GIF via the Eluntra Video Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Video file ID.' },
        fileName: { type: 'string', description: 'Video filename.' },
        fps: { type: 'number', description: 'Frames per second (default: 12).' },
        width: { type: 'number', description: 'Output GIF width in pixels (default: 480).' },
        startTime: { type: 'string', description: 'Optional start timestamp.' },
        durationSeconds: { type: 'number', description: 'Optional clip duration in seconds.' },
      },
      required: ['fileName'],
    },
  },
  {
    type: 'function',
    name: 'extract_audio',
    description: 'Extract the audio track from a video file (MP3, WAV, AAC) via the Eluntra Video Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Video file ID.' },
        fileName: { type: 'string', description: 'Video filename.' },
        format: {
          type: 'string',
          enum: ['mp3', 'wav', 'aac'],
          description: 'Target audio format (default: mp3).',
        },
      },
      required: ['fileName'],
    },
  },

  // Presentation Service Tools
  {
    type: 'function',
    name: 'generate_presentation',
    description: 'Generate an editable PowerPoint (PPTX) presentation from a topic or outline via the Eluntra Presentation Service.',
    parameters: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Presentation title or topic.' },
        slideCount: { type: 'number', description: 'Desired number of slides (default: 10).' },
        audience: { type: 'string', description: 'Target audience (e.g. Executive Board, Investors, Team).' },
        templateId: { type: 'string', description: 'Optional saved corporate PowerPoint template ID.' },
        instructions: { type: 'string', description: 'Additional content or branding instructions.' },
      },
      required: ['title'],
    },
  },
  {
    type: 'function',
    name: 'convert_docx_to_pptx',
    description: 'Convert a Word (.docx) document into an editable PowerPoint (.pptx) presentation via the Eluntra Presentation Service.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Uploaded DOCX file ID.' },
        fileName: { type: 'string', description: 'Original DOCX filename.' },
        slideCount: { type: 'number', description: 'Target number of slides.' },
        templateId: { type: 'string', description: 'Optional corporate PPTX template ID.' },
      },
      required: ['fileName'],
    },
  },

  // Job Service Tool
  {
    type: 'function',
    name: 'check_job_status',
    description: 'Check the current processing status and progress of an asynchronous Eluntra job by jobId.',
    parameters: {
      type: 'object',
      properties: {
        jobId: { type: 'string', description: 'The job UUID returned by a previous processing operation.' },
      },
      required: ['jobId'],
    },
  },
];
