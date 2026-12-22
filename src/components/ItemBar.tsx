import type { Piece } from '../types';
import { CHAINS, MAX_LEVEL, SELL_VALUE, chainStyle } from '../data/items';
import { FaldoneIcon } from './icons/FaldoneIcon';
import { PieceIcon } from './icons/PieceIcon';
import { BookIcon, CoinIcon, EnergyIcon, InfoIcon } from './icons/UiIcons';

interface Props {
  piece: Piece | null;
  onGenerate: () => void;
  onSell: (el: Element) => void;
  onRecipe: () => void;
  onCatalog: () => void;
  onRules: () => void;
}

export function ItemBar({ piece, onGenerate, onSell, onRecipe, onCatalog, onRules }: Props) {
  const chain = piece ? CHAINS[piece.chain] : null;
  const info = piece && chain ? (piece.kind === 'gen' ? chain.generator : chain.items[piece.level - 1]) : null;
  return (
    <section className="itembar" aria-label="Dettaglio oggetto">
      {piece && chain && info ? (
        <>
          {piece.sealed
            ? <div className="itembar-icon">{piece.crate ? <FaldoneIcon /> : <PieceIcon chain={piece.chain} level={piece.level} />}</div>
            : (
              <button className="itembar-icon info" style={chainStyle(piece.chain)} onClick={onRecipe} aria-haspopup="dialog" aria-label={`${info.name}: mostra la ricetta della catena`}>
                <PieceIcon chain={piece.chain} level={piece.level} /><span className="info-badge"><InfoIcon /></span>
              </button>
            )}
          <div className={`itembar-text${piece.sealed ? ' dusty' : ''}`}>
            <b>{piece.crate ? 'Faldone d’Archivio' : piece.sealed ? 'Cella impolverata' : info.name}</b>
            {piece.sealed
              ? <small>{piece.crate ? 'Fai un merge accanto per aprirlo: dentro c’è un pezzo utile.' : 'Fai un merge accanto o consegna un ordine per liberarla.'}</small>
              : <><div className="kind" style={{ color: chain.color }}>{piece.kind === 'gen' ? 'Genera' : `Lv.${piece.level}${piece.level === MAX_LEVEL ? ' max' : ''}`} · {chain.name}</div><small>{info.desc}</small></>}
          </div>
          {!piece.sealed && piece.kind === 'gen' && <button className="btn gold" onClick={onGenerate}>Genera <span className="nowrap"><EnergyIcon />1</span></button>}
          {!piece.sealed && piece.kind === 'item' && piece.level >= 2 && (
            <button className="btn coral" onClick={(e) => onSell(e.currentTarget)}>Vendi <span className="nowrap"><CoinIcon />{SELL_VALUE[piece.level]}</span></button>
          )}
        </>
      ) : (
        <div className="itembar-text hint"><b>Fondi due oggetti uguali</b><small>Trascinali o toccali uno dopo l’altro.</small></div>
      )}
      <button className="btn small navy" onClick={onCatalog} aria-label="Catalogo delle catene"><BookIcon /><span>Catalogo</span></button>
      {!piece && <button className="btn small navy help" onClick={onRules} aria-label="Regole del gioco">?</button>}
    </section>
  );
}
