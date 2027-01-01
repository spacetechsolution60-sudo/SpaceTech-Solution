import { test, expect } from '@playwright/test';

const seoPages = [
  { path: '/', titleMatch: /Bangalore/i },
  { path: '/services', titleMatch: /Bangalore/i },
  { path: '/portfolio', titleMatch: /Portfolio/i },
  { path: '/pricing', titleMatch: /Pricing/i },
  { path: '/about', titleMatch: /Best Web Development Agency in Bangalore/i },
  { path: '/blog', titleMatch: /Blog/i },
  { path: '/faq', titleMatch: /FAQ/i },
  { path: '/contact', titleMatch: /Contact/i },
  { path: '/privacy', titleMatch: /Privacy Policy/i },
  { path: '/terms', titleMatch: /Terms and Conditions/i }
];

test.describe('SEO & Metadata Checks (ST-018 to ST-021)', () => {
  test('ST-018 & ST-019 Titles and meta descriptions present on all pages', async ({ page }) => {
    for (const p of seoPages) {
      await page.goto(p.path);
      const title = await page.title();
      expect(title, `Missing/wrong title on ${p.path}`).toMatch(p.titleMatch);

      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc && desc.length > 30, `Missing meta description on ${p.path}`).toBeTruthy();
    }
  });

  test('ST-020 Sitemap and robots.txt are accessible', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain('/blog');
    expect(xml).toContain('/faq');
    expect(xml).toContain('/privacy');
    expect(xml).toContain('/terms');

    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
  });

  test('ST-021 All visible images have alt text', async ({ page }) => {
    for (const route of ['/', '/portfolio', '/about']) {
      await page.goto(route);
      const missingAlt = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs.filter((img) => !img.getAttribute('alt')?.trim()).map((i) => i.src);
      });
      expect(missingAlt, `Images missing alt text on ${route}`).toEqual([]);
    }
  });
});
