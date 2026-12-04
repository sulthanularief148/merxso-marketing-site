import { Check, X } from 'lucide-react';
import SectionHeader from './cinema/SectionHeader';
import { StaggerGroup, StaggerItem } from './cinema/Stagger';

const CONTRASTS = [
  {
    usual: 'Accounting, inventory and a CRM are three separate tools, reconciled overnight or by hand.',
    here: 'One ledger. Inventory, purchasing and sales all post into the same accounts, in the same transaction.',
  },
  {
    usual: 'Stock on hand is a number someone edits when a count disagrees with it.',
    here: 'Stock on hand is derived from a ledger of movements. There is nothing to edit — you post an adjustment, and it carries a reference like everything else.',
  },
  {
    usual: 'An order, its shipment and its invoice are assumed to match 1:1:1, which breaks the moment a shipment is partial.',
    here: 'Order, delivery and invoice are separate documents by design. Ship 40 of 100 today, the rest next week, invoice once at the end — the model expects it.',
  },
  {
    usual: '"Multi-company" means a second install, a second database, and a second login to remember.',
    here: 'Multi-tenant from the schema up. One login, tenant isolation enforced on every query, no second anything to run.',
  },
  {
    usual: 'A posted entry can be quietly edited, and the audit trail — if there is one — is a separate bolt-on log.',
    here: 'Posted history is never edited. A correction is a reversing entry, and every change writes its audit row in the same transaction as the change.',
  },
] as const;

export default function WhyDifferent() {
  return (
    <section id="why" className="defer-render relative border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Why this is different"
          segments={['Most of this is', { text: 'architecture, not a feature.', gradient: true }]}
        >
          <p>
            Anyone can add a feature to a list. The five things below are decisions made in the data
            model, which is why a competitor cannot ship the equivalent as a patch — it would mean
            rebuilding the schema.
          </p>
        </SectionHeader>

        <div className="mt-16 overflow-hidden rounded-3xl border border-rule-strong bg-paper-raised/60 backdrop-blur">
          <div className="hidden border-b border-rule sm:grid sm:grid-cols-2">
            <p className="px-8 py-4 text-[12px] font-medium uppercase tracking-[0.12em] text-ink-tertiary">
              The usual way
            </p>
            <p className="border-l border-rule px-8 py-4 text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
              Here
            </p>
          </div>

          <StaggerGroup>
            {CONTRASTS.map((row) => (
              <StaggerItem key={row.here}>
                <div className="grid grid-cols-1 border-b border-rule last:border-b-0 sm:grid-cols-2">
                  <div className="flex gap-3 px-6 py-6 sm:px-8">
                    <X aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink-tertiary" strokeWidth={2} />
                    <p className="text-[14px] leading-relaxed text-ink-tertiary">
                      <span className="mr-1.5 font-medium uppercase tracking-wide sm:hidden">Usual:</span>
                      {row.usual}
                    </p>
                  </div>
                  <div className="flex gap-3 border-t border-rule bg-gradient-to-r from-accent-wash/70 to-transparent px-6 py-6 sm:border-t-0 sm:border-l sm:px-8">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal-stock" strokeWidth={2.25} />
                    <p className="text-[14px] leading-relaxed text-ink">
                      <span className="mr-1.5 font-medium uppercase tracking-wide sm:hidden">Here:</span>
                      {row.here}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
