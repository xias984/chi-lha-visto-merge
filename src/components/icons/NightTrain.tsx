import { INK, L, O, g } from './shared';

/** Teaser dell’Indagine 2: il treno notturno fermo al binario 7 e una valigia dimenticata sulla banchina. */
export function NightTrain() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path d="M0 0h320v180H0z" fill="#0c1438" />
      <circle cx="262" cy="34" r="17" fill="#fff2c4" /><circle cx="269" cy="29" r="15" fill="#0c1438" />
      <g fill="#dfe7ff"><circle cx="30" cy="22" r="1.5" /><circle cx="78" cy="12" r="1.2" /><circle cx="196" cy="18" r="1.5" /><circle cx="226" cy="46" r="1.2" /><circle cx="303" cy="62" r="1.5" /><circle cx="140" cy="28" r="1" /></g>
      <path d="M0 92q40-26 82-10 46-34 98-6 52-26 140 8v40H0z" fill="#1a2558" />
      {/* Fascio del faro */}
      <path d="M222 104 330 78v72z" fill="#fff3b0" opacity=".28" /><path d="M222 104 330 94v38z" fill="#fff3b0" opacity=".3" />
      {/* Treno */}
      <g className="train">
        <path d="M-20 56h196q34 0 50 36l6 22q2 14-12 14H-20z" fill={g('navy')} {...O} strokeWidth="3" />
        <path d="M-20 104h249l2 10H-20z" fill={g('coral')} stroke={INK} strokeWidth="1.8" />
        <path d="M-20 56h196q12 0 22 6H-20z" fill="#8fa6ea" opacity=".6" />
        <g fill={g('lit')} {...O}><rect x="8" y="70" width="28" height="24" rx="4" /><rect x="46" y="70" width="28" height="24" rx="4" /><rect x="122" y="70" width="28" height="24" rx="4" /><path d="M164 70h14q17 0 26 24h-40z" /></g>
        <rect x="86" y="68" width="24" height="50" rx="4" fill={g('steel')} {...O} /><rect x="91" y="74" width="14" height="18" rx="3" fill={g('screen')} {...O} strokeWidth="1.6" />
        {/* Una sagoma misteriosa al finestrino */}
        <path d="M51 94q0-11 9-11t9 11z" fill={INK} /><circle cx="60" cy="79" r="4.5" fill={INK} /><path d="M52 77h16M55.5 76l1-4.5h7l1 4.5z" fill={INK} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="221" cy="104" r="7" fill="#fff6c4" {...O} /><circle cx="221" cy="104" r="19" fill={g('glow')} />
      </g>
      {/* Banchina */}
      <path d="M0 128h320v6H0z" fill="#0a0f2b" /><path d="M0 134h320v46H0z" fill="#46558f" /><path d="M0 134h320v7H0z" fill="#f6b73c" /><path d="M0 134h320M0 141h320" {...L} strokeWidth="1.8" />
      {/* Cartello del binario */}
      <path d="M274 146V70" stroke={INK} strokeWidth="6" /><path d="M274 146V70" stroke="#a3aec8" strokeWidth="2.6" />
      <rect x="244" y="48" width="60" height="34" rx="5" fill="#2a3b86" stroke="#fff" strokeWidth="2.4" />
      <text x="274" y="59.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffdf94">BINARIO</text><text x="274" y="78" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff">7</text>
      {/* Orologio della stazione: 23:40 */}
      <path d="M160 0v17" stroke={INK} strokeWidth="4" /><rect x="133" y="16" width="54" height="24" rx="5" fill="#070b20" {...O} stroke="#8fb4ff" />
      <text x="160" y="33.5" textAnchor="middle" fontSize="16" fontWeight="900" fontFamily="ui-monospace, Consolas, monospace" fill="#ff8d78">23:40</text>
      {/* Valigia dimenticata, con il biglietto */}
      <ellipse cx="150" cy="172" rx="42" ry="5" fill="#0a0f2b" opacity=".5" />
      <path d="M137 136v-5q0-5 5-5h16q5 0 5 5v5" {...L} strokeWidth="5.5" /><path d="M137 136v-5q0-5 5-5h16q5 0 5 5v5" fill="none" stroke="#f0bf6c" strokeWidth="2" />
      <rect x="114" y="135" width="72" height="37" rx="6" fill={g('terra')} {...O} strokeWidth="2.6" /><path d="M127 135v37M173 135v37" stroke="#ffd873" strokeWidth="5" /><path d="M114 151h72" {...L} />
      <rect x="143" y="146" width="14" height="10" rx="2.5" fill={g('gold')} {...O} strokeWidth="1.7" />
      <g transform="rotate(-10 206 164)"><path d="M194 157h27v4q-3 1.5 0 4v4h-27v-4q3-2.5 0-4z" fill={g('cream')} {...O} strokeWidth="1.7" /><path d="M200 161h10M200 165h7" stroke="#e2473f" strokeWidth="1.7" strokeLinecap="round" /></g>
      {/* Nebbia */}
      <path className="fog" d="M-20 124q40-12 90-2t100-3 90 3 90-4v14H-20z" fill="#dfe7ff" opacity=".28" />
    </svg>
  );
}
