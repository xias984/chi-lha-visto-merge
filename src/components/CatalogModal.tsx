import { useState } from 'react';
import { CHAINS, CHAIN_IDS } from '../data/items';
import { useGame } from '../hooks/useGame';
import { unlockChapter } from '../data/story';
import { BOOSTER_EVERY, MAX_SLOTS, SHARE_GOAL } from '../utils/engine';
import { Modal } from './Modal';
import { PieceIcon } from './icons/PieceIcon';
import { LockIcon } from './icons/UiIcons';

const RULES: [string, string][] = [
  ['Genera', 'Tocca un generatore per selezionarlo e toccalo di nuovo per creare un oggetto. Costa 1 Energia.'],
  ['Fondi', 'Trascina un oggetto su uno identico, oppure toccali uno dopo l’altro: diventano un oggetto di livello superiore.'],
  ['Consegna', 'Gli oggetti richiesti hanno il bordo dorato. Tocca una richiesta per vedere come si ottiene. Quando un ordine è pronto premi «Consegna!» per avere Monete.'],
  ['Ordini importanti', 'Se un ordine chiede un oggetto di livello 5 o 6 ricevi anche una Stella Indizio, due se arriva al livello 7 o 8.'],
  ['Lascia riposare', 'Dopo una raffica di tocchi un generatore si surriscalda e riposa per circa un minuto: intanto usa gli altri, o riordina la plancia.'],
  ['Tieni il ritmo', 'Merge ravvicinati fanno partire la combo: dal terzo in poi ogni merge regala qualche Moneta.'],
  ['Segnalazione Flash!', 'Ogni tanto appare una bolla dorata: toccala entro 15 secondi per avere Energia o un oggetto.'],
  ['Share della Puntata', `Ogni ${SHARE_GOAL} ordini consegnati arriva la Busta della Regia, con Energia e Monete.`],
  ['Spolvera', 'Le celle impolverate si liberano con un merge accanto o consegnando un ordine. Più ne apri, più spazio hai.'],
  ['Faldoni d’Archivio', 'Scatole sigillate che si aprono solo con un merge accanto: dentro c’è un pezzo utile. Nei capitoli avanzati ne arrivano altre, ma solo se hai spazio.'],
  ['Casse Blindate della Regia', 'Servono due merge accanto: il primo le incrina, il secondo le apre. Dentro c’è un pezzo di livello 2, 3 o 4.'],
  ['Nuova puntata, nuova plancia', 'A ogni capitolo e Puntata Speciale la plancia si rinnova, con più ostacoli. Generatori e pezzi dal livello 4 in su sono al sicuro (se non c’è posto vanno in Archivio), quelli piccoli diventano Monete.'],
  ['Aiuti dalla Regia', `Ne arriva uno ogni ${BOOSTER_EVERY} ordini e a ogni capitolo: l’Aprifaldone libera una cella, la Pausa Tecnica riattiva i generatori, la Soffiata Esclusiva fa salire un oggetto di un livello.`],
  ['Fai spazio', 'Griglia piena? Seleziona un oggetto e mettilo in Archivio, oppure vendilo se è di livello 2 o più.'],
  ['Archivio', `Conserva gli oggetti che non ti servono subito. Hai due posti gratuiti, e con le Monete arrivi fino a ${MAX_SLOTS}.`],
  ['Potenzia', 'Con le Monete Audience migliori lo Studio TV e guadagni quasi tutte le Stelle Indizio. Completato Studio 3, si apre Piazza di Sera.'],
  ['Indaga', 'Le Stelle Indizio non si spendono: più ne raccogli, più capitoli del mistero vanno in onda, e poi le Puntate Speciali. Lo sketch parte da solo appena sei pronto; i primi tre capitoli portano un nuovo generatore.'],
];

export function CatalogModal({ initial, onClose }: { initial: 'catene' | 'regole'; onClose: () => void }) {
  const [view, setView] = useState(initial);
  const { state } = useGame();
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
        if (!state.unlockedChains.includes(id)) {
          return (
            <section key={id} className="chain locked">
              <header><div className="chain-gen"><PieceIcon chain={id} level={0} /><span className="chain-lock"><LockIcon /></span></div>
                <div><b>{c.name}</b><small>{c.generator.name}</small><span className="chain-when">Si sblocca al Capitolo {unlockChapter(id)}</span></div></header>
            </section>
          );
        }
        const dusty = state.board.some((p) => p?.kind === 'gen' && p.chain === id && p.sealed);
        return (
          <section key={id} className="chain" style={{ borderColor: c.color }}>
            <header><div className="chain-gen"><PieceIcon chain={id} level={0} /></div><div><b>{c.name}</b><small>{c.generator.name}{dusty && ' (sotto la polvere)'}</small></div></header>
            <ol>{c.items.map((it, i) => <li key={it.name}><PieceIcon chain={id} level={i + 1} /><small>Lv.{i + 1}</small><span>{it.name}</span></li>)}</ol>
          </section>
        );
      })}
    </Modal>
  );
}
