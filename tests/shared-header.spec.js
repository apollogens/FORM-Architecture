import { expect, test } from '@playwright/test';
import { tabKey } from './keyboard.js';

test.describe('native navigation', () => {
  test.use({ javaScriptEnabled: false });

  test('keyboard users can skip the header and reach the main landmark', async ({ page, browserName }) => {
    await page.goto('/');

    const skipLink = page.getByRole('link', { name: 'Skip to content' });
    await page.keyboard.press(tabKey(browserName));
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
  });

  test('the header links to Home and identifies the current page', async ({ page, browserName }) => {
    await page.goto('/');

    const header = page.getByRole('banner');
    const navigation = header.getByRole('navigation', { name: 'Primary' });
    const home = navigation.getByRole('link', { name: 'Home', exact: true });
    await expect(home).toHaveAttribute('aria-current', 'page');

    await page.keyboard.press(tabKey(browserName));
    await page.keyboard.press(tabKey(browserName));
    await expect(header.getByRole('link', { name: /FORM Architecture Studio/i })).toBeFocused();
    await page.keyboard.press(tabKey(browserName));
    await expect(home).toBeFocused();
    await expect(home).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/index\.html$/);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveAccessibleName('FORM Architecture Studio');
  });

  test('mobile navigation and the footer work with JavaScript disabled', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');

    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
    const primary = page.getByRole('navigation', { name: 'Primary' });
    await expect(primary.getByRole('link', { name: 'Home', exact: true })).toBeVisible();

    const footer = page.getByRole('contentinfo');
    const navigation = footer.getByRole('navigation', { name: 'Navigation' });
    await expect(navigation.getByRole('link', { name: 'Projects', exact: true })).toHaveAttribute('href', './projects/index.html');
    await expect(navigation.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('href', './about/index.html');
    await expect(navigation.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('href', './contact/index.html');
    await expect(footer.getByRole('link', { name: 'hello@form.example' })).toHaveAttribute('href', 'mailto:hello@form.example');
    await navigation.getByRole('link', { name: 'Home', exact: true }).click();
    await expect(page).toHaveURL(/\/index\.html$/);
  });
});

test('mobile menu opens by keyboard, closes with Escape, and restores focus', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');

  const menu = page.getByRole('button', { name: 'Menu' });
  const navigation = page.getByRole('navigation', { name: 'Primary' });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(navigation).toBeHidden();
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await expect(menu).toBeFocused();
  await page.keyboard.press('Space');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press(tabKey(browserName));
  await expect(navigation.getByRole('link', { name: 'Home', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(navigation).toBeHidden();
  await expect(menu).toBeFocused();

  await menu.click();
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');

  await menu.click();
  await navigation.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL(/\/index\.html$/);
});

test('switching between desktop and mobile keeps keyboard focus reachable', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 800 });
  await page.goto('/');

  const menu = page.getByRole('button', { name: 'Menu' });
  const home = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home', exact: true });
  await expect(menu).toBeHidden();
  await home.focus();
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(menu).toBeFocused();
  await expect(home).toBeHidden();

  await page.setViewportSize({ width: 768, height: 800 });
  await expect(home).toBeFocused();
  await expect(menu).toBeHidden();
});

test('a stalled mobile navigation script restores the native links and leaves them available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  let releaseModule;
  const pending = new Promise((resolve) => { releaseModule = resolve; });
  await page.route('**/scripts/site-navigation.js', async (route) => {
    await pending;
    await route.continue();
  });

  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const html = page.locator('html');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(html).toHaveAttribute('data-navigation-loading', '');
    await expect(nav).toBeHidden();

    await page.clock.fastForward(2000);
    await expect(nav.getByRole('link', { name: 'Projects' })).toBeVisible();
    const moduleResponse = page.waitForResponse('**/scripts/site-navigation.js');
    releaseModule();
    await (await moduleResponse).finished();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
    await nav.getByRole('link', { name: 'Projects' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
  } finally {
    releaseModule();
  }
});
