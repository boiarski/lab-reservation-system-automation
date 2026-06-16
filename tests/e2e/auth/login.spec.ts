import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/login.page';
import { users } from '../../../test-data/users';

test('valid user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(users.user.email, users.user.password);

  await expect(page).toHaveURL(/dashboard/);
});

test('missing credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.submit();

    await loginPage.expectErrorMessage('Email and password are required')
});

test('missing email', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillPassword(users.user.password);
    await loginPage.submit();

    await loginPage.expectErrorMessage('Email and password are required')
});

test('missing password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillEmail(users.user.email);
    await loginPage.submit();

    await loginPage.expectErrorMessage('Email and password are required')
});

test('nonexistent user cannot log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillEmail('invalid@email.com');
    await loginPage.fillPassword('invalid');
    await loginPage.submit();

    await loginPage.expectErrorMessage('Invalid credentials')
});

test('wrong password cannot log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillEmail(users.user.email);
    await loginPage.fillPassword('invalid');
    await loginPage.submit();

    await loginPage.expectErrorMessage('Invalid credentials')
});