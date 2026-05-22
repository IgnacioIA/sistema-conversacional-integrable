import { Message }
from "../../modules/message/message.types.js";

import { IntentInput }
from "../../intent/intent.types.js";

import { Conversation }
from "../../modules/conversation/conversation.types.js";

import { RuntimeInput }
from "../../runtime/runtime.types.js";

export class ContextBuilder {

  buildPromptContext(
    messages: Message[]
  ): string {

    return messages
      .map((message) => {

        return `${message.role}: ${message.content}`;

      })
      .join("\n");

  }

  buildIntentInput(
    params: {

      runtimeInput: RuntimeInput;

      conversation: Conversation;

      recentMessages: Message[];

    }

  ): IntentInput {

    return {

      message:
        params.runtimeInput.message,

      conversationId:
        params.conversation.id,

      userId:
        params.conversation.userId,

      recentMessages:
        params.recentMessages.map(
          (message) => ({

            role:
              message.role,

            content:
              message.content

          })
        ),

      activeWorkflow:
        params.conversation.currentWorkflow,

      activeState:
        params.conversation.currentState,

      metadata:
        params.conversation.metadata

    };

  }

}