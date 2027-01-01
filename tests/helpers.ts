import type { Page } from '@playwright/test';

/**
 * Waits cleanly for the fast 1.45s 3D opening logo intro to finish dismissing
 * without racing against a detaching Skip button.
 */
export async function waitForIntro(page: Page) {
  await page
    .locator('.logo-intro-overlay')
    .waitFor({ state: 'detached', timeout: 7000 })
    .catch(() => {});
}
