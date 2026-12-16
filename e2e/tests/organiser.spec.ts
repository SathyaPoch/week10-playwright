import { test, expect } from '@playwright/test';
import { STATE } from '../test-env';

test('D5: an organiser creates an event and a student books it', async ({ browser }) => {
  const organiserContext = await browser.newContext({ storageState: STATE.organiser });
  const studentContext = await browser.newContext({ storageState: STATE.student });
  try {
    const organiser = await organiserContext.newPage();
    await organiser.goto('/events/new');
    const title = `Two-seat event ${Date.now()}`;
    await organiser.getByLabel('Title').fill(title);
    await organiser.getByLabel('Starts at').fill(`${new Date().getFullYear() + 1}-03-15T18:00`);
    await organiser.getByLabel('Location').fill('Lab 5');
    await organiser.getByLabel('Capacity').fill('2');
    await organiser.getByRole('button', { name: 'Create event' }).click();
    await expect(organiser).toHaveURL(/\/events\/\d+$/);

    const student = await studentContext.newPage();
    await student.goto('/');
    await student.getByRole('link', { name: title }).click();
    await student.getByLabel('Seats').fill('2');
    await student.getByRole('button', { name: 'Book' }).click();
    await expect(student).toHaveURL('/my-bookings');

    await organiser.reload();
    await expect(organiser.getByText('This event is full.')).toBeVisible();
  } finally {
    await organiserContext.close();
    await studentContext.close();
  }
});
