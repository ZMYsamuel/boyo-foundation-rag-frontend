import { cn } from '@/lib/cn';

interface Props {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: Props) {
  return (
    <div
      className={cn('flex items-center gap-2.5', className)}
      style={{ height: size }}
    >
      <div
        className="flex items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-fg)]"
        style={{ width: size, height: size }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          width={size * 0.55}
          height={size * 0.55}
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <circle cx="12" cy="14" r="2.5" fill="currentColor" stroke="none" />
          <path d="M9 17h6" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-[15px] font-semibold tracking-tight text-[var(--color-fg)]">
          博幼 Boyo Bot
        </span>
        <span className="text-[11px] text-[var(--color-fg-muted)]">
          文件 QA 機器人
        </span>
      </div>
    </div>
  );
}
