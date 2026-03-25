import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

const publicPages = [
  '/',
  '/about',
  '/services',
  '/services/aerial-photography/',
  '/services/ground-photography/',
  '/services/photogrammetry/',
  '/services/gis-services/',
  '/services/ar-overlays/',
  '/services/lidar-virtual-tours/',
  '/projects',
  '/gallery',
  '/blog',
  '/contact',
  '/location/drone-photography-houston-tx/',
  '/location/drone-photography-dallas-tx/',
  '/location/drone-photography-austin-tx/',
  '/location/drone-photography-san-antonio-tx/',
  '/privacy-policy',
  '/terms-of-service',
  '/client-portal',
  '/admin/login',
];

test.describe('Public pages load correctly', () => {
  for (const path of publicPages) {
    test(`${path} loads and renders content`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      // Wait for at least one visible heading or form to confirm the page rendered
      const content = page.locator('main h1, main h2, section h1, section h2, #quote-form, form, [class*="card"], button');
      await expect(content.first()).toBeAttached({ timeout: 15_000 });
    });
  }
});
