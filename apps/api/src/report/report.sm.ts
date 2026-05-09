import { StateMachineConfig } from '../shared/state-machine';

export const ReportSMConfig: StateMachineConfig<
  'draft' | 'expert_edited' | 'approved' | 'shared' | 'viewed',
  'expert_edit' | 'approve' | 'share' | 'view'
> = {
  initial: 'draft',
  transitions: {
    draft: { expert_edit: 'expert_edited' },
    expert_edited: { approve: 'approved', expert_edit: 'expert_edited' },
    approved: { share: 'shared' },
    shared: { view: 'viewed' },
    viewed: {},
  },
};
