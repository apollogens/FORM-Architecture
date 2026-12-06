import { expect, test } from '@playwright/test';
import { tabKey } from './keyboard.js';

const catalog = [
  ['Courtyard House', 'courtyard-house', 'Architecture', '2024'],
  ['Civic Gallery', 'civic-gallery', 'Interiors', '2023'],
  ['Riverside Pavilion', 'riverside-pavilion', 'Architecture', '2023'],
  ['Timber Exchange', 'timber-exchange', 'Urban Design', '2022'],
  ['Garden Walk', 'garden-walk', 'Urban Design', '2021'],
];

test('project filters preserve order and focus, expose selection, and announce the displayed count', async ({ page, browserName }) => {
  await page.goto('/projects/');
  const filters = page.getByRole('group', { name: 'Filter by category' });
  const results = page.locator('#project-list');
  const status = page.getByRole('status');
  const all = filters.getByRole('button', { name: 'All Projects 05' });

  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await expect(results.getByRole('heading', { level: 2 })).toHaveText(catalog.map(([title]) => title));

  for (const [label, count, titles] of [
    ['Architecture', '02', ['Courtyard House', 'Riverside Pavilion']],
    ['Interiors', '01', ['Civic Gallery']],
    ['Urban Design', '02', ['Timber Exchange', 'Garden Walk']],
    ['All Projects', '05', catalog.map(([title]) => title)],
  ]) {
    const button = filters.getByRole('button', { name: `${label} ${count}` });
    if (label === 'Architecture') {
      await all.focus();
      await page.keyboard.press(tabKey(browserName));
      await expect(button).toBeFocused();
      await page.keyboard.press('Space');
      await expect(button).toHaveCSS('outline-style', 'solid');
    } else {
      await button.click();
    }

    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(filters.getByRole('button', { pressed: true })).toHaveCount(1);
    await expect(results.getByRole('heading', { level: 2 })).toHaveText(titles);
    await expect(results.getByRole('link')).toHaveCount(titles.length);
    await expect(status).toHaveText(`${titles.length} ${titles.length === 1 ? 'project' : 'projects'} shown.`);
    await expect(page).toHaveURL(/\/projects\/$/);
  }
});

test.describe('catalog without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('Home and all detail routes work without enhancement', async ({ page }) => {
    await page.goto('/');
    const work = page.getByRole('region', { name: 'Selected work' });
    await work.getByRole('link', { name: 'Courtyard House' }).click();
    await expect(page).toHaveURL(/\/projects\/courtyard-house\/index\.html$/);
    await page.getByRole('link', { name: 'Back to Projects' }).click();
    await expect(page.getByRole('group', { name: 'Filter by category' })).toBeHidden();
    await expect(page.locator('#project-list').getByRole('link')).toHaveCount(catalog.length);
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');

    for (const [title, slug, category, year] of catalog) {
      await page.locator('#project-list').getByRole('link', { name: title }).click();
      await expect(page).toHaveURL(new RegExp(`/projects/${slug}/index\\.html$`));
      await expect(page).toHaveTitle(`${title} — FORM Architecture Studio`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.locator('.project-detail__metadata dd')).toHaveText([category, year]);
      await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'location');
      for (const photo of await page.getByRole('main').getByRole('img').all()) {
        await expect(photo).toHaveAttribute('alt', /\S/);
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate((image) => image.decode());
      }
      await page.getByRole('link', { name: 'Back to Projects' }).click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
    }
  });
});

test('a failed filter module leaves the complete index and all navigable links', async ({ page }) => {
  await page.route('**/scripts/project-filters.js', (route) => route.abort());
  await page.goto('/projects/');
  await expect(page.getByRole('group', { name: 'Filter by category' })).toBeHidden();
  await expect(page.locator('#project-list').getByRole('heading')).toHaveText(catalog.map(([title]) => title));
  await page.locator('#project-list').getByRole('link', { name: 'Civic Gallery' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Civic Gallery');
});

test('the reference viewport aligns the filter rail, feature, and preview row', async ({ page }) => {
  await page.setViewportSize({ width: 1332, height: 750 });
  await page.goto('/projects/');
  const filters = page.getByRole('group', { name: 'Filter by category' });
  await expect(filters).toBeVisible();
  await page.locator('html').evaluate((element) => element.ownerDocument.fonts.ready);
  const items = page.locator('#project-list').getByRole('listitem');
  const [rail, feature, left, right] = await Promise.all([
    filters.boundingBox(),
    items.nth(0).boundingBox(),
    items.nth(1).boundingBox(),
    items.nth(2).boundingBox(),
  ]);

  expect(Math.abs(rail.x - 47)).toBeLessThanOrEqual(2);
  expect(Math.abs(feature.x - 250)).toBeLessThanOrEqual(2);
  expect(Math.abs(feature.y - 252)).toBeLessThanOrEqual(2);
  expect(Math.abs(feature.width - 1044)).toBeLessThanOrEqual(2);
  expect(Math.abs(left.y - 519)).toBeLessThanOrEqual(2);
  expect(Math.abs(left.y - right.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(right.x - 822)).toBeLessThanOrEqual(2);
});

for (const width of [390, 1332]) {
  test(`the catalog stays in place while filters load at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    let releaseModule;
    const pending = new Promise((resolve) => { releaseModule = resolve; });
    await page.route('**/scripts/project-filters.js', async (route) => {
      await pending;
      await route.continue();
    });

    try {
      await page.goto('/projects/', { waitUntil: 'commit' });
      await page.locator('html').evaluate((element) => element.ownerDocument.fonts.load('700 16px Manrope'));
      const filters = page.getByRole('group', { name: 'Filter by category' });
      const entry = page.locator('#project-list').getByRole('listitem').first();
      await expect(entry).toBeVisible();
      await expect(filters).toBeHidden();
      const before = await entry.boundingBox();
      releaseModule();
      await expect(filters).toBeVisible();
      expect(await entry.boundingBox()).toEqual(before);
    } finally {
      releaseModule();
    }
  });
}
