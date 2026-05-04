import { useState } from 'react';
import {
  Upload,
  FileText,
  Trash2,
  Search,
  CheckCircle2,
  Loader2,
  AlertCircle,
  HardDrive,
  Layers,
  Calendar,
  Plus,
} from 'lucide-react';
import { mockDocuments } from '@/lib/mockData';
import type { DocumentRecord } from '@/lib/types';
import { formatDateTime, formatSize } from '@/lib/format';
import { cn } from '@/lib/cn';

export function DocumentsPage() {
  const [docs, setDocs] = useState<DocumentRecord[]>(mockDocuments);
  const [query, setQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const filtered = docs.filter((d) =>
    d.fileName.toLowerCase().includes(query.toLowerCase()),
  );
  const totalChunks = docs.reduce((acc, d) => acc + (d.chunks ?? 0), 0);
  const totalSize = docs.reduce((acc, d) => acc + d.sizeKB, 0);

  return (
    <div className="flex h-full flex-col bg-[var(--color-surface)]">
      <header className="border-b border-[var(--color-border)] bg-white px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">文件管理</h1>
            <p className="text-xs text-[var(--color-fg-muted)]">
              管理已索引之規章文件，上傳新檔案後系統會自動切片並建立向量索引。
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="btn-accent"
          >
            <Plus size={16} />
            上傳新文件
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto max-w-6xl">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard
              icon={<FileText size={16} />}
              label="已索引文件"
              value={`${docs.filter((d) => d.status === 'ready').length} 份`}
              hint={
                docs.filter((d) => d.status === 'processing').length > 0
                  ? `${docs.filter((d) => d.status === 'processing').length} 份處理中`
                  : '全部就緒'
              }
            />
            <StatCard
              icon={<Layers size={16} />}
              label="向量切片總數"
              value={totalChunks.toLocaleString()}
              hint="儲存於本地 ChromaDB"
            />
            <StatCard
              icon={<HardDrive size={16} />}
              label="累計檔案大小"
              value={formatSize(totalSize)}
              hint={`平均每份 ${formatSize(Math.round(totalSize / docs.length))}`}
            />
          </div>

          {/* Search */}
          <div className="relative mt-6">
            <Search
              size={15}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-fg-muted)]"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋文件名稱…"
              className="input-base pl-10"
            />
          </div>

          {/* Table */}
          <div className="card mt-4 overflow-hidden">
            <div className="grid grid-cols-[1fr_120px_120px_140px_72px] items-center border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-fg-muted)]">
              <span>檔案名稱</span>
              <span>狀態</span>
              <span>切片數</span>
              <span>上傳時間</span>
              <span className="text-right">操作</span>
            </div>

            {filtered.length === 0 ? (
              <div className="px-5 py-12 text-center text-sm text-[var(--color-fg-muted)]">
                找不到符合的文件
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {filtered.map((doc) => (
                  <DocumentRow
                    key={doc.fileId}
                    doc={doc}
                    onDelete={() =>
                      setDocs((prev) => prev.filter((d) => d.fileId !== doc.fileId))
                    }
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {showUpload && <UploadDialog onClose={() => setShowUpload(false)} />}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="card flex items-start gap-3 p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-boyo-navy-100)] text-[var(--color-primary)]">
        {icon}
      </div>
      <div>
        <div className="text-xs text-[var(--color-fg-muted)]">{label}</div>
        <div className="mt-0.5 text-xl font-semibold tracking-tight">{value}</div>
        <div className="mt-0.5 text-[11px] text-[var(--color-fg-muted)]">{hint}</div>
      </div>
    </div>
  );
}

function DocumentRow({
  doc,
  onDelete,
}: {
  doc: DocumentRecord;
  onDelete: () => void;
}) {
  return (
    <li className="grid grid-cols-[1fr_120px_120px_140px_72px] items-center px-5 py-3 transition hover:bg-[var(--color-surface)]">
      <div className="flex items-center gap-3 pr-3">
        <div
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
            doc.status === 'ready' && 'bg-[var(--color-boyo-cream-100)] text-[var(--color-boyo-orange-700)]',
            doc.status === 'processing' && 'bg-[var(--color-boyo-navy-100)] text-[var(--color-primary)]',
            doc.status === 'failed' && 'bg-red-50 text-red-700',
          )}
        >
          <FileText size={16} />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{doc.fileName}</div>
          <div className="mt-0.5 text-[11px] text-[var(--color-fg-muted)]">
            {doc.fileId} · {doc.pages} 頁 · {formatSize(doc.sizeKB)}
          </div>
        </div>
      </div>
      <StatusPill status={doc.status} />
      <div className="text-sm tabular-nums text-[var(--color-fg-muted)]">
        {doc.chunks ? doc.chunks.toLocaleString() : '—'}
      </div>
      <div className="flex items-center gap-1 text-[12px] text-[var(--color-fg-muted)]">
        <Calendar size={12} />
        {formatDateTime(doc.uploadedAt).slice(0, 16)}
      </div>
      <div className="flex justify-end">
        <button
          onClick={onDelete}
          className="rounded-lg p-2 text-[var(--color-fg-muted)] transition hover:bg-red-50 hover:text-red-600"
          aria-label={`刪除 ${doc.fileName}`}
          title="刪除文件"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </li>
  );
}

function StatusPill({ status }: { status: DocumentRecord['status'] }) {
  if (status === 'ready') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
        <CheckCircle2 size={11} /> 已索引
      </span>
    );
  }
  if (status === 'processing') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-boyo-navy-100)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-primary)]">
        <Loader2 size={11} className="animate-spin" /> 向量化中
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700">
      <AlertCircle size={11} /> 失敗
    </span>
  );
}

function UploadDialog({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState<'idle' | 'parsing' | 'embedding' | 'done'>(
    'idle',
  );
  const [progress, setProgress] = useState(0);

  const start = () => {
    setStage('parsing');
    let p = 0;
    const interval = setInterval(() => {
      p += 8;
      setProgress(Math.min(p, 100));
      if (p >= 40 && stage === 'parsing') setStage('embedding');
      if (p >= 100) {
        clearInterval(interval);
        setStage('done');
      }
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="card w-full max-w-md p-6">
        <h3 className="text-base font-semibold">上傳規章文件</h3>
        <p className="mt-1 text-xs text-[var(--color-fg-muted)]">
          支援 PDF 格式；系統將自動解析文字與表格、切片並建立向量索引。
        </p>

        {stage === 'idle' ? (
          <>
            <div
              onClick={start}
              className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-10 text-center transition hover:border-[var(--color-primary)] hover:bg-[var(--color-boyo-navy-50)]"
            >
              <Upload className="text-[var(--color-fg-muted)]" size={28} />
              <p className="mt-3 text-sm font-medium">
                點擊或拖曳檔案至此處
              </p>
              <p className="mt-1 text-[11px] text-[var(--color-fg-muted)]">
                檔案大小上限 50 MB · 僅接受 PDF
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={onClose} className="btn-ghost">
                取消
              </button>
            </div>
          </>
        ) : (
          <div className="mt-5">
            <div className="space-y-3">
              <ProgressStep
                label="PDF 解析（含表格→自然語言）"
                state={
                  stage === 'parsing'
                    ? 'active'
                    : 'done'
                }
              />
              <ProgressStep
                label="文件切片與向量化（Embedding）"
                state={
                  stage === 'embedding'
                    ? 'active'
                    : stage === 'done'
                      ? 'done'
                      : 'pending'
                }
              />
              <ProgressStep
                label="寫入向量資料庫"
                state={stage === 'done' ? 'done' : 'pending'}
              />
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
              <div
                className="h-full bg-[var(--color-accent)] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-[var(--color-fg-muted)]">
              {stage === 'done'
                ? '處理完成！文件已可供查詢。'
                : `處理中… ${progress}%`}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={onClose}
                className={stage === 'done' ? 'btn-primary' : 'btn-ghost'}
              >
                {stage === 'done' ? '完成' : '在背景繼續'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProgressStep({
  label,
  state,
}: {
  label: string;
  state: 'pending' | 'active' | 'done';
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
          state === 'done' && 'bg-emerald-100 text-emerald-700',
          state === 'active' && 'bg-[var(--color-boyo-navy-100)] text-[var(--color-primary)]',
          state === 'pending' && 'bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]',
        )}
      >
        {state === 'done' ? (
          <CheckCircle2 size={14} />
        ) : state === 'active' ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
        )}
      </div>
      <span
        className={cn(
          state === 'pending' && 'text-[var(--color-fg-muted)]',
        )}
      >
        {label}
      </span>
    </div>
  );
}
