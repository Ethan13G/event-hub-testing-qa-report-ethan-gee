# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: negative.spec.js >> Negative Tests >> NEG-003 should not register duplicate email
- Location: tests\negative.spec.js:124:7

# Error details

```
TimeoutError: locator.fill: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('input[name="name"], input[type="text"], input[placeholder*="name" i]').first()

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - link "Live Guide Event Hub" [ref=e5]:
        - /url: /
        - generic [ref=e6]: Live Guide
        - generic [ref=e7]: Event Hub
      - generic [ref=e8]:
        - link "Home" [ref=e9]:
          - /url: /
        - link "Events" [ref=e10]:
          - /url: /events
        - link "My Events" [ref=e11]:
          - /url: /events/registrations
        - link "My Calendar" [ref=e12]:
          - /url: /events/registrations/calendar
      - generic [ref=e13]:
        - generic [ref=e14]: First User 1777002440185
        - button "Log Out" [ref=e16] [cursor=pointer]
        - link "Admin Dashboard" [ref=e17] [cursor=pointer]:
          - /url: /admin/login
  - generic [ref=e20]:
    - generic [ref=e21]: My saved events
    - heading "Track and manage the events on your calendar." [level=1] [ref=e22]
    - paragraph [ref=e23]: Review the events you joined, update your seat count when plans change, and remove an event if you no longer need it on your calendar.
  - generic [ref=e25]:
    - generic [ref=e26]:
      - link "Browse More Events" [ref=e27] [cursor=pointer]:
        - /url: /events
      - link "Open My Calendar" [ref=e28] [cursor=pointer]:
        - /url: /events/registrations/calendar
    - generic [ref=e29]:
      - heading "Your calendar is still empty." [level=2] [ref=e30]
      - paragraph [ref=e31]: Visit the events page to open a listing and save your first event.
      - link "Browse Events" [ref=e33] [cursor=pointer]:
        - /url: /events
  - contentinfo [ref=e34]:
    - paragraph [ref=e36]: © SLC 2026
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const logoutIfLoggedIn = async (page) => {
  4   | 
  5   |   const logoutBtn = page.locator(
  6   |     'button:has-text("Log Out"), button:has-text("Logout"), [data-testid="logout-button"]'
  7   |   );
  8   | 
  9   |   if (await logoutBtn.first().isVisible().catch(() => false)) {
  10  |     await logoutBtn.first().click();
  11  |   }
  12  | 
  13  | };
  14  | 
  15  | test.describe('Negative Tests', () => {
  16  | 
  17  |   const submitSelector =
  18  |     'button[type="submit"], input[type="submit"], [data-testid="submit-button"]';
  19  | 
  20  |   /**
  21  |    * FIXED: safer input helper (no strict visible wait)
  22  |    */
  23  |   const fillInput = async (page, selectors, value) => {
> 24  |   await page.locator(selectors).first().fill(value);
      |                                         ^ TimeoutError: locator.fill: Timeout 10000ms exceeded.
  25  | };
  26  | 
  27  |   /**
  28  |    * NEG-001
  29  |    * Should reject login with invalid email
  30  |    */
  31  |   test('NEG-001 should not login with invalid email', async ({ page }) => {
  32  | 
  33  |     await page.goto('/login');
  34  | 
  35  |     await fillInput(page,
  36  |       'input[name="email"], input[type="email"], input[placeholder*="email" i]',
  37  |       'doesnotexist@test.com'
  38  |     );
  39  | 
  40  |     await fillInput(page,
  41  |       'input[name="password"], input[type="password"], input[placeholder*="password" i]',
  42  |       'password123'
  43  |     );
  44  | 
  45  |     await page.locator(submitSelector).first().click();
  46  | 
  47  |     await expect(page.locator('body'))
  48  |       .toContainText(/incorrect email address or password/i);
  49  |   });
  50  | 
  51  | 
  52  |   /**
  53  |  * NEG-002
  54  |  * Should reject login with wrong password
  55  |  */
  56  | test('NEG-002 should not login with wrong password', async ({ page }) => {
  57  | 
  58  |   const timestamp = Date.now();
  59  |   const email = `negative${timestamp}@test.com`;
  60  | 
  61  |   // Ensure clean session
  62  |   await logoutIfLoggedIn(page);
  63  | 
  64  |   // Register valid user first
  65  |   await page.goto('/register');
  66  | 
  67  |   await page.waitForLoadState('networkidle');
  68  | 
  69  |   await page.waitForSelector(
  70  |     'input[name="email"], input[type="email"], input[placeholder*="email" i]'
  71  |   );
  72  | 
  73  |   await fillInput(page,
  74  |     'input[name="name"], input[type="text"], input[placeholder*="name" i]',
  75  |     `Negative Test ${timestamp}`
  76  |   );
  77  | 
  78  |   await fillInput(page,
  79  |     'input[name="email"], input[type="email"], input[placeholder*="email" i]',
  80  |     email
  81  |   );
  82  | 
  83  |   await fillInput(page,
  84  |     'input[name="password"], input[type="password"], input[placeholder*="password" i]',
  85  |     'correctpassword'
  86  |   );
  87  | 
  88  |   await page.locator(submitSelector).first().click();
  89  | 
  90  |   // Wait for redirect after successful registration
  91  |   await page.waitForTimeout(1500);
  92  | 
  93  |   // 🔑 REQUIRED: logout because register auto-logs user in
  94  |   await logoutIfLoggedIn(page);
  95  | 
  96  |   // Now attempt login with WRONG password
  97  |   await page.goto('/login');
  98  | 
  99  |   await page.waitForSelector(
  100 |     'input[name="email"], input[type="email"], input[placeholder*="email" i]'
  101 |   );
  102 | 
  103 |   await fillInput(page,
  104 |     'input[name="email"], input[type="email"], input[placeholder*="email" i]',
  105 |     email
  106 |   );
  107 | 
  108 |   await fillInput(page,
  109 |     'input[name="password"], input[type="password"], input[placeholder*="password" i]',
  110 |     'wrongpassword'
  111 |   );
  112 | 
  113 |   await page.locator(submitSelector).first().click();
  114 | 
  115 |   await expect(page.locator('body'))
  116 |     .toContainText(/incorrect email address or password/i);
  117 | });
  118 | 
  119 | 
  120 |   /**
  121 |    * NEG-003
  122 |    * Should not allow duplicate email registration
  123 |    */
  124 |   test('NEG-003 should not register duplicate email', async ({ page }) => {
```