import { faker } from '@faker-js/faker';

export class CheckoutFactory {
  static create() {
   return {
      fname: faker.person.firstName(),
      lname: faker.person.lastName(),
      cname: faker.company.name(),
      email: faker.internet.email(),
      country: 'usa',
      city: 'Afghanistan',
      zip: faker.location.zipCode(),
      address: faker.location.streetAddress(),
      message: faker.lorem.sentence()
    };
  }
}