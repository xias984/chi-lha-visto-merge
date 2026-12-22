import { useState } from 'react';
import { CHAINS, CHAIN_IDS } from '../data/items';
import { useGame } from '../hooks/useGame';
import { unlockedChains } from '../utils/engine';
import { Modal } from './Modal';
import { PieceIcon } from './icons/PieceIcon';

const RULES: [string, string][] = [
  ['Genera', 'Tocca un generatore per selezionarlo e toccalo di nuovo per creare un oggetto. Costa 1 Energia.'],
  ['Fondi', 'Trascina un oggetto su uno identico, oppure toccali uno dopo l’altro: diventano un oggetto di livello superiore.'],
  ['Consegna', 'Gli oggetti richiesti hanno il bordo dorato. Tocca una richiesta per vedere come si ottiene. Quando un ordine è pronto premi «Consegna!» per avere Monete e Stelle.'],
  ['Tieni il ritmo', 'Merge ravvicinati fanno partire la combo: dal terzo in poi ogni merge regala qualche Moneta.'],
  ['Segnalazione Flash!', 'Ogni tanto appare una bolla dorata: toccala entro 15 secondi per avere Energia o un oggetto.'],
  ['Share della Puntata', 'Ogni 4 ordini consegnati arriva la Busta della Regia, con Energia e Monete.'],
  ['Spolvera', 'Le celle impolverate si liberano con un merge accanto o consegnando un ordine. Alcune nascondono generatori!'],
  ['Fai spazio', 'Griglia piena? Seleziona un oggetto di livello 2 o più e vendilo.'],
  ['Potenzia', 'Con le Monete Audience migliori lo Studio TV e guadagni altre Stelle Indizio. Completato Studio 3, si apre Piazza di Sera.'],
  ['Indaga', 'Con le Stelle Indizio sblocchi i sette capitoli del mistero, e poi le Puntate Speciali.'],
];

export function CatalogModal({ initial, onClose }: { initial: 'catene' | 'regole'; onClose: () => void }) {
  const [view, setView] = useState(initial);
  const { state } = useGame();
  const open = unlockedChains(state.board);
  return (
    <Modal title="Guida della redazione" onClose={onClose}>
      <div className="segmented">
        <button className={view === 'catene' ? 'on' : ''} aria-pressed={view === 'catene'} onClick={() => setView('catene')}>Catene</button>
        <button className={view === 'regole' ? 'on' : ''} aria-pressed={view === 'regole'} onClick={() => setView('regole')}>Regole</button>
      </div>
      {view === 'regole' ? (
        <ol className="rules">{RULES.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
      ) : CHAIN_IDS.map((id) => {
        const c = CHAINS[id];
        return (
          <section key={id} className="chain" style={{ borderColor: c.color }}>
            <header><div className="chain-gen"><PieceIcon chain={id} level={0} /></div><div><b>{c.name}</b><small>{c.generator.name}{!open.includes(id) && ' (da sbloccare)'}</small></div></header>
            <ol>{c.items.map((it, i) => <li key={it.name}><PieceIcon chain={id} level={i + 1} /><small>Lv.{i + 1}</small><span>{it.name}</span></li>)}</ol>
          </section>
        );
      })}
    </Modal>
  );
}
