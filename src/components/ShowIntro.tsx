import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useGame } from '../hooks/useGame';
import { IntroAudio, type VoiceStatus } from '../utils/introAudio';
import { clueArt, SoundIcon } from './icons/UiIcons';
import { Portrait } from './icons/Portraits';
import { INK, L, O, g } from './icons/shared';

/** Durata dei quadri che avanzano da soli: l’ultimo aspetta «VAI IN ONDA!» */
const AUTO_MS = [3500, 6500];
const LAST = AUTO_MS.length;
/** Respiro tra la fine della voce e il quadro successivo */
const AFTER_VOICE_MS = 800;
/** Le 21:20:00, in secondi */
const ON_AIR = (21 * 60 + 20) * 60;

const two = (n: number) => String(n).padStart(2, '0');

function Timecode() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const t = setInterval(() => setSeconds(Math.round((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(t);
  }, []);
  const s = ON_AIR + seconds;
  return <time aria-hidden="true">{two(Math.floor(s / 3600) % 24)}:{two(Math.floor(s / 60) % 60)}:{two(s % 60)}</time>;
}

function Logo() {
  return (
    <>
      <div className="intro-logo">
        <svg className="intro-lens" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <path d="m84 84 26 26" stroke="#f6b73c" strokeWidth="11" strokeLinecap="round" />
          <circle cx="54" cy="54" r="43" fill="#8fe6ff" fillOpacity=".16" stroke="#8fb4ff" strokeWidth="6" />
          <path d="M22 48q4-20 24-25" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <h1><span>CHI L’HA</span> <span>VISTO?</span></h1>
        <p className="intro-brand">REDAZIONE MERGE</p>
      </div>
      <p className="intro-credit">In diretta dallo Studio 3 • Un programma a cura della Redazione (e della Moka)</p>
    </>
  );
}

const Strap = () => <p className="intro-strap"><i />FEDERICA • STUDIO 3 — DIRETTA</p>;

function Opening() {
  return (
    <>
      <div className="intro-shot"><Portrait who="federica" mood="neutral" /></div>
      <Strap />
      <p className="intro-line">«Buonasera e benvenuti in diretta dallo Studio 3. Prima di cominciare, una raccomandazione: se ci seguite da casa, abbassate il volume del televisore.»</p>
    </>
  );
}

/** Bacheca del caso: la sagoma della valigetta sparita, una foto, lo scontrino e il centralino che scotta */
function Clues() {
  return (
    <svg className="intro-clues" viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="142" height="122" rx="9" fill="#d9a066" {...O} strokeWidth="3" />
      <path d="M34 32 76 72 119 30M76 72l40 26" fill="none" stroke="#e2473f" strokeWidth="2.2" />
      <g transform="rotate(-6 30 30)"><rect x="13" y="12" width="36" height="40" rx="2" fill={g('paper')} {...O} /><svg x="17" y="16" width="28" height="28" viewBox="0 0 64 64">{clueArt.foto}</svg></g>
      <svg x="101" y="10" width="36" height="36" viewBox="0 0 64 64">{clueArt.scontrino}</svg>
      <path d="M62 58v-6q0-6 6-6h16q6 0 6 6v6" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 4" />
      <rect x="42" y="58" width="68" height="46" rx="7" fill="#fff6e3" fillOpacity=".85" stroke={INK} strokeWidth="3" strokeDasharray="6 4.5" />
      <path d="M68 74q0-8 8-8t8 7q0 5-8 9v4" fill="none" stroke="#e2473f" strokeWidth="5" strokeLinecap="round" /><circle cx="76" cy="95" r="3.2" fill="#e2473f" />
      <g transform="translate(103 84)">
        <path d="M6 32q0-15 15-15t15 15v5H6z" fill={g('coral')} {...O} /><circle cx="21" cy="28" r="5" fill={g('cream')} {...O} strokeWidth="1.6" />
        <path d="M3 19q0-9 18-9t18 9q0 3-4 3h-5q-3 0-3-4H15q0 4-3 4H7q-4 0-4-3z" fill={g('coral')} {...O} />
        <path d="M12 5q-3-3 0-6M21 4q-3-3 0-6M30 5q-3-3 0-6" {...L} stroke="#c5302b" />
      </g>
      <circle cx="34" cy="13" r="3.5" fill={g('teal')} {...O} strokeWidth="1.5" /><circle cx="119" cy="11" r="3.5" fill={g('gold')} {...O} strokeWidth="1.5" />
    </svg>
  );
}

function Case() {
  return (
    <>
      <div className="intro-shot case"><Portrait who="federica" mood="suspicious" /><Clues /></div>
      <Strap />
      <p className="intro-line">«Stasera abbiamo un’emergenza in redazione: la valigetta degli appunti è sparita, il centralino scotta e metà dello studio è ancora da rimettere in sesto. Ci serve una mano in regia: sei pronto ad andare in onda?»</p>
    </>
  );
}

const SCENES = [Logo, Opening, Case];

/** Sigla d’apertura in tre quadri. onClose vale sia per «Salta sigla» sia per «VAI IN ONDA!». */
export function ShowIntro({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useGame();
  const [step, setStep] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const audio = useRef<IntroAudio | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [voice, setVoice] = useState<VoiceStatus>('idle');

  useEffect(() => {
    const player = new IntroAudio(setBlocked, setVoice);
    audio.current = player;
    return () => player.dispose();
  }, []);

  useEffect(() => audio.current?.sync(step, state.sound), [step, state.sound]);

  // Il gioco sotto la sigla non deve ricevere il focus. Layout effect: si riattiva prima che la guida prenda il suo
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
  }, []);

  useEffect(() => {
    // Finché la conduttrice parla non si cambia quadro
    if (step >= LAST || voice === 'playing') return;
    const t = setTimeout(() => setStep(step + 1), voice === 'ended' ? AFTER_VOICE_MS : AUTO_MS[step]);
    return () => clearTimeout(t);
  }, [step, voice]);

  const next = () => setStep((s) => Math.min(s + 1, LAST));
  const end = () => { audio.current?.dispose(); onClose(); };
  const toggleSound = () => {
    dispatch({ type: 'sound', on: !state.sound });
    // Subito, dentro il click: così il browser concede l’avvio
    audio.current?.sync(step, !state.sound);
  };
  const Scene = SCENES[step];

  return (
    // Ogni click risale fin qui, dopo che il pulsante toccato ha già aggiornato lo stato dell’audio
    <div className="intro" role="dialog" aria-modal="true" aria-label="Sigla di Chi l’ha Visto? Redazione Merge" tabIndex={-1} ref={box}
      onClick={() => audio.current?.resume()} onKeyDown={(e) => { if (e.key === 'Escape') end(); }}>
      <div className="intro-lights" aria-hidden="true"><i /><i /><i /></div>
      <header className="intro-top">
        <div className="intro-rec">
          <svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill="#ff5a4d" /></svg>REC · IN ONDA — STUDIO 3
          <Timecode />
        </div>
        <button className="intro-sound" role="switch" aria-checked={state.sound} aria-label="Audio" onClick={toggleSound}><SoundIcon on={state.sound} /></button>
        <button className="intro-skip" onClick={end}>Salta sigla</button>
      </header>
      <div className={`intro-stage${step < LAST ? ' tap' : ''}`} onClick={blocked ? undefined : next}>
        {[0, 1, 2, 3].map((i) => (
          <svg key={i} className="intro-corner" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 22V2h20" fill="none" stroke="#fff" strokeWidth="3" /></svg>
        ))}
        <div className="intro-scene" key={step} aria-live="polite"><Scene /></div>
        {/* Il click risale alla sigla, che sblocca l’audio; il focus resta nel dialogo quando l’invito sparisce */}
        {blocked && <button className="intro-unmute" onClick={() => box.current?.focus()}><SoundIcon on />Tocca per l’audio</button>}
      </div>
      <footer className="intro-foot">
        <div className="intro-dots" role="group" aria-label="Quadri della sigla">
          {SCENES.map((_, i) => (
            <button key={i} aria-label={`Quadro ${i + 1} di ${SCENES.length}`} aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}><span>{i + 1}</span></button>
          ))}
        </div>
        {step < LAST
          ? <button className="btn navy" onClick={next}>Avanti</button>
          : <button className="btn gold cta" key="cta" onClick={end} autoFocus>VAI IN ONDA!</button>}
      </footer>
    </div>
  );
}
