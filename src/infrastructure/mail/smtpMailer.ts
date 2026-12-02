import { createTransport } from "nodemailer";
import type { Email } from "./magicLinkEmail";

export interface Mailer {
  send(to: string, email: Email): Promise<void>;
}

export function createSmtpMailer(smtpUrl: string, from: string): Mailer {
  const transport = createTransport(smtpUrl);
  return {
    async send(to, email) {
      await transport.sendMail({ from, to, ...email });
    },
  };
}
