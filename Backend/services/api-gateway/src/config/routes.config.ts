export interface UpstreamRoute {
  /** Public prefix matched against req.originalUrl / req.url */
  prefix: string;
  /** Target service name for diagnostics */
  serviceName: string;
  /** Target base URL (e.g. http://identity-service:4001) */
  targetUrl: string;
  /** Prefix to prepend after stripping `prefix` (e.g. '/auth') */
  rewritePrefix: string;
  /** Whether unauthenticated requests are allowed when REQUIRE_AUTH=true */
  allowPublic?: boolean;
}

export function getUpstreamRoutes(): UpstreamRoute[] {
  const identityUrl = process.env.IDENTITY_SERVICE_URL || 'http://identity-service:4001';
  const fileUrl = process.env.FILE_SERVICE_URL || 'http://file-service:4002';
  const jobUrl = process.env.JOB_SERVICE_URL || 'http://job-service:4003';
  const pdfUrl = process.env.PDF_SERVICE_URL || 'http://pdf-service:4004';
  const imageUrl = process.env.IMAGE_SERVICE_URL || 'http://image-service:4005';
  const videoUrl = process.env.VIDEO_SERVICE_URL || 'http://video-service:4006';
  const presentationUrl = process.env.PRESENTATION_SERVICE_URL || 'http://presentation-service:4007';
  const aiUrl = process.env.AI_GATEWAY_URL || 'http://ai-gateway:4008';

  return [
    {
      prefix: '/api/v1/auth',
      serviceName: 'identity-service',
      targetUrl: identityUrl,
      rewritePrefix: '/auth',
      allowPublic: true,
    },
    {
      prefix: '/api/v1/users',
      serviceName: 'identity-service',
      targetUrl: identityUrl,
      rewritePrefix: '/users',
    },
    {
      prefix: '/api/v1/files',
      serviceName: 'file-service',
      targetUrl: fileUrl,
      rewritePrefix: '/files',
    },
    {
      prefix: '/api/v1/jobs',
      serviceName: 'job-service',
      targetUrl: jobUrl,
      rewritePrefix: '/jobs',
    },
    {
      prefix: '/api/v1/pdf',
      serviceName: 'pdf-service',
      targetUrl: pdfUrl,
      rewritePrefix: '/pdf',
    },
    {
      prefix: '/api/v1/images',
      serviceName: 'image-service',
      targetUrl: imageUrl,
      rewritePrefix: '/images',
    },
    {
      prefix: '/api/v1/videos',
      serviceName: 'video-service',
      targetUrl: videoUrl,
      rewritePrefix: '/videos',
    },
    {
      prefix: '/api/v1/presentations',
      serviceName: 'presentation-service',
      targetUrl: presentationUrl,
      rewritePrefix: '/presentations',
    },
    {
      prefix: '/api/v1/templates',
      serviceName: 'presentation-service',
      targetUrl: presentationUrl,
      rewritePrefix: '/templates',
    },
    {
      prefix: '/api/v1/ai',
      serviceName: 'ai-gateway',
      targetUrl: aiUrl,
      rewritePrefix: '/ai',
      allowPublic: true,
    },
    {
      prefix: '/api/v1/chat',
      serviceName: 'ai-gateway',
      targetUrl: aiUrl,
      rewritePrefix: '/ai/chat',
      allowPublic: true,
    },
  ];
}
