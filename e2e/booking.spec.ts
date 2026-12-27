import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ context, page }) => {
  // Nothing in these tests reaches the real WhatsApp.
  await context.route('https://wa.me/**', route => route.fulfill({ contentType: 'text/html', body: 'WhatsApp' }));
  await page.goto('/zakazivanje/');
});

test('a complete request opens WhatsApp with the message ready to send', async ({ page }) => {
  await page.getByLabel('Ime').fill('Mina');
  await page.getByLabel('Usluga').selectOption('Gel nokti');
  await page.getByLabel('Datum').fill('2099-05-20');
  await page.getByText('Popodne', { exact: true }).click();
  await page.getByLabel('Napomena').fill('Prvi put dolazim');
  const popup = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Pošalji preko WhatsApp-a' }).click();
  const whatsapp = await popup;
  await whatsapp.waitForURL('https://wa.me/**');
  const url = new URL(whatsapp.url());
  expect(url.pathname).toBe('/381692533783');
  expect(url.searchParams.get('text')).toBe('Zdravo! Želim da zakažem termin.\nIme: Mina\nUsluga: Gel nokti\nDatum: sreda, 20. maj 2099.\nVreme: popodne\nNapomena: Prvi put dolazim');
  await expect(page.getByRole('status')).toContainText('Termin važi kada ti ga potvrdimo.');
  // The request must not end up in the address of our own page.
  expect(page.url()).not.toContain('Mina');
});

test('an incomplete request explains what is missing', async ({ page }) => {
  await page.getByLabel('Datum').fill('2020-01-01');
  await page.getByRole('button', { name: 'Pošalji preko WhatsApp-a' }).click();
  await expect(page.getByLabel('Ime')).toBeFocused();
  for (const message of ['Upiši svoje ime.', 'Izaberi uslugu.', 'Izaberi današnji ili neki naredni dan.', 'Izaberi deo dana.']) {
    await expect(page.getByText(message)).toBeVisible();
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('the X closes the form and returns to where the visitor was', async ({ page }) => {
  const close = page.getByRole('link', { name: 'Otkaži i zatvori' });
  await page.goto('/galerija/');
  await page.getByRole('main').getByRole('link', { name: 'Zakaži termin' }).click();
  await expect(page.getByLabel('Ime')).toBeEnabled();
  await close.click();
  await expect(page).toHaveURL('/galerija/');
});

test('the X opens the home page for a visitor who came straight to the form', async ({ page }) => {
  await expect(page.getByLabel('Ime')).toBeEnabled();
  await page.getByRole('link', { name: 'Otkaži i zatvori' }).click();
  await expect(page).toHaveURL('/');
});

test('the date field stays as wide as the other fields on an iPhone', async ({ page }) => {
  const date = page.getByLabel('Datum');
  await expect(date).toBeEnabled();
  // A real iPhone sizes a date field with its native look this way, whatever our CSS says. Test browsers do not.
  await date.evaluate((field: HTMLElement) => {
    if (getComputedStyle(field).appearance !== 'none') field.style.boxSizing = 'content-box';
  });
  const [dateBox, nameBox] = [await date.boundingBox(), await page.getByLabel('Ime').boundingBox()];
  expect(dateBox!.width).toBeCloseTo(nameBox!.width, 0);
  expect(dateBox!.height).toBeCloseTo(nameBox!.height, 0);
});
