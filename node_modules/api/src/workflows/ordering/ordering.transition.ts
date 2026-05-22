export interface TransitionResult {

  nextState: string;

  actions: FSMAction[];

  context?: Record<string, unknown>;
}

export interface FSMAction {

  type: string;

  payload?: Record<string, unknown>;
}