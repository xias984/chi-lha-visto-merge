import type { GenTank, Piece } from '../types';
import { useCountdown } from '../hooks/useCountdown';
import { clock } from '../utils/time';
import { CHAINS, MAX_LEVEL, SELL_VALUE, chainStyle } from '../data/items';
import { ArmoredCrateIcon } from './icons/ArmoredCrateIcon';
import { FaldoneIcon } from './icons/FaldoneIcon';
import { PieceIcon } from './icons/PieceIcon';
import { ArchiveIcon, BookIcon, CoinIcon, EnergyIcon, InfoIcon, RestIcon, TvPlayIcon } from './icons/UiIcons';

interface Props {
  piece: Piece | null;
  /** Serbatoio del generatore selezionato */
  tank: GenTank | null;
  onGenerate: () => void;
  onSell: (el: Element) => void;
  onArchive: () => void;
  onRecipe: () => void;
  onCatalog: () => void;
  onRules: () => void;
  onIntro: () => void;
}

/** Nome e istruzioni di una cella ancora chiusa */
function sealedInfo(p: Piece): [string, string] {
  if (p.armored === 1) return ['Cassa Blindata incrinata', '1 merge adiacente per aprirla!'];
  if (p.armored) return ['Cassa Blindata della Regia', '2 merge adiacenti per aprirla'];
  if (p.crate) return ['Faldone d’Archivio', 'Fai un merge accanto per aprirlo: dentro c’è un pezzo utile.'];
  return ['Cella impolverata', 'Fai un merge accanto o consegna un ordine per liberarla.'];
}

export function ItemBar({ piece, tank, onGenerate, onSell, onArchive, onRecipe, onCatalog, onRules, onIntro }: Props) {
  const rest = useCountdown(tank?.readyAt ?? 0);
  const loose = piece?.kind === 'item' && !piece.sealed;
  const chain = piece ? CHAINS[piece.chain] : null;
  const info = piece && chain ? (piece.kind === 'gen' ? chain.generator : chain.items[piece.level - 1]) : null;
  return (
    <section className="itembar" aria-label="Dettaglio oggetto">
      {piece && chain && info ? (
        <>
          {piece.sealed
            ? <div className="itembar-icon">{piece.armored ? <ArmoredCrateIcon cracked={piece.armored === 1} /> : piece.crate ? <FaldoneIcon /> : <PieceIcon chain={piece.chain} level={piece.level} />}</div>
            : (
              <button className="itembar-icon info" style={chainStyle(piece.chain)} onClick={onRecipe} aria-haspopup="dialog" aria-label={`${info.name}: mostra la ricetta della catena`}>
                <PieceIcon chain={piece.chain} level={piece.level} /><span className="info-badge"><InfoIcon /></span>
              </button>
            )}
          <div className={`itembar-text${piece.sealed ? ' dusty' : ''}${loose && info.name.length > 15 ? ' long' : ''}`}>
            <b>{piece.sealed ? sealedInfo(piece)[0] : info.name}</b>
            {piece.sealed
              ? <small>{sealedInfo(piece)[1]}</small>
              : <><div className="kind" style={{ color: chain.color }}>{piece.kind === 'gen' ? 'Genera' : `Lv.${piece.level}${piece.level === MAX_LEVEL ? ' max' : ''}`} · {chain.name}</div><small>{!tank ? info.desc : rest ? 'Torna in onda tra poco' : `Pausa tra ${tank.taps} ${tank.taps === 1 ? 'colpo' : 'colpi'}`}</small></>}
          </div>
          {!piece.sealed && piece.kind === 'gen' && (
            <button className={`btn ${rest ? 'off' : 'gold'}`} onClick={onGenerate}>
              {rest ? <>Riposo <span className="nowrap"><RestIcon />{clock(rest)}</span></> : <>Genera <span className="nowrap"><EnergyIcon />1</span></>}
            </button>
          )}
          {loose && <button className="btn small teal" onClick={onArchive} aria-label={`Archivia ${info.name}`}><ArchiveIcon /><span>Archivia</span></button>}
          {loose && piece.level >= 2 && (
            <button className="btn coral" onClick={(e) => onSell(e.currentTarget)}>Vendi <span className="nowrap"><CoinIcon />{SELL_VALUE[piece.level]}</span></button>
          )}
        </>
      ) : (
        <div className="itembar-text hint"><b>Fondi due oggetti uguali</b><small>Trascinali o toccali uno dopo l’altro.</small></div>
      )}
      {!piece && <button className="btn small navy" onClick={onIntro} aria-label="Sigla: rivedi l’apertura del programma"><TvPlayIcon /><span>Sigla</span></button>}
      <button className={`btn small navy${loose ? ' slim' : ''}`} onClick={onCatalog} aria-label="Catalogo delle catene"><BookIcon />{!loose && <span>Catalogo</span>}</button>
      {!piece && <button className="btn small navy help" onClick={onRules} aria-label="Regole del gioco">?</button>}
    </section>
  );
}
