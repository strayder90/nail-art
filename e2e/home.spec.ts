import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(({ page }) => page.goto('/'));

test('a visitor sees what the studio offers and how to book', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Lepota u tvojim\s+rukama/);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  await page.getByRole('main').getByRole('link', { name: 'Zakaži termin' }).first().click();
  await expect(page).toHaveURL('/zakazivanje/');
});

test('the navigation goes to each section and highlights it', async ({ page }) => {
  const menu = page.getByRole('button', { name: 'Meni', exact: true });
  const nav = page.locator('nav');
  for (const [name, section] of [['Usluge', '#usluge'], ['Galerija', '#galerija'], ['O meni', '#o-meni'], ['Kontakt', '#kontakt']] as const) {
    if (await menu.isVisible()) await menu.click();
    await nav.getByRole('link', { name }).click();
    await expect(page.locator(section)).toBeInViewport();
    await expect(nav.locator(`a[data-section="${section.slice(1)}"]`)).toHaveAttribute('aria-current', 'true');
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
    if (await menu.isVisible()) await expect(nav).toBeHidden();
  }
});

test('the phone menu opens, is accessible and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Wide screens show the navigation in the header');
  await page.getByRole('button', { name: 'Meni', exact: true }).click();
  const nav = page.getByRole('navigation', { name: 'Glavna navigacija' });
  await expect(nav).toHaveCSS('opacity', '1');
  expect((await new AxeBuilder({ page }).include('nav').analyze()).violations).toEqual([]);
  await nav.getByRole('button', { name: 'Zatvori meni' }).click();
  await expect(nav).toBeHidden();
});

test('a service card opens booking with that service chosen', async ({ page }) => {
  await page.getByRole('link', { name: /Spa manikir/ }).click();
  await expect(page.getByLabel('Usluga')).toHaveValue('spa-manikir');
});

test('the nail designer shows the choice and takes it to booking', async ({ page }) => {
  const designer = page.locator('.designer');
  await designer.getByLabel('Stileto').check();
  await designer.getByLabel('Tirkizna').check();
  await designer.getByLabel('Cirkoni').check();
  await expect(designer.locator('[data-shape=stileto]')).toHaveCSS('opacity', '1');
  await expect(designer.locator('[data-shape=badem]')).toHaveCSS('opacity', '0');
  await expect(designer.locator('[data-shape=stileto]')).toHaveCSS('--polish', '#128f98');
  await expect(designer.locator('[data-shape=stileto]')).toHaveCSS('--crystals', '1');
  await designer.getByRole('button', { name: 'Zakaži ovaj izgled' }).click();
  await expect(page.getByText('Stileto, tirkizna boja, stil: cirkoni')).toBeVisible();
  await expect(page.getByLabel('Usluga')).toHaveValue('nail-art');
});

test('the contact links call the studio and open its Instagram', async ({ page }) => {
  const contact = page.getByRole('list', { name: 'Kontakt' });
  await expect(contact.getByRole('link', { name: '+381 69 25 33 783' })).toHaveAttribute('href', 'tel:+381692533783');
  await expect(contact.getByRole('link', { name: /Jovana Jovanović/ })).toHaveAttribute('href', 'https://www.instagram.com/_.jovaannaa._');
});

test('the arrow at the end of the page leads a phone visitor back to the top', async ({ page, isMobile }) => {
  const arrow = page.getByRole('link', { name: 'Nazad na vrh' });
  if (!isMobile) return expect(arrow).toBeHidden();
  await arrow.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});
