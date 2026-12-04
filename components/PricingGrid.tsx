'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  MARKET_CODES,
  buildPlanCards,
  pricingGrid,
  type BillingInterval,
  type MarketCode,
} from '../lib/pricing';

const RECOMMENDED_CODE = 'PROFESSIONAL';

const FOR_WHOM: Record<string, string> = {
  STARTER: 'A single team getting its books and stock in order.',
  PROFESSIONAL: 'Several branches and a larger team.',
  BUSINESS: 'Multi-branch operations with many users.',
  ENTERPRISE: 'Your own terms, support and SLA.',
};

interface PricingGridProps {
  appUrl: string;
}

function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; text: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-rule bg-paper-raised p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={[
              'rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors',
              active ? 'bg-ink text-paper' : 'text-ink-secondary hover:text-ink',
            ].join(' ')}
          >
            {option.text}
          </button>
        );
      })}
    </div>
  );
}

export default function PricingGrid({ appUrl }: PricingGridProps) {
  const [market, setMarket] = useState<MarketCode>('IN');
  const [interval, setInterval] = useState<BillingInterval>(pricingGrid.markets.IN.defaultInterval);

  const cards = buildPlanCards(market, interval);

  const selectMarket = (next: MarketCode) => {
    setMarket(next);
    setInterval(pricingGrid.markets[next].defaultInterval);
  };

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ToggleGroup<BillingInterval>
          label="Billing period"
          value={interval}
          onChange={setInterval}
          options={[
            { value: 'MONTHLY', text: 'Monthly' },
            { value: 'ANNUAL', text: 'Yearly' },
          ]}
        />
        <ToggleGroup<MarketCode>
          label="Currency"
          value={market}
          onChange={selectMarket}
          options={MARKET_CODES.map((code) => ({
            value: code,
            text: `${pricingGrid.markets[code].label} (${pricingGrid.markets[code].currency})`,
          }))}
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((plan) => {
          const recommended = plan.code === RECOMMENDED_CODE;
          return (
            <div
              key={plan.code}
              className={[
                'flex flex-col rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-1',
                recommended
                  ? 'beam border-transparent bg-gradient-to-b from-accent-wash to-paper-raised shadow-[0_30px_100px_-30px_var(--glow-1)]'
                  : 'border-rule bg-paper-raised hover:border-rule-strong',
              ].join(' ')}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">{plan.name}</h3>
                {recommended && (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink">
                    Recommended
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-[13px] text-ink-tertiary">{FOR_WHOM[plan.code]}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-[34px] font-semibold tracking-tight text-ink">
                  {plan.price ?? 'Custom'}
                </span>
                {plan.period && <span className="text-[14px] text-ink-tertiary">{plan.period}</span>}
              </p>

              <p className="mt-1 min-h-[20px] text-[13px] text-ink-tertiary">
                {plan.perMonthNote}
                {plan.savingsPercent ? ` · save ${plan.savingsPercent}%` : ''}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {[plan.usersLine, plan.extraUsersLine, plan.branchesLine]
                  .filter((line): line is string => Boolean(line))
                  .map((line) => (
                    <li key={line} className="flex gap-2.5 text-[14px] text-ink-secondary">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink-tertiary" strokeWidth={2} />
                      {line}
                    </li>
                  ))}
              </ul>

              <a
                href={plan.quoteOnly ? '#contact' : `${appUrl}/register`}
                className={[
                  'mt-8 rounded-lg px-4 py-3 text-center text-[15px] font-medium transition-colors',
                  recommended
                    ? 'btn-glow font-semibold'
                    : 'border border-rule-strong text-ink hover:border-accent hover:bg-paper-sunken',
                ].join(' ')}
              >
                {plan.quoteOnly ? 'Talk to us' : 'Start free trial'}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
