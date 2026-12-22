import { useEffect, useState } from 'react';
import type { StudioId } from '../types';
import { originOf, useGame } from '../hooks/useGame';
import { STAGE_STARS, STAGE_XP, STUDIO } from '../data/studio';
import { sfx } from '../utils/sound';
import { StudioScene } from './icons/StudioScene';
import { CheckIcon, ClueStarIcon, CoinIcon } from './icons/UiIcons';

export function StudioTab() {
  const { state, dispatch } = useGame();
  const [selected, setSelected] = useState<StudioId | null>(null);
  // Flash celebrativo sull'ultimo elemento potenziato
  const [burst, setBurst] = useState<{ key: number; id: StudioId } | null>(null);
  useEffect(() => {
    if (!burst) return;
    const t = setTimeout(() => setBurst(null), 1100);
    return () => clearTimeout(t);
  }, [burst]);
  const total = Object.values(state.studio).reduce((a, b) => a + b, 0);

  const select = (id: StudioId) => {
    sfx.tap();
    setSelected(id);
    document.getElementById(`up-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const upgrade = (id: StudioId, button: Element) => {
    setSelected(id);
    const done = dispatch({ type: 'upgrade', id }, originOf(button)).some((e) => e.t === 'upgrade');
    if (done) setBurst((b) => ({ key: (b?.key ?? 0) + 1, id }));
  };

  return (
    <div className="studio">
      <div className="studio-stage">
        <StudioScene studio={state.studio} selected={selected} onSelect={select} burst={burst} />
        <div className="studio-progress">
          <span>Studio 3</span>
          <div className="bar"><i style={{ width: `${(total / 21) * 100}%` }} /></div>
          <b>{total}/21</b>
        </div>
      </div>
      <ul className="upgrades">
        {STUDIO.map((item) => {
          const stage = state.studio[item.id];
          const next = item.stages[stage];
          const now = stage ? item.stages[stage - 1].name : item.before;
          return (
            <li key={item.id} id={`up-${item.id}`} className={selected === item.id ? 'on' : ''} onClick={() => setSelected(item.id)}>
              <div className="up-text">
                <b>{item.name}</b>
                <small>{next ? <>{now} → <strong>{next.name}</strong></> : now}</small>
                <span className="up-meta">
                  <span className="pips" role="img" aria-label={`Stadio ${stage} di 3`}>{item.stages.map((_, i) => <i key={i} className={i < stage ? 'full' : ''} />)}</span>
                  {next && <span className="gain"><ClueStarIcon />+{STAGE_STARS[stage]} <em>XP +{STAGE_XP[stage]}</em></span>}
                </span>
              </div>
              {next ? (
                <button className={`btn ${state.coins >= next.cost ? 'gold' : 'off'}`} aria-label={`Potenzia ${item.name} per ${next.cost} monete`}
                  onClick={(e) => { e.stopPropagation(); upgrade(item.id, e.currentTarget); }}>
                  Potenzia <span className="nowrap"><CoinIcon />{next.cost}</span>
                </button>
              ) : <span className="done"><CheckIcon />Completo</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
