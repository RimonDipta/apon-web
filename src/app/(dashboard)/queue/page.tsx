import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function QueuePage() {
  return (
    <ModulePlaceholder
      title="Queue Management"
      description="Live branch waiting room and consultation token progression."
      plannedScope={[
        'Real-time Socket.IO queue updates per branch and consulting room.',
        'Priority triage and walk-in token issuance.',
        'Display board and clinician call-next controls.',
      ]}
    />
  );
}
