import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function DiagnosticsPage() {
  return (
    <ModulePlaceholder
      title="Diagnostic Management"
      description="Lab test orders, sample tracking, result entry, and report verification."
      plannedScope={[
        'Test catalog with branch-specific pricing and turnaround times.',
        'Sample collection barcode tracking and lab technician worklists.',
        'Doctor sign-off and verified diagnostic report release.',
      ]}
    />
  );
}
