const two = (n: number) => String(n).padStart(2, '0');

/** Secondi interi mancanti a un istante, mai negativi */
export const secondsTo = (until: number, now = Date.now()): number => Math.max(0, Math.ceil((until - now) / 1000));
/** 75 → "1:15" */
export const clock = (sec: number): string => `${Math.floor(sec / 60)}:${two(sec % 60)}`;
/** 75 → "1m 15s", 45 → "45s" */
export const spell = (sec: number): string => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return [m && `${m}m`, (s || !m) && `${s}s`].filter(Boolean).join(' ');
};
/** Giorno solare locale, YYYY-MM-DD */
export const localDay = (ms: number): string => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};
