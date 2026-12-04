'use client';

import { m as motion } from 'motion/react';

type Step = {
  code: string;
  label: string;
  effect?: 'stock-in' | 'stock-out' | 'ledger';
};

const PROCURE: Step[] = [
  { code: 'PO', label: 'Purchase order' },
  { code: 'GRN', label: 'Goods receipt', effect: 'stock-in' },
  { code: 'PB', label: 'Purchase bill', effect: 'ledger' },
  { code: 'PAY', label: 'Supplier payment', effect: 'ledger' },
];

const FULFIL: Step[] = [
  { code: 'QT', label: 'Quotation' },
  { code: 'SO', label: 'Sales order' },
  { code: 'DN', label: 'Delivery note', effect: 'stock-out' },
  { code: 'SI', label: 'Sales invoice', effect: 'ledger' },
  { code: 'RCP', label: 'Customer payment', effect: 'ledger' },
];

const EFFECT_LABEL: Record<NonNullable<Step['effect']>, string> = {
  'stock-in': 'Stock in, posts cost',
  'stock-out': 'Stock out, posts cost',
  ledger: 'Posts to ledger',
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function DocumentChains() {
  return (
    <div className="space-y-10">
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-ink-secondary">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal-stock shadow-[0_0_10px_var(--signal-stock)]" />
          Stock
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal-ledger shadow-[0_0_10px_var(--signal-ledger)]" />
          Ledger
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-rule-strong" />
          No effect
        </li>
      </ul>

      <Chain title="Purchase to pay" steps={PROCURE} />
      <Chain title="Order to cash" steps={FULFIL} />
    </div>
  );
}

function Chain({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <div>
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-tertiary">{title}</p>
      <ol className="-mx-3 -my-6 flex items-stretch overflow-x-auto px-3 py-6">
        {steps.map((step, index) => (
          <li key={step.code} className="flex shrink-0 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.7, delay: index * 0.16, ease: EASE }}
              className={[
                'min-h-[112px] w-[152px] rounded-xl border px-4 py-3.5 transition-shadow',
                step.effect === 'stock-in' || step.effect === 'stock-out'
                  ? 'border-signal-stock/40 bg-signal-stock/[0.06] shadow-[0_0_40px_-12px_var(--signal-stock)]'
                  : step.effect === 'ledger'
                    ? 'border-signal-ledger/40 bg-signal-ledger/[0.06] shadow-[0_0_40px_-12px_var(--signal-ledger)]'
                    : 'border-rule bg-paper-raised opacity-70',
              ].join(' ')}
            >
              <span className="font-mono text-[11px] font-medium text-ink-tertiary">{step.code}</span>
              <p className="mt-1.5 text-[14px] font-medium leading-tight text-ink">{step.label}</p>
              <p className="mt-1 text-[11.5px] leading-tight text-ink-secondary">
                {step.effect ? EFFECT_LABEL[step.effect] : 'No movement'}
              </p>
            </motion.div>

            {index < steps.length - 1 && (
              <span aria-hidden="true" className="relative mx-1 block h-px w-10 shrink-0 sm:w-14">
                <motion.span
                  className="absolute inset-0 origin-left bg-gradient-to-r from-rule-strong to-accent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.16 + 0.35, ease: 'easeOut' }}
                />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
