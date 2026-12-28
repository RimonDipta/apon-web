import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function AppointmentsPage() {
  return (
    <ModulePlaceholder
      title="Appointment Management"
      description="Transaction-safe scheduling across doctors, consulting rooms, and branches."
      plannedScope={[
        'Server-enforced slot availability and double-booking prevention.',
        'Check-in, rescheduling, cancellation, and no-show workflows.',
        'Patient self-service booking and receptionist desk scheduling.',
      ]}
    />
  );
}
