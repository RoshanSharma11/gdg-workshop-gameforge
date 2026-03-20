export interface GameFiles {
  html: string;
  css: string;
  js: string;
}

export interface Project extends GameFiles {
  id: string;
  title: string;
  prompt: string;
  createdAt: string;
}

export interface GenerateRequest {
  prompt: string;
  model?: string;
}

export interface StreamState {
  data: string;
  loading: boolean;
  streaming: boolean;
  error: string | null;
}
