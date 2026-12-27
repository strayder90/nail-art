import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the home page leads to all works, and each one opens large', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Pogledajte još radova' }).click();
  await expect(page).toHaveURL('/galerija/');

  const second = page.getByRole('link', { name: 'Uvećaj: Beli frenč sa svetlucavim šljokicama' });
  await second.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveCSS('opacity', '1');
  await expect(dialog.getByRole('img', { name: 'Beli frenč sa svetlucavim šljokicama' })).toBeVisible();
  await expect.poll(() => dialog.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(400);
  expect((await new AxeBuilder({ page }).include('dialog').analyze()).violations).toEqual([]);

  await dialog.getByRole('button', { name: 'Sledeća fotografija' }).click();
  await expect(dialog).toContainText('(3 od 8)');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog).toContainText('(2 od 8)');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(second).toBeFocused();
});
