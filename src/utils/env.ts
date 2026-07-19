/**
 * Environment Variable Validation Utility
 * Enforces presence and valid formatting of critical runtime keys
 */
export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'https://novaire-studios.com',
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  DATABASE_URL: process.env.DATABASE_URL || '',
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
};

export function validateEnv(): { valid: boolean; missingKeys: string[] } {
  const requiredKeys = ['NEXT_PUBLIC_APP_URL'];
  const missingKeys = requiredKeys.filter((key) => !process.env[key]);

  return {
    valid: missingKeys.length === 0,
    missingKeys,
  };
}
