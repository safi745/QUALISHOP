import { expect, test } from '@playwright/test';

test('store home page displays the product catalog controls', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await expect(page.getByPlaceholder('Search products...')).toBeVisible();
});
