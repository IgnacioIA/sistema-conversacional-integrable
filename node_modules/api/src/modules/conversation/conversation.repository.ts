import { Conversation }
from "./conversation.types.js";

export class ConversationRepository {

  private conversations =
    new Map<string, Conversation>();

  async create(
    conversation: Conversation
  ): Promise<void> {

    this.conversations.set(
      conversation.id,
      conversation
    );

  }

  async findById(
    id: string
  ): Promise<Conversation | undefined> {

    return this.conversations.get(id);

  }

  async findByUserId(
    userId: string
  ): Promise<Conversation | undefined> {

    return Array
      .from(this.conversations.values())
      .find(
        conversation =>
          conversation.userId === userId
      );

  }

  async update(
    conversation: Conversation
  ): Promise<void> {

    this.conversations.set(
      conversation.id,
      conversation
    );

  }

}