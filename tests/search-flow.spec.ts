import { test, expect } from '@playwright/test';

test.describe('RepoCurator Search and Explore Flow', () => {
  test('should allow searching for a language and exploring a repository', async ({ page }) => {
    // 1. Start at the home page
    await page.goto('/');
    
    // Check if the title is present
    await expect(page.locator('h1')).toContainText('Discover repositories');

    // 2. Select a language (default is Javascript, let's keep it or choose another)
    // The LanguageSelector might need a specific role or test ID for easier selection
    // but we can look for the "Search" button that triggers the navigation
    const searchButton = page.getByRole('button', { name: /search/i });
    await searchButton.click();

    // 3. Should land on the result page
    await expect(page).toHaveURL(/.*result.*/);

    // 4. Check if RepoDashboard is rendered
    // It should have a RepoHeader with a name. We wait longer for the GitHub API.
    const repoHeader = page.locator('h2').first();
    await expect(repoHeader).toBeVisible({ timeout: 15000 });

    // 5. Interact with the File Tree
    // Use a more specific selector for the "Files" header
    await expect(page.getByText('Files', { exact: true })).toBeVisible({ timeout: 10000 });

    // 6. Navigate to next repo
    const nextButton = page.getByRole('button', { name: /next repo/i });
    const currentRepoName = await repoHeader.textContent();
    
    await nextButton.click();
    
    // Wait for the name to change (indicting a new repo)
    await expect(repoHeader).not.toHaveText(currentRepoName || '');
  });

  test('should handle "Surprise Me" functionality', async ({ page }) => {
    await page.goto('/');
    
    const surpriseButton = page.getByRole('button', { name: /surprise me/i });
    await surpriseButton.click();

    // Should land on the result page
    await expect(page).toHaveURL(/.*result.*/);
    
    // Should have a repo visible
    await expect(page.locator('h2')).toBeVisible();
  });
});
