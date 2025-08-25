import { test, expect } from '@playwright/test';

// User management tests
test.describe('User Management End-to-End Tests', () => {
  test('should create a new user successfully', async ({ page }) => {
    await page.goto('/user-management');
    await page.click('button#add-user');
    await page.fill('input[name="username"]', 'newUser');
    await page.fill('input[name="email"]', 'newuser@example.com');
    await page.selectOption('select[name="role"]', 'user');
    await page.click('button#save-user');
    await expect(page.locator('.user-list')).toContainText('newUser');
  });

  test('should edit an existing user', async ({ page }) => {
    await page.goto('/user-management');
    await page.click('.edit-user-button');
    await page.fill('input[name="email"]', 'updateduser@example.com');
    await page.click('button#save-user');
    await expect(page.locator('.user-list')).toContainText('updateduser@example.com');
  });
});