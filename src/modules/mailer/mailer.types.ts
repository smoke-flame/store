export interface IEmail {
  address: string;
  subject: string;
  text: string;
}

export interface IEmailMessage {
  event: string;
  email: string;
  text: string;
  subject: string;
}
