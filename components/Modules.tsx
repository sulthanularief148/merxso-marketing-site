import {
  BookOpenCheck,
  Boxes,
  Building2,
  Coins,
  FileSpreadsheet,
  Landmark,
  Layers,
  Receipt,
  ScrollText,
  ShoppingCart,
  Store,
  Truck,
} from 'lucide-react';
import SectionHeader from './cinema/SectionHeader';
import Spotlight from './cinema/Spotlight';
import { StaggerGroup, StaggerItem } from './cinema/Stagger';

type Group = {
  title: string;
  blurb: string;
  items: { icon: typeof Receipt; name: string; detail: string }[];
};

const GROUPS: Group[] = [
  {
    title: 'Accounting',
    blurb: 'Double-entry throughout. Every sub-ledger posts its own journals.',
    items: [
      { icon: Landmark, name: 'General ledger', detail: 'Chart of accounts, journals, running balances' },
      { icon: BookOpenCheck, name: 'Financial statements', detail: 'Trial balance, P&L, balance sheet, cash flow' },
      { icon: ScrollText, name: 'Fiscal periods', detail: 'Period locks that refuse retrospective posting' },
      { icon: Coins, name: 'Multi-currency', detail: 'Rates held as applied, plus FX revaluation' },
    ],
  },
  {
    title: 'Inventory',
    blurb: 'A stock ledger, not a quantity column. Balances are derived, never typed.',
    items: [
      { icon: Boxes, name: 'Valuation engine', detail: 'FIFO and weighted average, with cost layers' },
      { icon: Layers, name: 'Lots and serials', detail: 'Batch, lot and serial tracking, plus cycle counts' },
      { icon: Building2, name: 'Warehouses and bins', detail: 'Multi-warehouse, transfers, bin-level locations' },
      { icon: Truck, name: 'Landed costs', detail: 'Freight and duty absorbed into unit cost' },
    ],
  },
  {
    title: 'Trade',
    blurb: 'Both chains end-to-end, with the documents kept properly separate.',
    items: [
      { icon: ShoppingCart, name: 'Purchasing', detail: 'Orders, receipts, bills, three-way match' },
      { icon: Receipt, name: 'Sales', detail: 'Quotations through invoices, credit limits enforced' },
      { icon: Store, name: 'Point of sale', detail: 'Counter sales, receipts, weighed goods by barcode' },
      { icon: FileSpreadsheet, name: 'Returns', detail: 'Credit and debit notes that reverse cost as well as value' },
    ],
  },
];

export default function Modules() {
  return (
    <section id="modules" className="defer-render relative border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Modules"
          segments={['One system,', { text: 'not seven that sync overnight.', gradient: true }]}
        >
          <p>
            Purchasing writes to the same ledger inventory reads from, and both settle into the same set
            of accounts. There is no nightly job reconciling one against another, because there is
            nothing to reconcile.
          </p>
        </SectionHeader>

        <StaggerGroup className="mt-16 grid gap-4 lg:grid-cols-3">
          {GROUPS.map((group) => (
            <StaggerItem key={group.title}>
              <Spotlight className="h-full rounded-2xl p-8">
                <h3 className="text-[22px] font-semibold tracking-tight text-ink">{group.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">{group.blurb}</p>

                <ul className="mt-8 space-y-6">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.name} className="group/item flex gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-rule-strong bg-paper text-ink-secondary transition-all duration-300 group-hover/item:border-accent group-hover/item:text-accent group-hover/item:shadow-[0_0_24px_-6px_var(--accent)]">
                          <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
                        </span>
                        <div>
                          <p className="text-[15px] font-medium leading-tight text-ink">{item.name}</p>
                          <p className="mt-1 text-[13px] leading-snug text-ink-tertiary">{item.detail}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Spotlight>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-10 max-w-3xl text-[14px] leading-relaxed text-ink-secondary">
          Also included: budgets, fixed assets, bank reconciliation, consolidation, price lists,
          commissions, customer and supplier ageing, e-invoicing, document signatures, approval
          workflows, a full audit trail, webhooks and a public API.
        </p>
      </div>
    </section>
  );
}
