'use client';

import { ArrowRight, BarChart3, Box, FileText, Shield, Sparkles } from 'lucide-react';
import { BRAND } from '../lib/brand';
import Aurora from './cinema/Aurora';
import SplitReveal from './cinema/SplitReveal';
import HeroIntro from './cinema/HeroIntro';
import WaitlistSignup from './WaitlistSignup';

const HIGHLIGHTS = [
  { icon: FileText, label: 'Double-entry', desc: 'Every posting balances' },
  { icon: Box, label: 'Live inventory', desc: 'Stock moves on documents' },
  { icon: BarChart3, label: 'Full chain', desc: 'Purchase to payment' },
  { icon: Shield, label: 'Multi-tenant', desc: 'Isolated by design' },
];

export default function Hero() {
  return (
    <section id="waitlist" className="relative isolate overflow-hidden grain">
      <Aurora />
      <div aria-hidden="true" className="grid-lines" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16">
        {/* ── Split: left text + right highlights ── */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-16 xl:gap-20">

          {/* Left column — headline, copy, CTA */}
          <div>
            <HeroIntro>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-wash px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-accent backdrop-blur">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                Expected Q1 2027
              </div>
            </HeroIntro>

            <SplitReveal
              as="h1"
              trigger="mount"
              delay={0.12}
              className="display-xl text-[clamp(2.4rem,5.5vw,4.2rem)] text-ink"
              segments={[
                'The ledger and the',
                'warehouse,',
                { text: 'telling the same story.', gradient: true },
              ]}
            />

            <HeroIntro delay={0.45}>
              <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-ink-secondary sm:text-[18px]">
                {BRAND.name} is the business operating system where purchasing, inventory,
                sales and accounting run on one double-entry spine.
              </p>
            </HeroIntro>

            <HeroIntro delay={0.6}>
              <div className="mt-7 max-w-md">
                <WaitlistSignup
                  variant="inline"
                  heading=""
                  description=""
                />
              </div>
            </HeroIntro>

            <HeroIntro delay={0.75}>
              <a
                href="#modules"
                className="btn-ghost group mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-medium text-ink"
              >
                See what we are building
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </HeroIntro>
          </div>

          {/* Right column — feature cards */}
          <HeroIntro delay={0.5}>
            <div className="grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="group relative flex flex-col gap-2.5 rounded-2xl border border-rule bg-paper-raised/70 p-5 backdrop-blur transition-all duration-300 hover:border-accent/40 hover:shadow-[0_8px_30px_-8px_var(--glow-1)]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-rule-strong bg-accent-wash text-accent transition-colors group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold leading-tight text-ink">{label}</p>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink-tertiary">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* trust signal */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-rule bg-paper-raised/50 px-4 py-3 backdrop-blur">
              <div className="h-8 w-8 shrink-0 rounded-lg bg-accent-wash grid place-items-center">
                <span className="text-[14px] font-bold text-accent">M</span>
              </div>
              <div>
                <p className="text-[13px] font-medium text-ink">Built for Indian businesses</p>
                <p className="text-[11px] text-ink-tertiary">GST-ready, multi-currency, full audit trail</p>
              </div>
            </div>
          </HeroIntro>
        </div>
      </div>

      <div aria-hidden="true" className="gold-line" />
    </section>
  );
}
