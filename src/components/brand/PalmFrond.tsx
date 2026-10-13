/** A palm frond drawn as a curved rib with tapering leaflets; decorative. */
export function PalmFrond({ className = "" }: { className?: string }) {
  const leaflets = Array.from({ length: 13 }, (_, i) => {
    const t = (i + 1) / 14;
    const x = 10 + t * 200;
    const y = 120 - Math.sin(t * Math.PI * 0.9) * 70;
    const len = 70 - Math.abs(t - 0.45) * 70;
    return { x, y, len, angle: -20 - t * 25 };
  });
  return (
    <svg aria-hidden viewBox="0 0 240 160" fill="none" className={className}>
      <path d="M8 124C60 70 140 40 230 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {leaflets.map(({ x, y, len, angle }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={`M0 0Q${len * 0.5} -6 ${len} -2Q${len * 0.5} 4 0 0Z`} fill="currentColor" transform={`rotate(${angle})`} />
          <path d={`M0 0Q${len * 0.5} 6 ${len} 2Q${len * 0.5} -4 0 0Z`} fill="currentColor" transform={`rotate(${angle + 115})`} />
        </g>
      ))}
    </svg>
  );
}
