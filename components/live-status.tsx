'use client';

import { useEffect, useState } from 'react';
import { clubhouseLabel, registrationLabel, registrationState } from '../lib/club-calendar';
import { discounts } from '../content/season';
import { price } from '../lib/club-calendar';

export function useClubClock() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export function RegistrationStatus({ className = '' }: { className?: string }) {
  const now = useClubClock();
  return <span className={`${now ? 'inline-block border px-3 py-1 text-sm font-bold' : 'sr-only'} ${className}`} role="status">{now && registrationLabel(now)}</span>;
}

export function ClubhouseStatus() {
  const now = useClubClock();
  return <p className={now ? 'mt-2 text-sm font-bold text-sky-ink' : 'sr-only'} role="status">{now && clubhouseLabel(now)}</p>;
}

export function EarlyBirdStamp({ amount }: { amount: number }) {
  const now = useClubClock();
  if (!now || registrationState(now) !== 'early-bird') return null;
  return <span className="stamp mb-2 inline-block text-[#7a1e3a]">Early bird · {price(Math.max(0, amount - discounts.earlyBird.amount))}</span>;
}
