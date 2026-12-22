import { useGame } from '../hooks/useGame';
import { CHARS } from '../data/characters';
import { Portrait } from './icons/Portraits';
import { ClueStarIcon, CoinIcon, EnergyIcon } from './icons/UiIcons';

const ICON = { coins: <CoinIcon />, stars: <ClueStarIcon />, energy: <EnergyIcon /> };
const LABEL = { coins: 'Monete', stars: 'Stelle', energy: 'Energia' };

/** Livello di feedback non bloccante: ricompense fluttuanti, avvisi e battute. */
export function Feedback() {
  const { floaters, toasts, quip, dismissQuip } = useGame();
  return (
    <>
      <div className="floaters" aria-hidden="true">
        {floaters.map((f) => (
          <div key={f.key} className={`floater ${f.kind}`} style={{ left: f.x, top: f.y }}><span>{ICON[f.kind]} +{f.amount} {LABEL[f.kind]}</span></div>
        ))}
      </div>
      <div className="messages" role="status">
        {toasts.map((t) => <div key={t.key} className={`toast ${t.tone}${t.who ? ' from' : ''}`}>{t.who && <Portrait who={t.who} mood={t.tone === 'warn' ? 'surprised' : 'happy'} />}<span>{t.text}</span></div>)}
      </div>
      <div className="messages bottom" role="status">
        {quip && (
          <button className="quip" key={quip.key} onClick={dismissQuip}>
            <Portrait who={quip.who} mood="happy" />
            <span><b>{CHARS[quip.who].name}</b>{quip.text}</span>
          </button>
        )}
      </div>
    </>
  );
}
