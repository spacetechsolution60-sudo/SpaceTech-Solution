import { test, expect } from '@playwright/test';
import { waitForIntro } from './helpers';

test.describe('Mobile Responsive & Navigation (ST-015 to ST-017)', () => {
  test('ST-015 & ST-016 Mobile menu opens and navigates properly', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-only menu test');

    await page.goto('/');
    await waitForIntro(page);

    const menuBtn = page.locator('.mobile-menu-btn');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.locator('#mobile-navigation-drawer');
    await expect(drawer).toBeVisible();

    const pe = await drawer.evaluate((el) => getComputedStyle(el).pointerEvents);
    expect(pe).toBe('auto');

    await drawer.getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services/);
    await expect(drawer).toBeHidden();
  });

  test('ST-017 No horizontal overflow across core pages', async ({ page }) => {
    for (const route of ['/', '/services', '/portfolio', '/pricing', '/about', '/contact']) {
      await page.goto(route);
      await waitForIntro(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(overflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }
  });
});
