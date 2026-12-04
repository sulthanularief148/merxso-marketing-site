import CountUp from './CountUp';

const STATS = [
  { value: 2, label: 'places stock moves', detail: 'Goods receipt in, delivery note out' },
  { value: 6, label: 'places money posts', detail: 'Receipts, deliveries, bills, invoices, payments' },
  { value: 6, label: 'stages on one spine', detail: 'Master data through reporting' },
  { value: 5, label: 'structural guarantees', detail: 'Handled before your logic runs' },
] as const;

export default function StatsStrip() {
  return (
    <section aria-label="The product in numbers" className="relative border-b border-rule">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-rule px-0 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-paper px-6 py-10 sm:py-14">
            <dd className="text-gradient display-xl text-[clamp(3rem,6vw,4.75rem)]">
              <CountUp to={stat.value} />
            </dd>
            <dt className="mt-3 text-[15px] font-medium text-ink">{stat.label}</dt>
            <p className="mt-1 text-[13px] leading-snug text-ink-tertiary">{stat.detail}</p>
          </div>
        ))}
      </dl>
    </section>
  );
}
