import { expect, test } from '@playwright/test';
import { signUp } from './support';

test('a newcomer learns what GatePass is, explores the sample event and admits a guest from a second tab', async ({ page, context }) => {
  // Signed out: the front page explains the product, and the guide is one click away without an account.
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Let the right people in, exactly once.', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sign in to GatePass' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'How it works' }).click();
  await expect(page.getByRole('heading', { name: 'How GatePass works', level: 1 })).toBeVisible();

  await signUp(page, 'Sample Explorer');
  await page.getByRole('button', { name: 'Explore a sample event' }).click();
  await expect(page.getByRole('heading', { name: 'Sample: Harbour Lights Festival', level: 1 })).toBeVisible({ timeout: 20_000 });
  const walkthrough = page.getByRole('region', { name: 'Try the door scanner' });
  await expect(walkthrough).toBeVisible();
  await expect(page.getByRole('tabpanel')).toContainText('31 / 48');

  const references = walkthrough.getByRole('region', { name: 'Pass references to try' }).getByRole('row');
  const admitRow = references.filter({ hasText: 'Admit' }).first();
  const reference = (await admitRow.locator('code').textContent())!.trim();
  const guest = (await admitRow.getByRole('cell').nth(1).textContent())!.trim();

  // The single-use setup link opens the scanner in a new tab, enrolled at the main entrance.
  const [scanner] = await Promise.all([context.waitForEvent('page'), walkthrough.getByRole('link', { name: 'Open the door scanner' }).click()]);
  await expect(walkthrough).toContainText('The scanner is open in another tab');
  await expect(walkthrough.getByRole('link', { name: 'Open the door scanner' })).toHaveCount(0);

  await scanner.getByLabel('Pass link or code').fill(reference);
  await scanner.getByRole('button', { name: 'Check' }).click();
  await expect(scanner.getByRole('alertdialog')).toContainText(/admit/i);
  await expect(scanner.getByRole('alertdialog')).toContainText(guest);
  await scanner.getByRole('button', { name: 'Scan next' }).click();
  await scanner.getByLabel('Pass link or code').fill(reference);
  await scanner.getByRole('button', { name: 'Check' }).click();
  await expect(scanner.getByRole('alertdialog')).toContainText(/already used/i);

  // Back on the dashboard, the admission is counted (the dashboard refreshes every 5 seconds).
  await page.bringToFront();
  await expect(page.getByRole('tabpanel')).toContainText('32 / 48', { timeout: 15_000 });
});
