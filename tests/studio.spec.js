import { expect, test } from '@playwright/test';

test.describe('native studio pages', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('About links directly to the approach and marks both navigation entries', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'About', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('navigation', { name: 'Navigation' }).getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');

    const approach = page.getByRole('link', { name: 'Our approach' });
    await approach.focus();
    await expect(approach).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#approach$/);
    await expect(page.getByRole('region', { name: 'Our approach' })).toBeFocused();
    await page.getByRole('main').getByRole('img').evaluate((image) => image.decode());
  });

  test('Contact exposes device actions and a credited local map without runtime requests', async ({ page, baseURL }) => {
    const external = [];
    page.on('request', (request) => {
      if (!request.url().startsWith(`${baseURL}/`)) external.push(request.url());
    });
    await page.goto('/contact/');

    const main = page.getByRole('main');
    const email = main.getByRole('link', { name: 'hello@form.example' });
    const phone = main.getByRole('link', { name: '+33 1 99 00 01 26' });
    const office = main.getByRole('link', { name: /FORM Studio, Paris, France/ });
    await expect(email).toHaveAttribute('href', 'mailto:hello@form.example');
    await expect(phone).toHaveAttribute('href', 'tel:+33199000126');
    await expect(main.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', 'mailto:hello@form.example');
    await expect(main.getByText('Demonstration contact details for a fictional studio.')).toBeVisible();

    await office.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#studio-map$/);
    const map = main.getByRole('figure', { name: 'Paris, France' });
    await expect(map).toBeFocused();
    await expect(map.getByRole('img')).toHaveAccessibleName(/Place des Vosges marked as a public landmark/);
    await map.getByRole('img').evaluate((image) => image.decode());
    await expect(map.getByRole('link', { name: 'Open in OpenStreetMap' })).toHaveAttribute('href', /^https:\/\/www\.openstreetmap\.org\/#map=/);
    await expect(map.getByRole('link', { name: '© OpenStreetMap contributors' })).toHaveAttribute('href', 'https://www.openstreetmap.org/copyright');
    expect(external).toEqual([]);

    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText('Demo studio · Paris, France')).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'page');
  });
});

test('studio pages adopt the reference columns at 1332 × 750', async ({ page }) => {
  await page.setViewportSize({ width: 1332, height: 750 });
  await page.goto('/about/');
  await page.locator('html').evaluate((element) => element.ownerDocument.fonts.ready);
  const photo = await page.getByRole('main').getByRole('img').boundingBox();
  const approach = await page.getByRole('link', { name: 'Our approach' }).boundingBox();
  expect(Math.abs(photo.x)).toBeLessThanOrEqual(2);
  expect(Math.abs(photo.y - 271)).toBeLessThanOrEqual(3);
  expect(Math.abs(photo.width - 773)).toBeLessThanOrEqual(3);
  expect(Math.abs(approach.x - 830)).toBeLessThanOrEqual(3);
  expect(Math.abs(approach.y - 612)).toBeLessThanOrEqual(4);

  await page.goto('/contact/');
  await page.locator('html').evaluate((element) => element.ownerDocument.fonts.ready);
  const map = await page.getByRole('figure', { name: 'Paris, France' }).boundingBox();
  const action = await page.getByRole('link', { name: 'Get in touch' }).boundingBox();
  expect(Math.abs(map.x - 773)).toBeLessThanOrEqual(3);
  expect(Math.abs(map.y - 278)).toBeLessThanOrEqual(3);
  expect(Math.abs(map.width - 505)).toBeLessThanOrEqual(3);
  expect(Math.abs(action.x - 63)).toBeLessThanOrEqual(3);
  expect(Math.abs(action.y - 622)).toBeLessThanOrEqual(4);
});
