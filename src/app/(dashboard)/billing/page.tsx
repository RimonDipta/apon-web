import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function BillingPage() {
  return (
    <ModulePlaceholder
      title="Billing & Payments"
      description="Server-verified invoicing, payment ledger, refunds, and daily reconciliation."
      plannedScope={[
        'Transaction-safe invoice generation from appointments and lab orders.',
        'Server-calculated totals, discounts, and tax rules.',
        'Immutable payment and refund audit trail.',
      ]}
    />
  );
}
