import { useEffect, useRef, useState } from 'react';
import { originOf, useGame } from '../hooks/useGame';
import { BUSTA_COINS, BUSTA_ENERGY } from '../utils/engine';
import { sfx } from '../utils/sound';
import { Modal } from './Modal';
import { CoinIcon, EnergyIcon, EnvelopeIcon } from './icons/UiIcons';

/** Lascia finire l'animazione della consegna prima di aprire la busta */
const OPEN_DELAY = 1300;

/** Premio per la barra Share piena. Finché non si riscuote resta nel salvataggio. */
export function BustaModal() {
  const { dispatch } = useGame();
  const [open, setOpen] = useState(false);
  const prize = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => { setOpen(true); sfx.fanfare(); }, OPEN_DELAY);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;
  const claim = () => dispatch({ type: 'claimShare' }, prize.current ? originOf(prize.current) : undefined);
  return (
    <Modal title="Busta della Regia" onClose={claim}>
      <div className="busta">
        <div className="busta-art"><EnvelopeIcon /></div>
        <p><b>Share da record!</b> Beppe manda una busta dalla regia: quattro ordini consegnati, studio in festa.</p>
        <div className="busta-prize" ref={prize}><span><EnergyIcon />+{BUSTA_ENERGY} Energia</span><span><CoinIcon />+{BUSTA_COINS} Monete</span></div>
        <button className="btn gold big" onClick={claim}>Riscuoti</button>
      </div>
    </Modal>
  );
}
