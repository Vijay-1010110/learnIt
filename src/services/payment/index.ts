import { PaymentGateway } from './PaymentGateway';
import { StripeProvider } from './StripeProvider';

// Factory pattern to return the configured payment gateway
export function getPaymentGateway(): PaymentGateway {
  // In the future, this can check process.env.PAYMENT_PROVIDER
  // e.g., if (process.env.PAYMENT_PROVIDER === 'paypal') return new PayPalProvider();
  
  return new StripeProvider();
}
