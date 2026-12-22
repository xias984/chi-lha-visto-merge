import { useCallback, useEffect, useState, type ReactNode } from 'react';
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
import { ShowIntro } from './components/ShowIntro';
import { SeasonFinale } from './components/SeasonFinale';
import { Feedback } from './components/Feedback';
import { BustaModal } from './components/BustaModal';
import { Interlude } from './components/Interlude';
import { StoryScene, type StoryRef } from './components/StoryScene';
import { CHAPTERS, storyStep } from './data/story';
import { SHARE_GOAL } from './utils/engine';
import { puzzleBgm } from './utils/puzzleBgm';

/** Dopo il Capitolo 7 si vedono prima le ricompense e la plancia nuova, poi parte la sigla di chiusura */
const FINALE_DELAY = 2600;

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
  const { state, dispatch } = useGame();
  const [tab, setTab] = useState<TabId>('redazione');
  const [modal, setModal] = useState<ModalId>(null);
  const [story, setStory] = useState<StoryRef | null>(null);
  const [replayIntro, setReplayIntro] = useState(false);
  const showIntro = !state.introSeen || replayIntro;
  const [finale, setFinale] = useState(false);
  const finaleDue = state.chapter >= CHAPTERS.length && !state.finaleSeen;
  const close = () => setModal(null);
  const openIntro = () => { close(); setReplayIntro(true); };
  const endIntro = () => {
    setReplayIntro(false);
    if (!state.introSeen) dispatch({ type: 'introSeen' });
  };
  const openFinale = () => { close(); setFinale(true); };
  const endFinale = () => {
    setFinale(false);
    if (!state.finaleSeen) dispatch({ type: 'finaleSeen' });
  };
  const finaleWaiting = finaleDue && !finale && !showIntro && !story && !modal;
  useEffect(() => {
    if (!finaleWaiting) return;
    const from = Date.now();
    const t = setInterval(() => {
      // Prima si chiude quello che è aperto: Archivio, ricette, guida iniziale
      if (Date.now() - from >= FINALE_DELAY && !document.querySelector('[aria-modal="true"]')) setFinale(true);
    }, 200);
    return () => clearInterval(t);
  }, [finaleWaiting]);
  // Sigla, sketch e sigla di chiusura hanno una musica propria. Con la chiusura in arrivo non parte un tema nuovo per pochi istanti.
  const suspended = showIntro || story !== null || finale || finaleDue;
  const enabled = state.sound && state.bgm;
  const chapter = storyStep(state);
  useEffect(() => puzzleBgm.sync({ chapter, enabled, suspended }), [chapter, enabled, suspended]);
  const play = useCallback((next: StoryRef) => setStory(next), []);

  return (
    <>
      <SvgDefs />
      <div className="frame">
        <TopBar onEnergy={() => setModal('energy')} onSettings={() => setModal('settings')} />
        <main className="tab-area">
          {tab === 'redazione' && <RedazioneTab onCatalog={() => setModal('catalog')} onRules={() => setModal('rules')} onIntro={openIntro} />}
          {tab === 'studio' && <StudioTab />}
          {tab === 'indagine' && <IndagineTab onPlay={play} onFinale={openFinale} />}
        </main>
        <BottomNav tab={tab} onChange={setTab} />
        <Feedback />
        <Interlude tab={tab} paused={showIntro || finaleDue || finale} onPlay={play} />
        {story && (
          <StoryScene story={story} onEnd={(events) => {
            setStory(null);
            // La plancia si rinnova e può atterrare un generatore: si torna subito a vederla
            if (events.some((e) => e.t === 'boardReset')) setTab('redazione');
          }} />
        )}
        {modal === 'energy' && <EnergyModal onClose={close} />}
        {modal === 'settings' && (
          <SettingsModal onClose={close} onRules={() => setModal('rules')} onIntro={openIntro} onFinale={openFinale} onReset={() => { close(); setTab('redazione'); }} />
        )}
        {(modal === 'catalog' || modal === 'rules') && <CatalogModal key={modal} initial={modal === 'rules' ? 'regole' : 'catene'} onClose={close} />}
        {!showIntro && !finaleDue && !finale && state.share >= SHARE_GOAL && tab === 'redazione' && !modal && !story && <BustaModal />}
        {!showIntro && !state.onboarded && tab === 'redazione' && !modal && <Onboarding />}
        {finale && !showIntro && <SeasonFinale onClose={endFinale} />}
        {showIntro && <ShowIntro onClose={endIntro} />}
      </div>
    </>
  );
}
