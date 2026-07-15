# LearnIt Monetization & Paywall Manual

## 1. The Paywall Engine
The paywall is evaluated at the `Slide` level, making it highly granular.

- Every `Slide` has a boolean `isPreview`.
- When a `User` requests a Lesson:
  1. The server checks the `Enrollment` table.
  2. If an active enrollment exists, the user gets all slides.
  3. If no enrollment exists, the server filters the payload to **only** include slides where `isPreview == true`.
  4. If the filtered array is empty, the user is presented with a **Premium Checkout Lock** screen, halting all progress.

## 2. Commission Splits & Ledgers
The platform handles a multi-party payout system whenever a User purchases a Course.

### The Models
- **`Transaction`:** The raw purchase event (e.g., User $50 for Course X).
- **`Affiliate`:** Promotional team members with a unique `referralCode`.
- **`Ledger`:** The sliced-up pieces of a Transaction.

### How it Works (Theoretical Flow)
When a $100 purchase is completed:
1. A `Transaction` is created for $100.
2. The server creates three `Ledger` entries:
   - **Platform:** $30 (30%)
   - **Instructor:** $55 (55%)
   - **Affiliate:** $15 (15%)
3. The Super Admin can view all of these entries via the Citadel OS Financials dashboard (`/super-admin/financials`).
