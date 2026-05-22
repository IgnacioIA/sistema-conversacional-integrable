import { IntentEngine } from "./intent-engine.interface";

import {
  IntentInput,
  IntentResult,
} from "./intent.types";

import { ORDERING_INTENTS }
  from "../workflows/ordering/ordering.intents";

export class KeywordIntentEngine
  implements IntentEngine {

  async detect(
    input: IntentInput
  ): Promise<IntentResult> {

    const message =
      input.message.toLowerCase();

    if (
      message.includes("hamburguesa")
    ) {
      return {
        intent:
          ORDERING_INTENTS.CREATE_ORDER,

        confidence: 0.95,

        entities: [
          {
            type: "product",
            value: "hamburguesa",
          },
        ],

        source: "rules",
      };
    }

    return {
      intent:
        ORDERING_INTENTS.UNKNOWN,

      confidence: 0.2,

      entities: [],

      source: "fallback",
    };
  }
}