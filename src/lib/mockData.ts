import type { DocumentRecord, Session, UserProfile } from './types';

export const mockUser: UserProfile = {
  userId: 'staff-0427',
  displayName: '陳郁文',
  role: 'admin',
};

export const mockDocuments: DocumentRecord[] = [
  {
    fileId: 'DOC_a1b2c3d4',
    fileName: '113年人事管理規章_v3.pdf',
    uploadedAt: '2026-04-21T09:14:00+08:00',
    pages: 47,
    sizeKB: 1820,
    status: 'ready',
    chunks: 312,
  },
  {
    fileId: 'DOC_e5f6g7h8',
    fileName: '請假與差勤辦法_113年修訂.pdf',
    uploadedAt: '2026-04-22T14:02:00+08:00',
    pages: 18,
    sizeKB: 612,
    status: 'ready',
    chunks: 124,
  },
  {
    fileId: 'DOC_i9j0k1l2',
    fileName: '出差費報支注意事項.pdf',
    uploadedAt: '2026-04-25T10:30:00+08:00',
    pages: 12,
    sizeKB: 384,
    status: 'ready',
    chunks: 81,
  },
  {
    fileId: 'DOC_m3n4o5p6',
    fileName: '個案資料保管與隱私處理SOP.pdf',
    uploadedAt: '2026-04-28T16:45:00+08:00',
    pages: 22,
    sizeKB: 728,
    status: 'ready',
    chunks: 156,
  },
  {
    fileId: 'DOC_q7r8s9t0',
    fileName: '志工管理辦法_2026版.pdf',
    uploadedAt: '2026-05-01T11:20:00+08:00',
    pages: 14,
    sizeKB: 462,
    status: 'ready',
    chunks: 98,
  },
  {
    fileId: 'DOC_u1v2w3x4',
    fileName: '社工督導實施要點.pdf',
    uploadedAt: '2026-05-03T08:55:00+08:00',
    pages: 9,
    sizeKB: 256,
    status: 'ready',
    chunks: 64,
  },
  {
    fileId: 'DOC_y5z6a7b8',
    fileName: '114年度員工福利辦法_草案.pdf',
    uploadedAt: '2026-05-04T19:12:00+08:00',
    pages: 6,
    sizeKB: 198,
    status: 'processing',
  },
];

const ts = (d: string) => new Date(d).toISOString();

export const mockSessions: Session[] = [
  {
    id: 'sess-2026-05-04-leave',
    title: '特休假計算方式',
    updatedAt: ts('2026-05-04T20:18:00+08:00'),
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: '我去年 7 月才到職，今年特休應該有幾天？',
        createdAt: ts('2026-05-04T20:14:12+08:00'),
      },
      {
        id: 'm2',
        role: 'ai',
        content:
          '依《請假與差勤辦法》第 8 條規定，員工在同一機構任職滿 6 個月以上未滿 1 年者，給予特別休假 3 日；任職滿 1 年以上未滿 2 年者，給予 7 日。\n\n您 2025 年 7 月到職，至 2026 年 7 月將滿 1 年。在 2026 年 7 月前，您可使用的特休為 **3 日**；2026 年 7 月之後則調整為 **7 日**。建議您於申請前再確認最新版本之規章，或洽人事窗口確認年資計算起算日。',
        createdAt: ts('2026-05-04T20:14:38+08:00'),
        sources: [
          {
            fileName: '請假與差勤辦法_113年修訂.pdf',
            page: 4,
            score: 0.87,
            snippet:
              '第八條　員工於同一機構任職滿六個月以上未滿一年者，給予特別休假三日；滿一年以上未滿二年者，給予特別休假七日…',
          },
          {
            fileName: '113年人事管理規章_v3.pdf',
            page: 12,
            score: 0.74,
            snippet:
              '年資計算以到職日為起算日，員工於本會服務未中斷者，其年資得連續累計…',
          },
        ],
      },
      {
        id: 'm3',
        role: 'user',
        content: '那如果我中間曾經留職停薪 2 個月，年資怎麼算？',
        createdAt: ts('2026-05-04T20:17:05+08:00'),
      },
      {
        id: 'm4',
        role: 'ai',
        content:
          '依規章第 12 條規定，員工經核准之留職停薪期間，**不計入年資**。因此您若曾留職停薪 2 個月，需將該期間自年資中扣除後再計算特休。\n\n以您的情況為例：2025/07 到職、扣除 2 個月留停，至 2026/07 實際年資為 10 個月，仍適用「滿 6 個月未滿 1 年」之 3 日特休標準，待實際年資累積滿 1 年後再行調整。',
        createdAt: ts('2026-05-04T20:17:42+08:00'),
        sources: [
          {
            fileName: '113年人事管理規章_v3.pdf',
            page: 14,
            score: 0.91,
            snippet:
              '第十二條　員工經核准留職停薪者，其留職停薪期間不計入服務年資；惟因公傷病、育嬰、進修等特殊情形，得依個案專案核可。',
          },
        ],
      },
    ],
  },
  {
    id: 'sess-2026-05-03-expense',
    title: '出差費報支標準',
    updatedAt: ts('2026-05-03T15:42:00+08:00'),
    messages: [
      {
        id: 'm5',
        role: 'user',
        content: '到台東出差兩天一夜，膳雜費可以報多少？',
        createdAt: ts('2026-05-03T15:40:00+08:00'),
      },
      {
        id: 'm6',
        role: 'ai',
        content:
          '依《出差費報支注意事項》規定，國內出差膳雜費依地區分為以下標準：\n\n- 台北市、新北市：每日 600 元\n- 直轄市以外之縣市（含台東縣）：每日 500 元\n- 離島地區：每日 700 元\n\n您赴台東出差兩天一夜，膳雜費可報支 **2 日 × 500 元 = 1,000 元**。住宿費另依實報實銷，但每晚不得超過 2,000 元。',
        createdAt: ts('2026-05-03T15:40:38+08:00'),
        sources: [
          {
            fileName: '出差費報支注意事項.pdf',
            page: 3,
            score: 0.93,
            snippet:
              '關於「膳雜費」，其「直轄市以外之縣市」為：每日新台幣500元。關於「膳雜費」，其「離島地區」為：每日新台幣700元。',
          },
        ],
      },
    ],
  },
  {
    id: 'sess-2026-05-02-volunteer',
    title: '志工招募流程',
    updatedAt: ts('2026-05-02T10:30:00+08:00'),
    messages: [],
  },
  {
    id: 'sess-2026-04-30-privacy',
    title: '個案資料調閱權限',
    updatedAt: ts('2026-04-30T09:12:00+08:00'),
    messages: [],
  },
];
