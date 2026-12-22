import { useRef, useState } from 'react';
import type { GameState } from '../types';
import { CHAPTERS, storyStep } from '../data/story';
import { useGame } from '../hooks/useGame';
import { newGame } from '../utils/engine';
import { downloadSave, parseSave } from '../utils/storage';
import { bgmTrackFor, puzzleBgm } from '../utils/puzzleBgm';
import { sfx } from '../utils/sound';
import { Modal } from './Modal';
import { MusicIcon, TvPlayIcon } from './icons/UiIcons';

interface Props { onClose: () => void; onRules: () => void; onIntro: () => void; onFinale: () => void; onReset: () => void }

export function SettingsModal({ onClose, onRules, onIntro, onFinale, onReset }: Props) {
  const { state, dispatch, toast } = useGame();
  const file = useRef<HTMLInputElement>(null);
  const [confirm, setConfirm] = useState<{ kind: 'reset' } | { kind: 'import'; save: GameState } | null>(null);

  const theme = bgmTrackFor(storyStep(state));
  const musicOn = state.sound && state.bgm;

  // La musica cambia subito, dentro il click: così è istantanea e il browser concede l’avvio
  const toggleSound = () => {
    const on = !state.sound;
    puzzleBgm.setEnabled(on && state.bgm);
    dispatch({ type: 'sound', on });
    sfx.coin();
  };
  const toggleMusic = () => {
    const on = !state.bgm;
    puzzleBgm.setEnabled(on && state.sound);
    dispatch({ type: 'bgm', on });
    sfx.coin();
  };

  const readFile = async (f: File | undefined) => {
    if (!f) return;
    const save = await f.text().then(parseSave, () => null);
    if (save) setConfirm({ kind: 'import', save });
    else toast('Questo file non è un salvataggio valido.', 'warn');
  };
  const accept = () => {
    if (!confirm) return;
    if (confirm.kind === 'reset') {
      dispatch({ type: 'replace', state: { ...newGame(Date.now()), sound: state.sound, bgm: state.bgm } });
      toast('Nuova partita iniziata.');
    } else {
      dispatch({ type: 'replace', state: confirm.save });
      toast('Partita importata!', 'gold');
    }
    onReset();
  };

  return (
    <Modal title="Impostazioni" onClose={onClose}>
      {confirm ? (
        <div className="confirm">
          <p>{confirm.kind === 'reset' ? 'Vuoi davvero cancellare tutti i progressi e ricominciare?' : `Sostituire la partita attuale con il salvataggio (livello ${confirm.save.level}, capitoli ${confirm.save.chapter}/${CHAPTERS.length})?`}</p>
          <div className="row"><button className="btn navy" onClick={() => setConfirm(null)}>Annulla</button><button className="btn coral" onClick={accept}>{confirm.kind === 'reset' ? 'Cancella tutto' : 'Importa'}</button></div>
        </div>
      ) : (
        <div className="settings">
          <button className="switch" role="switch" aria-checked={state.sound} onClick={toggleSound}>
            <span><b>Effetti sonori</b><small className="switch-state">{state.sound ? 'Attivi' : 'Disattivati: tutto l’audio è muto'}</small></span><i />
          </button>
          <button className="switch" role="switch" aria-checked={musicOn} disabled={!state.sound} onClick={toggleMusic}>
            <MusicIcon />
            <span>
              <b>Musica puzzle</b>
              <small className="switch-state">{!state.sound ? 'Muta: riattiva prima gli effetti sonori' : state.bgm ? 'Attiva' : 'Disattivata'}</small>
              <small>Tema: Puntata {theme.episode} — {theme.title}</small>
            </span><i />
          </button>
          <button className="btn navy" onClick={onRules}>Regole e catene di merge</button>
          <button className="btn navy" onClick={onIntro}><TvPlayIcon />Rivedi la sigla TV</button>
          {state.chapter >= CHAPTERS.length && <button className="btn navy" onClick={onFinale}><TvPlayIcon />Rivedi la Sigla di Chiusura</button>}
          <h3>Salvataggio</h3>
          <p className="note">La partita si salva da sola su questo dispositivo.</p>
          <div className="row">
            <button className="btn teal" onClick={() => downloadSave(state)}>Esporta JSON</button>
            <button className="btn teal" onClick={() => file.current?.click()}>Importa JSON</button>
          </div>
          <input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { void readFile(e.target.files?.[0]); e.target.value = ''; }} />
          <button className="btn coral" onClick={() => setConfirm({ kind: 'reset' })}>Reset partita</button>
          <p className="note">Gioco amatoriale non ufficiale. Misteri, telefonate e situazioni sono di pura fantasia.</p>
        </div>
      )}
    </Modal>
  );
}
