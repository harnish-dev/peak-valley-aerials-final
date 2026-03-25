const TRUSTED_DOMAINS = [
  'www.youtube.com',
  'youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
  'vimeo.com',
  'my.matterport.com',
  'kuula.co',
  'momento360.com',
  'www.google.com', // Google Street View embeds
  'app.wpvr.dev',
  'pano.wpvr.dev',
  'wpvr.dev',
];

export function isSafeEmbedUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;

  const lower = url.trim().toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('blob:') ||
    lower.startsWith('file:')
  ) {
    return false;
  }

  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:') return false;
    return TRUSTED_DOMAINS.includes(parsed.hostname);
  } catch {
    return false;
  }
}
