import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function DoctorsPage() {
  return (
    <ModulePlaceholder
      title="Doctor Management"
      description="Physician rosters, specializations, consultation fees, and branch schedules."
      plannedScope={[
        'Multi-branch doctor assignments and weekly availability templates.',
        'Leave overrides and room allocation rules.',
        'Consultation fee schedules per branch and service type.',
      ]}
    />
  );
}
