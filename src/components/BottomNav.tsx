import type { ReactNode } from 'react';
import type { TabId } from '../types';
import { useGame } from '../hooks/useGame';
import { CHAPTERS, specialCost } from '../data/story';
import { STUDIO } from '../data/studio';
import { matchOrder } from '../utils/engine';
import { sfx } from '../utils/sound';
import { TabIndagine, TabRedazione, TabStudio } from './icons/UiIcons';

export function BottomNav({ tab, onChange }: { tab: TabId; onChange: (t: TabId) => void }) {
  const { state } = useGame();
  const storyCost = CHAPTERS[state.chapter]?.cost ?? specialCost(state.specials);
  const tabs: { id: TabId; label: string; icon: ReactNode; alert: boolean }[] = [
    { id: 'redazione', label: 'Redazione', icon: <TabRedazione />, alert: state.orders.some((o) => !matchOrder(state.board, o).includes(-1)) },
    { id: 'studio', label: 'Studio TV', icon: <TabStudio />, alert: STUDIO.some((i) => { const n = i.stages[state.studio[i.id]]; return n !== undefined && n.cost <= state.coins; }) },
    { id: 'indagine', label: 'Indagine', icon: <TabIndagine />, alert: state.stars >= storyCost },
  ];
  return (
    <nav className="bottom-nav" aria-label="Sezioni">
      {tabs.map((t) => (
        <button key={t.id} className={tab === t.id ? 'on' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={() => { sfx.tap(); onChange(t.id); }}>
          {t.icon}<span>{t.label}</span>
          {t.alert && tab !== t.id && <i className="dot" aria-label="novità">!</i>}
        </button>
      ))}
    </nav>
  );
}
