import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useGame } from '../hooks/useGame';
import { useTakeover } from '../hooks/useTakeover';
import { INVESTIGATIONS } from '../data/story';
import { LoopTrack } from '../utils/loopTrack';
import { clueArt, SoundIcon } from './icons/UiIcons';
import { Portrait } from './icons/Portraits';
import { NightTrain } from './icons/NightTrain';

const [SEASON] = INVESTIGATIONS;
const NEXT = SEASON.nextTeaser;

const CREDITS: [string, string][] = [
  ['Conduzione dallo Studio 3', 'Federica'],
  ['Inviato nella nebbia (e sotto la pioggia)', 'Marco'],
  ['Centralino & Emergenze', 'Paola'],
  ['Regia, Segnali & Casse Blindate', 'Beppe'],
  ['Telespettatore da casa (col volume alto)', 'Gino'],
  ['Consulenza Caffeina & Riposo Termico', 'La Moka di Studio 3'],
];

function Solved() {
  return (
    <>
      <p className="finale-kicker">INDAGINE {SEASON.number} • CASO RISOLTO</p>
      <h2 className="finale-title">«{SEASON.title}»</h2>
      <div className="intro-shot finale-shot"><Portrait who="federica" mood="happy" /></div>
      <ul className="finale-clues" aria-label="Indizi raccolti">
        {SEASON.chapters.map(({ clue }, i) => (
          <li key={clue.icon} style={{ '--n': i } as CSSProperties}><svg viewBox="0 0 64 64" role="img" aria-label={clue.name}>{clueArt[clue.icon]}</svg></li>
        ))}
      </ul>
      <p className="intro-line">«Grazie per essere rimasti con noi fino all’ultimo collegamento. Il caso della Valigetta Fantasma è finalmente chiuso… almeno fino alla prossima telefonata.»</p>
    </>
  );
}

function Credits() {
  return (
    <div className="credits">
      <div className="credits-roll">
        <h2>CHI L’HA VISTO?<small>REDAZIONE MERGE</small></h2>
        <dl>{CREDITS.map(([role, name]) => <div key={role}><dt>{role}</dt><dd>{name}</dd></div>)}</dl>
        <p>Nessun cornetto è stato maltrattato durante la diretta.</p>
      </div>
    </div>
  );
}

function Teaser() {
  if (!NEXT) return null;
  return (
    <>
      <p className="finale-kicker soon"><i />{NEXT.tagline.toUpperCase()} • INDAGINE {NEXT.number}</p>
      <div className="intro-shot finale-train"><NightTrain /></div>
      <h2 className="finale-title big">«{NEXT.title}»</h2>
      <p className="intro-line">«{NEXT.synopsis}»</p>
    </>
  );
}

const SCENES = [Solved, Credits, Teaser];
const LAST = SCENES.length - 1;

/** Sigla di chiusura dell’Indagine 1 in tre quadri. Si sfoglia a mano: onClose vale per «Chiudi», Esc e il pulsante finale. */
export function SeasonFinale({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useGame();
  const [step, setStep] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const music = useRef<LoopTrack | null>(null);
  useTakeover(box);

  useEffect(() => {
    const track = new LoopTrack('sigla', 0.45, setBlocked);
    music.current = track;
    return () => track.dispose();
  }, []);
  useEffect(() => {
    if (state.sound) music.current?.play();
    else music.current?.stop();
  }, [state.sound]);

  const go = (to: number) => {
    setStep(Math.min(Math.max(to, 0), LAST));
    // Il pulsante premuto può sparire: il focus resta nella sigla
    box.current?.focus();
  };
  const Scene = SCENES[step];

  return (
    <div className="intro finale-show" role="dialog" aria-modal="true" aria-label={`Sigla di chiusura dell’Indagine ${SEASON.number}`} tabIndex={-1} ref={box}
      // Ogni tocco è un’occasione per avviare la musica rifiutata dal browser
      onClick={() => { if (blocked) music.current?.play(); }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
        else if (e.key === 'ArrowRight') go(step + 1);
        else if (e.key === 'ArrowLeft') go(step - 1);
      }}>
      <div className="intro-lights" aria-hidden="true"><i /><i /><i /></div>
      <header className="intro-top">
        <div className="intro-rec">SIGLA DI CHIUSURA<span className="intro-season">INDAGINE {SEASON.number} • CAPITOLI 1–{SEASON.chapters.length}</span></div>
        <button className="intro-sound" role="switch" aria-checked={state.sound} aria-label="Audio" onClick={() => dispatch({ type: 'sound', on: !state.sound })}><SoundIcon on={state.sound} /></button>
        <button className="intro-skip" onClick={onClose}>Chiudi</button>
      </header>
      <div className="intro-stage">
        {[0, 1, 2, 3].map((i) => (
          <svg key={i} className="intro-corner" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 22V2h20" fill="none" stroke="#fff" strokeWidth="3" /></svg>
        ))}
        <div className="intro-scene" key={step} aria-live="polite"><Scene /></div>
        {blocked && <button className="intro-unmute" onClick={() => box.current?.focus()}><SoundIcon on />Tocca per l’audio</button>}
      </div>
      <footer className="intro-foot">
        <div className="intro-dots" role="group" aria-label="Quadri della sigla di chiusura">
          {SCENES.map((_, i) => (
            <button key={i} aria-label={`Quadro ${i + 1} di ${SCENES.length}`} aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}><span>{i + 1}</span></button>
          ))}
        </div>
        <div className="finale-nav">
          {step > 0 && <button className="btn navy back" onClick={() => go(step - 1)}>Indietro</button>}
          {step < LAST
            ? <button className="btn gold" onClick={() => go(step + 1)}>Avanti</button>
            : <button className="btn gold cta" onClick={onClose}>TORNA IN REDAZIONE <span className="nowrap">(PUNTATE SPECIALI)</span></button>}
        </div>
      </footer>
    </div>
  );
}
