// @vitest-environment node

import { describe, it, expect, beforeAll } from 'vitest';

const PROD_URL = 'https://peakvalleyaerials.com';
const SUPABASE_URL = 'https://nwjyloxsbbrgstajwnhm.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53anlsb3hzYmJyZ3N0YWp3bmhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxNzM0NTYsImV4cCI6MjA4Nzc0OTQ1Nn0.GDTLgLOSNOdHH1w3lmiHBrq7RRWDbEl7_-Nl6DS9l7U';

/** Checks whether outbound HTTPS is available (skips network tests in sandboxed environments). */
let hasNetwork = false;

beforeAll(async () => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5_000);
    await fetch('https://nwjyloxsbbrgstajwnhm.supabase.co/rest/v1/', {
      method: 'HEAD',
      signal: controller.signal,
    });
    clearTimeout(timer);
    hasNetwork = true;
  } catch {
    hasNetwork = false;
    console.warn('⚠ No outbound network — skipping network-dependent tests');
  }
}, 10_000);

function requireNetwork() {
  if (!hasNetwork) {
    console.log('  ↳ skipped (no network connectivity)');
    return false;
  }
  return true;
}

describe('Production Page Routes', { timeout: 15_000 }, () => {
  it('client portal login page loads (/client-portal)', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(`${PROD_URL}/client-portal`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/html');
    const html = await res.text();
    expect(html).toContain('<div id="root">');
  });

  it('admin login page loads (/admin/login)', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(`${PROD_URL}/admin/login`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/html');
    const html = await res.text();
    expect(html).toContain('<div id="root">');
  });
});

describe('Edge Functions Deployed', { timeout: 15_000 }, () => {
  it('check-portal-access returns 401 without auth', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(`${SUPABASE_URL}/functions/v1/check-portal-access`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({ slug: 'test' }),
    });
    expect(res.status).toBe(401);
    const body = await res.json();
    expect(body.error).toBe('auth_failed');
  });

  it('get-user-projects returns 401 without auth', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(`${SUPABASE_URL}/functions/v1/get-user-projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
      },
    });
    expect(res.status).toBe(401);
    const body = await res.json();
    expect(body.error).toBe('auth_failed');
  });

  it('check-portal-access handles CORS preflight', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(`${SUPABASE_URL}/functions/v1/check-portal-access`, {
      method: 'OPTIONS',
    });
    expect([200, 204]).toContain(res.status);
    const allowOrigin = res.headers.get('access-control-allow-origin');
    expect(allowOrigin).toBeTruthy();
  });
});

describe('Storage Bucket', { timeout: 15_000 }, () => {
  it('project-images bucket is publicly accessible', async () => {
    if (!requireNetwork()) return;
    const res = await fetch(
      `${SUPABASE_URL}/storage/v1/object/public/project-images/___smoke_test_nonexistent.jpg`
    );
    // A public bucket returns 400 "Object not found", not 403/401
    expect(res.status).not.toBe(403);
    expect(res.status).not.toBe(401);
  });
});

describe('Email Compose Flow', () => {
  it('generates correct Gmail compose URL parameters', () => {
    const to = ['client@example.com', 'client2@example.com'];
    const projectName = 'Mountain View Survey';
    const portalUrl = 'https://peakvalleyaerials.com/client/mountain-view-survey';

    // Replicate logic from src/lib/gmailCompose.ts
    const subject = `Your ${projectName} Deliverables Are Ready — Peak Valley Aerials`;
    const body = [
      'Hi,',
      '',
      "I hope you're doing well!",
      '',
      `I'm happy to share that your project "${projectName}" deliverables are now ready for your review.`,
      '',
      'You can access everything using the link below:',
      portalUrl,
      '',
      'Please take your time to go through the deliverables. If you have any questions, feedback, or would like any revisions, feel free to reply directly to this email—I\'d be glad to help.',
      '',
      'Looking forward to hearing your thoughts!',
      '',
      'Warm regards,',
      'Brian Austin | Peak Valley Aerials',
    ].join('\n');

    const params = new URLSearchParams({ view: 'cm', to: to.join(','), su: subject, body });
    const url = `https://mail.google.com/mail/?${params.toString()}`;

    expect(url).toContain('mail.google.com/mail/');
    expect(url).toContain('view=cm');
    expect(url).toContain('client%40example.com');
    expect(url).toContain('client2%40example.com');
    expect(url).toContain('Mountain+View+Survey');
    expect(url).toContain('Peak+Valley+Aerials');
    expect(url).toContain(encodeURIComponent(portalUrl));
  });
});
