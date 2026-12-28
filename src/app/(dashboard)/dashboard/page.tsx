import { SystemHealthCard } from '@/components/dashboard/SystemHealthCard';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SAMPLE_SHIFT_QUEUE = [
  {
    token: 'DHK-N-104',
    department: 'General Medicine',
    clinician: 'Dr. Farhana Rahman',
    scheduled: '09:30',
    status: 'In Consultation',
  },
  {
    token: 'DHK-N-105',
    department: 'Cardiology',
    clinician: 'Dr. Mahmudul Hasan',
    scheduled: '09:45',
    status: 'Checked In',
  },
  {
    token: 'DHK-N-106',
    department: 'Pathology Lab',
    clinician: 'Lab Station 02',
    scheduled: '10:00',
    status: 'Sample Collected',
  },
] as const;

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-ink">
            Operational Overview
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Branch operational shell and live platform health verification.
          </p>
        </div>
        <Badge variant="sage">Phase 1 · Foundation</Badge>
      </div>

      <SystemHealthCard />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">
                Active Branch Context
              </span>
              <Badge variant="neutral">Sample Preview</Badge>
            </div>
            <p className="mt-2 font-mono text-base font-semibold text-ink">
              DHK-NORTH
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              Dhaka North Diagnostic & Clinic
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">
                Consulting Rooms
              </span>
              <Badge variant="neutral">Sample Preview</Badge>
            </div>
            <p className="mt-2 font-mono text-base font-semibold text-ink">
              06 Active
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              Live room occupancy connects in Phase 3
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">
                Diagnostic Pipeline
              </span>
              <Badge variant="neutral">Sample Preview</Badge>
            </div>
            <p className="mt-2 font-mono text-base font-semibold text-ink">
              Ready
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              Socket.IO realtime updates configured
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Sample Shift Queue Structure</CardTitle>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Illustrative fictional rows showing clinical table hierarchy. Live
              data will replace this once appointment & queue modules are built.
            </p>
          </div>
          <Badge variant="warning">Fictional Sample Data</Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-muted/50 text-xs font-medium text-ink-secondary">
                  <th className="px-5 py-2.5">Token</th>
                  <th className="px-5 py-2.5">Department</th>
                  <th className="px-5 py-2.5">Assigned Clinician / Station</th>
                  <th className="px-5 py-2.5">Slot</th>
                  <th className="px-5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {SAMPLE_SHIFT_QUEUE.map((row) => (
                  <tr key={row.token} className="hover:bg-muted/30">
                    <td className="px-5 py-3 font-mono text-xs font-medium text-ink">
                      {row.token}
                    </td>
                    <td className="px-5 py-3 text-xs text-ink">
                      {row.department}
                    </td>
                    <td className="px-5 py-3 text-xs text-ink-secondary">
                      {row.clinician}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-ink-secondary">
                      {row.scheduled}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="neutral">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
