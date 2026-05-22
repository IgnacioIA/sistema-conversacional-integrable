import { randomUUID }
from "crypto";

import { Conversation }
from "./conversation.types.js";

import { ConversationRepository }
from "./conversation.repository.js";

import { RuntimeInput }
from "../../runtime/runtime.types.js";

export class ConversationService {

  private repository =
    new ConversationRepository();

  async loadOrCreate(
    input: RuntimeInput
  ): Promise<Conversation> {

    const existingConversation =
      await this.repository
        .findByUserId(
          input.userId
        );

    if (existingConversation) {

      return existingConversation;

    }

    const conversation: Conversation = {

      id: randomUUID(),

      userId: input.userId,

      channel: input.channel,

      currentState: undefined,

      currentWorkflow: undefined,

      metadata: {},

      createdAt: new Date(),

      updatedAt: new Date()

    };

    await this.repository.create(
      conversation
    );

    return conversation;

  }

  async updateState(
    conversationId: string,
    nextState: string
  ): Promise<void> {

    const conversation =
      await this.repository
        .findById(conversationId);

    if (!conversation) {

      throw new Error(
        "Conversation not found"
      );

    }

    conversation.currentState =
      nextState;

    conversation.updatedAt =
      new Date();

    await this.repository.update(
      conversation
    );

  }

  async updateWorkflow(
    conversationId: string,
    workflowName: string
  ): Promise<void> {

    const conversation =
      await this.repository
        .findById(conversationId);

    if (!conversation) {

      throw new Error(
        "Conversation not found"
      );

    }

    conversation.currentWorkflow =
      workflowName;

    conversation.updatedAt =
      new Date();

    await this.repository.update(
      conversation
    );

  }

  async getConversation(
    conversationId: string
  ): Promise<Conversation | undefined> {

    return this.repository.findById(
      conversationId
    );

  }

}