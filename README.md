# 博幼 文件 QA 機器人 — 前端

第 5 組 課程專案：基於 RAG 技術的本地端文件問答系統，**前端**。

對應後端：[boyo-foundation-rag-backend](https://github.com/110062327/boyo-foundation-rag-backend)

## 技術選型

- Vite 8 + React 19 + TypeScript
- TailwindCSS v4（透過 `@tailwindcss/vite`）
- React Router v7
- lucide-react（icons）
- 暫不串接 API：所有畫面以 `src/lib/mockData.ts` 中的假資料呈現，便於 URS 截圖與設計討論。

## 目錄結構

```
src/
├── App.tsx                # 路由
├── main.tsx
├── index.css              # Tailwind v4 + Boyo 主題 tokens
├── components/
│   ├── AppShell.tsx       # 含側欄的主版型
│   ├── Sidebar.tsx        # 對話列表 + 文件管理導覽 + 使用者卡
│   └── Logo.tsx
├── pages/
│   ├── LoginPage.tsx      # 登入頁（含品牌文案）
│   ├── ChatPage.tsx       # 聊天 + 來源依據展開 + 動作列
│   └── DocumentsPage.tsx  # 文件清單 + 上傳對話框 + 處理進度
└── lib/
    ├── types.ts
    ├── mockData.ts        # 假資料（規章名稱、問答、來源）
    ├── format.ts
    └── cn.ts
```

## 主題

主色取自博幼基金會官網視覺：
- **深藍** (`--color-primary` `#1f3052`)：嚴肅、可信任的內部工具基調
- **暖橘** (`--color-accent` `#ec5a1f`)：CTA 與重點強調
- **奶油白** (`--color-surface` `#fbf9f4`)：教育/慈善溫度感
- 字型：Noto Sans TC（繁體中文）

## 開發

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## 路由

- `/login` — 登入頁（mock，按下登入即跳到 `/chat`）
- `/chat` — 新對話（空狀態 + 建議問題）
- `/chat/:sessionId` — 既有對話
- `/documents` — 文件管理

## 待辦

- [ ] 與後端對齊 API 介面（`GET /api/files`、`GET /api/chat/history` 等需後端補齊）
- [ ] 串接 SSE / WebSocket 以支援串流回答
- [ ] 真正的登入與 auth token 流程
- [ ] 響應式：平板版細部調整
