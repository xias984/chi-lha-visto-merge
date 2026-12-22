import { useGame } from '../hooks/useGame';
import { useEnergyTimer } from '../hooks/useEnergyTimer';
import { MAX_ENERGY, xpNeeded } from '../utils/engine';
import { ClueStarIcon, CoinIcon, EnergyIcon, GearIcon } from './icons/UiIcons';

interface Props { onEnergy: () => void; onSettings: () => void }

export function TopBar({ onEnergy, onSettings }: Props) {
  const { state } = useGame();
  const timer = useEnergyTimer(state.energy, state.energyTs);
  const need = xpNeeded(state.level);
  return (
    <header className="topbar">
      <div className="level" role="img" aria-label={`Livello redazione ${state.level}, esperienza ${state.xp} su ${need}`}>
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="18" fill="#22306e" stroke="#0e1738" strokeWidth="7" />
          <circle cx="22" cy="22" r="18" fill="none" stroke="#ffc846" strokeWidth="4.5" strokeLinecap={state.xp ? "round" : "butt"} pathLength={100}
            strokeDasharray={`${(state.xp / need) * 100} 100`} transform="rotate(-90 22 22)" />
        </svg>
        <b>{state.level}</b>
      </div>
      <button className="pill energy" data-counter="energy" onClick={onEnergy} data-tour="energy" aria-label={`Energia ${state.energy} su ${MAX_ENERGY}. Ricarica`}>
        <EnergyIcon />
        <span className="pill-text"><b>{state.energy}</b><small>{timer ?? 'Piena'}</small></span>
        <i className="plus">+</i>
        {state.chests > 0 && <i className="dot">{state.chests}</i>}
      </button>
      <div className="pill" data-counter="coins" title="Monete Audience" role="img" aria-label={`Monete Audience: ${state.coins}`}><CoinIcon /><b>{state.coins}</b></div>
      <div className="pill" data-counter="stars" title="Stelle Indizio" role="img" aria-label={`Stelle Indizio: ${state.stars}`}><ClueStarIcon /><b>{state.stars}</b></div>
      <button className="icon-btn" onClick={onSettings} aria-label="Impostazioni"><GearIcon /></button>
    </header>
  );
}
