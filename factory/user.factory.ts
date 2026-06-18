import { faker } from '@faker-js/faker';

export class UserFactory {

  static create() {
    return {
      email: faker.internet.email(),
      password: faker.internet.password()
    };
  }

}