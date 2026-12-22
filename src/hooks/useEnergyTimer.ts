import { useEffect, useState } from 'react';
import { ENERGY_MS, MAX_ENERGY } from '../utils/engine';
import { clock } from '../utils/time';

/** Conto alla rovescia "m:ss" alla prossima energia, null se è già piena. */
export function useEnergyTimer(energy: number, since: number): string | null {
  const [now, setNow] = useState(Date.now);
  const full = energy >= MAX_ENERGY;
  useEffect(() => {
    if (full) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [full]);
  if (full) return null;
  const left = Math.min(ENERGY_MS, Math.max(0, since + ENERGY_MS - now));
  return clock(Math.ceil(left / 1000));
}
