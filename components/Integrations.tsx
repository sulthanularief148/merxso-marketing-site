import SectionHeader from './cinema/SectionHeader';
import Marquee from './cinema/Marquee';

type Integration = {
  name: string;
  type: string;
  available: boolean;
};

const INTEGRATIONS: Integration[] = [
  { name: 'Stripe', type: 'Card payments', available: true },
  { name: 'Razorpay', type: 'Cards and UPI', available: true },
  { name: 'Webhooks', type: 'Domain events over HTTP', available: true },
  { name: 'Public API', type: 'REST, key-authenticated', available: true },
  { name: 'Email / SMTP', type: 'Transactional email', available: true },
  { name: 'Slack', type: 'Notifications', available: false },
  { name: 'Twilio', type: 'SMS', available: false },
  { name: 'Shopify', type: 'E-commerce', available: false },
  { name: 'Plaid', type: 'Banking feeds', available: false },
  { name: 'Zapier', type: 'Automation', available: false },
];

export default function Integrations() {
  const available = INTEGRATIONS.filter((i) => i.available);
  const planned = INTEGRATIONS.filter((i) => !i.available);

  return (
    <section id="integrations" className="defer-render relative border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
        <SectionHeader
          eyebrow="Integrations"
          segments={['What connects today,', { text: 'and what does not yet.', gradient: true }]}
        >
          <p>
            Take card and UPI payments, send transactional email, and push domain events to anything that
            speaks HTTP. The rest is on the roadmap and is labelled as such.
          </p>
        </SectionHeader>
      </div>

      <div className="mt-16 space-y-12 pb-24 sm:pb-32">
        <Group heading="Available now" description="Configurable and usable end to end." items={available} live />
        <Group heading="On the roadmap" description="Not built. Do not plan around these yet." items={planned} reverse />
      </div>
    </section>
  );
}

function Group({
  heading,
  description,
  items,
  live = false,
  reverse = false,
}: {
  heading: string;
  description: string;
  items: Integration[];
  live?: boolean;
  reverse?: boolean;
}) {
  return (
    <div>
      <div className="mx-auto mb-4 flex max-w-6xl flex-wrap items-baseline gap-x-3 gap-y-1 px-6">
        <h3 className="flex items-center gap-2 text-[14px] font-semibold text-ink">
          <span
            aria-hidden="true"
            className={['h-2 w-2 rounded-full', live ? 'bg-signal-stock shadow-[0_0_10px_var(--signal-stock)]' : 'bg-rule-strong'].join(' ')}
          />
          {heading}
        </h3>
        <p className="text-[13px] text-ink-tertiary">{description}</p>
      </div>

      <div aria-hidden="true">
        <Marquee label={heading} reverse={reverse}>
          {items.map((item) => (
            <div
              key={item.name}
              className={[
                'w-[220px] shrink-0 rounded-2xl border p-5',
                live ? 'border-rule-strong bg-paper-raised' : 'border-rule bg-paper-raised/50 opacity-70',
              ].join(' ')}
            >
              <p className="text-[16px] font-medium text-ink">{item.name}</p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-ink-tertiary">{item.type}</p>
              <p className="mt-4 text-[11px] font-medium uppercase tracking-wide text-ink-tertiary">
                {live ? 'Available' : 'Planned'}
              </p>
            </div>
          ))}
        </Marquee>
      </div>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.name}>
            {item.name}, {item.type}: {live ? 'available' : 'planned'}
          </li>
        ))}
      </ul>
    </div>
  );
}
