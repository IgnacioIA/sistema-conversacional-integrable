/*import { ConversationService }
from "../conversation/conversation.service.js";

import { ContextBuilder }
from "../../shared/context/context-builder.js";

import { MockAIProvider }
from "../../providers/ai/mock-ai.provider.js";

import { KeywordIntentEngine }
from "../../intent/keyword-intent-engine.js";

import { logger } 
from "../../shared/logger/logger.js";

import { OrderingFSM } 
from "../ordering/ordering.fsm.js";*/

import { ConversationRuntime }
from "../../../runtime/conversation-runtime.js";

import {
  SendMessageRequest,
  SendMessageResponse
}
from "./chat.types.js";

import { RuntimeInput }
from "../../../runtime/runtime.types.js";

export class ChatService {

  private runtime =
    new ConversationRuntime();

  async sendMessage(
    data: SendMessageRequest
  ): Promise<SendMessageResponse> {

    const runtimeInput: RuntimeInput = {

      userId: data.userId,

      channel: "web",

      message: data.message

    };

    const result =
      await this.runtime
        .handleMessage(
          runtimeInput
        );

    return {

      conversationId:
        result.conversationId,

      response:
        result.response

    };

  }

}
/*
export class ChatService {

  private conversationService =
    new ConversationService();

  private contextBuilder =
    new ContextBuilder();
  
  private aiProvider =
    new MockAIProvider();

  private intentEngine =
    new KeywordIntentEngine();

  private orderingFSM =
    new OrderingFSM();

  async sendMessage(
    data: SendMessageRequest
  ): Promise<SendMessageResponse> {

    let conversationId =
      data.conversationId;

    if (!conversationId) {

      const conversation =
        await this.conversationService
          .createConversation(data.userId);

      conversationId = conversation.id;

    }

    // Guardar mensaje usuario
    await this.conversationService
      .addMessage(
        conversationId,
        "user",
        data.message
      );

    // Recuperar historial
    const messages =
      await this.conversationService
        .getMessages(conversationId);

    // Reconstruir contexto
    const context =
      this.contextBuilder.build(messages);

    console.log(context);

    const intentResult =
      await this.intentEngine.detect({
        message: data.message,

        userId: data.userId,

        conversationId,

        recentMessages: messages.map(
          message => ({
            role: message.role,
            content: message.content,
          })
        ),
      });
    

    logger.info(
    {
      conversationId,

      userId: data.userId,

      intent: intentResult.intent,

      confidence:
        intentResult.confidence,

      source: intentResult.source,
    },

    "Intent detected"
    );

    // Simulación assistant
    const assistantResponse =
      await this.aiProvider
        .generateResponse(context);
    

        
    // Guardar respuesta assistant
    await this.conversationService
      .addMessage(
        conversationId,
        "assistant",
        assistantResponse
      );

    return {
      conversationId,
      response: assistantResponse
    };
    
    let assistantResponse =
      "No entendí tu mensaje";

    switch (intentResult.intent) {

      case "CREATE_ORDER":

        assistantResponse =
          "Perfecto, vamos a crear tu pedido.";

        break;

      default:

        assistantResponse =
          "No entendí tu mensaje.";

    }

      /*const currentState =
      conversation.currentState
      ?? ORDERING_STATES.IDLE;

      const transition =
  this.orderingFSM.transition(
    currentState,
    intentResult.intent
  );

  conversation.currentState =
  transition.nextState;

  const sendMessageAction =
  transition.actions.find(
    action =>
      action.type ===
      "SEND_MESSAGE"
  );

  let assistantResponse =
  sendMessageAction?.payload
    ?.content
    ?? "OK";

    return {
      conversationId,
      response: assistantResponse
    };
  
  }
}*/