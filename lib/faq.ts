export const FAQS = [
  {
    question: 'Is Merxso actually multi-tenant, or one company per install?',
    answer:
      'Multi-tenant from the schema up: one install, with every company\'s rows carrying its tenant. Your tenant comes from your signed-in session, never from a URL or a form, every query is filtered by it, and an automated check fails the build if new code adds one that is not.',
  },
  {
    question: 'What inventory valuation methods does it support?',
    answer:
      'FIFO and weighted average, both backed by real cost layers rather than a single average field. Cost of sales posts when goods are dispatched, not as a month-end estimate.',
  },
  {
    question: 'Does it handle multi-currency accounting?',
    answer:
      'Yes. Exchange rates are stored as applied at the time of posting, so historical entries never silently re-price themselves when today\'s rate changes.',
  },
  {
    question: 'Can I try it without a credit card?',
    answer:
      'Yes — creating a tenant does not ask for payment details. You get your own isolated workspace to run a real purchase through to a real invoice before deciding anything.',
  },
  {
    question: 'What happens when I close an accounting period?',
    answer:
      'The database refuses new postings into a closed or locked period outright. It is not a warning dialog that can be clicked through — a signed-off trial balance stays signed off.',
  },
  {
    question: 'Do my customers and suppliers get their own login?',
    answer:
      'Both a customer portal and a supplier portal exist, each on its own origin with its own session storage. Customers see their orders and invoices; suppliers acknowledge purchase orders and submit bills — without emailing your team for the answer.',
  },
] as const;
