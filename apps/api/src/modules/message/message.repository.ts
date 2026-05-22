import { Message }
from "./message.types.js";

export class MessageRepository {

  private messages: Message[] = [];

  async create(
    message: Message
  ): Promise<void> {

    this.messages.push(message);

  }

  async findByConversationId(
    conversationId: string
  ): Promise<Message[]> {

    return this.messages.filter(
      message =>
        message.conversationId ===
        conversationId
    );

  }

}