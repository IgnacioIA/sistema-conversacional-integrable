export interface RuntimeInput {

  userId: string;

  channel: string;

  message: string;

  metadata?: Record<string, unknown>;
}

export interface RuntimeAction {

  type: string;

  payload?: Record<string, unknown>;
}

export interface RuntimeResponse {

  conversationId: string;

  response: string;

}

export interface ActionExecutionResult {

  response?: string;
}