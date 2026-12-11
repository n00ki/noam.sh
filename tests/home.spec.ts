import { expect, test } from '@playwright/test';

test('renders the complete homepage', async ({ page, request }) => {
  const response = await request.get('/');
  const html = await response.text();

  expect(response.ok()).toBe(true);
  expect(html).toMatch(/<h1[^>]*>Noam Shemesh<\/h1>/);
  expect(html).not.toContain('sveltekit-prerender');

  await page.goto('/');

  await expect(page).toHaveTitle('Noam Shemesh');
  await expect(page.getByRole('heading', { level: 1, name: 'Noam Shemesh' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Projects' })).toBeAttached();
  await expect(page.getByRole('link', { name: /LaraStart/ })).toBeVisible();
  await expect(page.getByText('SailKit')).toHaveCount(0);
  await expect(page.getByText('Snippetry')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://noam.sh/');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://noam.sh/'
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://noam.sh/meta.png'
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    'https://noam.sh/meta.png'
  );
});
