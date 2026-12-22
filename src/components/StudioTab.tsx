import { useEffect, useState } from 'react';
import type { PiazzaId, ScenarioId, StudioId, UpgradeId } from '../types';
import { originOf, useGame } from '../hooks/useGame';
import { isUnlocked, SCENARIO_IDS, scenarioMax, SCENARIOS, scenarioTotal, stageOf } from '../data/scenarios';
import { sfx } from '../utils/sound';
import { StudioScene } from './icons/StudioScene';
import { PiazzaScene } from './icons/PiazzaScene';
import { CheckIcon, ClueStarIcon, CoinIcon, LockIcon } from './icons/UiIcons';

/** Selettore di scenario in cima alla scheda */
function Switcher({ onChange }: { onChange: (id: ScenarioId) => void }) {
  const { state, toast } = useGame();
  const base = `${scenarioTotal(state, 'studio')}/${scenarioMax('studio')}`;
  return (
    <div className="scenarios" role="group" aria-label="Scenari">
      {SCENARIO_IDS.map((id) => {
        const open = isUnlocked(state, id);
        const on = state.scenario === id;
        const total = scenarioTotal(state, id);
        return (
          <button key={id} className={`${on ? 'on' : ''}${open ? '' : ' locked'}`} aria-pressed={on} aria-disabled={!open}
            onClick={() => {
              sfx.tap();
              if (open) onChange(id);
              else toast(`Completa Studio 3 (${base}) per aprire ${SCENARIOS[id].title}`);
            }}>
            {!open && <LockIcon />}
            <span><b>{SCENARIOS[id].title}</b><small>{open ? `${total}/${scenarioMax(id)}` : `Completa Studio 3 (${base})`}</small></span>
            {open && !on && total === 0 && <em>Nuovo!</em>}
          </button>
        );
      })}
    </div>
  );
}

export function StudioTab() {
  const { state } = useGame();
  // La chiave azzera selezione, flash e scorrimento quando si cambia scenario
  return <ScenarioView key={state.scenario} scenario={state.scenario} />;
}

function ScenarioView({ scenario }: { scenario: ScenarioId }) {
  const { state, dispatch } = useGame();
  const { title, items, stars, xp } = SCENARIOS[scenario];
  const [selected, setSelected] = useState<UpgradeId | null>(null);
  // Flash celebrativo sull'ultimo elemento potenziato
  const [burst, setBurst] = useState<{ key: number; id: UpgradeId } | null>(null);
  useEffect(() => {
    if (!burst) return;
    const t = setTimeout(() => setBurst(null), 1100);
    return () => clearTimeout(t);
  }, [burst]);
  const total = scenarioTotal(state, scenario);
  const max = scenarioMax(scenario);

  const select = (id: UpgradeId) => {
    sfx.tap();
    setSelected(id);
    document.getElementById(`up-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const upgrade = (id: UpgradeId, button: Element) => {
    setSelected(id);
    const done = dispatch({ type: 'upgrade', scenario, id }, originOf(button)).some((e) => e.t === 'upgrade');
    if (done) setBurst((b) => ({ key: (b?.key ?? 0) + 1, id }));
  };

  return (
    <div className="studio">
      <Switcher onChange={(id) => dispatch({ type: 'scenario', id })} />
      <div className="studio-stage">
        {scenario === 'piazza'
          ? <PiazzaScene piazza={state.piazza} selected={selected as PiazzaId | null} onSelect={select} burst={burst as { key: number; id: PiazzaId } | null} />
          : <StudioScene studio={state.studio} selected={selected as StudioId | null} onSelect={select} burst={burst as { key: number; id: StudioId } | null} />}
        <div className="studio-progress">
          <span>{title}</span>
          <div className="bar"><i style={{ width: `${(total / max) * 100}%` }} /></div>
          <b>{total}/{max}</b>
        </div>
      </div>
      <ul className="upgrades">
        {items.map((item) => {
          const stage = stageOf(state, scenario, item.id);
          const next = item.stages[stage];
          const now = stage ? item.stages[stage - 1].name : item.before;
          return (
            <li key={item.id} id={`up-${item.id}`} className={selected === item.id ? 'on' : ''} onClick={() => setSelected(item.id)}>
              <div className="up-text">
                <b>{item.name}</b>
                <small>{next ? <>{now} → <strong>{next.name}</strong></> : now}</small>
                <span className="up-meta">
                  <span className="pips" role="img" aria-label={`Stadio ${stage} di 3`}>{item.stages.map((_, i) => <i key={i} className={i < stage ? 'full' : ''} />)}</span>
                  {next && <span className="gain"><ClueStarIcon />+{stars[stage]} <em>XP +{xp[stage]}</em></span>}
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
