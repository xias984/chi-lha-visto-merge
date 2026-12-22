import { useEffect, useState } from 'react';
import { secondsTo } from '../utils/time';

/** Secondi mancanti a un istante, aggiornati ogni secondo. 0 se è già passato o se non c'è nulla da attendere. */
export function useCountdown(until: number): number {
  const [left, setLeft] = useState(() => secondsTo(until));
  useEffect(() => {
    const update = () => setLeft(secondsTo(until));
    update();
    if (secondsTo(until) <= 0) return;
    // Più fitto del secondo per non saltare cifre: si ridisegna solo quando il numero cambia
    const t = setInterval(update, 250);
    return () => clearInterval(t);
  }, [until]);
  return left;
}
