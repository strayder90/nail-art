import { expect, test } from '@playwright/test';

test('a visitor sees the studio name and that the site is coming soon', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Nail Art Studio');
  await expect(page.getByRole('heading', { level: 1, name: 'Nail Art Studio' })).toBeInViewport();
  await expect(page.getByText('Our website is coming soon.')).toBeInViewport();
});
