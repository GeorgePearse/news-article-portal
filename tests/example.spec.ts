import { test, expect } from '@playwright/test';

test('has title and loads content', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Analysis Portal/);

  // Check for the main heading
  // The app now uses a clean light theme
  await expect(page.getByRole('heading', { name: 'The modern interface for critical thought.' })).toBeVisible();

  // Check for article cards
  const articles = page.locator('article'); // ArticleCard uses motion.article now
  await expect(articles).toHaveCount(3);

  // Take a screenshot
  await page.screenshot({ path: 'tests/screenshot.png' });
});
