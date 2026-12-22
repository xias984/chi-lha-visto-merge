import { useEffect, useRef, useState } from 'react';
import type { ChainId, Style } from '../types';
import type { ClueIcon, Line, Speaker } from '../data/story';
import { CHAINS, chainStyle } from '../data/items';
import { CHARS } from '../data/characters';
import { sketchAudioFor } from '../data/sketchAudio';
import { sfx } from '../utils/sound';
import { SketchAudio } from '../utils/sketchAudio';
import { useGame } from '../hooks/useGame';
import { StudioScene } from './icons/StudioScene';
import { PieceIcon } from './icons/PieceIcon';
import { Portrait } from './icons/Portraits';
import { ChestIcon, CoinIcon, PhoneIcon, SoundIcon, clueArt } from './icons/UiIcons';

interface Props {
  heading: string;
  title: string;
  lines: Line[];
  style: Record<Style, number>;
  /** Assente quando si rivede una scena già completata */
  result?: { coins: number; chests: number; clue?: { icon: ClueIcon; name: string; text: string }; generator?: ChainId; finale?: boolean };
  onDone: (picks: Style[]) => void;
  onClose: () => void;
  /** Mostra il pulsante per chiudere senza completare la scena */
  canPostpone?: boolean;
}

/** Durata del sottopancia, uscita compresa */
const INTRO_MS = 2900;

const nameOf = (who: Speaker) =>
  who === 'telefono' ? 'Chiamata in diretta' : who === 'narratore' ? 'In redazione' : who === 'maschera' ? 'Ospite mascherato' : CHARS[who].name;
const colorOf = (who: Speaker) =>
  who === 'telefono' ? '#e2473f' : who === 'narratore' ? '#5a4a78' : who === 'maschera' ? '#4b3a6d' : CHARS[who].color;
const isFace = (who: Speaker) => who !== 'telefono' && who !== 'narratore';

export function DialogueScene({ heading, title, lines, style, result, onDone, onClose, canPostpone }: Props) {
  const { state, dispatch } = useGame();
  const [queue, setQueue] = useState(lines);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<Style[]>([]);
  const [ended, setEnded] = useState(false);
  const [intro, setIntro] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const audio = useRef<SketchAudio | null>(null);
  const line = queue[at];

  useEffect(() => { box.current?.focus(); }, []);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), INTRO_MS);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { if (line.who === 'telefono' && !ended) sfx.ring(); }, [line, ended]);

  const finish = () => { if (result) setEnded(true); else onDone([]); };
  // Anche qui, non solo alla radice: i pulsanti delle battute fermano la risalita del click
  const resumeAudio = () => audio.current?.resumeFromGesture();
  const next = () => {
    resumeAudio();
    if (ended || line.options) return;
    if (at + 1 < queue.length) { sfx.tap(); setAt(at + 1); } else finish();
  };
  const choose = (o: NonNullable<Line['options']>[number]) => {
    resumeAudio();
    sfx.tap();
    setPicks([...picks, o.style]);
    setQueue([...queue.slice(0, at + 1), ...o.reply, ...queue.slice(at + 1)]);
    setAt(at + 1);
  };

  // Le due figure in scena: chi parla e l'ultimo interlocutore diverso
  const cast: Line[] = [];
  for (let i = at; i >= 0 && cast.length < 2; i--) {
    const l = queue[i];
    if (isFace(l.who) && !cast.some((c) => c.who === l.who)) cast.push(l);
  }
  // Posto fisso per personaggio, così i ritratti non saltano da un lato all'altro
  const actors = [...cast].sort((a, b) => Number(b.who === 'federica') - Number(a.who === 'federica') || a.who.localeCompare(b.who));

  const total = { intuito: style.intuito, ironia: style.ironia };
  picks.forEach((p) => { total[p] += 1; });
  const text = line.variants ? line.variants[total.ironia > total.intuito ? 'ironia' : 'intuito'] : line.text;

  // La schermata dei risultati è senza audio: musica e voce si fermano lì o alla chiusura
  useEffect(() => {
    if (ended) return;
    const player = new SketchAudio(setBlocked);
    audio.current = player;
    return () => { player.dispose(); audio.current = null; };
  }, [ended]);
  useEffect(() => audio.current?.sync(state.sound), [state.sound, ended]);
  // «at» distingue due battute consecutive con lo stesso testo
  useEffect(() => audio.current?.speak(sketchAudioFor(line.who, text)), [at, line.who, text, ended]);

  const toggleSound = () => {
    dispatch({ type: 'sound', on: !state.sound });
    // Subito, dentro il click: così il browser concede l’avvio
    audio.current?.sync(!state.sound);
  };

  return (
    // Ogni click risale fin qui: è l’occasione per avviare l’audio rifiutato dal browser
    <div className="scene" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={box} onClick={resumeAudio}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
        else if (e.key === 'Enter' && e.target === e.currentTarget) next();
      }}>
      <div className="scene-bg" aria-hidden="true" inert><StudioScene studio={state.studio} selected={null} onSelect={() => undefined} /></div>
      <header className="scene-head">
        <div><small>{heading}</small><h2>{title}</h2></div>
        {!ended && (
          <div className="scene-actions">
            <button className={`scene-sound${state.sound ? '' : ' off'}`} aria-label={state.sound ? 'Disattiva audio' : 'Attiva audio'} onClick={toggleSound}><SoundIcon on={state.sound} /></button>
            <button className="btn small navy" onClick={finish}>{result ? 'Salta' : 'Chiudi'}</button>
            {canPostpone && <button className="close" onClick={onClose} aria-label="Rimanda a più tardi">×</button>}
          </div>
        )}
      </header>

      {intro && !ended && <div className="lower-third"><b><i />IN DIRETTA DA STUDIO 3</b><span>{heading}: {title}</span></div>}

      {ended && result ? (
        <div className={`result${result.generator ? ' with-gen' : ''}`}>
          {result.generator && (
            <div className="result-gen" style={chainStyle(result.generator)}>
              <small>Nuovo generatore sbloccato!</small>
              <div className="result-gen-art"><PieceIcon chain={result.generator} level={0} /></div>
              <b>{CHAINS[result.generator].generator.name}</b>
              <span>{CHAINS[result.generator].generator.desc}</span>
            </div>
          )}
          {result.finale && <p className="finale">Caso chiuso! Le Puntate Speciali sono sbloccate.</p>}
          {result.clue ? (
            <><h3>Nuovo indizio in bacheca</h3>
              <div className="result-clue"><svg viewBox="0 0 64 64" aria-hidden="true">{clueArt[result.clue.icon]}</svg><b>{result.clue.name}</b><p>{result.clue.text}</p></div></>
          ) : <h3>Puntata da record d’ascolti!</h3>}
          <div className="result-rewards"><span><CoinIcon />+{result.coins} Monete</span><span><ChestIcon />+{result.chests} {result.chests === 1 ? 'Cofanetto' : 'Cofanetti'} Energia</span></div>
          <button className="btn gold big" onClick={() => onDone(picks)} autoFocus>{result.generator ? 'Portalo in redazione!' : 'Riscuoti'}</button>
        </div>
      ) : (
        <div className="scene-play" onClick={next}>
          <div className="cast">
            {actors.map((a) => {
              const talking = a.who === line.who;
              // La chiave cambia a ogni battuta: il ritratto di chi parla rifà il suo saltello
              return (
                <div key={a.who} className={`actor${talking ? ' talking' : ''}`}>
                  <div key={talking ? at : 'idle'} className={talking ? 'talk-pop' : undefined}>{isFace(a.who) && <Portrait who={a.who as Exclude<Speaker, 'telefono' | 'narratore'>} mood={a.mood} />}</div>
                </div>
              );
            })}
            {line.who === 'telefono' && <div className="live-call" key={at}><span className="live"><i />IN DIRETTA</span><PhoneIcon /></div>}
            {/* Sblocca l’audio senza saltare la battuta; il focus resta nel dialogo quando l’invito sparisce */}
            {blocked && state.sound && (
              <button className="scene-unmute" onClick={(e) => { e.stopPropagation(); resumeAudio(); box.current?.focus(); }}><SoundIcon on />Tocca per l’audio</button>
            )}
          </div>
          <div className={`bubble ${line.who}`} key={at} aria-live="polite">
            <span className="who" style={{ background: colorOf(line.who) }}>{nameOf(line.who)}</span>
            <p>{text}</p>
            {!line.options && <span className="next" aria-hidden="true">Tocca per continuare ▸</span>}
          </div>
          <div className="choices">
            {line.options
              ? line.options.map((o) => <button key={o.label} className="btn choice" onClick={(e) => { e.stopPropagation(); choose(o); }}>{o.label}</button>)
              : <button className="btn gold" onClick={(e) => { e.stopPropagation(); next(); }}>Avanti</button>}
          </div>
        </div>
      )}
    </div>
  );
}
