import { test, expect } from '@playwright/test';

test.describe('Authentication flow (AUTH-001 to AUTH-005)', () => {
  // Ensure each test starts completely unauthenticated
  test.use({
    storageState: undefined, // prevents session leakage between tests
  });

  test.beforeEach(async ({ context }) => {
    // Extra safety: clear cookies before each test
    await context.clearCookies();
  });

  // -------------------------------
  // AUTH-001
  // LOGIN PAGE LOAD TEST
  // -------------------------------
  test('AUTH-001 - login page loads correctly', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/login/);

    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  // -------------------------------
  // AUTH-002
  // INVALID LOGIN VALIDATION
  // -------------------------------
  test('AUTH-002 - shows validation error on invalid login', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    await page.getByTestId('email-input').fill('wrong@example.com');
    await page.getByTestId('password-input').fill('wrongpassword');

    await page.getByTestId('login-button').click();

    await expect(
      page.locator('text=Incorrect email address or password.')
    ).toBeVisible();
  });

  // -------------------------------
  // AUTH-003
  // SUCCESSFUL LOGIN + REDIRECT
  // -------------------------------
  test('AUTH-003 - redirects after successful login', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    await page.getByTestId('email-input').fill('testuser@email.com');
    await page.getByTestId('password-input').fill('testuser123');

    await Promise.all([
      page.waitForURL('**/events/registrations**'),
      page.getByTestId('login-button').click(),
    ]);

    await expect(page).toHaveURL(/\/events\/registrations/);
  });

  // -------------------------------
  // AUTH-004
  // REGISTER PAGE LOAD TEST
  // -------------------------------
  test('AUTH-004 - register page loads correctly', async ({ page }) => {
    await page.goto('/register', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/register/);

    await expect(page.getByRole('textbox', { name: /email/i })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /name/i })).toBeVisible();
  });

  // -------------------------------
  // AUTH-005
  // AUTH GUARD REDIRECT TEST
  // -------------------------------
  test('AUTH-005 - redirects logged-in user away from login page', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    await page.getByTestId('email-input').fill('testuser@email.com');
    await page.getByTestId('password-input').fill('testuser123');

    await Promise.all([
      page.waitForURL('**/events/registrations**'),
      page.getByTestId('login-button').click(),
    ]);

    await page.goto('/login');

    await expect(page).not.toHaveURL(/\/login/);
  });
});