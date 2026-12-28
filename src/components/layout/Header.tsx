'use client';

import { Building2, LogOut, Menu } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ROLE_LABELS, type UserProfile } from '@/types/auth';

interface HeaderProps {
  user: UserProfile;
  onOpenSidebar: () => void;
  onLogout: () => void;
  isLoggingOut: boolean;
}

export function Header({
  user,
  onOpenSidebar,
  onLogout,
  isLoggingOut,
}: HeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border-subtle bg-surface px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="rounded-md p-1.5 text-ink-secondary hover:bg-muted hover:text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs text-ink-secondary">
          <Building2 className="h-3.5 w-3.5 text-forest" />
          <span className="font-medium text-ink">
            {user.primaryBranch ? user.primaryBranch.name : 'All Branches'}
          </span>
          {user.primaryBranch && (
            <span className="hidden font-mono text-[11px] text-ink-secondary sm:inline">
              ({user.primaryBranch.code})
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge variant="sage" className="hidden sm:inline-flex">
          {ROLE_LABELS[user.role]}
        </Badge>

        <div className="flex items-center gap-2.5 border-l border-border-subtle pl-3">
          <div className="text-right">
            <p className="text-xs font-medium text-ink">{user.fullName}</p>
            <p className="font-mono text-[11px] text-ink-secondary">
              {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            title="Sign out"
            className="rounded-md p-1.5 text-ink-secondary hover:bg-muted hover:text-ink disabled:opacity-50"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
