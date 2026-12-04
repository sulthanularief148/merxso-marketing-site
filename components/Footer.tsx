import Link from 'next/link';
import { Mail, MapPin, Globe } from 'lucide-react';
import MerxsoLogo from './MerxsoLogo';
import { BRAND } from '../lib/brand';
import WaitlistSignup from './WaitlistSignup';

const SECTIONS = [
  { href: '/#modules', label: 'Modules' },
  { href: '/#documents', label: 'How it works' },
  { href: '/#core', label: 'The core' },
  { href: '/#why', label: 'Why different' },
  { href: '/#portals', label: 'Portals' },
  { href: '/#integrations', label: 'Integrations' },
  { href: '/#faq', label: 'FAQ' },
];

const CAPABILITIES = [
  'Double-entry accounting',
  'FIFO & weighted average valuation',
  'Multi-currency with locked rates',
  'Batch, lot & serial tracking',
  'Customer & supplier portals',
  'Gapless document numbering',
  'Full audit trail',
  'Public REST API & webhooks',
];

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-sunken">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-ink">
              <MerxsoLogo height={32} tone="onLight" />
              <span className="text-[20px] font-bold tracking-tight">{BRAND.name}</span>
            </Link>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-secondary">
              The business operating system for trading, distribution, retail and
              manufacture-to-order. One double-entry spine from purchasing through reporting.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[13px] text-ink-tertiary">
                <Globe aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                <a href="https://webfarmtech.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                  webfarmtech.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] text-ink-tertiary">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                <span>hello@merxso.com</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] text-ink-tertiary">
                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                <span>India</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">On this page</h2>
            <ul className="mt-4 space-y-2.5">
              {SECTIONS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[14px] text-ink-secondary transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">Capabilities</h2>
            <ul className="mt-4 space-y-2.5">
              {CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-[13px] leading-snug text-ink-secondary">
                  <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-rule bg-paper-raised p-6">
            <h2 className="text-[16px] font-semibold tracking-tight text-ink">Stay in the loop</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
              We will notify you when {BRAND.name} is ready to try. Expected Q1 2027.
            </p>
            <div className="mt-5">
              <WaitlistSignup
                variant="inline"
                heading=""
                description=""
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ink-tertiary">
            © {new Date().getFullYear()}{' '}
            <a
              href="https://webfarmtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              WebFarm Technology
            </a>
            . All rights reserved.
          </p>
          <p className="text-[12px] font-medium text-accent">
            Launching Q1 2027
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="wordmark-flow pointer-events-none mx-auto max-w-[110rem] select-none overflow-hidden px-4 text-center text-[clamp(4.5rem,19vw,18rem)] leading-[0.8] font-bold tracking-[-0.06em]"
      >
        {BRAND.name}
      </p>
    </footer>
  );
}
