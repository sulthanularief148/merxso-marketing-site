import { FileLock2, Fingerprint, KeyRound, ScrollText, ShieldCheck } from 'lucide-react';
import SectionHeader from './cinema/SectionHeader';
import SpineDeck from './cinema/SpineDeck';
import Spotlight from './cinema/Spotlight';
import { StaggerGroup, StaggerItem } from './cinema/Stagger';

const GUARANTEES = [
  {
    icon: Fingerprint,
    title: 'Tenant isolation is enforced and checked',
    body: 'Every request carries its tenant from the signed-in session, never from a URL or a form field. Every query against tenant data is filtered by it.',
    span: 'lg:col-span-3',
  },
  {
    icon: ScrollText,
    title: 'Every change is audited',
    body: 'Who did it, what it was before, what it became, and when — written in the same transaction as the change itself.',
    span: 'lg:col-span-3',
  },
  {
    icon: KeyRound,
    title: 'Permissions, not roles you outgrow',
    body: 'Access is granted as named actions — view, create, post, close — not a fixed tier that either grants too much or blocks what someone actually needs.',
    span: 'lg:col-span-2',
  },
  {
    icon: FileLock2,
    title: 'Every document number is issued once',
    body: 'PO, GRN, invoice, journal — numbered by the server, per tenant, per series, inside the transaction that creates the document.',
    span: 'lg:col-span-2',
  },
  {
    icon: ShieldCheck,
    title: 'Closed periods refuse new postings',
    body: 'Locking a fiscal period is not a UI warning — the database rejects a posting into a closed period outright, making a signed-off trial balance actually final.',
    span: 'lg:col-span-2',
  },
] as const;

export default function ErpCore() {
  return (
    <section id="core" className="relative border-b border-rule bg-paper-sunken">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
        <SectionHeader
          eyebrow="The core"
          segments={['How the spine', { text: 'holds together.', gradient: true }]}
        >
          <p>
            Six stages, one data model underneath all of them. Every module you read about elsewhere on
            this page is built on the same five guarantees below — they are not features you turn on,
            they are how a request is handled before it ever reaches your business logic.
          </p>
        </SectionHeader>

        <div className="mt-14">
          <SpineDeck />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:pb-32">
        <StaggerGroup className="grid gap-4 lg:grid-cols-6">
          {GUARANTEES.map((guarantee) => {
            const Icon = guarantee.icon;
            return (
              <StaggerItem key={guarantee.title} className={guarantee.span}>
                <Spotlight className="h-full rounded-2xl p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-rule-strong bg-accent-wash text-accent shadow-[0_0_30px_-8px_var(--accent)]">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-ink">{guarantee.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-secondary">{guarantee.body}</p>
                </Spotlight>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
