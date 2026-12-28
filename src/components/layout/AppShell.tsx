'use client';

import { useState, type ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { UserProfile } from '@/types/auth';

/**
 * Sample preview operator context used only while authentication endpoints
 * are pending implementation in the next phase.
 */
const PREVIEW_OPERATOR: UserProfile = {
  id: 'usr-preview-01',
  fullName: 'Dr. Rafiqul Islam',
  email: 'rafiq.islam@aponhealth.example',
  role: 'BRANCH_ADMIN',
  branch: {
    id: 'br-dhk-01',
    code: 'DHK-NORTH',
    name: 'Dhaka North Diagnostic & Clinic',
  },
};

export function AppShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      <Sidebar
        role={PREVIEW_OPERATOR.role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          user={PREVIEW_OPERATOR}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
