import { test, expect, Locator } from '@playwright/test';

async function clickEl(locator: Locator) {
  await locator.evaluate((el) => (el as HTMLElement).click());
}

test.describe('Mobile responsive', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('mobile menu opens and shows nav links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

    // Open hamburger menu via JS click (lovable-tagger intercepts native clicks)
    const menuButton = page.locator('nav button.lg\\:hidden');
    await clickEl(menuButton);

    // Mobile menu panel should appear (class animate-fade-in)
    const menu = page.locator('nav .animate-fade-in');
    await expect(menu).toBeVisible({ timeout: 5_000 });

    // Check nav links in the mobile menu
    await expect(menu.getByText('About Us')).toBeVisible();
    await expect(menu.getByText('Portfolio')).toBeVisible();
    await expect(menu.getByText('Contact')).toBeVisible();
  });

  test('mobile menu link navigates and closes menu', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

    await clickEl(page.locator('nav button.lg\\:hidden'));
    const menu = page.locator('nav .animate-fade-in');
    await expect(menu).toBeVisible({ timeout: 5_000 });

    // Click About Us via JS
    await clickEl(menu.getByRole('link', { name: 'About Us' }));
    await expect(page).toHaveURL('/about', { timeout: 10_000 });

    // Mobile menu should be closed after navigation
    await expect(menu).not.toBeVisible({ timeout: 5_000 });
  });

  test('mobile menu shows service sub-links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

    await clickEl(page.locator('nav button.lg\\:hidden'));
    const menu = page.locator('nav .animate-fade-in');
    await expect(menu).toBeVisible({ timeout: 5_000 });

    await expect(menu.getByText('Aerial Photography & Videography')).toBeVisible();
  });

  test('contact form renders on mobile', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });

    const form = page.locator('#quote-form');
    await expect(form).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('#fullName')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
  });

  test('no horizontal overflow on key pages', async ({ page }) => {
    const pages = ['/', '/about', '/services', '/contact'];

    for (const path of pages) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = await page.evaluate(() => window.innerWidth);

      // Allow small overflow from animations/carousels (<50px)
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 50);
    }
  });

  test('Client Portal link visible in mobile menu', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15_000 });

    await clickEl(page.locator('nav button.lg\\:hidden'));
    const menu = page.locator('nav .animate-fade-in');
    await expect(menu).toBeVisible({ timeout: 5_000 });

    await expect(menu.getByRole('link', { name: 'Client Portal' })).toBeVisible();
  });
});
