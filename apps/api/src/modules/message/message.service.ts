import { randomUUID }
from "crypto";

import {
  Message,
  MessageRole
}
from "./message.types.js";

import { MessageRepository }
from "./message.repository.js";

export class MessageService {

  private repository =
    new MessageRepository();

  async addMessage(
    conversationId: string,
    role: MessageRole,
    content: string
  ): Promise<void> {

    const message: Message = {

      id: randomUUID(),

      conversationId,

      role,

      content,

      createdAt: new Date()

    };

    await this.repository.create(
      message
    );

  }

  async getMessages(
    conversationId: string
  ): Promise<Message[]> {

    return this.repository
      .findByConversationId(
        conversationId
      );

  }

}