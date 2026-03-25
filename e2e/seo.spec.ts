import { test, expect } from '@playwright/test';

test.describe('SEO meta tags', () => {
  test('homepage has title and meta description', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/.+/, { timeout: 10_000 });

    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute('content', /.+/);
  });

  test('blog page updates document title', async ({ page }) => {
    await page.goto('/blog', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/blog/i, { timeout: 10_000 });
  });

  test('service pages have meta descriptions', async ({ page }) => {
    const pages = [
      '/services/aerial-photography/',
      '/services/ground-photography/',
      '/services/photogrammetry/',
      '/services/gis-services/',
    ];

    for (const path of pages) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      // Wait for the page to render by checking meta tag
      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveAttribute('content', /.+/, { timeout: 15_000 });
    }
  });

  test('pages have Open Graph tags', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    // Wait for React to render meta tags
    await expect(page).toHaveTitle(/.+/, { timeout: 10_000 });

    const ogTitleCount = await page.locator('meta[property="og:title"]').count();
    const ogDescriptionCount = await page.locator('meta[property="og:description"]').count();
    expect(ogTitleCount + ogDescriptionCount).toBeGreaterThan(0);
  });
});
