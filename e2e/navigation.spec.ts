import { test, expect, Locator } from '@playwright/test';

/**
 * Click a React Router link. In dev mode, the lovable-tagger plugin can
 * intercept native pointer events, so we fall back to a JS click.
 */
async function clickLink(locator: Locator) {
  await locator.evaluate((el) => (el as HTMLElement).click());
}

test.describe('Desktop navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });
  });

  test('nav links navigate to correct pages', async ({ page }) => {
    const links = [
      { label: 'About Us', url: '/about' },
      { label: 'Portfolio', url: '/projects' },
      { label: 'Gallery', url: '/gallery' },
      { label: 'Contact', url: '/contact' },
    ];

    for (const { label, url } of links) {
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

      const navLink = page.locator(`nav a[href="${url}"]`).first();
      await clickLink(navLink);
      await expect(page).toHaveURL(url, { timeout: 10_000 });
    }
  });

  test('logo navigates to homepage', async ({ page }) => {
    await page.goto('/about', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });
    await clickLink(page.locator('nav a[href="/"]').first());
    await expect(page).toHaveURL('/', { timeout: 10_000 });
  });

  test('services dropdown contains all service links', async ({ page }) => {
    // Verify the service links exist in the nav (they're in a hover dropdown)
    const serviceLinks = [
      { name: 'Aerial Photography & Videography', href: '/services/aerial-photography/' },
      { name: 'Ground Photography & Videography', href: '/services/ground-photography/' },
      { name: 'Photogrammetry & 2D/3D Mapping', href: '/services/photogrammetry/' },
      { name: 'GIS Services', href: '/services/gis-services/' },
      { name: 'Augmented Reality Overlays', href: '/services/ar-overlays/' },
    ];

    for (const { href } of serviceLinks) {
      const link = page.locator(`nav a[href="${href}"]`);
      await expect(link).toBeAttached();
    }
  });

  test('service link navigates correctly', async ({ page }) => {
    const link = page.locator('nav a[href="/services/aerial-photography/"]');
    await clickLink(link);
    await expect(page).toHaveURL('/services/aerial-photography/', { timeout: 10_000 });
  });

  test('Get Quote button is visible in nav', async ({ page }) => {
    const getQuoteBtn = page.locator('nav').getByRole('button', { name: 'Get Quote' });
    await expect(getQuoteBtn).toBeVisible();
  });

  test('Client Portal link exists in nav', async ({ page }) => {
    const portalLink = page.locator('nav a[href="/client-portal"]');
    await expect(portalLink.first()).toBeAttached();
  });
});

test.describe('Footer navigation', () => {
  test('footer contains quick links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer');
    await expect(footer).toBeVisible({ timeout: 15_000 });

    const quickLinks = ['Home', 'About Us', 'Services', 'Portfolio', 'Gallery', 'Blog', 'Contact'];
    for (const name of quickLinks) {
      await expect(footer.getByRole('link', { name }).first()).toBeVisible();
    }
  });

  test('footer contains legal links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer');
    await expect(footer).toBeVisible({ timeout: 15_000 });

    await expect(footer.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
  });

  test('footer privacy policy link navigates correctly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer');
    await expect(footer).toBeVisible({ timeout: 15_000 });
    await clickLink(footer.getByRole('link', { name: 'Privacy Policy' }));
    await expect(page).toHaveURL('/privacy-policy', { timeout: 10_000 });
  });

  test('footer contains contact info', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer');
    await expect(footer).toBeVisible({ timeout: 15_000 });

    await expect(footer.getByText('(281) 961-6324')).toBeVisible();
    await expect(footer.getByText('info@peakvalleyaerials.com')).toBeVisible();
    await expect(footer.getByText('Houston, Texas')).toBeVisible();
  });
});
