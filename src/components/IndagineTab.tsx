import { useEffect, useState } from 'react';
import { useGame } from '../hooks/useGame';
import { CHAPTERS, specialCost, specialEpisode, specialReward, storyReady } from '../data/story';
import { CHAINS } from '../data/items';
import type { StoryRef } from './StoryScene';
import { ClueBoard } from './ClueBoard';
import { PieceIcon } from './icons/PieceIcon';
import { CheckIcon, ChestIcon, ClueStarIcon, CoinIcon, LockIcon, TvPlayIcon } from './icons/UiIcons';

export function IndagineTab({ onPlay, onFinale }: { onPlay: (story: StoryRef) => void; onFinale: () => void }) {
  const { state } = useGame();
  const [clue, setClue] = useState<number | null>(null);
  // Un capitolo appena concluso porta in primo piano il suo indizio
  useEffect(() => setClue(null), [state.chapter]);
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
        {info ? <><b>{info.name}.</b> {info.text}</> : 'La bacheca è vuota. Raccogli Stelle Indizio potenziando lo Studio TV con le Monete degli ordini, e il primo capitolo andrà in onda da solo.'}
      </p>

      {finished && (
        <section className="special">
          <div><b>Puntate Speciali</b><small>{specialEpisode(state.specials).title}</small>
            <span className="rewards"><CoinIcon />{reward.coins} <ChestIcon />{reward.chests}</span></div>
          {storyReady(state)
            ? <button className="btn gold" onClick={() => onPlay({ kind: 'special', index: state.specials, replay: false })}>In onda! {price(cost)}</button>
            : price(cost)}
        </section>
      )}
      {finished && <button className="btn navy finale-replay" onClick={onFinale}><TvPlayIcon />Rivedi la Sigla di Chiusura</button>}

      <ol className="chapters">
        {CHAPTERS.map((ch, i) => {
          const done = i < state.chapter;
          const current = i === state.chapter;
          const { unlock } = ch.reward;
          const prize = unlock && !state.unlockedChains.includes(unlock) ? unlock : null;
          return (
            <li key={ch.title} className={done ? 'done' : current ? 'current' : 'locked'}>
              <span className="num">{done ? <CheckIcon /> : current ? i + 1 : <LockIcon />}</span>
              <div className="ch-text">
                <b>{i + 1}. {done || current ? ch.title : 'Capitolo da scoprire'}</b>
                {!done && <small>{current ? ch.teaser : 'Completa il capitolo precedente.'}</small>}
                {current && (
                  <>
                    <span className="rewards"><CoinIcon />{ch.reward.coins} <ChestIcon />{ch.reward.chests}</span>
                    {prize && <span className="reward-gen"><PieceIcon chain={prize} level={0} />{CHAINS[prize].generator.name}</span>}
                    <span className="story-bar" aria-hidden="true"><i style={{ width: `${Math.min(1, state.stars / ch.cost) * 100}%` }} /></span>
                  </>
                )}
              </div>
              {done && <button className="btn small navy" onClick={() => onPlay({ kind: 'chapter', index: i, replay: true })}>Rivedi</button>}
              {current && (state.stars >= ch.cost
                ? <button className="btn gold" onClick={() => onPlay({ kind: 'chapter', index: i, replay: false })}>Indaga {price(ch.cost)}</button>
                : price(ch.cost))}
            </li>
          );
        })}
      </ol>

      {state.specials > 0 && (
        <details className="aired">
          <summary>Puntate Speciali già andate in onda ({state.specials})</summary>
          <ol className="chapters">
            {Array.from({ length: state.specials }, (_, i) => (
              <li key={i} className="done">
                <div className="ch-text"><b>{specialEpisode(i).title}</b></div>
                <button className="btn small navy" onClick={() => onPlay({ kind: 'special', index: i, replay: true })}>Rivedi</button>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
