export interface EmailPayload {
  to: string;
  subject: string;
  htmlBody: string;
}

export interface SmsPayload {
  toPhone: string;
  message: string;
}

export interface NotificationService {
  sendOrderConfirmationEmail(payload: EmailPayload): Promise<boolean>;
  sendShippingSms(payload: SmsPayload): Promise<boolean>;
}

export class ConsoleNotificationService implements NotificationService {
  async sendOrderConfirmationEmail(payload: EmailPayload): Promise<boolean> {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[Email Notification Dispatched] To: ${payload.to} | Subject: ${payload.subject}`);
    }
    return true;
  }

  async sendShippingSms(payload: SmsPayload): Promise<boolean> {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[SMS Notification Dispatched] To: ${payload.toPhone} | Message: ${payload.message}`);
    }
    return true;
  }
}

export const activeNotificationService: NotificationService = new ConsoleNotificationService();
