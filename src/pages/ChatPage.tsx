import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  FileText,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Check,
} from 'lucide-react';
import { mockSessions } from '@/lib/mockData';
import type { Message, Source } from '@/lib/types';
import { formatTime } from '@/lib/format';
import { cn } from '@/lib/cn';

const SUGGESTED_PROMPTS = [
  '特休假天數怎麼計算？',
  '出差膳雜費可以報多少？',
  '個案資料的調閱權限有哪些規定？',
  '志工的招募流程與資格條件？',
];

export function ChatPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const session = useMemo(
    () => mockSessions.find((s) => s.id === sessionId),
    [sessionId],
  );

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(session?.messages ?? []);
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(session?.messages ?? []);
  }, [session]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isThinking]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = {
      id: `m-${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);
    setTimeout(() => setIsThinking(false), 1500);
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-[var(--color-border)] bg-white px-6 py-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold tracking-tight">
              {session?.title ?? '新對話'}
            </h1>
            <p className="text-xs text-[var(--color-fg-muted)]">
              基於 {7} 份規章文件 · 本地端 RAG · 繁體中文回答
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="flex items-center gap-1.5 rounded-full bg-[var(--color-boyo-cream-100)] px-3 py-1 text-[11px] font-medium text-[var(--color-boyo-navy-700)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
              本地端 LLM 已連線
            </span>
          </div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[var(--color-surface)]">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-8">
          {isEmpty ? (
            <EmptyState onPick={(t) => setInput(t)} />
          ) : (
            <div className="space-y-6">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
              {isThinking && <ThinkingIndicator />}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex items-end gap-2 rounded-2xl border border-[var(--color-border)] bg-white p-2 shadow-[0_1px_3px_rgba(15,23,42,0.05)] focus-within:border-[var(--color-primary)] focus-within:ring-4 focus-within:ring-[var(--color-boyo-navy-100)]">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="輸入您的問題，例如：「特休假怎麼計算？」"
              rows={1}
              className="max-h-40 flex-1 resize-none border-0 bg-transparent px-3 py-2 text-sm leading-relaxed outline-none placeholder:text-[var(--color-fg-muted)]"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim()}
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition',
                input.trim()
                  ? 'bg-[var(--color-primary)] text-white hover:bg-[#162540]'
                  : 'bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]',
              )}
              aria-label="送出問題"
            >
              <Send size={16} />
            </button>
          </div>
          <p className="mt-2 px-1 text-[11px] text-[var(--color-fg-muted)]">
            AI 回答僅供參考，請以正式規章文件為準。所有對話將儲存於本地伺服器供稽核使用。
          </p>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="flex flex-col items-center pt-8 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-boyo-navy-400)] text-white shadow-lg">
        <Sparkles size={26} />
      </div>
      <h2 className="text-xl font-semibold tracking-tight">您好，我是 Boyo Bot</h2>
      <p className="mt-1.5 max-w-md text-sm text-[var(--color-fg-muted)]">
        我可以協助您查詢博幼基金會內部規章與業務流程。請輸入問題，或從下方建議中挑選。
      </p>

      <div className="mt-8 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => onPick(p)}
            className="rounded-xl border border-[var(--color-border)] bg-white p-3.5 text-left text-sm transition hover:border-[var(--color-primary)] hover:bg-[var(--color-boyo-navy-50)]"
          >
            <span className="block font-medium">{p}</span>
            <span className="mt-1 block text-[11px] text-[var(--color-fg-muted)]">
              點擊以使用此問題
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-[var(--color-primary)] px-4 py-2.5 text-white shadow-sm">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          <p className="mt-1 text-right text-[10px] text-white/60">
            {formatTime(message.createdAt)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-boyo-navy-400)] text-white">
        <Sparkles size={15} />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <div className="rounded-2xl rounded-tl-md border border-[var(--color-border)] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <FormattedAnswer text={message.content} />
          {message.sources && message.sources.length > 0 && (
            <SourceList sources={message.sources} />
          )}
        </div>
        <div className="flex items-center gap-1 px-1 text-[var(--color-fg-muted)]">
          <span className="text-[10px]">{formatTime(message.createdAt)}</span>
          <span className="mx-1 text-[var(--color-border-strong)]">·</span>
          <ActionButton icon={<Copy size={12} />} label="複製回答" />
          <ActionButton icon={<RotateCcw size={12} />} label="重新生成" />
          <ActionButton icon={<ThumbsUp size={12} />} label="有幫助" />
          <ActionButton icon={<ThumbsDown size={12} />} label="無幫助" />
        </div>
      </div>
    </div>
  );
}

function FormattedAnswer({ text }: { text: string }) {
  const parts = text.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed text-[var(--color-fg)]">
      {parts.map((p, i) => {
        if (!p.trim()) return <div key={i} className="h-1" />;
        if (p.startsWith('- ')) {
          return (
            <div key={i} className="flex gap-2 pl-1">
              <span className="text-[var(--color-accent)]">•</span>
              <span>{renderInline(p.slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderInline(p)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string) {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[var(--color-primary)]">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{seg}</span>;
  });
}

function SourceList({ sources }: { sources: Source[] }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mt-3 border-t border-dashed border-[var(--color-border)] pt-3">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-1.5 text-[11px] font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
      >
        <FileText size={12} />
        參考來源（{sources.length}）
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {open && (
        <div className="mt-2 space-y-1.5">
          {sources.map((s, i) => (
            <div
              key={i}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-primary)]">
                  <FileText size={11} />
                  {s.fileName}
                  {s.page && (
                    <span className="text-[var(--color-fg-muted)]">
                      · 第 {s.page} 頁
                    </span>
                  )}
                </span>
                <span className="rounded-full bg-[var(--color-boyo-cream-100)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-boyo-orange-700)]">
                  相關度 {(s.score * 100).toFixed(0)}%
                </span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--color-fg-muted)]">
                {s.snippet}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ActionButton({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      title={label}
      aria-label={label}
      className="rounded-md p-1 hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-fg)]"
    >
      {done ? <Check size={12} className="text-[var(--color-success)]" /> : icon}
    </button>
  );
}

function ThinkingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-boyo-navy-400)] text-white">
        <Sparkles size={15} />
      </div>
      <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-[var(--color-border)] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)] [animation-delay:-0.3s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)] [animation-delay:-0.15s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)]" />
        </span>
        <span className="text-xs text-[var(--color-fg-muted)]">
          檢索文件並生成回答中…
        </span>
      </div>
    </div>
  );
}
