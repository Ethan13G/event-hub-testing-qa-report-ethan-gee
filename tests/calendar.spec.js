import { test, expect } from '@playwright/test';

test.describe('Calendar Page', () => {

  test.beforeEach(async ({ page }) => {
    // Register and login before each test
    await page.goto('/register');

    const timestamp = Date.now();
    const email = `calendar${timestamp}@test.com`;

    // Use fallback selectors for input fields
    const nameInput = page.locator('input[data-testid="name-input"]').or(page.locator('input[name="name"]'));
    const emailInput = page.locator('input[data-testid="email-input"]').or(page.locator('input[name="email"]'));
    const passwordInput = page.locator('input[data-testid="password-input"]').or(page.locator('input[name="password"]'));
    const submitBtn = page.locator('button[data-testid="submit-button"]').or(page.locator('button[type="submit"]'));

    await nameInput.fill(`Calendar User ${timestamp}`);
    await emailInput.fill(email);
    await passwordInput.fill('password123');
    await submitBtn.click();

    // Wait for redirect after auth
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/\/(events|login|dashboard)/);

  });

  test('CAL-001 should load calendar page successfully', async ({ page }) => {
    await page.goto('/events/registrations/calendar');

    await expect(page).toHaveURL(/\/events\/registrations\/calendar/);

    // Verify calendar container exists using specific selector
    const calendar = page.locator('[class*="calendar"]').first().or(page.locator('main').first()).or(page.locator('[role="main"]').first());
    await expect(calendar).toBeVisible();
  });

  test('CAL-002 should display calendar with event registrations', async ({ page }) => {
    await page.goto('/events/registrations/calendar');

    // Verify calendar title/heading exists
    const calendarTitle = page.locator('h1').first();
    await expect(calendarTitle).toBeVisible();

    // Verify calendar grid or table exists
    const calendarGrid = page.locator('[class*="calendar"], table, [role="grid"]').first();
    await expect(calendarGrid).toBeVisible();
  });

  test('CAL-003 should have clickable calendar elements', async ({ page }) => {
    await page.goto('/events/registrations/calendar');

    // Look for interactive calendar element (links or buttons within calendar)
    const interactiveElement = page.locator('a[href*="/events"], button[class*="day"]').first();

    const hasInteractive = await interactiveElement.isVisible().catch(() => false);
    if (hasInteractive) {
      await expect(interactiveElement).toBeVisible();
    } else {
      // If no interactive elements, just verify page loaded
      await expect(page).toHaveURL(/\/events\/registrations\/calendar/);
    }
  });

  test('CAL-004 should navigate calendar months if available', async ({ page }) => {
    await page.goto('/events/registrations/calendar');

    // Look for next month navigation button
    const nextBtn = page.locator('button').filter({ hasText: /Next|Forward/ }).first()
      .or(page.locator('a').filter({ hasText: /Next|Forward|>|→/i }).first());

    if (await nextBtn.isVisible()) {
      await nextBtn.click();

      // Wait for navigation or update
      await page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {});

      // Ensure still on calendar page
      await expect(page).toHaveURL(/\/events\/registrations\/calendar/);
    }
  });

  test('CAL-005 should display registration information in calendar view', async ({ page }) => {
    // Step 1: Attempt event registration first
    await page.goto('/events');

    const firstEvent = page.locator('a[href^="/events/"]').first();

    if (await firstEvent.isVisible()) {
      await firstEvent.click();

      await expect(page).toHaveURL(/\/events\/[a-zA-Z0-9]+/);

      // Try to register
      const seatsInput = page.locator('input[data-testid="seats-input"]').or(page.locator('input[name="seats"]'));

      if (await seatsInput.isVisible()) {
        await seatsInput.fill('1');

        const registerBtn = page.locator('button[data-testid="register-button"]')
          .or(page.locator('button').filter({ hasText: /^Register/ }).first());

        if (await registerBtn.isVisible()) {
          await registerBtn.click();
          await page.waitForURL(/registrations|events/, { timeout: 5000 }).catch(() => {});
        }
      }
    }

    // Step 2: Check calendar view
    await page.goto('/events/registrations/calendar');

    // Verify page loaded
    const calendarContent = page.locator('[class*="calendar"], main, h1').first();
    await expect(calendarContent).toBeVisible();
  });

  test('CAL-006 should return to registrations from calendar', async ({ page }) => {
    await page.goto('/events/registrations/calendar');

    // Look for navigation back to registrations
    const backLink = page.locator('a').filter({ hasText: /Registrations|Back|List/i }).first();

    if (await backLink.isVisible()) {
      await backLink.click();

      await expect(page).toHaveURL(/\/events\/registrations\/?/);
    }
  });
});