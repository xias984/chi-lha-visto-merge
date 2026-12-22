import { useCallback, useState, type ReactNode } from 'react';
import type { TabId } from './types';
import { BoardFxContext, GameContext, OverlayContext, useGame, useGameStore } from './hooks/useGame';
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
import { BustaModal } from './components/BustaModal';
import { Interlude } from './components/Interlude';
import { StoryScene, type StoryRef } from './components/StoryScene';
import { SHARE_GOAL } from './utils/engine';

type ModalId = 'energy' | 'settings' | 'catalog' | 'rules' | null;

function GameProvider({ children }: { children: ReactNode }) {
  const { game, board, overlay } = useGameStore();
  return (
    <GameContext.Provider value={game}>
      <BoardFxContext.Provider value={board}>
        <OverlayContext.Provider value={overlay}>{children}</OverlayContext.Provider>
      </BoardFxContext.Provider>
    </GameContext.Provider>
  );
}

export function App() {
  return <GameProvider><Shell /></GameProvider>;
}

function Shell() {
  const { state } = useGame();
  const [tab, setTab] = useState<TabId>('redazione');
  const [modal, setModal] = useState<ModalId>(null);
  const [story, setStory] = useState<StoryRef | null>(null);
  const close = () => setModal(null);
  const play = useCallback((next: StoryRef) => setStory(next), []);

  return (
    <>
      <SvgDefs />
      <div className="frame">
        <TopBar onEnergy={() => setModal('energy')} onSettings={() => setModal('settings')} />
        <main className="tab-area">
          {tab === 'redazione' && <RedazioneTab onCatalog={() => setModal('catalog')} onRules={() => setModal('rules')} />}
          {tab === 'studio' && <StudioTab />}
          {tab === 'indagine' && <IndagineTab onPlay={play} />}
        </main>
        <BottomNav tab={tab} onChange={setTab} />
        <Feedback />
        <Interlude tab={tab} onPlay={play} />
        {story && (
          <StoryScene story={story} onEnd={(events) => {
            setStory(null);
            // Il generatore nuovo si vede atterrare: si torna subito alla plancia
            if (events.some((e) => e.t === 'generator' || (e.t === 'unseal' && e.piece.kind === 'gen'))) setTab('redazione');
          }} />
        )}
        {modal === 'energy' && <EnergyModal onClose={close} />}
        {modal === 'settings' && (
          <SettingsModal onClose={close} onRules={() => setModal('rules')} onReset={() => { close(); setTab('redazione'); }} />
        )}
        {(modal === 'catalog' || modal === 'rules') && <CatalogModal key={modal} initial={modal === 'rules' ? 'regole' : 'catene'} onClose={close} />}
        {state.share >= SHARE_GOAL && tab === 'redazione' && !modal && !story && <BustaModal />}
        {!state.onboarded && tab === 'redazione' && !modal && <Onboarding />}
      </div>
    </>
  );
}
