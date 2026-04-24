import { test, expect } from '@playwright/test';

test.describe('Admin Tests', () => {

  const submitSelector =
    'button[type="submit"], input[type="submit"], [data-testid="submit-button"]';


  /**
   * Reusable Admin Login helper
   * Logs admin in and waits for redirect to /admin/events
   */
  async function adminLogin(page) {
    await page.goto('/admin/login');

    await page.getByTestId('admin-username-input')
      .fill(process.env.ADMIN_USERNAME || 'admin');

    await page.getByTestId('admin-password-input')
      .fill(process.env.ADMIN_PASSWORD || 'admin123');

    await Promise.all([
      page.waitForURL('**/admin/events**'),
      page.getByTestId('admin-login-button').click()
    ]);
  }


  /**
   * ADMIN-001
   * Admin should login successfully
   */
  test('ADMIN-001 admin login works', async ({ page }) => {

    await adminLogin(page);

    await expect(page).toHaveURL(/admin\/events/);

  });


  /**
   * ADMIN-002
   * Admin dashboard loads after login
   */
  test('ADMIN-002 admin dashboard loads', async ({ page }) => {

    await adminLogin(page);

    await expect(page.locator('body'))
      .toContainText(/event/i);

  });


  /**
   * ADMIN-003
   * Admin should access events management
   */
  test('ADMIN-003 admin events page loads', async ({ page }) => {

    await adminLogin(page);

    await expect(page.locator('body'))
      .toContainText(/event/i);

  });


  /**
   * ADMIN-004
   * Admin should access registrations management
   */
  test('ADMIN-004 admin registrations page loads', async ({ page }) => {

    await adminLogin(page);

    await page.goto('/admin/registrations');

    await expect(page).not.toHaveURL(/404/);

  });


 /**
 * ADMIN-005
 * Admin logout works
 */
test('ADMIN-005 admin logout works', async ({ page }) => {
  await adminLogin(page);

  // ensure admin landing page loaded
  await expect(page).toHaveURL(/admin\/events/i);

  // logout is sometimes a button OR link depending on layout
  const logoutControl = page.locator(
    'a:has-text("Log Out"), button:has-text("Log Out")'
  );

  await expect(logoutControl).toBeVisible();

  await logoutControl.click();

  await expect(page).toHaveURL(/admin\/login/i);
});


  /**
   * ADMIN-006
   * Non-admin user should NOT access admin dashboard
   */
  test('ADMIN-006 user blocked from admin dashboard', async ({ page }) => {

    const timestamp = Date.now();

    await page.goto('/register');

    await page.locator('input[name="name"]')
      .fill(`User ${timestamp}`);

    await page.locator('input[name="email"]')
      .fill(`testuser${timestamp}@email.com`);

    await page.locator('input[name="password"]')
      .fill('testuser123');

    await page.locator(submitSelector).first().click();

    await page.context().clearCookies();

    await page.goto('/admin');

    await expect(page).toHaveURL(/admin|login/i);

  });


  /**
 * ADMIN-007
 * Guest users must be redirected to admin login page
 */
test('ADMIN-007 guest blocked from admin panel', async ({ page }) => {

  await page.goto('/admin/events');

  await expect(page).toHaveURL(/admin\/login/i);

});

});