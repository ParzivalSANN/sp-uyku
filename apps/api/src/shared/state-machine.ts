export type TransitionResult<T> =
  | { ok: true; state: T }
  | { ok: false; reason: string };

export interface StateMachineConfig<S extends string, E extends string> {
  initial: S;
  transitions: Record<S, Partial<Record<E, S>>>;
  onTransition?: (from: S, to: S, event: E, meta?: Record<string, unknown>) => void;
}

export class StateMachine<S extends string, E extends string> {
  private state: S;
  constructor(private config: StateMachineConfig<S, E>) {
    this.state = config.initial;
  }

  getState(): S {
    return this.state;
  }

  can(event: E): boolean {
    const next = this.config.transitions[this.state]?.[event];
    return !!next;
  }

  transition(event: E, meta?: Record<string, unknown>): TransitionResult<S> {
    const next = this.config.transitions[this.state]?.[event];
    if (!next) {
      return { ok: false, reason: `${this.state} durumunda ${event} geçişine izin verilmez.` };
    }
    const from = this.state;
    this.state = next;
    this.config.onTransition?.(from, next, event, meta);
    return { ok: true, state: next };
  }

  force(to: S, reason: string, actor: string): TransitionResult<S> {
    const from = this.state;
    this.state = to;
    this.config.onTransition?.(from, to, 'force_transition' as E, {
      reason,
      actor,
      forced: true,
    });
    return { ok: true, state: to };
  }
}
