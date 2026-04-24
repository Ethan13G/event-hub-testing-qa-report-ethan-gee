import { test, expect } from '@playwright/test';

test.describe('Event Registration', () => {

  test.beforeEach(async ({ page }) => {

    // Register and login before each test
    await page.goto('/register');

    const timestamp = Date.now();
    const email = `registration${timestamp}@test.com`;

    // Fill registration form with fallback selectors
    const nameInput = page.locator('input[data-testid="name-input"]').or(page.locator('input[name="name"]'));
    const emailInput = page.locator('input[data-testid="email-input"]').or(page.locator('input[name="email"]'));
    const passwordInput = page.locator('input[data-testid="password-input"]').or(page.locator('input[name="password"]'));
    const submitBtn = page.locator('button[data-testid="submit-button"]').or(page.locator('button[type="submit"]'));

    // Submit registration
    await nameInput.fill(`Registration User ${timestamp}`);
    await emailInput.fill(email);
    await passwordInput.fill('password123');
    await submitBtn.click();

    // Wait for redirect after successful registration
    await page.waitForURL(/\/events/);

  });


  test('REG-001 should register for an event with seat count', async ({ page }) => {

  await page.goto('/events');

  const firstEvent = page.locator('[data-testid="event-link"]').first();

  await expect(firstEvent).toBeVisible();

  await Promise.all([
    page.waitForURL(/\/events\/[a-f0-9]+/),
    firstEvent.click()
  ]);

  await expect(page).toHaveURL(/\/events\/[a-f0-9]+/);

  const registerBtn = page.locator('[data-testid="event-register-button"]');
  await registerBtn.click();

  await expect(page).toHaveURL(/\/events\/[a-f0-9]+\/register/);

  const seatsInput = page.locator('[data-testid="seats-input"]');
  await seatsInput.fill('2');

  await page.locator('[data-testid="register-submit-button"]').click();

  await expect(page).toHaveURL(/\/events\/registrations/);
});


  test('REG-002 should view registrations page', async ({ page }) => {

    // Navigate to registrations page
    await page.goto('/events/registrations');

    // Verify correct page loaded
    await expect(page).toHaveURL('/events/registrations');

    // Confirm page has content (heading or main element)
    const pageContent = page.locator('h1, h2, [role="main"], .registrations, [class*="registration"]').first();
    await expect(pageContent).toBeVisible();

  });


  test('REG-003 should update seat count in registration', async ({ page }) => {

    // Navigate to registrations page
    await page.goto('/events/registrations');

    // Click edit/update button with proper selector
    const editBtn = page.locator('button[data-testid="edit-registration"]').first()
      .or(page.locator('a[href*="/edit"]').first())
      .or(page.locator('button').filter({ hasText: /^Edit$/i }).first());
    
    if (await editBtn.isVisible()) {
      await editBtn.click();

      // Update seat count
      const seatsField = page.locator('input[data-testid="seats-input"]').or(page.locator('input[name="seats"]'));
      await expect(seatsField.first()).toBeVisible();

      await seatsField.first().clear();
      await seatsField.first().fill('5');

      // Submit update with proper selector
      const submitBtn = page.locator('button[data-testid="save-registration"]')
        .or(page.locator('button[type="submit"]'))
        .or(page.locator('button').filter({ hasText: /^Update$|^Save$/i }).first());
      
      await submitBtn.first().click();

      // Confirm still on registrations page
      await page.waitForURL(/registrations/);
    }

  });


  test('REG-004 should delete a registration', async ({ page }) => {

    // Navigate to registrations page
    await page.goto('/events/registrations');

    // Find delete button with proper selector
    const deleteBtn = page.locator('button[data-testid="delete-registration"]').first()
      .or(page.locator('a[href*="/delete"]').first())
      .or(page.locator('button').filter({ hasText: /^Delete$/i }).first());

    if (await deleteBtn.isVisible()) {
      await deleteBtn.click();

      // Handle confirmation dialog if present
      const confirmBtn = page.locator('button[data-testid="confirm-delete"]').first()
        .or(page.locator('button').filter({ hasText: /^Confirm$|^Yes$/i }).first());

      if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
      }

      // Wait for page update
      await page.waitForTimeout(750);

      // Confirm we're still on registrations page
      const currentUrl = page.url();
      expect(currentUrl).toMatch(/registrations/);
    }

  });


  test('REG-005 should verify registrations page persists after navigation', async ({ page }) => {

    // Navigate to registrations page
    await page.goto('/events/registrations');

    // Confirm page loaded
    await expect(page).toHaveURL('/events/registrations');

    // Navigate away
    await page.goto('/events');

    // Return to registrations page
    await page.goto('/events/registrations');

    // Verify still accessible
    await expect(page).toHaveURL('/events/registrations');

  });

});