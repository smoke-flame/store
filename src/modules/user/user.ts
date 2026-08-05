export class User {
  firstName: string;
  lastName: string;
  email: string;

  constructor(params: { firstName: string; lastName: string; email: string }) {
    this.firstName = params.firstName;
    this.lastName = params.lastName;
    this.email = params.email;
  }

  toJSON() {
    return {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
    };
  }
}
