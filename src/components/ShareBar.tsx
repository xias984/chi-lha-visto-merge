import { useGame, useOverlay } from '../hooks/useGame';
import { SHARE_GOAL } from '../utils/engine';
import { CoinIcon, EnvelopeIcon } from './icons/UiIcons';

const comboText = (n: number) =>
  n <= 3 ? 'Diretta infuocata!' : n === 4 ? 'Colpo di scena!' : n === 5 ? 'Boom d’ascolti!' : n === 6 ? 'Edizione straordinaria!' : 'Share alle stelle!';

/** Progresso verso la Busta della Regia. La combo compare qui sopra, così non copre mai la griglia. */
export function ShareBar() {
  const { state } = useGame();
  const { combo } = useOverlay();
  const share = Math.min(state.share, SHARE_GOAL);
  return (
    <div className={`sharebar${share === SHARE_GOAL ? ' full' : ''}`} role="progressbar" aria-label="Share della Puntata"
      aria-valuemin={0} aria-valuemax={SHARE_GOAL} aria-valuenow={share} aria-valuetext={`${share} ordini su ${SHARE_GOAL}`}>
      <span className="share-label">Share<span> della Puntata</span></span>
      <span className="share-track"><i style={{ transform: `scaleX(${share / SHARE_GOAL})` }} /></span>
      <b>{share}/{SHARE_GOAL}</b>
      <span className="share-prize" key={share}><EnvelopeIcon /></span>
      {combo && <span className={`combo c${Math.min(combo.count, 6)}`} key={combo.key} role="status">{comboText(combo.count)} <b>x{combo.count}</b><small>+{combo.coins}<CoinIcon /></small></span>}
    </div>
  );
}
