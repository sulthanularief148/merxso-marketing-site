import PricingGrid from './PricingGrid';
import SectionHeader from './cinema/SectionHeader';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.merxso.com';

export default function Pricing() {
  return (
    <section id="pricing" className="defer-render relative border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Pricing"
          segments={['Priced by people and places,', { text: 'not per surprise.', gradient: true }]}
        >
          <p>
            Every plan includes the whole accounting spine. The tiers differ by how many people use it and
            how many branches you operate from — not by withholding the ledger until you upgrade. Start
            with a 14-day free trial.
          </p>
        </SectionHeader>
        <PricingGrid appUrl={APP_URL} />

        <p className="mt-8 text-[13px] text-ink-tertiary">
          Prices exclude tax; GST is added where it applies. Yearly billing is discounted against
          twelve monthly payments. Extra users beyond a plan&apos;s included seats are billed
          per user, up to the plan&apos;s user limit.
        </p>
      </div>
    </section>
  );
}
