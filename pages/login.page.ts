import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {

  readonly page: Page;
  readonly userField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.userField = page.locator('#user');
    this.passwordField = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    this.createAccountButton = page.locator('#createAccount');
  }

  async visit() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.userField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  async fillEmail(email: string) {
    await this.userField.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  // Assertions

  async shouldShowSuccessMessage() {
    await expect(
      this.page.getByText('Login realizado')
    ).toBeVisible();
  }

  async shouldShowInvalidEmailMessage() {
    await expect(
      this.page.getByText('E-mail inválido.')
    ).toBeVisible();
  }

  async shouldShowInvalidPasswordMessage() {
    await expect(
      this.page.getByText('Senha inválida.')
    ).toBeVisible();
  }

  async shouldShowRegisterPage() {
    await expect(
      this.page.getByText('Cadastro de usuário')
    ).toBeVisible();
  }
}