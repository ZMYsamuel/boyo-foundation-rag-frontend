import { NavLink, useNavigate } from 'react-router-dom';
import { MessageSquarePlus, FileText, MessagesSquare, LogOut, Shield } from 'lucide-react';
import { Logo } from './Logo';
import { mockSessions, mockUser } from '@/lib/mockData';
import { formatRelative } from '@/lib/format';
import { cn } from '@/lib/cn';

interface Props {
  activeSessionId?: string;
  onSelectSession?: (sessionId: string) => void;
  onClose?: () => void;
}

export function Sidebar({ activeSessionId, onSelectSession, onClose }: Props) {
  const navigate = useNavigate();

  return (
    <aside className="flex h-full w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="px-5 pt-5 pb-3">
        <Logo />
      </div>

      <div className="px-3 pb-3">
        <button
          className="btn-accent w-full justify-center"
          onClick={() => {
            navigate('/chat');
            onClose?.();
          }}
        >
          <MessagesSquare size={16} />
          開啟新對話
        </button>
      </div>

      <nav className="px-3 pb-2">
        <NavLink
          to="/documents"
          onClick={() => onClose?.()}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition',
              isActive
                ? 'bg-[var(--color-boyo-navy-100)] text-[var(--color-primary)] font-medium'
                : 'text-[var(--color-fg-muted)] hover:bg-[var(--color-surface-muted)]',
            )
          }
        >
          <FileText size={16} />
          文件管理
          <span className="ml-auto rounded-full bg-[var(--color-boyo-navy-100)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-primary)]">
            7
          </span>
        </NavLink>
      </nav>

      <div className="px-5 pt-4 pb-2 text-[11px] font-medium uppercase tracking-wider text-[var(--color-fg-muted)]">
        最近對話
      </div>

      <div className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
        {mockSessions.map((s) => {
          const isActive = s.id === activeSessionId;
          return (
            <button
              key={s.id}
              onClick={() => {
                onSelectSession?.(s.id);
                onClose?.();
              }}
              className={cn(
                'flex w-full flex-col items-start gap-0.5 rounded-xl px-3 py-2 text-left transition',
                isActive
                  ? 'bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                  : 'hover:bg-[var(--color-surface-muted)]',
              )}
            >
              <MessagesSquare
                size={14}
                className={cn(
                  'shrink-0',
                  isActive
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-fg-muted)]',
                )}
              />
              <span
                className={cn(
                  '-mt-4 ml-6 line-clamp-1 text-sm',
                  isActive
                    ? 'font-medium text-[var(--color-fg)]'
                    : 'text-[var(--color-fg)]',
                )}
              >
                {s.title}
              </span>
              <span className="ml-6 text-[11px] text-[var(--color-fg-muted)]">
                {formatRelative(s.updatedAt)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="border-t border-[var(--color-border)] p-3">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-boyo-navy-100)] font-semibold text-[var(--color-primary)]">
            {mockUser.displayName[0]}
          </div>
          <div className="flex flex-1 flex-col">
            <span className="flex items-center gap-1.5 text-sm font-medium">
              {mockUser.displayName}
              {mockUser.role === 'admin' && (
                <Shield
                  size={12}
                  className="text-[var(--color-accent)]"
                  aria-label="管理員"
                />
              )}
            </span>
            <span className="text-[11px] text-[var(--color-fg-muted)]">
              {mockUser.role === 'admin' ? '管理員' : '一般員工'} · {mockUser.userId}
            </span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="rounded-full p-1.5 text-[var(--color-fg-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-fg)]"
            aria-label="登出"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>

      <div className="hidden">
        <MessageSquarePlus />
      </div>
    </aside>
  );
}
