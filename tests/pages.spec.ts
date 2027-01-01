import { test, expect } from '@playwright/test';
import { waitForIntro } from './helpers';

const serviceSlugs = [
  'website-development',
  'application-development',
  'seo-services',
  'hosting-services',
  'crm-solutions',
  'web-designing',
  'logo-designing'
];

test.describe('Core Pages & Navigation (ST-001 to ST-010, ST-022)', () => {
  test('ST-001 Homepage loads with hero, CTAs, and intro auto-dismiss', async ({ page }) => {
    await page.goto('/');
    await waitForIntro(page);
    await expect(page.locator('h1.hero-title')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
    await expect(page.locator('main a[href="#work"]').first()).toBeVisible();
  });

  test('ST-002 About Us shows two co-founders without Akash', async ({ page }) => {
    await page.goto('/about');
    await waitForIntro(page);
    await expect(page.locator('h1')).toContainText(/growth engines/i);
    await expect(page.getByRole('heading', { name: 'Sanjay' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Yeshwanth' })).toBeVisible();
    await expect(page.getByText('Android & iOS Apps', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Akash')).toHaveCount(0);
  });

  test('ST-003 Services page displays all 7 animated services', async ({ page }) => {
    await page.goto('/services');
    await expect(page.locator('.og-svc-card')).toHaveCount(7);
  });

  test('ST-004 Portfolio displays 22 live sites and both GSC reports', async ({ page }) => {
    await page.goto('/portfolio');
    await expect(page.locator('.recent-work-card')).toHaveCount(22);
    await expect(page.getByText('33.9K Clicks')).toBeVisible();
    await expect(page.getByText('9.16K Clicks')).toBeVisible();
    await expect(page.getByText('Just Bake')).toHaveCount(0);
    await expect(page.getByText('JR Tours & Travels')).toHaveCount(0);
  });

  test('ST-005 & ST-010 Pricing page and plan link to Contact', async ({ page }) => {
    await page.goto('/pricing');
    await waitForIntro(page);
    await expect(page.locator('.price-card-og')).toHaveCount(3);
    const planLink = page.locator('.price-card-og a[href*="/contact?plan="]').first();
    await expect(planLink).toBeVisible();
    await planLink.click();
    await expect(page).toHaveURL(/\/contact\?plan=/);
  });

  test('ST-006 Contact page loads professional Enquiry Now form', async ({ page }) => {
    await page.goto('/contact');
    await waitForIntro(page);
    await expect(page.locator('#hub-name')).toBeVisible();
    await expect(page.locator('#hub-phone')).toBeVisible();
    await expect(page.locator('#hub-email')).toBeVisible();
    await expect(page.locator('#hub-company')).toBeVisible();
    await expect(page.getByRole('button', { name: /enquiry now/i })).toBeVisible();
  });

  test('ST-008 Footer navigation, legal pages, and single phone number', async ({ page }) => {
    await page.goto('/');
    await waitForIntro(page);
    const footer = page.locator('footer.site-footer');
    await expect(footer.getByRole('link', { name: 'Blog' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'FAQ' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Terms & Conditions' })).toBeVisible();
    await expect(footer.getByText('+91 72593 35286')).toBeVisible();
    await expect(footer.getByText('76765')).toHaveCount(0);
    await expect(footer.getByText(/built with react/i)).toHaveCount(0);
  });

  test('ST-009 All 7 service detail pages load cleanly', async ({ request }) => {
    for (const slug of serviceSlugs) {
      const res = await request.get(`/services/${slug}`);
      expect(res.status(), `Failed for /services/${slug}`).toBe(200);
    }
  });

  test('ST-009B Legal, Blog & FAQ pages return HTTP 200', async ({ request }) => {
    for (const route of ['/blog', '/faq', '/privacy', '/terms']) {
      const res = await request.get(route);
      expect(res.status(), `Failed for ${route}`).toBe(200);
    }
  });

  test('ST-022 Invalid URL returns HTTP 404', async ({ request }) => {
    const res = await request.get('/this-page-definitely-does-not-exist');
    expect(res.status()).toBe(404);
  });
});
