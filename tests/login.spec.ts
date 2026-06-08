import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Login Tests', () => {

  test('successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('student', 'Password123');
    await expect(page).toHaveURL(/logged-in-successfully/);
  });

  test('failed login - wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('student', 'wrongpassword');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Your password is invalid');
  });

  test('failed login - wrong username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wronguser', 'Password123');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Your username is invalid');
  });

});