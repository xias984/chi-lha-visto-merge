import { originOf, useGame } from '../hooks/useGame';
import { useEnergyTimer } from '../hooks/useEnergyTimer';
import { CHEST_ENERGY, MAX_ENERGY, REFILL_AMOUNT, REFILL_COSTS, refillCost, refillsToday } from '../utils/engine';
import { Modal } from './Modal';
import { ChestIcon, CoinIcon, EnergyIcon } from './icons/UiIcons';

export function EnergyModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useGame();
  const timer = useEnergyTimer(state.energy, state.energyTs);
  const now = Date.now();
  const cost = refillCost(state, now);
  const step = Math.min(refillsToday(state, now), REFILL_COSTS.length - 1);
  return (
    <Modal title="Energia" onClose={onClose}>
      <div className="energy-now"><EnergyIcon /><b>{state.energy}<small>/{MAX_ENERGY}</small></b></div>
      <p className="center">{timer ? `Prossima energia tra ${timer}. Si ricarica anche a gioco chiuso.` : 'La redazione è carica a mille!'}</p>
      <div className="offer">
        <CoinIcon /><div><b>Ricarica rapida</b><small>+{REFILL_AMOUNT} Energia</small>
          <span className="refills" role="img" aria-label={`Prezzo di adesso: ${cost} monete. A mezzanotte torna a ${REFILL_COSTS[0]}`}>{REFILL_COSTS.map((c, i) => <i key={c} className={i === step ? 'now' : i < step ? 'gone' : ''}>{c}</i>)}</span></div>
        <button className={`btn ${state.coins >= cost ? 'gold' : 'off'}`} onClick={(e) => dispatch({ type: 'buyEnergy' }, originOf(e.currentTarget))}><span className="nowrap"><CoinIcon />{cost}</span></button>
      </div>
      <div className="offer">
        <ChestIcon /><div><b>Cofanetto Energia ×{state.chests}</b><small>+{CHEST_ENERGY} Energia, anche oltre il massimo</small></div>
        <button className={`btn ${state.chests ? 'gold' : 'off'}`} disabled={!state.chests} onClick={(e) => dispatch({ type: 'openChest' }, originOf(e.currentTarget))}>Apri</button>
      </div>
      <p className="note">Il prezzo della ricarica sale a ogni acquisto e riparte a mezzanotte. Ricevi Cofanetti salendo di livello e completando i capitoli.</p>
    </Modal>
  );
}
