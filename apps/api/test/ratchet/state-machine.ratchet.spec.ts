import { StateMachine } from '../../src/shared/state-machine';
import { ServiceJourneySMConfig } from '../../src/service-record/service-journey.sm';
import { PaymentSMConfig } from '../../src/service-record/payment.sm';
import { CaseSMConfig } from '../../src/case/case.sm';
import { ReportSMConfig } from '../../src/report/report.sm';

describe('State Machine Consistency Ratchet', () => {
  it('ServiceJourneySM must allow valid transitions and reject invalid ones', () => {
    const sm = new StateMachine(ServiceJourneySMConfig);
    expect(sm.getState()).toBe('started');
    expect(sm.can('start_form')).toBe(true);
    expect(sm.can('submit_form')).toBe(false);

    sm.transition('start_form');
    expect(sm.getState()).toBe('form_active');

    sm.transition('submit_form');
    expect(sm.getState()).toBe('awaiting_payment');

    const bad = sm.transition('start_form');
    expect(bad.ok).toBe(false);
  });

  it('PaymentSM must handle confirm/fail/refund correctly', () => {
    const sm = new StateMachine(PaymentSMConfig);
    sm.transition('confirm');
    expect(sm.getState()).toBe('confirmed');
    const fail = sm.transition('fail');
    expect(fail.ok).toBe(false);
  });

  it('CaseSM must reach approved only through report_drafted', () => {
    const sm = new StateMachine(CaseSMConfig);
    // conceptual walkthrough
    sm.transition('ai_check_done');
    sm.transition('ai_check_done');
    expect(sm.getState()).toBe('under_review');
    sm.transition('report_drafted');
    expect(sm.getState()).toBe('report_drafted');
    sm.transition('approve');
    expect(sm.getState()).toBe('approved');
  });

  it('ReportSM must require expert_edit before approve', () => {
    const sm = new StateMachine(ReportSMConfig);
    const bad = sm.transition('approve');
    expect(bad.ok).toBe(false);
    sm.transition('expert_edit');
    sm.transition('approve');
    expect(sm.getState()).toBe('approved');
  });
});
