const { test, expect } = require('@playwright/test');

test.describe('Todo App E2E', () => {
  test('add, filter, search, complete, and clear todos', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());

    // Add first todo
    await page.getByLabel('Add a new todo').fill('Walk dog');
    await page.getByLabel('Select priority').selectOption('high');
    await page.getByRole('button', { name: /add/i }).click();
    await expect(page.getByText('Walk dog')).toBeVisible();

    // Add second todo
    await page.getByLabel('Add a new todo').fill('Write report');
    await page.getByLabel('Select priority').selectOption('low');
    await page.getByRole('button', { name: /add/i }).click();
    await expect(page.getByText('Write report')).toBeVisible();

    // Stats check
    const statsValues = await page.locator('.stat-value').allTextContents();
    expect(statsValues).toEqual(['2', '2', '0']);

    // Complete 'Walk dog'
    await page.getByLabel('Mark Walk dog as completed').check();

    // Completed filter
    await page.getByRole('button', { name: /completed/i }).click();
    await expect(page.getByText('Walk dog')).toBeVisible();
    await expect(page.getByText('Write report')).not.toBeVisible();

    // Active filter
    await page.getByRole('button', { name: /active/i }).click();
    await expect(page.getByText('Write report')).toBeVisible();
    await expect(page.getByText('Walk dog')).not.toBeVisible();

    // Search
    await page.getByPlaceholder('Search todos...').fill('walk');
    await expect(page.getByText('Walk dog')).toBeVisible();
    await expect(page.getByText('Write report')).not.toBeVisible();

    // Clear search, show all, clear completed
    await page.getByPlaceholder('Search todos...').fill('');
    await page.getByRole('button', { name: /^all$/i }).click();
    await page.getByRole('button', { name: /clear completed/i }).click();
    await expect(page.getByText('Walk dog')).not.toBeVisible();

    // Remaining stats
    const remainingStats = await page.locator('.stat-value').allTextContents();
    expect(remainingStats).toEqual(['1', '1', '0']);
  });
});
