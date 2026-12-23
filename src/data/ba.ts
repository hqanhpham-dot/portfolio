// The BA sample documents, all about Kip. The BA page shows them in full; the home page follows one of them.
// Every rule and test below was checked against the Kip repository at commit a83534d.
export const repo = 'https://github.com/hqanhpham-dot/kip/blob/main/';

export const stories = [
  {
    id: 'US-01', title: 'File a report with missing details',
    as: 'a scam victim', want: 'to send my report even when I do not know every detail', so: 'my bank can start reviewing it sooner',
    ac: [
      ['the transaction code is unknown', 'I send the report', 'it is accepted, and the bank sees that the code needs an internal lookup'],
      ['I have neither the receiving account nor a receipt', 'I try to send the report', 'it is blocked, because the bank would have nothing to search for'],
      ['I press send twice', 'both requests arrive', 'only one case is created'],
    ],
  },
  {
    id: 'US-02', title: 'Ask the customer for missing details',
    as: 'a bank staff member', want: 'to request specific items by a specific date', so: 'the customer is asked once, for everything',
    ac: [
      ['a case is waiting for review', 'I request information', 'I must list at least one item and give a reply date'],
      ['the customer was asked before', 'I open the request dialog', 'I see the earlier questions and the answers'],
      ['the customer already said they do not have an item', 'the system suggests items', 'that item is not suggested again'],
    ],
  },
  {
    id: 'US-03', title: 'Answer “I don’t have this”',
    as: 'a scam victim', want: 'to say that I do not have an item', so: 'my case can move on without it',
    ac: [
      ['the bank asked for several items', 'I answer each one or choose “I don’t have this”', 'the case goes back to the bank’s “needs you” queue'],
      ['the reply date has passed', 'I send my answer', 'it is still accepted, and I am not told that the case was cancelled'],
    ],
  },
  {
    id: 'US-04', title: 'Withdraw a report',
    as: 'a customer', want: 'to withdraw my report', so: 'the bank stops working on a case I no longer need',
    ac: [
      ['the bank has not accepted the case', 'I withdraw it', 'the case closes'],
      ['the bank has accepted the case', 'I ask to withdraw', 'the request goes to staff, who decide'],
      ['the customer has not asked to withdraw', 'staff try to close the case as “customer withdrew”', 'the system refuses'],
    ],
  },
  {
    id: 'US-05', title: 'Escalate a hard case',
    as: 'a bank staff member', want: 'to escalate a case to my team lead with a reason', so: 'someone with more authority owns the decision',
    ac: [
      ['an open case', 'I escalate it', 'a reason is required, and the customer does not see the escalation'],
      ['an escalated case', 'a staff member tries to record the resolution', 'it is refused, because only a team lead can do that'],
      ['a closed case', 'I try to escalate it', 'it is refused'],
    ],
  },
];

export const rules = [
  ['BR-01', 'A report needs a receiving account or a receipt. Other details can be “unknown”.'],
  ['BR-02', 'The same submission creates one case, however many times it is sent.'],
  ['BR-03', 'If someone files for another person, the bank must contact the account owner before accepting.'],
  ['BR-04', 'Declining a case requires a reason.'],
  ['BR-05', 'A request for information lists the items and a reply date.'],
  ['BR-06', 'After the information is confirmed, the case returns to the state it was in before.'],
  ['BR-07', 'A customer can withdraw alone only before the bank accepts. After that, the bank decides.'],
  ['BR-08', 'Only a team lead records how an escalation was resolved.'],
  ['BR-09', 'Case history cannot be edited or deleted. A correction is a new event.'],
  ['BR-10', 'No message may promise that money is frozen or will be refunded.'],
];

export const trace = [
  ['Accept incomplete reports, but not unusable ones', 'US-01', 'BR-01', 'Unknown code does not block sending; no account and no receipt does', 'src/domain/case-draft.test.ts'],
  ['Avoid duplicate cases', 'US-01', 'BR-02', 'Submitting twice with the same key creates one event', 'supabase/tests/rls.test.ts'],
  ['Protect the account owner', '', 'BR-03', 'Filing for someone else needs a recorded contact before acceptance', 'supabase/tests/rls.test.ts'],
  ['Explain every decline', '', 'BR-04', 'Declining without a reason is refused', 'supabase/tests/rls.test.ts'],
  ['Ask once, for everything', 'US-02', 'BR-05', 'A request needs a valid reply date', 'supabase/tests/phase-a.test.ts'],
  ['Return to the right step', 'US-02, US-03', 'BR-06', 'The case goes back to its exact previous state', 'supabase/tests/rls.test.ts'],
  ['Honour withdrawals consistently', 'US-04', 'BR-07', 'Closing as “withdrawn” is blocked when the customer never asked', 'supabase/tests/lifecycle.test.ts'],
  ['Give hard cases an owner', 'US-05', 'BR-08', 'Only a lead records the resolution', 'supabase/tests/escalation.test.ts'],
  ['Keep a trustworthy history', '', 'BR-09', 'Update and delete are blocked, even for an administrator', 'supabase/tests/rls.test.ts'],
  ['Do not promise a freeze or a refund', '', 'BR-10', 'Banned phrases are refused by the server, including text typed by staff', 'supabase/tests/rls.test.ts'],
];
