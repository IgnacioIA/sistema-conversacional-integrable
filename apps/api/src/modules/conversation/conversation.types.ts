export interface Conversation {

  id: string;

  userId: string;

  channel: string;

  currentState?: string;

  currentWorkflow?: string;

  metadata?: Record<string, unknown>;

  createdAt: Date;

  updatedAt: Date;

}