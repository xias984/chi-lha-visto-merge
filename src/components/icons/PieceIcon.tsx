import { memo, type ReactNode } from 'react';
import type { ChainId } from '../../types';
import { caffeIcons } from './CaffeIcons';
import { fascicoliIcons } from './FascicoliIcons';
import { centralinoIcons } from './CentralinoIcons';
import { tvIcons } from './TvIcons';
import { generatorIcons } from './GeneratorIcons';

const ITEMS: Record<ChainId, ReactNode[]> = {
  caffe: caffeIcons, fascicoli: fascicoliIcons, centralino: centralinoIcons, tv: tvIcons,
};

/** Illustrazione di un oggetto (livello 1..6) o di un generatore (livello 0). */
export const PieceIcon = memo(function PieceIcon({ chain, level }: { chain: ChainId; level: number }) {
  return (
    <svg viewBox="0 0 64 64" className="piece-svg" aria-hidden="true" focusable="false">
      {level === 0 ? generatorIcons[chain] : ITEMS[chain][level - 1]}
    </svg>
  );
});
