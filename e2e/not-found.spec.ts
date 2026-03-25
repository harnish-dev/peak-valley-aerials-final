import { test, expect } from '@playwright/test';

test.describe('404 Not Found page', () => {
  test('displays 404 content for unknown route', async ({ page }) => {
    await page.goto('/this-page-does-not-exist', { waitUntil: 'domcontentloaded' });

    // Should show 404 indicator
    await expect(page.getByText('404').first()).toBeVisible({ timeout: 10_000 });
  });

  test('has a link back to homepage', async ({ page }) => {
    await page.goto('/this-page-does-not-exist', { waitUntil: 'domcontentloaded' });

    // Find a link that goes to homepage
    const homeLink = page.getByRole('link', { name: /home/i }).first();
    await expect(homeLink).toBeVisible({ timeout: 10_000 });

    await homeLink.click();
    await expect(page).toHaveURL('/');
  });
});
