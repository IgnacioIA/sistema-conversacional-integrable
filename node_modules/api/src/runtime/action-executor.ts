import {
  RuntimeAction,
  ActionExecutionResult
} from "./runtime.types.js";

export class ActionExecutor {

  execute(
    actions: RuntimeAction[]
  ): ActionExecutionResult {

    for (const action of actions) {

      switch (action.type) {

        case "SEND_MESSAGE":

          return {
            response:
              String(
                action.payload?.content
              )
          };

      }

    }

    return {
      response: "OK"
    };
  }
}