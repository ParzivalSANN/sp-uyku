import { StateMachineConfig } from '../shared/state-machine';

export const CaseSMConfig: StateMachineConfig<
  'created' | 'ai_pre_check' | 'under_review' | 'correction_requested' | 'report_drafted' | 'approved' | 'shared',
  'ai_check_done' | 'request_correction' | 'correction_submitted' | 'report_drafted' | 'approve' | 'share'
> = {
  initial: 'created',
  transitions: {
    created: { ai_check_done: 'ai_pre_check' },
    ai_pre_check: { ai_check_done: 'under_review' },
    under_review: { request_correction: 'correction_requested', report_drafted: 'report_drafted' },
    correction_requested: { correction_submitted: 'under_review' },
    report_drafted: { approve: 'approved' },
    approved: { share: 'shared' },
    shared: {},
  },
};
