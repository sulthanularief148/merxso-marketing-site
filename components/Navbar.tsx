'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, m as motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../lib/brand';
import { NAV, type NavLink } from '../lib/site-nav';
import MerxsoLogo from './MerxsoLogo';

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const closeAll = () => setMobile(false);

  return (
    <header className="sticky top-0 z-50 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-28 before:bg-gradient-to-b before:from-paper/95 before:via-paper/55 before:to-transparent">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-ink"
          aria-label={`${BRAND.name} home`}
          onClick={closeAll}
        >
          <MerxsoLogo height={30} tone="onLight" />
          <span className="text-[18px] font-bold tracking-tight">{BRAND.name}</span>
        </Link>

        <nav aria-label="Primary" className="glass hidden items-center gap-0.5 rounded-full px-1.5 py-1.5 lg:flex">
          {NAV.map((entry) => {
            if (entry.kind !== 'link') return null;
            return (
              <Link
                key={entry.href}
                href={entry.href}
                className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium text-ink-secondary transition-colors hover:bg-ink/[0.07] hover:text-ink"
                onClick={closeAll}
              >
                {entry.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#waitlist"
            className="btn-glow whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-semibold"
          >
            Join waitlist
          </a>
          <button
            type="button"
            className="glass grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-menu mx-4 max-h-[calc(100svh-96px)] overflow-y-auto rounded-3xl p-3 lg:hidden"
          >
            {NAV.map((entry) => {
              if (entry.kind !== 'link') return null;
              return <MobileLink key={entry.href} link={entry} onNavigate={closeAll} />;
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      className="block rounded-2xl px-3 py-3 text-[16px] font-medium text-ink transition-colors hover:bg-ink/[0.07]"
    >
      {link.label}
    </Link>
  );
}
