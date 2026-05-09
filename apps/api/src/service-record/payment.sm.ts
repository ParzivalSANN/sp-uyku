import { StateMachineConfig } from '../shared/state-machine';

export const PaymentSMConfig: StateMachineConfig<
  'pending' | 'confirmed' | 'failed' | 'refunded',
  'confirm' | 'fail' | 'refund'
> = {
  initial: 'pending',
  transitions: {
    pending: { confirm: 'confirmed', fail: 'failed' },
    confirmed: { refund: 'refunded' },
    failed: { confirm: 'confirmed' },
    refunded: {},
  },
};
