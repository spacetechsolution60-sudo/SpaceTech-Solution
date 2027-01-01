import { test, expect } from '@playwright/test';
import { waitForIntro } from './helpers';

test.describe('Contact Form & APIs (ST-011 to ST-014)', () => {
  test('ST-011 Empty contact form blocks submission via required fields', async ({ page }) => {
    await page.goto('/contact');
    await waitForIntro(page);
    const form = page.locator('.contact-form-panel form');
    await expect(form).toBeVisible({ timeout: 10000 });
    const isValid = await form.evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(isValid).toBe(false);
  });

  test('ST-013 Invalid email shows validation error', async ({ page }) => {
    await page.goto('/contact');
    await waitForIntro(page);
    await page.fill('#hub-name', 'Test Client');
    await page.fill('#hub-phone', '+917259335286');
    await page.fill('#hub-email', 'not-an-email');
    const emailValid = await page
      .locator('#hub-email')
      .evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(emailValid).toBe(false);
  });

  test('ST-014 Valid Enquiry Now submission generates reference and confirmation', async ({ page }) => {
    await page.goto('/contact');
    await waitForIntro(page);
    await page.fill('#hub-name', 'Playwright Test');
    await page.fill('#hub-phone', '+917259335286');
    await page.fill('#hub-email', 'client@spacetecsolutions.in');
    await page.fill('#hub-company', 'Test Corp');
    await page.fill('#hub-message', 'Need a fast Next.js website.');

    await page.evaluate(() => {
      window.open = () => null;
    });

    await page.getByRole('button', { name: /enquiry now/i }).click();
    await expect(page.locator('.form-success-box')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.form-success-box')).toContainText(/Ref #ST-/i);
    await expect(page.getByRole('button', { name: /continue on whatsapp/i })).toBeVisible();
  });

  test('Backend APIs (/api/chat, /api/enquiry, /api/subscribe) respond correctly', async ({ request }) => {
    const chatRes = await request.post('/api/chat', { data: { message: 'What is your pricing?' } });
    expect(chatRes.status()).toBe(200);
    const chatJson = await chatRes.json();
    expect(chatJson.ok).toBe(true);
    expect(chatJson.link?.href).toBe('/pricing');

    const enqRes = await request.post('/api/enquiry', {
      data: { name: 'API Check', phone: '+917259335286', service: 'Website Development' }
    });
    expect(enqRes.status()).toBe(200);
    const enqJson = await enqRes.json();
    expect(enqJson.ok).toBe(true);
    expect(enqJson.referenceId).toMatch(/^ST-/);

    const subRes = await request.post('/api/subscribe', {
      data: { email: 'verify@spacetecsolutions.in' }
    });
    expect(subRes.status()).toBe(200);
    const subJson = await subRes.json();
    expect(subJson.ok).toBe(true);
  });
});
