import { ORDERING_STATES }
from "./ordering.states";

import { ORDERING_INTENTS }
from "./ordering.intents";

import { TransitionResult }
from "./ordering.transition";

export class OrderingFSM {

  transition(
    currentState: string,
    intent: string
  ): TransitionResult {

    switch (currentState) {

      case ORDERING_STATES.IDLE:

        if (
          intent ===
          ORDERING_INTENTS.CREATE_ORDER
        ) {

          return {

            nextState:
              ORDERING_STATES
                .SELECTING_PRODUCTS,

            actions: [
              {
                type: "SEND_MESSAGE",

                payload: {
                  content:
                    "Perfecto, vamos a crear tu pedido."
                }
              }
            ]
          };
        }

        return {
          nextState: currentState,
          actions: [],
        };

      default:

        return {
          nextState: currentState,
          actions: [],
        };
    }
  }
}