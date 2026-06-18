import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillForm(data: any) {
    await this.page.locator('#fname').fill(data.fname);
    await this.page.locator('#lname').fill(data.lname);
    await this.page.locator('#cname').fill(data.cname);
    await this.page.locator('#email').fill(data.email);

    if (data.country !== '') {
    await this.page.locator('#country').selectOption(data.country);
  }

    if (data.city !== '') {
      await this.page.locator('#city').selectOption(data.city);
    }

    await this.page.locator('#zip').fill(data.zip);
    await this.page.locator('#faddress').fill(data.address);
    await this.page.locator('#messages').fill(data.message);
  }

  async save() {
    await this.page.locator('#materialUnchecked').check();
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  successMessage() {
    return this.page.getByText(
      'Billings Information registred with success!'
    );
  }

  errorMessage() {
    return this.page.locator('#errorMessageFirstName');
  }
}