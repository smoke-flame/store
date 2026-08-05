import type { IEmail } from './mailer.types';

export type TEmailParams = {
  email: string;
  text: string;
  subject: string;
};

export class Email implements IEmail {
  address: string;
  subject: string;
  text: string;

  constructor(params: TEmailParams) {
    this.address = params.email;
    this.subject = params.subject;
    this.text = params.text;
  }
}
