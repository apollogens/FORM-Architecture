import { expect, test } from '@playwright/test';

test('Home shows the wordmark and both selected projects without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  try {
    await page.goto(baseURL);
    const wordmark = page.locator('.home-page__wordmark');
    await expect(wordmark).toHaveText('FORM');
    await expect(wordmark).toBeVisible();
    await expect(wordmark).toHaveCSS('animation-name', 'none');

    const work = page.getByRole('region', { name: 'Selected work' });
    await expect(work.getByText('Courtyard House', { exact: true })).toBeVisible();
    await expect(work.getByText('Civic Gallery', { exact: true })).toBeVisible();
    await expect(work.getByText(/View all projects/)).toBeVisible();
    await expect(work.getByRole('link', { name: 'View all projects' })).toHaveAttribute('href', './projects/index.html');
    await expect(work.getByRole('link', { name: 'Courtyard House' })).toHaveAttribute('href', './projects/courtyard-house/index.html');
    await expect(work.getByRole('link', { name: 'Civic Gallery' })).toHaveAttribute('href', './projects/civic-gallery/index.html');
    const images = work.getByRole('img');
    await expect(images).toHaveCount(3);
    for (const img of await images.all()) {
      await expect(img).toBeVisible();
      await expect(img).toHaveAttribute('alt', /\S/);
      await expect(img).toHaveJSProperty('complete', true);
      expect(await img.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
    }
  } finally {
    await page.close();
  }
});

test('the reference viewport shows both editorial columns and their captions', async ({ page }) => {
  await page.setViewportSize({ width: 1332, height: 750 });
  await page.goto('/');
  await page.locator('html').evaluate((element) => element.ownerDocument.fonts.ready);
  const header = page.getByRole('banner');
  await expect(header.getByRole('link', { name: 'FORM Architecture Studio' })).toHaveText('Architecture studio');
  const currentPage = header.getByRole('link', { name: 'Home', exact: true });
  await expect(currentPage).toHaveAttribute('aria-current', 'page');
  await expect(currentPage).toHaveCSS('text-decoration-line', 'underline');

  const masthead = await page.locator('.home-page__wordmark').boundingBox();
  const work = page.getByRole('region', { name: 'Selected work' });
  const photos = work.getByRole('img');
  const [lead, companion] = await Promise.all([photos.nth(0).boundingBox(), photos.nth(1).boundingBox()]);
  expect(lead.x + lead.width).toBeLessThan(companion.x);
  expect(Math.abs(lead.y - companion.y)).toBeLessThan(1);
  expect(Math.abs(masthead.x - 56)).toBeLessThanOrEqual(2);
  expect(Math.abs(masthead.y - 77)).toBeLessThanOrEqual(2);
  expect(Math.abs(masthead.width - 1220)).toBeLessThanOrEqual(2);
  expect(Math.abs(lead.y - 345)).toBeLessThanOrEqual(2);
  expect(Math.abs(companion.x - 880)).toBeLessThanOrEqual(2);
  await expect(work.getByText('Courtyard House', { exact: true })).toBeInViewport();
  await expect(work.getByText('Civic Gallery', { exact: true })).toBeInViewport();
});

test('the mobile masthead stays in place while the navigation module loads', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let releaseModule;
  const moduleReady = new Promise((resolve) => { releaseModule = resolve; });
  await page.route('**/scripts/site-navigation.js', async (route) => {
    await moduleReady;
    await route.continue();
  });

  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('data-navigation-loading', '');
    const masthead = page.getByRole('heading', { level: 1 });
    const before = await masthead.boundingBox();
    releaseModule();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
    expect((await masthead.boundingBox()).y).toBe(before.y);
  } finally {
    releaseModule();
  }
});
