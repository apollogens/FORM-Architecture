import { expect, test } from '@playwright/test';

const sections = ['Home', 'Projects', 'About', 'Contact'];
const routes = [
  ['/', 'FORM Architecture Studio', 'Home'],
  ['/projects/', 'Projects', 'Projects'],
  ['/projects/courtyard-house/', 'Courtyard House', 'Projects'],
  ['/projects/civic-gallery/', 'Civic Gallery', 'Projects'],
  ['/projects/riverside-pavilion/', 'Riverside Pavilion', 'Projects'],
  ['/projects/timber-exchange/', 'Timber Exchange', 'Projects'],
  ['/projects/garden-walk/', 'Garden Walk', 'Projects'],
  ['/about/', 'About', 'About'],
  ['/contact/', 'Contact', 'Contact'],
];

for (const width of [320, 768, 1440]) {
  test(`all public routes, metadata and local assets work at ${width}px`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    const descriptions = new Set();
    const titles = new Set();

    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) => errors.push(request.url()));
    page.on('response', (response) => {
      if (!response.ok() || !response.url().startsWith(`${baseURL}/`)) errors.push(response.url());
    });

    for (const [path, title, section] of routes) {
      expect((await page.goto(path)).status()).toBe(200);
      const html = page.locator('html');
      const h1 = page.getByRole('main').getByRole('heading', { level: 1 });
      await expect(html).toHaveAttribute('lang', 'en');
      await expect(h1).toHaveAccessibleName(title);
      await expect(page).toHaveTitle(new RegExp(`^${title}`));
      titles.add(await page.title());

      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveAttribute('content', /\S/);
      descriptions.add(await description.getAttribute('content'));

      if (width < 768) await page.getByRole('button', { name: 'Menu' }).click();
      for (const name of ['Primary', 'Navigation']) {
        const nav = page.getByRole('navigation', { name });
        await expect(nav.getByRole('link')).toHaveText(sections);
        const current = path !== '/projects/' && section === 'Projects' ? 'location' : 'page';
        await expect(nav.getByRole('link', { name: section })).toHaveAttribute('aria-current', current);
        await expect(nav.locator('a[aria-current]')).toHaveCount(1);
      }

      for (const image of await page.getByRole('main').getByRole('img').all()) {
        await expect(image).toHaveAttribute('alt', /\S/);
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
      }
      expect(await html.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
    }
    expect(descriptions.size).toBe(routes.length);
    expect(titles.size).toBe(routes.length);
    expect(errors).toEqual([]);
  });
}
