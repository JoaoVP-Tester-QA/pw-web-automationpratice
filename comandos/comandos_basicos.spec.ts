import { test, expect } from '@playwright/test';

test.describe('Comandos Básicos', () => {

  test('Select / Dropdown', async ({ page }) => {

    await page.goto('https://automationpratice.com.br/checkout-one');

    // equivalente ao cy.select(2)
    await page.locator('#country').selectOption({
      index: 2
    });

  });

  test('Checkbox / Radio', async ({ page }) => {

    await page.goto('https://automationpratice.com.br/checkout-one');

    // checkbox marcado
    await page.locator('#materialUnchecked').check();

    // checkbox desmarcado
    await page.locator('#materialUnchecked').uncheck();

    // radio
    await page.locator('#css').check();

  });

  test('Validar um elemento', async ({ page }) => {

    await page.goto('https://automationpratice.com.br/login');

    // preferência por role
    await page
      .getByRole('textbox')
      .fill('email@teste.com');

    // campo senha geralmente tem role específica
    await page
      .getByRole('textbox', {
        name: /senha|password/i
      })
      .fill('123456');

    // botão por role
    await page
      .getByRole('button', {
        name: /login/i
      })
      .click();

    // validação equivalente ao should()
    const alerta = page.locator('#swal2-title');

    await expect(alerta).toBeVisible();

    await expect(alerta).toHaveText(
      'Login realizado'
    );

  });

});