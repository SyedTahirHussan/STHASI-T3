import type { GenerativeUIComponent } from "./generative-ui";

export type MessageVersion = {
  id: string;
  content: string;
  createdAt?: number;
  modelUsed?: string; // Track which model generated this version
  uiComponents?: GenerativeUIComponent[]; // AI-generated UI components
  hasUI?: boolean; // Quick flag for UI presence
};

export type Source = {
  href: string;
  title: string;
};

export type Tool = {
  name: string;
  description: string;
  status: "input-available" | "loading" | "completed" | "error";
  parameters: Record<string, unknown>;
  result?: string;
  error?: string;
};

export type Reasoning = {
  content: string;
  duration: number;
};

export type ChatMessage = {
  key: string;
  from: "user" | "assistant";
  versions: MessageVersion[];
  sources?: Source[];
  reasoning?: Reasoning;
  tools?: Tool[];
};

export type ConversationBranch = {
  id: string;
  name: string;
  createdAt: number;
  branchedFromMessageKey: string; // The message where this branch was created
  messages: ChatMessage[];
};

export type ChatStatus = "ready" | "submitted" | "streaming" | "error";
