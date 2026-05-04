export type Role = 'user' | 'ai';

export interface Source {
  fileName: string;
  page?: number;
  snippet: string;
  score: number;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  sources?: Source[];
  isStreaming?: boolean;
}

export interface Session {
  id: string;
  title: string;
  updatedAt: string;
  messages: Message[];
}

export type DocumentStatus = 'ready' | 'processing' | 'failed';

export interface DocumentRecord {
  fileId: string;
  fileName: string;
  uploadedAt: string;
  pages: number;
  sizeKB: number;
  status: DocumentStatus;
  chunks?: number;
}

export interface UserProfile {
  userId: string;
  displayName: string;
  role: 'admin' | 'staff';
}
