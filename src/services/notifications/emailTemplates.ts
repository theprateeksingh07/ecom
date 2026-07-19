export interface EmailData {
  recipientName: string;
  recipientEmail: string;
  subject: string;
  orderNumber?: string;
  trackingNumber?: string;
  voucherCode?: string;
  amount?: string;
  resetLink?: string;
}

export class EmailTemplateEngine {
  private static baseLayout(title: string, bodyContent: string): string {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAFAF8; color: #171717; margin: 0; padding: 40px 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #ECEAE6; padding: 40px; }
          .header { text-align: center; border-bottom: 1px solid #ECEAE6; padding-bottom: 24px; margin-bottom: 32px; }
          .logo { font-size: 18px; font-weight: 600; letter-spacing: 0.25em; text-transform: uppercase; color: #171717; text-decoration: none; }
          .title { font-size: 20px; font-weight: 300; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 16px; color: #171717; }
          .content { font-size: 14px; line-height: 1.6; color: #444444; margin-bottom: 32px; }
          .footer { border-top: 1px solid #ECEAE6; padding-top: 24px; text-align: center; font-size: 11px; color: #888888; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; }
          .btn { display: inline-block; background: #171717; color: #FAFAF8; padding: 14px 28px; font-size: 12px; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; text-decoration: none; margin-top: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <a href="https://novaire-studios.com" class="logo">NOVAIRE</a>
          </div>
          <div class="title">${title}</div>
          <div class="content">
            ${bodyContent}
          </div>
          <div class="footer">
            NOVAIRE Studios • Architectural Minimal Menswear • Est. 2026
          </div>
        </div>
      </body>
      </html>
    `;
  }

  static renderOrderConfirmation(data: EmailData): string {
    const body = `
      <p>Dear ${data.recipientName},</p>
      <p>Thank you for choosing NOVAIRE. Your order <strong>#${data.orderNumber}</strong> has been received and is currently being tailored with care at our atelier warehouse.</p>
      <p>We will dispatch your parcel shortly via express carrier.</p>
      <a href="https://novaire-studios.com/order-tracking?id=${data.orderNumber}" class="btn">Track Order Progress</a>
    `;
    return this.baseLayout('Order Confirmation', body);
  }

  static renderShippingDispatch(data: EmailData): string {
    const body = `
      <p>Dear ${data.recipientName},</p>
      <p>Your order <strong>#${data.orderNumber}</strong> has been dispatched under Airway Bill (AWB) <strong>${data.trackingNumber}</strong>.</p>
      <a href="https://novaire-studios.com/order-tracking?id=${data.orderNumber}" class="btn">View Live Courier Status</a>
    `;
    return this.baseLayout('Parcel Dispatched', body);
  }

  static renderGiftCard(data: EmailData): string {
    const body = `
      <p>Dear ${data.recipientName},</p>
      <p>You have been presented with a digital NOVAIRE Atelier Gift Pass valued at <strong>${data.amount}</strong>.</p>
      <p>Your Voucher Access Code: <strong>${data.voucherCode}</strong></p>
      <a href="https://novaire-studios.com/shop" class="btn">Redeem Voucher</a>
    `;
    return this.baseLayout('Digital Gift Pass', body);
  }
}
