// Composiciones abstractas para casos sin imagen aprobada.
// No representan pantallas ni datos reales de ningún cliente.

function Ledger({ title }) {
  const rows = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={title} className="motif-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="motif-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="var(--c-terracota)" opacity="0.28" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="320" height="220" fill="url(#motif-dots)" />
      <rect x="28" y="24" width="180" height="172" fill="var(--c-hueso)" stroke="var(--c-negro)" strokeWidth="1.5" />
      {rows.map((r) => (
        <g key={r}>
          <rect x="42" y={48 + r * 28} width={r % 2 === 0 ? 96 : 70} height="6" fill="var(--c-tinta)" opacity="0.45" />
          <rect x={160} y={48 + r * 28} width="34" height="6" fill="var(--c-terracota)" opacity={0.3 + r * 0.14} />
        </g>
      ))}
      <rect x="196" y="56" width="96" height="112" fill="var(--c-negro)" />
      <rect x="210" y="74" width="68" height="5" fill="var(--c-ocre)" />
      <rect x="210" y="88" width="48" height="5" fill="var(--c-hueso)" opacity="0.5" />
      <rect x="210" y="102" width="56" height="5" fill="var(--c-hueso)" opacity="0.35" />
      <circle cx="244" cy="138" r="16" fill="none" stroke="var(--c-ocre)" strokeWidth="1.5" />
      <path d="M237 138 l5 6 l10 -13" fill="none" stroke="var(--c-ocre)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Court({ title }) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={title} className="motif-svg" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="320" height="220" fill="var(--c-hueso-warm)" />
      <rect x="44" y="30" width="232" height="160" fill="none" stroke="var(--c-negro)" strokeWidth="2" />
      <line x1="160" y1="30" x2="160" y2="190" stroke="var(--c-negro)" strokeWidth="1.5" />
      <line x1="44" y1="140" x2="276" y2="140" stroke="var(--c-negro)" strokeWidth="1.5" opacity="0.6" />
      <line x1="44" y1="80" x2="276" y2="80" stroke="var(--c-negro)" strokeWidth="1.5" opacity="0.6" />
      <rect x="44" y="80" width="232" height="60" fill="var(--c-terracota)" opacity="0.14" />
      <circle cx="160" cy="110" r="9" fill="var(--c-ocre)" />
      <g opacity="0.9">
        <rect x="60" y="46" width="26" height="4" fill="var(--c-oxido)" />
        <rect x="60" y="56" width="16" height="4" fill="var(--c-oxido)" opacity="0.55" />
      </g>
      <g opacity="0.9">
        <rect x="234" y="170" width="26" height="4" fill="var(--c-oxido)" />
        <rect x="244" y="160" width="16" height="4" fill="var(--c-oxido)" opacity="0.55" />
      </g>
    </svg>
  );
}

export function CaseMotif({ motif, title }) {
  if (motif === 'ledger') return <Ledger title={title} />;
  if (motif === 'court') return <Court title={title} />;
  return null;
}
