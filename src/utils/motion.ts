export interface Point { x: number; y: number }
export type CounterId = 'coins' | 'stars' | 'energy';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const centerOf = (el: Element): Point => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
const screenCenter = (): Point => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

const counterEl = (id: CounterId) => document.querySelector<HTMLElement>(`[data-counter="${id}"]`);

/** Centro dell'icona di un contatore della TopBar */
export function counterPoint(id: CounterId): Point {
  const el = counterEl(id);
  return el ? centerOf(el.querySelector('svg') ?? el) : { x: window.innerWidth / 2, y: 0 };
}

/** Centro di una cella della griglia (o dello schermo, se la griglia non è visibile) */
export function cellPoint(index: number): Point {
  const el = document.querySelector(`[data-cell="${index}"]`);
  return el ? centerOf(el) : screenCenter();
}

export function bounceCounter(id: CounterId): void {
  if (reducedMotion()) return;
  counterEl(id)?.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }],
    { duration: 280, easing: 'ease-out' },
  );
}

/** Fotogrammi lungo una curva di Bézier quadratica; bend è lo scostamento laterale in pixel. */
export function curveFrames(from: Point, to: Point, bend: number, scale: [number, number, number]): Keyframe[] {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const c = { x: (from.x + to.x) / 2 - (dy / len) * bend, y: (from.y + to.y) / 2 + (dx / len) * bend };
  const steps = 12;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    const x = u * u * from.x + 2 * u * t * c.x + t * t * to.x;
    const y = u * u * from.y + 2 * u * t * c.y + t * t * to.y;
    const s = t < 0.3 ? scale[0] + (scale[1] - scale[0]) * (t / 0.3) : scale[1] + (scale[2] - scale[1]) * ((t - 0.3) / 0.7);
    return { transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`, opacity: i === 0 ? 0 : 1 };
  });
}

/** Ritardo della caduta di un Faldone (come le nuvolette .burst.crate) */
export const CRATE_DELAY = 550;

export type PieceMotion =
  | { kind: 'merge' | 'dust' | 'land' | 'recoil' | 'flash' | 'arrive' | 'crate' | 'crack' }
  /** delay: le celle compaiono a onda, da un angolo all'altro */
  | { kind: 'deal'; delay: number }
  /** from: spostamento iniziale in celle rispetto alla posizione finale */
  | { kind: 'spawn' | 'slide'; dx: number; dy: number };

/** Anima un pezzo della griglia. Web Animations: ogni chiamata riparte da capo, anche a tap ravvicinati. */
export function playPiece(el: HTMLElement, m: PieceMotion): void {
  if (reducedMotion()) return;
  const cell = el.parentElement?.offsetWidth ?? el.offsetWidth;
  switch (m.kind) {
    case 'merge':
    case 'flash':
      el.animate(
        [{ transform: 'scale(.3)' }, { transform: 'scale(1.3)', offset: 0.45 }, { transform: 'scale(.93)', offset: 0.75 }, { transform: 'scale(1)' }],
        { duration: 460, easing: 'ease-out' },
      );
      break;
    case 'dust':
      el.animate(
        [{ transform: 'scale(.7)', filter: 'brightness(2.2)' }, { transform: 'scale(1.18)', filter: 'brightness(1.5)', offset: 0.5 }, { transform: 'scale(1)', filter: 'brightness(1)' }],
        { duration: 650, easing: 'ease-out' },
      );
      break;
    case 'arrive':
      // Il generatore nuovo scende dall'alto, dopo che lo sketch ha lasciato la scena
      el.animate(
        [
          { transform: `translateY(${-cell * 3.2}px) scale(1.9)`, opacity: 0, filter: 'brightness(2)', easing: 'cubic-bezier(.5, 0, .9, .6)' },
          { transform: `translateY(${-cell * 2.6}px) scale(1.8)`, opacity: 1, offset: 0.3, easing: 'cubic-bezier(.5, 0, .9, .6)' },
          { transform: 'scale(1.35, .7)', filter: 'brightness(1.6)', offset: 0.6 },
          { transform: 'translateY(-16%) scale(.95, 1.18)', offset: 0.76 },
          { transform: 'scale(1.1, .92)', filter: 'brightness(1)', offset: 0.9 },
          { transform: 'none', opacity: 1, filter: 'brightness(1)' },
        ],
        { duration: 1100, delay: 250, fill: 'backwards' },
      );
      break;
    case 'crate':
      // Aspetta che gli oggetti consegnati siano partiti, poi cade con un tonfo
      el.animate(
        [
          { transform: `translateY(${-cell * 1.8}px) rotate(-9deg)`, opacity: 0, easing: 'ease-in' },
          { transform: 'scale(1.16, .76)', opacity: 1, offset: 0.55 },
          { transform: 'translateY(-8%) rotate(3deg)', offset: 0.78 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 520, delay: CRATE_DELAY, fill: 'backwards' },
      );
      break;
    case 'deal':
      el.animate(
        [{ transform: 'rotateY(90deg) scale(.6)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }],
        { duration: 380, delay: m.delay, easing: 'ease-out', fill: 'backwards' },
      );
      break;
    case 'crack':
      el.animate(
        [{ transform: 'none', filter: 'brightness(2)' }, { transform: 'translateX(-9%) rotate(-7deg)' }, { transform: 'translateX(8%) rotate(6deg)' }, { transform: 'translateX(-5%) rotate(-3deg)' }, { transform: 'none', filter: 'brightness(1)' }],
        { duration: 420, easing: 'ease-out' },
      );
      break;
    case 'land':
      el.animate(
        [{ transform: 'scale(1.16)' }, { transform: 'scale(1.08, .88)', offset: 0.45 }, { transform: 'scale(.97, 1.04)', offset: 0.75 }, { transform: 'scale(1)' }],
        { duration: 240, easing: 'ease-out' },
      );
      break;
    case 'recoil':
      el.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.2, .74)', offset: 0.28 }, { transform: 'scale(.88, 1.16)', offset: 0.6 }, { transform: 'scale(1.05, .96)', offset: 0.82 }, { transform: 'scale(1)' }],
        { duration: 360, easing: 'ease-out' },
      );
      break;
    case 'slide':
      el.animate(
        [{ transform: `translate(${m.dx * cell}px, ${m.dy * cell}px)` }, { transform: 'translate(0, 0) scale(1.1, .9)', offset: 0.72 }, { transform: 'none' }],
        { duration: 270, easing: 'ease-out' },
      );
      break;
    case 'spawn': {
      // Parabola campionata, poi rimbalzo all'atterraggio
      const height = cell * (0.7 + Math.hypot(m.dx, m.dy) * 0.14);
      const steps = 8;
      const arc: Keyframe[] = Array.from({ length: steps + 1 }, (_, i) => {
        const t = i / steps;
        const x = m.dx * cell * (1 - t);
        const y = m.dy * cell * (1 - t) - height * 4 * t * (1 - t);
        return { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.35 + 0.65 * t).toFixed(2)})`, offset: t * 0.66 };
      });
      el.animate(
        [...arc, { transform: 'scale(1.18, .78)', offset: 0.77 }, { transform: 'translateY(-7%) scale(.94, 1.08)', offset: 0.89 }, { transform: 'none', offset: 1 }],
        { duration: 540 },
      );
      break;
    }
  }
}
