const CHIP = 'rounded-lg border border-rule-strong bg-paper px-3 py-2 text-[13px] font-medium text-ink-secondary';

const STAGES = [
  {
    label: 'Master data',
    caption: 'Products, customers, suppliers, warehouses',
    rule: 'One set of masters that purchasing, inventory and sales all read from. Nothing transacts against something that does not exist.',
    visual: (
      <div className="flex flex-wrap gap-2.5">
        {['Company', 'Branch', 'Warehouse', 'Product', 'Category', 'Brand', 'Unit', 'Supplier', 'Customer', 'User', 'Role'].map(
          (name) => <span key={name} className={CHIP}>{name}</span>
        )}
      </div>
    ),
  },
  {
    label: 'Purchase',
    caption: 'Orders, receipts, bills, three-way match',
    rule: 'A purchase order moves nothing. Stock enters on the goods receipt, and the bill has to match what was ordered and received.',
    visual: (
      <div className="flex items-center gap-2 text-[12px]">
        {[
          { c: 'PO', t: 'No movement', tone: 'border-rule-strong' },
          { c: 'GRN', t: 'Stock in', tone: 'border-signal-stock/60 bg-signal-stock/[0.07]' },
          { c: 'PB', t: 'Posts', tone: 'border-signal-ledger/60 bg-signal-ledger/[0.07]' },
          { c: 'PAY', t: 'Settled', tone: 'border-signal-ledger/60 bg-signal-ledger/[0.07]' },
        ].map((step, i, all) => (
          <div key={step.c} className="flex items-center gap-2">
            <div className={`rounded-xl border px-3 py-3 ${step.tone}`}>
              <p className="font-mono text-[11px] text-ink-tertiary">{step.c}</p>
              <p className="mt-1 font-medium text-ink">{step.t}</p>
            </div>
            {i < all.length - 1 && <span aria-hidden="true" className="text-ink-tertiary">&rarr;</span>}
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'Inventory',
    caption: 'A ledger, not a number you overwrite',
    rule: 'Balances are derived from movements, never typed. FIFO and weighted average, on real cost layers.',
    visual: (
      <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-rule-strong bg-paper font-mono text-[12px]">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-6 border-b border-rule px-4 py-2.5 text-ink-tertiary">
          <span>Movement</span>
          <span className="text-right">Qty</span>
          <span className="w-14 text-right">Balance</span>
        </div>
        {[
          ['GRN-2026-014', '+120', '120'],
          ['DN-2026-031', '−40', '80'],
          ['DN-2026-036', '−25', '55'],
          ['ADJ-2026-004', '−1', '54'],
        ].map(([ref, qty, bal]) => (
          <div key={ref} className="grid grid-cols-[1fr_auto_auto] gap-x-6 border-b border-rule px-4 py-2.5 last:border-b-0">
            <span className="text-ink-secondary">{ref}</span>
            <span className={`text-right ${qty.startsWith('+') ? 'text-signal-stock' : 'text-ink'}`}>{qty}</span>
            <span className="w-14 text-right text-ink">{bal}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'Sales',
    caption: 'Quotation through invoice, credit enforced',
    rule: 'Order, delivery and invoice are separate documents. Ship 40 of 100 today, the rest next week, invoice once at the end.',
    visual: (
      <div className="w-full max-w-[380px]">
        <p className="mb-2 text-[12px] text-ink-tertiary">Sales order &middot; 100 units</p>
        <div className="flex h-9 overflow-hidden rounded-lg border border-rule-strong text-[12px] font-medium">
          <div className="grid w-[40%] place-items-center bg-signal-stock/20 text-signal-stock">40 shipped today</div>
          <div className="grid flex-1 place-items-center bg-paper text-ink-secondary">60 next week</div>
        </div>
        <p className="mt-3 rounded-lg border border-rule-strong bg-paper px-3 py-2 text-[12.5px] text-ink-secondary">
          <span className="font-medium text-ink">One invoice</span>, at the end.
        </p>
      </div>
    ),
  },
  {
    label: 'Accounting',
    caption: 'Every sub-ledger posts its own journals',
    rule: 'Posted history is never edited. A correction is a reversing entry, and every entry has to balance to post.',
    visual: (
      <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-rule-strong bg-paper text-[12.5px]">
        <div className="flex justify-between border-b border-rule px-4 py-2.5 font-mono text-[11px] text-ink-tertiary">
          <span>JV-2026-0184</span>
          <span>Sales invoice</span>
        </div>
        {[
          ['Accounts receivable', '11,800', ''],
          ['Sales revenue', '', '10,000'],
          ['Sales tax payable', '', '1,800'],
        ].map(([acct, dr, cr]) => (
          <div key={acct} className="grid grid-cols-[1fr_auto_auto] gap-x-5 border-b border-rule px-4 py-2.5">
            <span className="text-ink-secondary">{acct}</span>
            <span className="w-14 text-right font-mono text-ink">{dr}</span>
            <span className="w-14 text-right font-mono text-signal-ledger">{cr}</span>
          </div>
        ))}
        <div className="flex justify-between px-4 py-2.5 font-mono text-[12px] text-signal-stock">
          <span>Balanced</span>
          <span>11,800 = 11,800</span>
        </div>
      </div>
    ),
  },
  {
    label: 'Reporting',
    caption: 'Trial balance, P&L, balance sheet, cash flow',
    rule: 'Closed periods refuse new postings, so a signed-off trial balance stays final.',
    visual: (
      <div className="grid w-full max-w-[400px] grid-cols-2 gap-2.5">
        {['Trial balance', 'Profit & loss', 'Balance sheet', 'Cash flow'].map((name, i) => (
          <div key={name} className="rounded-xl border border-rule-strong bg-paper p-3.5">
            <p className="text-[12.5px] font-medium text-ink">{name}</p>
            <div className="mt-3 flex h-8 items-end gap-1" aria-hidden="true">
              {[40, 65, 50, 80, 60, 95].map((h, j) => (
                <span
                  key={j}
                  className="flex-1 rounded-sm bg-accent/60"
                  style={{ height: `${Math.max(20, (h + i * 7) % 100)}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
] as const;

export default function SpineDeck() {
  return (
    <ol className="space-y-6 lg:space-y-[14vh]" aria-label="The six stages of the spine">
      {STAGES.map((stage, index) => (
        <li
          key={stage.label}
          style={{ ['--deck-top' as string]: `${96 + index * 22}px` }}
          className="lg:sticky lg:top-[var(--deck-top)]"
        >
          <article className="grid gap-8 overflow-hidden rounded-[28px] border border-rule-strong bg-paper-raised p-7 shadow-[0_-24px_60px_-28px_var(--glow-1)] sm:p-10 lg:min-h-[400px] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:p-12">
            <div>
              <p className="text-gradient display-xl text-[clamp(3.5rem,6vw,5.5rem)] leading-none">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight font-semibold tracking-tight text-ink">
                {stage.label}
              </h3>
              <p className="mt-2 text-[16px] text-accent">{stage.caption}</p>
              <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-ink-secondary">{stage.rule}</p>
            </div>

            <div className="relative rounded-2xl border border-rule bg-paper-sunken/70 p-6 sm:p-8">
              <div className="flex min-h-[190px] items-center">{stage.visual}</div>
              <p className="mt-4 text-[11px] text-ink-tertiary">Illustration &middot; sample figures</p>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
