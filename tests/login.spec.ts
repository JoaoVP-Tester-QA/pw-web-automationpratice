import { test } from '@playwright/test';
import loginData from '../fixtures/login.json';

import { LoginPage } from '../pages/login.page';
import { UserFactory } from '../factory/user.factory';

test.describe('Login', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.visit();
  });

  test('Login com sucesso', async () => {

    await loginPage.login(
      loginData.user,
      loginData.password
    );

    await loginPage.shouldShowSuccessMessage();
  });

  test('Login com credenciais aleatórias', async () => {

    const user = UserFactory.create();

    await loginPage.login(
      user.email,
      user.password
    );

    await loginPage.shouldShowSuccessMessage();
  });

  test('Login com campos vazios', async () => {

    await loginPage.submit();

    await loginPage.shouldShowInvalidEmailMessage();
  });

  test('Login com e-mail vazio', async () => {

    await loginPage.fillPassword('password');

    await loginPage.submit();

    await loginPage.shouldShowInvalidEmailMessage();
  });

  test('Login com senha vazia', async () => {

    await loginPage.fillEmail('user@example.com');

    await loginPage.submit();

    await loginPage.shouldShowInvalidPasswordMessage();
  });

  test('Botão Ainda não tenho conta', async () => {

    await loginPage.clickCreateAccount();

    await loginPage.shouldShowRegisterPage();
  });

});