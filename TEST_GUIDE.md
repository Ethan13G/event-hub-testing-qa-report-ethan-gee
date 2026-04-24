# Event Hub – Automated Testing Project (Playwright + Express + MongoDB)

## Overview

This project contains a complete **end‑to‑end automated testing suite** for the Event Hub web application using **Playwright**.

The Event Hub application is built with:

* Node.js
* Express.js
* EJS templates
* MongoDB Atlas
* express-session authentication

The Playwright test suite verifies core application functionality including authentication, navigation, event browsing, registration workflows, calendar display, admin features, and negative test scenarios.

This repository was created as part of a **software testing course assignment** to demonstrate professional QA workflow including:

* automated UI testing
* manual test case execution
* negative testing
* environment validation
* admin workflow verification

---

## Application Features Tested

The test suite validates the following functional areas:

### Authentication

* User registration
* Login with valid credentials
* Login failure handling
* Logout workflow
* Duplicate registration prevention
* Session persistence after refresh

### Events

* Events list page loads correctly
* Event details display correctly
* Navigation between event pages
* Dynamic event selection

### Event Registration

* Register for events
* Update seat counts
* Delete registrations
* Registration persistence verification

### Calendar Integration

* Monthly calendar view loads
* Agenda calendar view loads
* Registered events display correctly
* Calendar updates after registration changes

### Admin Dashboard

* Admin login authentication
* Create new events
* Edit existing events
* Delete events
* Verify public visibility of admin updates

### Navigation

* Homepage navigation links
* Events page navigation
* Login/register navigation
* Protected route redirection

### Negative Testing

* Invalid login attempts
* Duplicate registration attempts
* Unauthorized access to protected pages
* Invalid admin credentials
* Invalid event route handling

---

## Test Automation Technology

Testing framework used:

**Playwright Test Runner**

Key automation capabilities included:

* dynamic selector handling
* realistic user workflows
* session-aware testing
* timestamp-based unique user generation
* automatic screenshots on failure
* trace recording for debugging
* HTML report generation

---

## Project Structure

```
project-root
│
├── tests/
│   ├── auth.spec.js
│   ├── events.spec.js
│   ├── registration.spec.js
│   ├── calendar.spec.js
│   ├── admin.spec.js
│   └── negative.spec.js
│
├── playwright.config.js
├── package.json
└── TEST_GUIDE.md
```

Each test file focuses on one functional module of the application.

---

## Installation & Setup

### 1. Install Dependencies

```
npm install
npm install -D @playwright/test
```

### 2. Start the Application

Run the development server:

```
npm run dev
```

Application runs at:

```
http://localhost:3000
```

### 3. Run Automated Tests

Run all tests:

```
npm run test:e2e
```

Run tests in UI debugging mode:

```
npm run test:e2e:ui
```

Run tests in headed browser mode:

```
npx playwright test --headed
```

Run a single test file:

```
npx playwright test tests/auth.spec.js
```

Run a specific test case:

```
npx playwright test -g "should register a new user successfully"
```

---

## Test Execution Report

The Playwright configuration automatically generates an HTML report after execution.

To open the report:

```
npx playwright show-report
```

The report includes:

* pass/fail status
* execution timing
* failure screenshots
* trace debugging tools

---

## Test Environment

Tests were executed using:

```
Application URL: http://localhost:3000
Runtime: Node.js
Database: MongoDB Atlas
Framework: Express.js
Template Engine: EJS
Testing Tool: Playwright
Browser: Chromium (default Playwright engine)
```

All automated tests executed successfully.

Manual spreadsheet test cases were also completed to validate:

* environment configuration
* navigation
* calendar rendering
* admin workflows
* registration limits

---

## Admin Test Credentials

Default admin credentials used during testing:

```
Username: admin
Password: admin123
```

These may vary depending on local configuration.

---

## Automation Design Decisions

This project follows several professional QA automation practices:

* avoids hardcoded database IDs
* dynamically selects available events
* generates unique test users automatically
* isolates authentication sessions between tests
* validates both success and failure scenarios
* includes protected route verification

These practices improve test reliability and maintainability.

---

## Manual Test Case Coverage

In addition to automated Playwright testing, a manual test spreadsheet was completed covering:

* environment validation tests
* navigation verification
* authentication scenarios
* event workflows
* calendar functionality
* admin dashboard workflows
* negative test cases

This demonstrates hybrid QA coverage combining manual and automated strategies.

---

## How to Evaluate This Project 

To review the project:

1. Install dependencies
2. Run the development server
3. Execute Playwright tests
4. Open the generated HTML report

Together these demonstrate complete end‑to‑end validation of application functionality.

---

## Author

Ethan Gee
Course: Quality Assurance and Testing

This repository demonstrates practical experience with:

* end‑to‑end testing
* automated UI validation
* Playwright scripting
* Express application testing
* MongoDB-backed workflow testing
* structured QA documentation

---

## Summary

This project provides a complete automated and manual QA validation suite for the Event Hub application using industry-style testing practices and tooling.
