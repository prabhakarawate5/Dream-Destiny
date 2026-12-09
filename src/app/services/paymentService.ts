/**
 * Payment service.
 *
 * PAYMENT_MODE = 'demo' → payments are SIMULATED. No money is charged.
 * To accept real money, connect a gateway (Razorpay / Cashfree / PayU / Stripe India):
 *   1. Create the order on a SERVER (e.g. a Supabase Edge Function) – never in the browser.
 *   2. Open the gateway's checkout with the order id.
 *   3. Verify the payment signature on the server, then call createBooking.
 * Then set PAYMENT_MODE = 'live' and replace processPayment() below.
 *
 * Card numbers / CVV are NEVER stored – only brand + last 4 digits for the receipt.
 */
export const PAYMENT_MODE: 'demo' | 'live' = 'demo';

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet';

export const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank', 'Punjab National Bank', 'Bank of Baroda', 'Yes Bank', 'IDFC FIRST Bank', 'Canara Bank'];
export const WALLETS = ['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik', 'Freecharge'];
export const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM'];

export const luhn = (num: string) => {
  const d = num.replace(/\D/g, '');
  if (d.length < 12) return false;
  let sum = 0, alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = parseInt(d[i], 10);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
};

export const cardBrand = (num: string) => {
  const d = num.replace(/\D/g, '');
  if (/^4/.test(d)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard';
  if (/^3[47]/.test(d)) return 'Amex';
  if (/^(60|65|81|82|508)/.test(d)) return 'RuPay';
  return 'Card';
};

export const validUPI = (id: string) => /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(id.trim());

export const validExpiry = (v: string) => {
  const m = v.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) return false;
  const mm = +m[1], yy = 2000 + +m[2];
  if (mm < 1 || mm > 12) return false;
  const end = new Date(yy, mm, 0, 23, 59, 59);
  return end >= new Date();
};

export interface PaymentRequest {
  method: PaymentMethod;
  amount: number;
  detail: string; // safe, display-only (e.g. "Visa •••• 4242", "name@upi", "HDFC Bank")
}
export interface PaymentResult { success: boolean; transactionId: string; mode: 'demo' | 'live'; message?: string }

export async function processPayment(req: PaymentRequest): Promise<PaymentResult> {
  // ----- DEMO SIMULATION: replace with real gateway call -----
  await new Promise((r) => setTimeout(r, 2200));
  return {
    success: true,
    mode: PAYMENT_MODE,
    transactionId: 'TXN' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(),
  };
}
