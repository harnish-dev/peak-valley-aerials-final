import { test, expect, Locator } from '@playwright/test';

async function clickEl(locator: Locator) {
  await locator.evaluate((el) => (el as HTMLElement).click());
}

/** Select a Radix UI option by opening the dropdown and clicking the option */
async function selectOption(page: import('@playwright/test').Page, triggerLocator: Locator, optionText: string) {
  await clickEl(triggerLocator);
  const option = page.getByRole('option', { name: optionText });
  await expect(option).toBeVisible({ timeout: 5_000 });
  await clickEl(option);
  // Wait for dropdown to close
  await expect(option).not.toBeVisible({ timeout: 3_000 });
}

test.describe('Quote form on contact page', () => {
  test.beforeEach(async ({ page }) => {
    // Mock Supabase API to avoid real database calls
    await page.route('**/rest/v1/contact_submissions**', (route) => {
      if (route.request().method() === 'POST') {
        return route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify([{ id: 'test-id' }]),
        });
      }
      return route.continue();
    });

    // Mock Google Sheets webhook
    await page.route('**/macros/**', (route) =>
      route.fulfill({ status: 200, body: 'ok' }),
    );

    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#quote-form')).toBeVisible({ timeout: 15_000 });
  });

  test('form is visible with all fields', async ({ page }) => {
    await expect(page.locator('#fullName')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#phone')).toBeVisible();
    await expect(page.locator('#company')).toBeVisible();
    await expect(page.locator('#location')).toBeVisible();
    await expect(page.locator('#projectDetails')).toBeVisible();
    await expect(page.getByRole('button', { name: /Submit Request/i })).toBeVisible();
  });

  test('browser validation prevents empty submission', async ({ page }) => {
    // The fullName and email inputs have HTML required attribute
    const fullName = page.locator('#fullName');
    const isValid = await fullName.evaluate(
      (el) => (el as HTMLInputElement).checkValidity()
    );
    expect(isValid).toBe(false);
  });

  test('shows error for invalid name (only numbers)', async ({ page }) => {
    // Fill required fields - name with only numbers
    await page.locator('#fullName').fill('123');
    await page.locator('#email').fill('test@example.com');

    // Select a service
    const serviceTrigger = page.locator('#quote-form').getByRole('combobox').first();
    await selectOption(page, serviceTrigger, 'Aerial Photography & Videography');

    // Submit via JS (bypasses lovable-tagger interference)
    await page.locator('#quote-form').evaluate((el) =>
      (el as HTMLFormElement).requestSubmit()
    );

    await expect(page.getByText('Please enter a valid name')).toBeVisible({
      timeout: 5_000,
    });
  });

  test('shows error for disposable email domain', async ({ page }) => {
    await page.locator('#fullName').fill('Jane Smith');
    await page.locator('#email').fill('user@tempmail.com');

    const serviceTrigger = page.locator('#quote-form').getByRole('combobox').first();
    await selectOption(page, serviceTrigger, 'Aerial Photography & Videography');

    await page.locator('#quote-form').evaluate((el) =>
      (el as HTMLFormElement).requestSubmit()
    );

    await expect(page.getByText('Please use a valid email')).toBeVisible({
      timeout: 5_000,
    });
  });

  test('service dropdown shows all 9 options', async ({ page }) => {
    const serviceTrigger = page.locator('#quote-form').getByRole('combobox').first();
    await clickEl(serviceTrigger);

    const options = page.getByRole('option');
    await expect(options.first()).toBeVisible({ timeout: 5_000 });

    const count = await options.count();
    expect(count).toBe(9);
  });

  test('successful form submission shows thank you toast', async ({ page }) => {
    await page.locator('#fullName').fill('Jane Smith');
    await page.locator('#email').fill('jane@example.com');

    const serviceTrigger = page.locator('#quote-form').getByRole('combobox').first();
    await selectOption(page, serviceTrigger, 'Aerial Photography & Videography');

    await page.locator('#quote-form').evaluate((el) =>
      (el as HTMLFormElement).requestSubmit()
    );

    await expect(page.getByText('Thank you!').first()).toBeVisible({ timeout: 10_000 });

    // Form should be cleared
    await expect(page.locator('#fullName')).toHaveValue('');
    await expect(page.locator('#email')).toHaveValue('');
  });

  test('optional fields can be filled and submitted', async ({ page }) => {
    await page.locator('#fullName').fill('Jane Smith');
    await page.locator('#email').fill('jane@example.com');
    await page.locator('#phone').fill('5551234567');
    await page.locator('#company').fill('Acme Corp');
    await page.locator('#location').fill('Houston, TX');
    await page.locator('#projectDetails').fill('Need aerial photography for construction site.');

    const serviceTrigger = page.locator('#quote-form').getByRole('combobox').first();
    await selectOption(page, serviceTrigger, 'GIS Services');

    const budgetTrigger = page.locator('#quote-form').getByRole('combobox').nth(1);
    await selectOption(page, budgetTrigger, '$1,000 – $2,500');

    await page.locator('#quote-form').evaluate((el) =>
      (el as HTMLFormElement).requestSubmit()
    );

    await expect(page.getByText('Thank you!').first()).toBeVisible({ timeout: 10_000 });
  });
});
