import { WorkflowContext }
from "./workflow.types";

import { WorkflowResult }
from "./workflow.types";


export interface Workflow {

  name: string;

  canHandle(
    intent: string
  ): boolean;

  handle(
    context: WorkflowContext
  ): Promise<WorkflowResult>;

}