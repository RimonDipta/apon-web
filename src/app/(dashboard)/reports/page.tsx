import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function ReportsPage() {
  return (
    <ModulePlaceholder
      title="Operational Reports"
      description="Branch revenue, clinician utilization, and diagnostic turnaround analytics."
      plannedScope={[
        'Branch-filtered daily and monthly financial summaries.',
        'Appointment volume and diagnostic turnaround metrics via Recharts.',
        'Exportable operational summaries for branch leadership.',
      ]}
    />
  );
}
