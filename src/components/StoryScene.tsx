import type { GameEvent } from '../types';
import { useGame } from '../hooks/useGame';
import { CHAPTERS, specialEpisode, specialReward } from '../data/story';
import { DialogueScene } from './DialogueScene';

/** Sketch da mandare in onda: replay per rivedere una scena già completata, senza ricompense */
export interface StoryRef { kind: 'chapter' | 'special'; index: number; replay: boolean }

interface Props { story: StoryRef; onEnd: (events: GameEvent[]) => void }

/** Le monete partono dal basso, dove c'era il pulsante, e non coprono la plancia */
const origin = () => ({ x: window.innerWidth / 2, y: window.innerHeight * 0.86 });

/** Mette in scena un capitolo o una Puntata Speciale e ne riscuote la ricompensa. */
export function StoryScene({ story: { kind, index, replay }, onEnd }: Props) {
  const { state, dispatch } = useGame();
  const rewind = { style: state.style, onClose: () => { if (!replay) dispatch({ type: 'postpone' }); onEnd([]); }, canPostpone: !replay };

  if (kind === 'special') {
    const { title, lines } = specialEpisode(index);
    return (
      <DialogueScene {...rewind} heading="Puntata Speciale" title={title} lines={lines}
        result={replay ? undefined : specialReward(index)}
        onDone={(picks) => onEnd(replay ? [] : dispatch({ type: 'special', index, picks }, origin()))} />
    );
  }
  const ch = CHAPTERS[index];
  const { unlock, coins, chests } = ch.reward;
  // Nelle partite iniziate con le vecchie regole il generatore può essere già in funzione
  const isNew = unlock && !state.board.some((p) => p?.kind === 'gen' && p.chain === unlock && !p.sealed);
  return (
    <DialogueScene {...rewind} heading={`Capitolo ${index + 1}`} title={ch.title} lines={ch.lines}
      result={replay ? undefined : { clue: ch.clue, coins, chests, generator: isNew ? unlock : undefined, finale: index === CHAPTERS.length - 1 }}
      onDone={(picks) => onEnd(replay ? [] : dispatch({ type: 'chapter', index, picks }, origin()))} />
  );
}
