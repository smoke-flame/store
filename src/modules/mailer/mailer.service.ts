import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { type IEmail } from './mailer.types';

@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);
  private readonly from = process.env.EMAIL_FROM || 'no-reply@example.com';
  private readonly transporterPromise: Promise<Transporter>;

  constructor() {
    this.transporterPromise = this.buildTransporter();
  }

  private async buildTransporter(): Promise<Transporter> {
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || '587');
    const smtpSecure = process.env.SMTP_SECURE === 'true';
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASSWORD;

    if (smtpHost && smtpUser && smtpPass) {
      this.logger.log('Using SMTP transport from environment configuration');
      return nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
      });
    }

    this.logger.log('No SMTP credentials found, creating Ethereal test account');
    const account = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
      host: account.smtp.host,
      port: account.smtp.port,
      secure: account.smtp.secure,
      auth: {
        user: account.user,
        pass: account.pass,
      },
    });

    this.logger.log(`Ethereal account created: ${account.user}`);
    return transporter;
  }

  async sendMessage(email: IEmail) {
    const transporter = await this.transporterPromise;
    const info = await transporter.sendMail({
      from: this.from,
      to: email.address,
      subject: email.subject,
      text: email.text,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      this.logger.log(`Email preview URL: ${previewUrl}`);
    }

    return {
      messageId: info.messageId,
      previewUrl,
    };
  }
}
