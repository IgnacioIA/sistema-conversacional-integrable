import {
  IntentInput,
  IntentResult,
} from "./intent.types";

export interface IntentEngine {
  detect(
    input: IntentInput
  ): Promise<IntentResult>;
}