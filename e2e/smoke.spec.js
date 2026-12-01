import { test, expect } from '@playwright/test';

test('loads the app', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Dice Tray/);
  await expect(page.getByRole('heading', { name: 'Dice Tray', level: 1 })).toBeVisible();
});
