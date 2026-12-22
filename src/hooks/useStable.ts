import { useCallback, useLayoutEffect, useRef } from 'react';

/** Funzione con identità fissa che esegue sempre la versione più recente: non invalida i componenti memoizzati. */
export function useStable<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  const latest = useRef(fn);
  useLayoutEffect(() => { latest.current = fn; });
  return useCallback((...args: A) => latest.current(...args), []);
}
