# Week 10 Answers

## Why create events through the API but book through the page?

The API fixture is a fast arrangement step for setup and isolation, while the UI is the behavior being tested in the booking journey. Doing every setup through the page would make tests slower and add unrelated form or navigation failures; doing every check through the API would miss browser, routing, and user-feedback bugs.

## What bug can only a Playwright test find?

A component test might pass even if the Vue router does not navigate to the login page after `/my-bookings` is opened by a logged-out user. The component tests have no real browser history or router guard integration, so they cannot verify that the URL, redirect parameter, and rendered page work together.

## Why is `expect(page).toHaveURL()` reliable?

`expect(page).toHaveURL()` is a web-first assertion that retries until the navigation state matches. Reading `page.url()` and immediately asserting it can observe the old URL before Vue Router or the browser finishes navigation.

## Why can a test pass alone but fail in the full suite?

It may depend on database state left by another test, or tests may collide on names or shared resources because files run concurrently. Run it alone, run only the suspected file or group, inspect the trace and network log, and add isolated fixtures or unique data to identify the cause.

## What does the mocked booking test prove, and what does it not prove?

It proves that the page sends the seats in the booking flow and displays the server's 409 message and re-enables the button. It does not prove that the real API rejects the booking, that its database transaction is correct, or that there are enough seats; those behaviors are covered by the real API and booking tests.
