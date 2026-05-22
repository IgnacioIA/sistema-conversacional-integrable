import { WorkflowRegistry }
from "./workflow.registry.js";

import { OrderingWorkflow }
from "../../workflows/ordering/ordering.workflow.js";

const workflowRegistry =
  new WorkflowRegistry();

workflowRegistry.register(
  new OrderingWorkflow()
);

export { workflowRegistry };