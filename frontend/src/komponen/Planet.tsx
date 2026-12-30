/** Gambar milik platform, dipakai saat belum ada karya. Warnanya ada di StyleGuide bagian 2. */
export function Planet({ lebar, tinggi, className }: { lebar: number; tinggi: number; className?: string }) {
  const r = tinggi * 0.27;
  return (
    <svg className={className} viewBox={`0 0 ${lebar} ${tinggi}`} aria-hidden="true">
      <path fill="#2a1bd0" d={`M0 0h${lebar}v${tinggi}H0z`} />
      <g transform={`translate(${lebar / 2} ${tinggi * 0.72})`}>
        <circle r={tinggi * 0.62} fill="#3a2bf0" />
        <circle r={tinggi * 0.44} fill="#6a5cff" />
        <circle r={r} fill="#ffd9ec" />
        <path fill="#ff8fc4" d={`M0 ${-r}a${r} ${r} 0 0 1 0 ${2 * r} ${r * 1.37} ${r * 1.37} 0 0 0 0 ${-2 * r}z`} />
        <circle cx={-lebar * 0.27} cy={-tinggi * 0.42} r={tinggi * 0.06} fill="#ff6a3d" />
      </g>
    </svg>
  );
}
