import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function PatientsPage() {
  return (
    <ModulePlaceholder
      title="Patient Management"
      description="Branch-scoped patient registry, demographic records, and visit history."
      plannedScope={[
        'Unique medical record numbers (MRN) with duplicate detection.',
        'Role-restricted access to clinical and contact information.',
        'Visit timeline linking appointments, diagnostics, and invoices.',
      ]}
    />
  );
}
