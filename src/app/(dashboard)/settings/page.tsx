import { ModulePlaceholder } from '@/components/dashboard/ModulePlaceholder';

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Branch Settings"
      description="Branch profile, operating hours, room configuration, and staff role assignments."
      plannedScope={[
        'Branch operating hours, contact details, and active status.',
        'Role-based staff onboarding and branch assignment.',
        'Super Admin multi-branch configuration controls.',
      ]}
    />
  );
}
