import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck, Server, KeyRound } from 'lucide-react';
import { Logo } from '@/components/Logo';

export function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('staff-0427');
  const [password, setPassword] = useState('••••••••');

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
      {/* Left brand panel */}
      <div className="relative hidden flex-col justify-between bg-[var(--color-primary)] p-12 text-white lg:flex">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="22"
                height="22"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <circle cx="12" cy="14" r="2.5" fill="currentColor" stroke="none" />
                <path d="M9 17h6" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-semibold">博幼 Boyo Bot</span>
              <span className="text-xs text-white/60">文件 QA 機器人</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight">
            告別「大海撈針」<br />
            找文件，問問題就好。
          </h1>
          <p className="max-w-md text-white/70">
            針對博幼基金會內部規章、人事辦法與業務 SOP 提供本地端、資安可控的智慧問答服務，協助新進同仁快速上手。
          </p>

          <ul className="space-y-3 pt-2 text-sm text-white/85">
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 shrink-0 text-[var(--color-boyo-orange-300)]" size={18} />
              <span>
                <strong className="text-white">資料零外流</strong>　所有問題與文件僅在基金會內部主機處理，不傳送至任何雲端服務
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Server className="mt-0.5 shrink-0 text-[var(--color-boyo-orange-300)]" size={18} />
              <span>
                <strong className="text-white">本地端 LLM</strong>　採用 Ollama 部署的開源大型語言模型，獨立於外部 API
              </span>
            </li>
            <li className="flex items-start gap-3">
              <KeyRound className="mt-0.5 shrink-0 text-[var(--color-boyo-orange-300)]" size={18} />
              <span>
                <strong className="text-white">回答可追溯</strong>　每一筆答覆均附原始文件來源頁碼，方便交叉驗證
              </span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-white/50">
          © 2026 博幼社會福利基金會 · 內部使用系統 v1.0
        </p>

        {/* decorative shapes */}
        <div className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[var(--color-accent)] opacity-15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-[var(--color-boyo-teal-500)] opacity-15 blur-3xl" />
      </div>

      {/* Right login form */}
      <div className="flex flex-col justify-center bg-[var(--color-surface)] px-6 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 flex justify-center lg:hidden">
            <Logo />
          </div>

          <h2 className="text-2xl font-semibold text-[var(--color-fg)]">登入系統</h2>
          <p className="mt-1.5 text-sm text-[var(--color-fg-muted)]">
            請使用基金會配發之內部帳號登入。
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/chat');
            }}
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--color-fg-muted)]">
                員工編號
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-fg-muted)]"
                />
                <input
                  className="input-base pl-10"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--color-fg-muted)]">
                密碼
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-fg-muted)]"
                />
                <input
                  type="password"
                  className="input-base pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[var(--color-fg-muted)]">
                <input type="checkbox" className="h-3.5 w-3.5 accent-[var(--color-primary)]" />
                記住此裝置
              </label>
              <a className="text-[var(--color-accent)] hover:underline" href="#">
                忘記密碼？
              </a>
            </div>

            <button type="submit" className="btn-primary w-full justify-center">
              登入
            </button>
          </form>

          <p className="mt-8 rounded-xl border border-[var(--color-border)] bg-white p-3 text-xs leading-relaxed text-[var(--color-fg-muted)]">
            <strong className="text-[var(--color-fg)]">資安提醒</strong>　本系統僅限基金會內部使用。請勿在外部網路或公用電腦上輸入帳號密碼，並避免上傳含個人資料之文件至非授權系統。
          </p>
        </div>
      </div>
    </div>
  );
}
