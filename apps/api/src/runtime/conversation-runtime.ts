import { RuntimeInput }
from "./runtime.types.js";

import { workflowRegistry }
from "./registries/index.js";

import { KeywordIntentEngine }
from "../intent/keyword-intent-engine.js";

import { ConversationService }
from "../modules/conversation/conversation.service.js";

import { MessageService }
from "../modules/message/message.service.js";

import { ContextBuilder }
from "../shared/context/RuntimeContextBuilder.js";

export class ConversationRuntime {

  private readonly intentEngine =
    new KeywordIntentEngine();

  private readonly conversationService =
    new ConversationService();

  private readonly messageService =
    new MessageService();

  private readonly contextBuilder =
    new ContextBuilder();

  async handleMessage(
    input: RuntimeInput
  ) {

    // 1. load or create conversation

    const conversation =
      await this.conversationService
        .loadOrCreate(input);

    // 2. persist user message

    await this.messageService
      .addMessage(
        conversation.id,
        "user",
        input.message
      );

    // 3. load recent messages

    const recentMessages =
      await this.messageService
        .getMessages(
          conversation.id
        );

    // 4. build intent input

    const intentInput =
      this.contextBuilder
        .buildIntentInput({

          runtimeInput: input,

          conversation,

          recentMessages

        });

    // 5. detect intent

    const intentResult =
      await this.intentEngine
        .detect(intentInput);

    // 6. resolve workflow

    const workflow =
      workflowRegistry
        .resolve(
          intentResult.intent
        );

    if (!workflow) {

      throw new Error(
        `No workflow found for intent: ${intentResult.intent}`
      );

    }

    // 7. persist workflow

    await this.conversationService
      .updateWorkflow(
        conversation.id,
        workflow.name
      );

    // 8. execute workflow

    const result =
      await workflow.handle({

        conversation,

        input

      });

    // 9. persist next state

    await this.conversationService
      .updateState(
        conversation.id,
        result.nextState
      );

    // 10. persist assistant message

    await this.messageService
      .addMessage(
        conversation.id,
        "assistant",
        result.response
      );

    // 11. return response

    return {

      conversationId:
        conversation.id,

      response:
        result.response

    };

  }

}