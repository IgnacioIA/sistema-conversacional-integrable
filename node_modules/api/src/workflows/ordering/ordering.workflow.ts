import { Workflow }
from "../workflow.interface.js";

import {
  WorkflowContext,
  WorkflowResult
}
from "../workflow.types.js";

export class OrderingWorkflow
  implements Workflow {

  name = "ordering";

  canHandle(intent: string): boolean {

    return intent === "ORDERING";

  }

  async handle(
    context: WorkflowContext
  ): Promise<WorkflowResult> {

    const currentState =
      context.conversation.currentState;

    switch(currentState) {

      case undefined:

        return {
          nextState:
            "ASKING_PRODUCT",

          response:
            "¿Qué producto desea pedir?"
        };

      case "ASKING_PRODUCT":

        return {
          nextState:
            "CONFIRMED",

          response:
            `Perfecto, registré: ${context.input.message}`
        };

      default:

        return {
          nextState:
            "INITIAL",

          response:
            "No entendí el estado actual."
        };

    }

  }

}