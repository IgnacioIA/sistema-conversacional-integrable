export interface IntentMessage {
  role: "system" | "user" | "assistant";

  content: string;
}

export interface IntentInput {
  message: string;

  conversationId: string;

  userId: string;

  recentMessages: IntentMessage[];

  activeWorkflow?: string;

  activeState?: string;

  metadata?: Record<string, unknown>;
}

export interface IntentEntity {
  type: string;

  value: string;

  confidence?: number;

  metadata?: Record<string, unknown>;
}

export type IntentSource =
  | "rules"
  | "llm"
  | "hybrid"
  | "fallback";

export interface IntentResult {
  intent: string;

  confidence: number;

  entities: IntentEntity[];

  source: IntentSource;

  reasoning?: string;
}