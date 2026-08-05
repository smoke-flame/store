export type EmailPayload = {
  email: string;
  text: string;
  subject: string;
};

export class EmailMessage {
  email: string;
  text: string;
  subject: string;

  constructor(payload: EmailPayload) {
    this.email = payload.email;
    this.text = payload.text;
    this.subject = payload.subject;
  }

  static fromMessage(payload: Buffer<ArrayBufferLike>): EmailMessage {
    return new EmailMessage(JSON.parse(payload.toString()) as EmailPayload);
  }

  toPayload() {
    return {
      email: this.email,
      text: this.text,
      subject: this.subject,
    };
  }
}
