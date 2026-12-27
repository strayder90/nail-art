import { expect, test } from '@playwright/test';
import { pages } from '../tools/pages.mjs';

test('every link inside the site leads to an existing page and section', async ({ page, baseURL }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const found = await page.locator('a[href]').evaluateAll(all => all.map(link => (link as HTMLAnchorElement).href));
    found.filter(href => href.startsWith(baseURL!)).forEach(href => links.add(href));
  }
  expect(links.size).toBeGreaterThan(10);
  for (const href of links) {
    const response = await page.request.get(href);
    expect(response.status(), href).toBe(200);
    const { hash } = new URL(href);
    if (hash) expect(await response.text(), href).toContain(`id="${hash.slice(1)}"`);
  }
});

test('an unknown address shows a way back', async ({ page }) => {
  const response = await page.goto('/ne-postoji');
  expect(response?.status()).toBe(404);
  await page.getByRole('link', { name: 'Nazad na početnu' }).click();
  await expect(page).toHaveURL('/');
});
