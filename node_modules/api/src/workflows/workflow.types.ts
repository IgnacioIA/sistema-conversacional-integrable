import { Conversation }
from "../modules/conversation/conversation.types.js";

import { RuntimeInput }
from "../runtime/runtime.types.js";

export interface WorkflowContext {

  conversation: Conversation;

  input: RuntimeInput;

}

export interface WorkflowResult {

  nextState: string;

  response: string;

  metadata?: Record<string, unknown>;

}