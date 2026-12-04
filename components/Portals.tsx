import { Building, ShieldCheck, Users } from 'lucide-react';
import SectionHeader from './cinema/SectionHeader';
import Spotlight from './cinema/Spotlight';
import { StaggerGroup, StaggerItem } from './cinema/Stagger';

const PORTALS = [
  {
    icon: Users,
    name: 'Customer portal',
    who: 'For the people who buy from you',
    can: [
      'Review quotations and track orders',
      'Download invoices and statements',
      'See what has been paid and what is outstanding',
    ],
  },
  {
    icon: Building,
    name: 'Supplier portal',
    who: 'For the people you buy from',
    can: [
      'Acknowledge and confirm purchase orders',
      'Submit bills against what was received',
      'Check payment status without emailing anyone',
    ],
  },
];

export default function Portals() {
  return (
    <section id="portals" className="defer-render relative border-b border-rule bg-paper-sunken">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Portals"
          segments={['Let them', { text: 'look it up themselves.', gradient: true }]}
        >
          <p>
            Most of the questions a customer or supplier phones about — where is my order, what do I owe,
            has that been paid — are questions the system can already answer. Both portals read the same
            records your team does.
          </p>
        </SectionHeader>

        <StaggerGroup className="mt-16 grid gap-4 md:grid-cols-2">
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <StaggerItem key={portal.name}>
                <Spotlight className="h-full rounded-3xl p-9">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-rule-strong bg-accent-wash text-accent shadow-[0_0_36px_-8px_var(--accent)]">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-[24px] font-semibold tracking-tight text-ink">{portal.name}</h3>
                  <p className="mt-1 text-[14px] text-ink-tertiary">{portal.who}</p>
                  <ul className="mt-7 space-y-3.5">
                    {portal.can.map((line) => (
                      <li key={line} className="flex gap-3 text-[15px] leading-snug text-ink-secondary">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2 shadow-[0_0_8px_var(--accent-2)]"
                        />
                        {line}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="mt-4 flex items-start gap-4 rounded-2xl border border-rule bg-paper-raised/60 p-6 backdrop-blur">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-signal-stock" strokeWidth={1.75} />
          <p className="text-[14px] leading-relaxed text-ink-secondary">
            <span className="font-medium text-ink">Each portal runs on its own origin.</span> A customer
            session and a supplier session are stored separately and cannot see each other, and neither can
            reach the staff application.
          </p>
        </div>
      </div>
    </section>
  );
}
