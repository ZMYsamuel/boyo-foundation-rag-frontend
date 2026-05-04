import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Logo } from './Logo';
import { cn } from '@/lib/cn';

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelectSession = (sessionId: string) => {
    navigate(`/chat/${sessionId}`);
  };

  const activeSessionId = location.pathname.startsWith('/chat/')
    ? location.pathname.split('/')[2]
    : undefined;

  return (
    <div className="flex h-full bg-[var(--color-bg)]">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <Sidebar
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
        />
      </div>

      {/* Mobile sidebar overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/40 md:hidden',
          mobileOpen ? 'block' : 'hidden',
        )}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 transition-transform md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <Sidebar
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
          onClose={() => setMobileOpen(false)}
        />
      </div>

      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-white px-3 py-2.5 md:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[var(--color-fg-muted)] hover:bg-[var(--color-surface-muted)]"
            aria-label="開啟選單"
          >
            <Menu size={20} />
          </button>
          <Logo size={28} />
          <div className="w-9" />
        </div>

        <div className="relative flex-1 overflow-hidden">
          <Outlet />
        </div>
      </main>

      {/* Hidden, retained import to avoid TS unused warnings if any */}
      <X className="hidden" />
    </div>
  );
}
