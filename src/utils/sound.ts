/** Effetti sonori sintetizzati con Web Audio: nessun file esterno. */
let ctx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(on: boolean): void {
  enabled = on;
}

function audio(): AudioContext | null {
  if (!enabled || typeof AudioContext === 'undefined') return null;
  ctx ??= new AudioContext();
  if (ctx.state !== 'running') void ctx.resume().catch(() => undefined);
  return ctx;
}

/** Uscita comune di un brano: permette di sfumarlo e fermarlo tutto insieme */
interface Bus { out: GainNode; input: AudioNode; oscs: OscillatorNode[] }

function tone(freq: number, start: number, dur: number, opts: { type?: OscillatorType; vol?: number; to?: number; bus?: Bus } = {}): void {
  const ac = audio();
  if (!ac) return;
  const { type = 'sine', vol = 0.12, to, bus } = opts;
  const t = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(bus?.input ?? ac.destination);
  bus?.oscs.push(osc);
  osc.start(t);
  osc.stop(t + dur + 0.03);
}

const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19];
/** Gradino massimo raggiunto dalla combo: oltre, il suono sarebbe troppo acuto */
const COMBO_TOP = 6;
const note = (semi: number, base = 440) => base * 2 ** (semi / 12);

export const sfx = {
  tap: () => tone(620, 0, 0.05, { vol: 0.04 }),
  move: () => tone(300, 0, 0.08, { vol: 0.06, to: 380 }),
  spawn: () => tone(380, 0, 0.12, { vol: 0.08, to: 720 }),
  /** Il tono sale con il livello e, a ogni merge della combo, di un altro gradino della scala */
  merge: (level: number, combo = 1) => {
    const step = SCALE[Math.min(combo - 1, COMBO_TOP)];
    const f = note(SCALE[Math.min(level, SCALE.length - 1)] + step);
    tone(f, 0, 0.16, { to: f * 1.5 });
    tone(f * 2, 0.07, 0.22, { type: 'triangle', vol: 0.07 });
  },
  combo: () => [24, 28, 31].forEach((n, i) => tone(note(n), 0.1 + i * 0.05, 0.12, { type: 'triangle', vol: 0.05 })),
  flash: () => [16, 23].forEach((n, i) => tone(note(n), i * 0.08, 0.2, { vol: 0.06 })),
  pop: () => { tone(520, 0, 0.07, { vol: 0.1, to: 1300 }); tone(note(24), 0.06, 0.25, { type: 'triangle', vol: 0.06 }); },
  dust: () => tone(180, 0, 0.14, { type: 'triangle', vol: 0.06, to: 520 }),
  deliver: () => [12, 16, 19].forEach((n, i) => tone(note(n), i * 0.09, 0.45, { vol: 0.09 })),
  coin: () => [19, 24].forEach((n, i) => tone(note(n), i * 0.06, 0.14, { type: 'triangle', vol: 0.06 })),
  fanfare: () => [0, 4, 7, 12, 7, 12].forEach((n, i) => tone(note(n), i * 0.11, i === 5 ? 0.6 : 0.2, { type: 'triangle', vol: 0.1 })),
  /** Fischio in discesa, tonfo e scintillio: atterra un generatore */
  arrive: () => {
    tone(1400, 0.25, 0.55, { vol: 0.05, to: 260 });
    tone(130, 0.85, 0.25, { type: 'triangle', vol: 0.14, to: 70 });
    [24, 28, 31, 36].forEach((n, i) => tone(note(n), 1 + i * 0.08, 0.3, { type: 'triangle', vol: 0.05 }));
  },
  crate: () => tone(150, 0.8, 0.2, { type: 'triangle', vol: 0.13, to: 60 }),
  /** Colpo metallico: la Cassa Blindata si incrina */
  crack: () => { tone(210, 0, 0.16, { type: 'square', vol: 0.05, to: 90 }); tone(1500, 0.03, 0.18, { type: 'triangle', vol: 0.06, to: 900 }); },
  /** Serratura che scatta e coperchio che si apre */
  unlock: () => { tone(320, 0, 0.06, { type: 'square', vol: 0.04 }); [12, 19, 24].forEach((n, i) => tone(note(n), 0.08 + i * 0.07, 0.3, { type: 'triangle', vol: 0.07 })); },
  /** Arriva un aiuto dalla regia */
  gift: () => [12, 16, 21].forEach((n, i) => tone(note(n), 0.35 + i * 0.09, 0.25, { vol: 0.07 })),
  /** Sbuffo in discesa: il generatore va a riposo */
  rest: () => tone(420, 0.1, 0.4, { type: 'triangle', vol: 0.07, to: 130 }),
  ring: () => [0, 0.09, 0.18, 0.27].forEach((t, i) => tone(i % 2 ? 1050 : 880, t, 0.09, { vol: 0.05 })),
  error: () => tone(220, 0, 0.18, { type: 'triangle', vol: 0.08, to: 150 }),
};

/**
 * Prepara l’audio rispettando la autoplay policy: prima di un gesto dell’utente il browser bloccherebbe
 * l’AudioContext con un avviso in console, quindi non lo si crea nemmeno.
 * gesture: la chiamata arriva da un click o da un tasto. Conta solo per i browser senza navigator.userActivation.
 */
export async function unlockAudio(gesture = false): Promise<void> {
  if (!(navigator.userActivation?.hasBeenActive ?? gesture)) return;
  await audio()?.resume().catch(() => undefined);
}

let jingle: Bus | null = null;

/** Sigla del programma, circa 4 secondi. Restituisce true solo se è partita davvero. */
export function playIntroJingle(): boolean {
  if (!enabled || !ctx || ctx.state !== 'running') return false;
  stopIntroJingle();
  const out = ctx.createGain();
  out.gain.value = 0.8;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 2200;
  filter.connect(out).connect(ctx.destination);
  const bus: Bus = { out, input: filter, oscs: [] };
  jingle = bus;
  // Basso pulsante: La, Fa, Mi
  const beat = 0.22;
  [0, 0, 0, 0, -4, -4, -4, -4, -5, -5, -5, -5].forEach((n, i) => {
    tone(note(n, 110), 0.05 + i * beat, 0.2, { type: 'triangle', vol: i % 4 ? 0.09 : 0.14, bus });
    tone(note(n, 220), 0.05 + i * beat, 0.09, { type: 'sawtooth', vol: 0.025, bus });
  });
  // Cinque note tese, con il Re diesis che resta in sospeso
  [[0, 0], [3, 2], [7, 4], [8, 6], [6, 8]].forEach(([n, at], i) => {
    const dur = i === 4 ? 0.95 : 0.5;
    tone(note(n), 0.05 + at * beat, dur, { type: 'sawtooth', vol: 0.04, bus });
    tone(note(n) * 1.006, 0.05 + at * beat, dur, { type: 'sawtooth', vol: 0.03, bus });
  });
  // Stinger: tonfo e accordo di La minore con la nona
  const end = 0.05 + 12 * beat;
  tone(110, end, 1.1, { type: 'triangle', vol: 0.18, to: 55, bus });
  [0, 7, 12, 15, 23].forEach((n, i) => tone(note(n, 220), end + i * 0.035, 1.25, { type: 'triangle', vol: 0.06, bus }));
  return true;
}

/** Sfuma in un attimo la sigla e annulla le note ancora in programma. */
export function stopIntroJingle(): void {
  if (!jingle || !ctx) return;
  const { out, oscs } = jingle;
  jingle = null;
  const t = ctx.currentTime;
  out.gain.setTargetAtTime(0, t, 0.02);
  oscs.forEach((osc) => osc.stop(t + 0.12));
}
