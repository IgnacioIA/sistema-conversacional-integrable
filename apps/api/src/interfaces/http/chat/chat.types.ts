export interface SendMessageRequest {

  userId: string;

  conversationId?: string;

  message: string;

}

export interface SendMessageResponse {

  conversationId: string;

  response: string;

}