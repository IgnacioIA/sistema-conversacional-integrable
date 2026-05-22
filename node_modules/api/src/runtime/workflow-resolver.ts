import { OrderingFSM }
from "../modules/ordering/ordering.fsm.js";

export class WorkflowResolver {

  resolve() {

    return new OrderingFSM();

  }
}