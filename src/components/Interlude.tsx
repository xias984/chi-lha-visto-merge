import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { TabId } from '../types';
import { useGame, useOverlay } from '../hooks/useGame';
import { CHAPTERS, specialEpisode, storyCost, storyReady, storyStep } from '../data/story';
import { SHARE_GOAL } from '../utils/engine';
import { sfx } from '../utils/sound';
import type { StoryRef } from './StoryScene';
import { ClueStarIcon, TabStudio } from './icons/UiIcons';

/** Tempo minimo dopo la ricompensa: la card consegnata finisce di salutare */
const SETTLE_MS = 1500;
/** Pausa richiesta dall'ultimo tocco, per non comparire sotto il dito */
const QUIET_MS = 500;
/** Durata del cartello prima che lo sketch parta da solo (come l'animazione .interlude-timer) */
const CARD_MS = 4000;

/**
 * Intramezzo della storia: quando le Stelle bastano per la prossima tappa aspetta un momento di calma,
 * mostra il cartello "In Onda!" e avvia lo sketch. Si può sempre rimandare: resta pronto in Indagine.
 * paused: c’è la sigla in onda, si aspetta che finisca senza perdere lo sketch già pronto.
 */
export function Interlude({ tab, paused, onPlay }: { tab: TabId; paused: boolean; onPlay: (story: StoryRef) => void }) {
  const { state } = useGame();
  const { flyers } = useOverlay();
  const [armedAt, setArmedAt] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  // Le Stelle aumentano solo con una consegna o un potenziamento
  const seen = useRef(state.stars);
  useEffect(() => {
    const before = seen.current;
    seen.current = state.stars;
    if (state.stars <= before || !storyReady(state) || state.postponed === storyStep(state)) return;
    // Le Puntate Speciali sono infinite: chi ha già una scorta di Stelle le avvia quando vuole da Indagine
    if (state.chapter >= CHAPTERS.length && before >= storyCost(state)) return;
    setArmedAt(Date.now());
  }, [state]);

  const touch = useRef({ down: new Set<number>(), last: 0 });
  useEffect(() => {
    const { down } = touch.current;
    const press = (e: PointerEvent) => { down.add(e.pointerId); touch.current.last = Date.now(); };
    const release = (e: PointerEvent) => { down.delete(e.pointerId); touch.current.last = Date.now(); };
    window.addEventListener('pointerdown', press, true);
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
    return () => {
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('pointerup', release, true);
      window.removeEventListener('pointercancel', release, true);
    };
  }, []);

  const busy = useRef(false);
  useLayoutEffect(() => { busy.current = paused || flyers.length > 0 || (tab === 'redazione' && state.share >= SHARE_GOAL); });
  const ready = storyReady(state);
  useEffect(() => {
    if (armedAt === null) return;
    if (!ready) { setArmedAt(null); return; }
    const t = setInterval(() => {
      const now = Date.now();
      const { down, last } = touch.current;
      if (now - armedAt < SETTLE_MS || down.size > 0 || now - last < QUIET_MS || busy.current) return;
      // Finestre, ricette, guida iniziale: prima si chiude quello che è aperto
      if (document.querySelector('[aria-modal="true"]')) return;
      setArmedAt(null);
      setOpen(true);
    }, 200);
    return () => clearInterval(t);
  }, [armedAt, ready]);

  if (!open || !ready || paused) return null;
  return <InterludeCard onPlay={onPlay} onClose={() => setOpen(false)} />;
}

function InterludeCard({ onPlay, onClose }: { onPlay: (story: StoryRef) => void; onClose: () => void }) {
  const { state, dispatch, toast } = useGame();
  const box = useRef<HTMLDivElement>(null);
  const chapter = CHAPTERS[state.chapter];
  const play = () => {
    onClose();
    onPlay({ kind: chapter ? 'chapter' : 'special', index: chapter ? state.chapter : state.specials, replay: false });
  };
  const later = () => {
    onClose();
    dispatch({ type: 'postpone' });
    toast('Va bene, dopo la pubblicità! Lo sketch ti aspetta in Indagine.');
  };
  const latest = useRef(play);
  useLayoutEffect(() => { latest.current = play; });
  useEffect(() => {
    box.current?.focus();
    sfx.fanfare();
    const t = setTimeout(() => latest.current(), CARD_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="interlude" role="dialog" aria-modal="true" aria-label={chapter ? 'Nuovo capitolo, in onda' : 'Nuova Puntata Speciale, in onda'} tabIndex={-1} ref={box}
      onKeyDown={(e) => { if (e.key === 'Escape') later(); }}>
      <div className="interlude-rays" aria-hidden="true" />
      <div className="interlude-card">
        <div className="interlude-tv"><TabStudio /></div>
        <p className="interlude-kicker">{chapter ? 'Nuovo Capitolo' : 'Puntata Speciale'}</p>
        <h2><i />In Onda!</h2>
        <div className="interlude-title">
          <small>{chapter ? `Capitolo ${state.chapter + 1} di ${CHAPTERS.length}` : 'Un nuovo caso in redazione'}</small>
          <b>{chapter ? chapter.title : specialEpisode(state.specials).title}</b>
          {chapter && <p>{chapter.teaser}</p>}
        </div>
        <span className="price"><ClueStarIcon />{storyCost(state)} Stelle Indizio</span>
        <button className="btn gold big" onClick={play}>Si va in onda!<span className="interlude-timer" aria-hidden="true" /></button>
        <button className="link" onClick={later}>Più tardi</button>
      </div>
    </div>
  );
}
