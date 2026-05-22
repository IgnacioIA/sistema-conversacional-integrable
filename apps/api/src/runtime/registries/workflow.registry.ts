import { Workflow }
from "../../workflows/workflow.interface.js";

export class WorkflowRegistry {

  private workflows: Workflow[] = [];

  register(
    workflow: Workflow
  ) {

    this.workflows.push(workflow);

  }

  resolve(intent: string) {

    return this.workflows.find(
      workflow =>
        workflow.canHandle(intent)
    );

  }

}