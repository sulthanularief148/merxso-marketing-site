'use client';

import { useState } from 'react';
import { Mail, Check, Loader2 } from 'lucide-react';

interface WaitlistSignupProps {
  variant?: 'inline' | 'card';
  heading?: string;
  description?: string;
}

export default function WaitlistSignup({
  variant = 'card',
  heading = 'Join the waitlist',
  description = 'Be the first to know when Merxso is ready. We will send you one email — nothing else until launch.',
}: WaitlistSignupProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending' || !email) return;

    setState('sending');

    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem('merxso_waitlist') ?? '[]') as string[];
      if (!existing.includes(email)) {
        existing.push(email);
        localStorage.setItem('merxso_waitlist', JSON.stringify(existing));
      }
      setState('done');
      setEmail('');
    }, 600);
  }

  const isCard = variant === 'card';

  return (
    <div className={isCard ? 'rounded-xl border border-rule bg-paper-raised p-7' : ''}>
      {isCard && heading && (
        <div className="mb-3 flex items-center gap-2.5">
          <Mail className="h-5 w-5 text-accent" aria-hidden strokeWidth={1.75} />
          <h2 className="text-[17px] font-semibold tracking-tight text-ink">{heading}</h2>
        </div>
      )}

      {!isCard && heading && (
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-tertiary">
          {heading}
        </p>
      )}

      {description && (
        <p className={`text-[13.5px] leading-relaxed text-ink-secondary ${isCard ? 'mb-6' : 'mb-3'}`}>
          {description}
        </p>
      )}

      {state === 'done' ? (
        <div className="flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-wash px-4 py-3 text-[14px] text-ink">
          <Check className="h-4 w-4 text-accent" aria-hidden />
          You are on the list. We will be in touch.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor={`waitlist-email-${variant}`} className="sr-only">Email address</label>
          <input
            id={`waitlist-email-${variant}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            disabled={state === 'sending'}
            className="w-full rounded-lg border border-rule-strong bg-paper px-4 py-2.5 text-[14px] text-ink placeholder-ink-tertiary transition-colors focus:border-accent focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === 'sending'}
            className="btn-glow inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold transition-opacity disabled:opacity-60"
          >
            {state === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Joining…
              </>
            ) : (
              'Join waitlist'
            )}
          </button>
        </form>
      )}
    </div>
  );
}
