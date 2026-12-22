import { useLayoutEffect, useState } from 'react';
import { useGame } from '../hooks/useGame';
import { QUOTES, rotate } from '../data/quotes';
import { Portrait } from './icons/Portraits';

const STEPS = [
  { target: 'orders', title: 'Gli ordini', text: 'Pronto, buonasera, da dove ci chiama? Sono Paola! Qui vedi cosa serve ai colleghi. Quando hai tutto, premi «Consegna!» e guadagni Monete: spendile nello Studio TV per avere Stelle Indizio.' },
  { target: 'board', title: 'La griglia', text: 'Trascina un oggetto su uno uguale, oppure toccali uno dopo l’altro, per fonderli. I merge spolverano anche le celle vicine.' },
  { target: 'energy', title: 'Generatori ed energia', text: 'Tocca due volte un generatore col fulmine per creare oggetti: costa 1 Energia. È finita? Andiamo in pubblicità e poi torniamo: per ricaricare, tocca qui.' },
];

export function Onboarding() {
  const { dispatch, toast } = useGame();
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const s = STEPS[step];

  useLayoutEffect(() => {
    const measure = () => setRect(document.querySelector(`[data-tour="${s.target}"]`)?.getBoundingClientRect() ?? null);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [s.target]);

  const end = () => { dispatch({ type: 'onboarded' }); toast(rotate(QUOTES.welcome), 'info', 'federica'); };
  const next = () => { if (step + 1 < STEPS.length) setStep(step + 1); else end(); };

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label={`Guida, passo ${step + 1} di ${STEPS.length}`}>
      {rect && <div className="spot" style={{ left: rect.left - 5, top: rect.top - 5, width: rect.width + 10, height: rect.height + 10 }} />}
      {rect && (
        <div className="tip" style={s.target === 'board' ? { bottom: 20 } : { top: rect.bottom + 18 }}>
          <Portrait who="paola" mood="happy" />
          <div>
            <b>{s.title}</b><p>{s.text}</p>
            <div className="row"><button className="link" onClick={end}>Salta guida</button><span>{step + 1}/{STEPS.length}</span><button className="btn gold" onClick={next} autoFocus key={step}>{step + 1 < STEPS.length ? 'Avanti' : 'Si va in onda!'}</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
