import { memo, useLayoutEffect, useRef } from 'react';
import { useOverlay, type Flyer } from '../hooks/useGame';
import { CHARS } from '../data/characters';
import { bounceCounter, curveFrames } from '../utils/motion';
import { Portrait } from './icons/Portraits';
import { PieceIcon } from './icons/PieceIcon';
import { ClueStarIcon, CoinIcon, EnergyIcon } from './icons/UiIcons';

const ICON = { coins: <CoinIcon />, stars: <ClueStarIcon />, energy: <EnergyIcon /> };
const LABEL = { coins: 'Monete', stars: 'Stelle', energy: 'Energia' };

const FlyerView = memo(function FlyerView({ f, onLand }: { f: Flyer; onLand: (key: number) => void }) {
  const el = useRef<HTMLDivElement>(null);
  const counter = 'counter' in f.icon ? f.icon.counter : null;
  useLayoutEffect(() => {
    if (!el.current) return;
    const anim = el.current.animate(curveFrames(f.from, f.to, f.bend, counter ? [0.5, 1.25, 0.75] : [1, 1.2, 0.5]), {
      duration: f.duration, delay: f.delay, easing: 'cubic-bezier(.45, .05, .7, .6)', fill: 'both',
    });
    anim.onfinish = () => {
      if (counter) bounceCounter(counter);
      onLand(f.key);
    };
    return () => anim.cancel();
  }, [f, counter, onLand]);
  return (
    <div className={counter ? 'flyer' : 'flyer item'} ref={el}>
      {'counter' in f.icon ? ICON[f.icon.counter] : <PieceIcon chain={f.icon.chain} level={f.icon.level} />}
    </div>
  );
});

/** Livello di feedback non bloccante: ricompense in volo, avvisi e battute. */
export function Feedback() {
  const { floaters, flyers, landed, toasts, quip, dismissQuip } = useOverlay();
  return (
    <>
      <div className="floaters" aria-hidden="true">
        {floaters.map((f) => (
          <div key={f.key} className={`floater ${f.kind}`} style={{ left: f.x, top: f.y }}><span>{ICON[f.kind]} +{f.amount} {LABEL[f.kind]}</span></div>
        ))}
        {flyers.map((f) => <FlyerView key={f.key} f={f} onLand={landed} />)}
      </div>
      <div className="messages" role="status">
        {toasts.map((t) => <div key={t.key} className={`toast ${t.tone}${t.who ? ' from' : ''}`}>{t.who && <Portrait who={t.who} mood={t.tone === 'warn' ? 'surprised' : 'happy'} />}<span>{t.text}</span></div>)}
      </div>
      <div className="messages bottom" role="status">
        {quip && (
          <button className="quip" key={quip.key} onClick={dismissQuip}>
            <Portrait who={quip.who} mood="happy" />
            <span><b>{CHARS[quip.who].name}</b>{quip.text}</span>
          </button>
        )}
      </div>
    </>
  );
}
