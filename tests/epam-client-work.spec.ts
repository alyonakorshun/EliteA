import { test, expect } from '@playwright/test';

test('EPAM: Services -> Explore Our Client Work shows Client Work text', async ({ page }) => {
  // Navigate to EPAM home
  await page.goto('https://www.epam.com/');

  // Ensure the header is loaded
  await expect(page.locator('header')).toBeVisible({ timeout: 10000 });

  // Hover (or click) the "Services" header link to reveal submenu if needed
  const servicesLink = page.getByRole('link', { name: /services/i });
  await servicesLink.hover().catch(() => servicesLink.click().catch(() => undefined));

  // Wait for the "Explore Our Client Work" link to be available and click it
  const exploreLink = page.getByRole('link', { name: /explore our client work/i });
  await expect(exploreLink).toBeVisible({ timeout: 10000 });
  await exploreLink.click();

  // Verify the "Client Work" text is visible on the destination page
  const clientWork = page.getByText(/client work/i);
  await expect(clientWork).toBeVisible({ timeout: 10000 });
});