import { test, expect } from '@playwright/test';
import { CheckoutFactory } from '../factory/checkout.factory';
import { CheckoutPage } from '../pages/checkout.page';

test.describe('Billing Information', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/checkout-one');
  });

  test('Preencher informações corretamente com dados aleatórios', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);
    const data = CheckoutFactory.create();

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.successMessage()
    ).toBeVisible();
  });

  test('Preencher informações com First Name vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
      ...CheckoutFactory.create(),
      fname: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.errorMessage()
    ).toHaveText('O campo First Name deve ser prenchido');
  });

  test('Preencher informações com Last Name vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
      ...CheckoutFactory.create(),
      lname: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.errorMessage()
    ).toHaveText('O campo Last Name deve ser prenchido');
  });

  test('Preencher informações com Email vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
      ...CheckoutFactory.create(),
      email: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.errorMessage()
    ).toHaveText('O campo E-mail deve ser prenchido ou é inválido');
  });

  test('Preencher informações com Email inválido', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
        ...CheckoutFactory.create(),
        email: 'emailinvalido'
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
        checkoutPage.errorMessage()
    ).toHaveText('O campo E-mail deve ser prenchido ou é inválido');
    });

  test('Preencher informações com Zip vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
      ...CheckoutFactory.create(),
      zip: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.errorMessage()
    ).toHaveText('O campo Zip Code deve ser prenchido');
  });

  test('Preencher informações com Address vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
      ...CheckoutFactory.create(),
      address: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.errorMessage()
    ).toHaveText('O campo Address deve ser prenchido');
  });

  test('Preencher informações com Additional Notes vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
        ...CheckoutFactory.create(),
        message: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
        checkoutPage.errorMessage()
    ).toHaveText('O campo Additional Notes deve ser prenchido');
  });

  test('Preencher informações com Company vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
        ...CheckoutFactory.create(),
        cname: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
        checkoutPage.errorMessage()
    ).toHaveText('O campo Company deve ser prenchido');
  });

  test('Preencher informações com Country vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
        ...CheckoutFactory.create(),
        country: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
        checkoutPage.errorMessage()
    ).toHaveText('O campo Country deve ser prenchido');
});
  test('Preencher informações com State/City vazio', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    const data = {
        ...CheckoutFactory.create(),
        city: ''
    };

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
        checkoutPage.errorMessage()
    ).toHaveText('O campo City deve ser prenchido');
    });  
});

test.describe('Payment', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/checkout-one');

    const checkoutPage = new CheckoutPage(page);
    const data = CheckoutFactory.create();

    await checkoutPage.fillForm(data);
    await checkoutPage.save();

    await expect(
      checkoutPage.successMessage()
    ).toBeVisible();
  });

  test('Realizar pagamento com Direct Bank Transfer', async ({ page }) => {

    const paymentMethod = page.getByRole('radio', {
      name: 'Direct Bank Transfer'
    });

    await paymentMethod.check();

    await expect(paymentMethod).toBeChecked();

    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(
      page.getByRole('heading', { name: 'Order success!' })
    ).toBeVisible();
  });

  test('Realizar pagamento com Mobile Banking', async ({ page }) => {

    const paymentMethod = page.getByRole('radio', {
      name: 'Mobile Banking'
    });

    await paymentMethod.check();

    await expect(paymentMethod).toBeChecked();

    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(
      page.getByRole('heading', { name: 'Order success!' })
    ).toBeVisible();
  });

  test('Realizar pagamento com Paypal', async ({ page }) => {

    const paymentMethod = page.getByRole('radio', {
      name: 'Paypal'
    });

    await paymentMethod.check();

    await expect(paymentMethod).toBeChecked();

    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(
      page.getByRole('heading', { name: 'Order success!' })
    ).toBeVisible();
  });

});