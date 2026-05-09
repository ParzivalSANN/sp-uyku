import { StateMachineConfig } from '../shared/state-machine';

export const ServiceJourneySMConfig: StateMachineConfig<
  'started' | 'form_active' | 'awaiting_payment' | 'in_review' | 'completed' | 'closed',
  'start_form' | 'submit_form' | 'payment_confirmed' | 'payment_failed' | 'expert_review_done' | 'report_shared' | 'close'
> = {
  initial: 'started',
  transitions: {
    started: { start_form: 'form_active' },
    form_active: { submit_form: 'awaiting_payment' },
    awaiting_payment: { payment_confirmed: 'in_review', payment_failed: 'form_active' },
    in_review: { expert_review_done: 'completed' },
    completed: { report_shared: 'closed', close: 'closed' },
    closed: {},
  },
};
