import Aurora from './cinema/Aurora';
import SplitReveal from './cinema/SplitReveal';
import WaitlistSignup from './WaitlistSignup';

export default function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden border-b border-rule grain">
      <Aurora />
      <div className="relative mx-auto max-w-6xl px-6 py-28 sm:py-40">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SplitReveal
              segments={['Be first to', { text: 'run your books on Merxso.', gradient: true }]}
              className="display-xl text-[clamp(2.75rem,6.5vw,5.25rem)] text-ink"
            />
            <p className="measure mt-8 text-[17px] leading-relaxed text-ink-secondary sm:text-[19px]">
              We are building a business operating system where the ledger and the warehouse tell the
              same story. Join the waitlist and we will let you know the moment it is ready to try.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-wash px-4 py-2 text-[13px] font-semibold text-accent">
              Expected Q1 2027
            </p>
          </div>

          <WaitlistSignup variant="card" />
        </div>
      </div>
    </section>
  );
}
