export const INK = '#3a2447';

/** Contorno standard cartoon */
export const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
/** Solo linea */
export const L = { ...O, fill: 'none' } as const;
export const g = (id: string) => `url(#g-${id})`;

export function Shine({ d, w = 2.6, o = 0.75 }: { d: string; w?: number; o?: number }) {
  return <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity={o} />;
}
export function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g className="steam" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".95">
      <path d={`M${x - 5} ${y}q-4-4 0-8t0-7`} />
      <path d={`M${x + 5} ${y}q-4-4 0-8t0-7`} />
    </g>
  );
}
export function Star({ x, y, r, fill = g('gold'), sw = 1.6 }: { x: number; y: number; r: number; fill?: string; sw?: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.48 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />;
}
export const BOLT = 'M9 0 0 13h7l-3 11L15 9H8z';
