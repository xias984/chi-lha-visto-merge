import { useLayoutEffect, type RefObject } from 'react';

/**
 * Sigle a tutto schermo: il gioco sotto non deve ricevere il focus.
 * Layout effect: si riattiva prima che la guida iniziale prenda il suo.
 */
export function useTakeover(box: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const el = box.current;
    if (!el?.parentElement) return;
    const before = document.activeElement;
    const behind = [...el.parentElement.children].filter((c) => c !== el && !c.hasAttribute('inert'));
    behind.forEach((c) => c.setAttribute('inert', ''));
    el.focus();
    return () => {
      behind.forEach((c) => c.removeAttribute('inert'));
      if (before instanceof HTMLElement && before !== document.body) before.focus();
    };
  }, [box]);
}
