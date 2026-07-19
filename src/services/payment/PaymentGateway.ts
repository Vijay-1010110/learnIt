export interface PaymentGateway {
  /**
   * Creates a checkout session for a one-time course purchase.
   * Returns the URL to redirect the user to.
   */
  createCourseCheckout(userId: string, courseId: string, amount: number, authorId: string): Promise<string>;

  /**
   * Creates a checkout session for a recurring subscription.
   * Returns the URL to redirect the user to.
   */
  createSubscription(userId: string, priceId: string): Promise<string>;

  /**
   * Validates and processes an incoming webhook request from the provider.
   * This method should verify the signature and return the standardized event type and data.
   */
  handleWebhook(payload: string, signature: string): Promise<PaymentWebhookEvent>;
}

export type PaymentWebhookEvent = {
  type: 'COURSE_PURCHASE' | 'SUBSCRIPTION_CREATED' | 'UNKNOWN';
  data: {
    userId?: string;
    courseId?: string;
    authorId?: string;
    amount?: number;
    subscriptionId?: string;
  };
};
