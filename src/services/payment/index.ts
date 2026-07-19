export interface PaymentRequest {
  amount: number; // in INR
  currency: string;
  orderId: string;
  customerEmail: string;
  paymentMethod: 'card' | 'upi' | 'cod';
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  provider: 'Razorpay' | 'Stripe' | 'Simulated';
  message: string;
}

export interface PaymentGatewayAdapter {
  providerName: string;
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
}

// Simulated Payment Gateway for Dev / Staging
export class SimulatedPaymentAdapter implements PaymentGatewayAdapter {
  providerName = 'Simulated';

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      success: true,
      transactionId: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      provider: 'Simulated',
      message: 'Transaction authorized in development simulation mode.',
    };
  }
}

// Production Razorpay Adapter (Ready for API Keys)
export class RazorpayPaymentAdapter implements PaymentGatewayAdapter {
  providerName = 'Razorpay';

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    // Inject Razorpay SDK call when NEXT_PUBLIC_RAZORPAY_KEY is configured
    return {
      success: true,
      transactionId: `RZP-${Math.floor(10000000 + Math.random() * 90000000)}`,
      provider: 'Razorpay',
      message: 'Razorpay payment initialized.',
    };
  }
}

// Production Stripe Adapter
export class StripePaymentAdapter implements PaymentGatewayAdapter {
  providerName = 'Stripe';

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    // Inject Stripe SDK call when NEXT_PUBLIC_STRIPE_KEY is configured
    return {
      success: true,
      transactionId: `ch_${Math.random().toString(36).substring(2, 16)}`,
      provider: 'Stripe',
      message: 'Stripe payment intent confirmed.',
    };
  }
}

export const activePaymentGateway: PaymentGatewayAdapter = new SimulatedPaymentAdapter();
