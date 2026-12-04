const JOURNAL_LINES = [
  { account: '1200 · Accounts receivable', debit: '11,800.00', credit: null },
  { account: '4000 · Sales revenue', debit: null, credit: '10,000.00' },
  { account: '2200 · Sales tax payable', debit: null, credit: '1,800.00' },
];

const STOCK_LINES = [
  { ref: 'GRN-2026-014', movement: 'Goods receipt', qty: '+120.00', balance: '120.00' },
  { ref: 'DN-2026-031', movement: 'Delivery note', qty: '−40.00', balance: '80.00' },
  { ref: 'DN-2026-036', movement: 'Delivery note', qty: '−25.00', balance: '55.00' },
  { ref: 'ADJ-2026-004', movement: 'Stock adjustment', qty: '−1.00', balance: '54.00' },
];

export default function SEOProductFeatures() {
  return (
    <section id="flow" className="border-b border-rule">
      <div className="mx-auto max-w-6xl space-y-24 px-6 py-20 sm:space-y-32 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-tertiary">
              Accounting
            </p>
            <h2 className="display text-[clamp(1.75rem,3.5vw,2.6rem)] text-ink">
              Every posting balances, or it does not post.
            </h2>
            <p className="measure mt-5 text-[16px] leading-relaxed text-ink-secondary">
              Sub-ledgers write their own journals. Issuing a sales invoice
              debits receivables and credits revenue and tax, in one transaction,
              checked before it is allowed to commit.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Posted documents are never edited — corrections are reversing entries',
                'Closed and locked periods refuse new postings',
                'Exchange rates are stored as applied, so history never re-prices itself',
              ].map((line) => (
                <li key={line} className="flex gap-2.5 text-[14px] leading-snug text-ink-secondary">
                  <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink-tertiary" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <figure className="rounded-xl border border-rule bg-paper-raised p-6">
            <figcaption className="mb-4 flex items-baseline justify-between gap-3 border-b border-rule pb-3">
              <span className="font-mono text-[12px] text-ink-tertiary">JV-2026-0184</span>
              <span className="text-[12px] text-ink-tertiary">Sales invoice SI-2026-0071</span>
            </figcaption>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="text-ink-tertiary">
                    <th scope="col" className="pb-2 text-left font-medium">Account</th>
                    <th scope="col" className="pb-2 text-right font-medium">Debit</th>
                    <th scope="col" className="pb-2 text-right font-medium">Credit</th>
                  </tr>
                </thead>
                <tbody className="text-ink">
                  {JOURNAL_LINES.map((line) => (
                    <tr key={line.account} className="border-t border-rule">
                      <td className="py-2 pr-3">{line.account}</td>
                      <td className="py-2 text-right font-mono tabular-nums">{line.debit ?? '—'}</td>
                      <td className="py-2 text-right font-mono tabular-nums">{line.credit ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-rule-strong font-medium text-ink">
                    <td className="pt-2.5">Balanced</td>
                    <td className="pt-2.5 text-right font-mono tabular-nums">11,800.00</td>
                    <td className="pt-2.5 text-right font-mono tabular-nums">11,800.00</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </figure>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-tertiary">
              Inventory
            </p>
            <h2 className="display text-[clamp(1.75rem,3.5vw,2.6rem)] text-ink">
              Stock is a ledger, not a number you overwrite.
            </h2>
            <p className="measure mt-5 text-[16px] leading-relaxed text-ink-secondary">
              There is no editable quantity field on a product, and there never
              will be. Every movement is a row carrying the document that caused
              it, and the balance follows from the chain.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'FIFO or weighted average, with real cost layers behind it',
                'Cost of sales posts when goods are dispatched, not at month end',
                'Batch, lot and expiry tracking, across as many warehouses as you run',
                'Concurrent movements are serialised, so two dispatches cannot both pass',
              ].map((line) => (
                <li key={line} className="flex gap-2.5 text-[14px] leading-snug text-ink-secondary">
                  <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink-tertiary" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <figure className="rounded-xl border border-rule bg-paper-raised p-6 lg:order-1">
            <figcaption className="mb-4 flex items-baseline justify-between gap-3 border-b border-rule pb-3">
              <span className="font-mono text-[12px] text-ink-tertiary">SKU A-1042</span>
              <span className="text-[12px] text-ink-tertiary">Main warehouse</span>
            </figcaption>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="text-ink-tertiary">
                    <th scope="col" className="pb-2 text-left font-medium">Reference</th>
                    <th scope="col" className="pb-2 text-right font-medium">Qty</th>
                    <th scope="col" className="pb-2 text-right font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody className="text-ink">
                  {STOCK_LINES.map((line) => (
                    <tr key={line.ref} className="border-t border-rule">
                      <td className="py-2 pr-3">
                        <span className="font-mono text-[12px] text-ink-tertiary">{line.ref}</span>
                        <span className="block text-[12px] text-ink-secondary">{line.movement}</span>
                      </td>
                      <td className="py-2 text-right font-mono tabular-nums">{line.qty}</td>
                      <td className="py-2 text-right font-mono tabular-nums">{line.balance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 border-t border-rule pt-3 text-[12px] text-ink-tertiary">
              The balance is derived from the movements above it, never written directly.
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
