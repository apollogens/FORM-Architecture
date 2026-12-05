import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1440]) {
  test(`loads the foundation without horizontal overflow at ${width}px`, async ({ page, baseURL }) => {
    const errors = [];
    const isLocal = (url) => url.startsWith(`${baseURL}/`);

    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('requestfailed', (request) => {
      if (isLocal(request.url())) errors.push(`Request failed: ${request.url()}`);
    });
    page.on('response', (response) => {
      if (isLocal(response.url()) && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/');

    expect(response.status()).toBe(200);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveAccessibleName('FORM Architecture Studio');
    await expect(page.getByRole('main')).toHaveCSS('box-sizing', 'border-box');
    await expect(page.locator('html')).toHaveAttribute('data-js', 'enabled');
    expect(await page.locator('html').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
  });
}
