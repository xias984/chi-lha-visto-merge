import { useState } from 'react';
import type { TabId } from './types';
import { GameContext, useGameStore } from './hooks/useGame';
import { SvgDefs } from './components/icons/SvgDefs';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { RedazioneTab } from './components/RedazioneTab';
import { StudioTab } from './components/StudioTab';
import { IndagineTab } from './components/IndagineTab';
import { EnergyModal } from './components/EnergyModal';
import { SettingsModal } from './components/SettingsModal';
import { CatalogModal } from './components/CatalogModal';
import { Onboarding } from './components/Onboarding';
import { Feedback } from './components/Feedback';

type ModalId = 'energy' | 'settings' | 'catalog' | 'rules' | null;

export function App() {
  const game = useGameStore();
  const [tab, setTab] = useState<TabId>('redazione');
  const [modal, setModal] = useState<ModalId>(null);
  const close = () => setModal(null);

  return (
    <GameContext.Provider value={game}>
      <SvgDefs />
      <div className="frame">
        <TopBar onEnergy={() => setModal('energy')} onSettings={() => setModal('settings')} />
        <main className="tab-area">
          {tab === 'redazione' && <RedazioneTab onCatalog={() => setModal('catalog')} onRules={() => setModal('rules')} />}
          {tab === 'studio' && <StudioTab />}
          {tab === 'indagine' && <IndagineTab />}
        </main>
        <BottomNav tab={tab} onChange={setTab} />
        <Feedback />
        {modal === 'energy' && <EnergyModal onClose={close} />}
        {modal === 'settings' && (
          <SettingsModal onClose={close} onRules={() => setModal('rules')} onReset={() => { close(); setTab('redazione'); }} />
        )}
        {(modal === 'catalog' || modal === 'rules') && <CatalogModal key={modal} initial={modal === 'rules' ? 'regole' : 'catene'} onClose={close} />}
        {!game.state.onboarded && tab === 'redazione' && !modal && <Onboarding />}
      </div>
    </GameContext.Provider>
  );
}
