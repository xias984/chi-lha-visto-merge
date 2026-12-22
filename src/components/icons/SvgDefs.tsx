const V: [string, string, string][] = [
  ['gold', '#ffe48f', '#f0982a'],
  ['coral', '#ff9d85', '#e2473f'],
  ['teal', '#6fe0d2', '#17867f'],
  ['navy', '#5876d6', '#22306e'],
  ['cream', '#fffdf5', '#f3ddb0'],
  ['brown', '#b87646', '#6b3a20'],
  ['steel', '#f2f5fb', '#a3aec8'],
  ['dark', '#6a6485', '#332b4b'],
  ['purple', '#c79bea', '#7a47ab'],
  ['green', '#a5e07a', '#4b9c45'],
  ['paper', '#fffef9', '#f6e8c8'],
  ['folder', '#ffd873', '#e5a02d'],
  ['screen', '#8fe6ff', '#2a7fd0'],
  ['orange', '#ffc06a', '#e87a2c'],
  ['terra', '#dd8560', '#a9503a'],
  ['ochre', '#f0bf6c', '#c48238'],
  ['rose', '#d9808a', '#a14f66'],
  ['lit', '#fff2b0', '#ffb84d'],
  ['shutter', '#5fae8c', '#2c7560'],
];

/** Gradienti condivisi da tutte le illustrazioni: montato una sola volta in App. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {V.map(([id, a, b]) => (
          <linearGradient key={id} id={`g-${id}`} x1="0" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <radialGradient id="g-glow">
          <stop offset="0" stopColor="#fff6c4" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffd85e" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd85e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.65" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
