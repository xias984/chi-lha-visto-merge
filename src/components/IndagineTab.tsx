import { useState } from 'react';
import { useGame } from '../hooks/useGame';
import { CHAPTERS, specialCost, specialEpisode, specialReward } from '../data/story';
import { CHAINS } from '../data/items';
import { ClueBoard } from './ClueBoard';
import { DialogueScene } from './DialogueScene';
import { CheckIcon, ChestIcon, ClueStarIcon, CoinIcon, LockIcon } from './icons/UiIcons';

type Scene = { kind: 'chapter'; index: number; replay: boolean } | { kind: 'special'; index: number };

export function IndagineTab() {
  const { state, dispatch } = useGame();
  const [clue, setClue] = useState<number | null>(null);
  const [scene, setScene] = useState<Scene | null>(null);
  const shown = clue ?? state.chapter - 1;
  const info = CHAPTERS[shown]?.clue;
  const finished = state.chapter >= CHAPTERS.length;
  const cost = specialCost(state.specials);
  const reward = specialReward(state.specials);

  const price = (need: number) => (
    <span className="price"><ClueStarIcon />{Math.min(state.stars, need)}/{need}</span>
  );

  return (
    <div className="indagine">
      <h1 className="story-title">Il Mistero della Valigetta di Studio 3</h1>
      <ClueBoard found={state.chapter} selected={shown} onSelect={setClue} />
      <p className="clue-detail">
        {info ? <><b>{info.name}.</b> {info.text}</> : 'La bacheca è vuota. Raccogli Stelle Indizio consegnando ordini e potenziando lo studio, poi apri il primo capitolo.'}
      </p>

      {finished && (
        <section className="special">
          <div><b>Puntate Speciali</b><small>{specialEpisode(state.specials).title}</small>
            <span className="rewards"><CoinIcon />{reward.coins} <ChestIcon />{reward.chests}</span></div>
          {state.stars >= cost
            ? <button className="btn gold" onClick={() => setScene({ kind: 'special', index: state.specials })}>In onda! {price(cost)}</button>
            : price(cost)}
        </section>
      )}

      <ol className="chapters">
        {CHAPTERS.map((ch, i) => {
          const done = i < state.chapter;
          const current = i === state.chapter;
          return (
            <li key={ch.title} className={done ? 'done' : current ? 'current' : 'locked'}>
              <span className="num">{done ? <CheckIcon /> : current ? i + 1 : <LockIcon />}</span>
              <div className="ch-text">
                <b>{i + 1}. {done || current ? ch.title : 'Capitolo da scoprire'}</b>
                {!done && <small>{current ? ch.teaser : 'Completa il capitolo precedente.'}</small>}
                {current && (
                  <span className="rewards"><CoinIcon />{ch.reward.coins} <ChestIcon />{ch.reward.chests}</span>
                )}
              </div>
              {done && <button className="btn small navy" onClick={() => setScene({ kind: 'chapter', index: i, replay: true })}>Rivedi</button>}
              {current && (state.stars >= ch.cost
                ? <button className="btn gold" onClick={() => setScene({ kind: 'chapter', index: i, replay: false })}>Indaga {price(ch.cost)}</button>
                : price(ch.cost))}
            </li>
          );
        })}
      </ol>

      {scene?.kind === 'chapter' && (() => {
        const ch = CHAPTERS[scene.index];
        const unlock = ch.reward.unlock;
        const gen = unlock && state.board.some((p) => p?.kind === 'gen' && p.chain === unlock && p.sealed) ? CHAINS[unlock].generator.name : undefined;
        return (
          <DialogueScene
            heading={`Capitolo ${scene.index + 1}`} title={ch.title} lines={ch.lines} style={state.style}
            result={scene.replay ? undefined : { clue: ch.clue, coins: ch.reward.coins, chests: ch.reward.chests, generator: gen, finale: scene.index === CHAPTERS.length - 1 }}
            onClose={() => setScene(null)}
            onDone={(picks) => {
              if (!scene.replay) { dispatch({ type: 'chapter', index: scene.index, picks }); setClue(null); }
              setScene(null);
            }}
          />
        );
      })()}
      {scene?.kind === 'special' && (
        <DialogueScene
          heading="Puntata Speciale" title={specialEpisode(scene.index).title} lines={specialEpisode(scene.index).lines} style={state.style}
          result={specialReward(scene.index)}
          onClose={() => setScene(null)}
          onDone={(picks) => { dispatch({ type: 'special', index: scene.index, picks }); setScene(null); }}
        />
      )}
    </div>
  );
}
