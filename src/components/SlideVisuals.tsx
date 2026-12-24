import React from 'react';

/** Editorial geometric architecture visual for Slide 1 (Cover) */
export const CoverArchitectureSvg: React.FC = () => (
  <svg viewBox="0 0 360 360" className="w-full h-full max-w-[340px]" aria-hidden="true">
    <defs>
      <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#B45309" stopOpacity="0.25" />
      </linearGradient>
    </defs>
    {/* Subtle concentric architectural circles */}
    <circle cx="180" cy="180" r="160" fill="none" stroke="rgba(251,249,245,0.10)" strokeWidth="1" />
    <circle cx="180" cy="180" r="126" fill="none" stroke="rgba(251,249,245,0.14)" strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="180" cy="180" r="90" fill="none" stroke="url(#goldLine)" strokeWidth="1.5" />

    {/* Proportional arc segments representing Pasal 38 budget architecture */}
    <path
      d="M 180 54 A 126 126 0 0 1 289 117"
      fill="none"
      stroke="#D97706"
      strokeWidth="14"
      strokeLinecap="butt"
    />
    <path
      d="M 289 117 A 126 126 0 0 1 289 243"
      fill="none"
      stroke="#38BDF8"
      strokeOpacity="0.55"
      strokeWidth="14"
      strokeLinecap="butt"
    />
    <path
      d="M 289 243 A 126 126 0 0 1 117 289"
      fill="none"
      stroke="#4ADE80"
      strokeOpacity="0.45"
      strokeWidth="14"
      strokeLinecap="butt"
    />
    <path
      d="M 117 289 A 126 126 0 0 1 180 54"
      fill="none"
      stroke="rgba(251,249,245,0.22)"
      strokeWidth="14"
      strokeLinecap="butt"
    />

    {/* Axis hairlines */}
    <line x1="180" y1="16" x2="180" y2="344" stroke="rgba(251,249,245,0.08)" strokeWidth="1" />
    <line x1="16" y1="180" x2="344" y2="180" stroke="rgba(251,249,245,0.08)" strokeWidth="1" />

    {/* Center emblem text */}
    <rect x="116" y="138" width="128" height="84" rx="4" fill="#0B1F33" stroke="rgba(217,119,6,0.5)" strokeWidth="1" />
    <text x="180" y="168" textAnchor="middle" fill="#F59E0B" fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
      BOSP · SD
    </text>
    <text x="180" y="193" textAnchor="middle" fill="#FBF9F5" fontSize="22" fontWeight="700" fontFamily="Playfair Display, Georgia, serif">
      2027
    </text>
    <text x="180" y="210" textAnchor="middle" fill="rgba(251,249,245,0.68)" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
      Permendikdasmen 8/2025
    </text>

    {/* Callout nodes */}
    <text x="274" y="64" fill="#FCD34D" fontSize="10" fontFamily="IBM Plex Mono, monospace">≥10% Buku</text>
    <text x="298" y="184" fill="#BAE6FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">≤20%</text>
    <text x="298" y="197" fill="#BAE6FD" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Sarpras</text>
    <text x="24" y="180" fill="rgba(251,249,245,0.8)" fontSize="10" fontFamily="IBM Plex Mono, monospace">≤20/40%</text>
    <text x="24" y="193" fill="rgba(251,249,245,0.55)" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Honor</text>
  </svg>
);

/** Crisp architectural cross-section SVG for Slide 12 (Komponen h: Pemeliharaan Sarpras) */
export const SchoolMaintenanceSvg: React.FC = () => (
  <svg viewBox="0 0 460 320" className="w-full h-full" role="img" aria-label="Diagram zona pemeliharaan ringan gedung sekolah dasar">
    {/* Ground & foundation */}
    <rect x="0" y="0" width="460" height="320" fill="#F4EFE6" rx="6" />
    <line x1="24" y1="258" x2="436" y2="258" stroke="#1C1917" strokeWidth="1.5" />
    <rect x="48" y="258" width="364" height="10" fill="#D6CEBE" />

    {/* Classroom main shell */}
    <rect x="64" y="120" width="244" height="138" fill="#FBF9F5" stroke="#102A43" strokeWidth="2" />
    {/* Ceiling line */}
    <line x1="64" y1="138" x2="308" y2="138" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="5 3" />

    {/* Roof (Penutup atap) */}
    <polygon points="44,120 186,52 328,120" fill="#102A43" fillOpacity="0.12" stroke="#102A43" strokeWidth="2" />
    <line x1="88" y1="100" x2="284" y2="100" stroke="#92400E" strokeWidth="1.2" strokeDasharray="3 3" />

    {/* Door & Windows */}
    <rect x="92" y="182" width="42" height="76" fill="#E7E5E4" stroke="#102A43" strokeWidth="1.5" />
    <circle cx="126" cy="222" r="2.5" fill="#102A43" />

    <rect x="160" y="164" width="54" height="46" fill="#DBEAFE" fillOpacity="0.6" stroke="#102A43" strokeWidth="1.5" />
    <line x1="187" y1="164" x2="187" y2="210" stroke="#102A43" strokeWidth="1" />
    <line x1="160" y1="187" x2="214" y2="187" stroke="#102A43" strokeWidth="1" />

    {/* Lamp / Electrical */}
    <line x1="252" y1="138" x2="252" y2="152" stroke="#B45309" strokeWidth="1.5" />
    <circle cx="252" cy="156" r="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />

    {/* Desk & Chair (Meubelair) */}
    <rect x="172" y="232" width="46" height="5" fill="#92400E" />
    <line x1="176" y1="237" x2="176" y2="258" stroke="#92400E" strokeWidth="2" />
    <line x1="214" y1="237" x2="214" y2="258" stroke="#92400E" strokeWidth="2" />

    {/* Paint brush / Wall surface */}
    <rect x="234" y="198" width="56" height="36" fill="#E0E7FF" fillOpacity="0.45" stroke="#4338CA" strokeWidth="1" strokeDasharray="3 2" />
    <text x="262" y="220" textAnchor="middle" fontSize="8.5" fill="#312E81" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
      Pengecatan
    </text>

    {/* Floor highlight */}
    <rect x="65" y="251" width="242" height="7" fill="#14532D" fillOpacity="0.28" />

    {/* Sanitation annex (Toilet & Cuci Tangan) */}
    <rect x="308" y="168" width="88" height="90" fill="#FBF9F5" stroke="#0F766E" strokeWidth="1.8" />
    <polygon points="308,168 352,148 396,168" fill="#0F766E" fillOpacity="0.12" stroke="#0F766E" strokeWidth="1.5" />
    <rect x="328" y="218" width="22" height="20" rx="2" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.2" />
    <circle cx="372" cy="204" r="6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.2" />
    <line x1="372" y1="210" x2="372" y2="258" stroke="#0F766E" strokeWidth="1.2" />
    <text x="352" y="185" textAnchor="middle" fontSize="8.5" fill="#0F766E" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Sanitasi
    </text>

    {/* Ramp (Aksesibilitas ABK) */}
    <polygon points="48,258 92,248 92,258" fill="#92400E" fillOpacity="0.3" stroke="#92400E" strokeWidth="1" />

    {/* Architectural callout labels */}
    <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#102A43">
      {/* a. Atap */}
      <line x1="186" y1="52" x2="186" y2="30" stroke="#102A43" strokeWidth="1" />
      <text x="186" y="24" textAnchor="middle">a. Penutup Atap</text>

      {/* b. Plafon */}
      <line x1="100" y1="138" x2="54" y2="148" stroke="#1E3A8A" strokeWidth="1" />
      <text x="16" y="148" fill="#1E3A8A" fontSize="9">b.</text>
      <text x="16" y="159" fill="#1E3A8A" fontSize="9">Plafon</text>

      {/* c. Kelistrikan */}
      <line x1="258" y1="156" x2="338" y2="96" stroke="#B45309" strokeWidth="1" />
      <text x="342" y="96" fill="#92400E">c. Kelistrikan</text>

      {/* d. Pintu/Jendela */}
      <text x="113" y="176" textAnchor="middle" fontSize="8.5">d. Pintu</text>

      {/* f. Lantai */}
      <line x1="186" y1="255" x2="186" y2="284" stroke="#14532D" strokeWidth="1" />
      <text x="186" y="296" textAnchor="middle" fill="#14532D">f. Penutup Lantai &amp; Meubelair</text>

      {/* Ramp label */}
      <text x="68" y="284" textAnchor="middle" fill="#92400E" fontSize="8.5">Akses ABK</text>

      {/* Sanitasi label */}
      <text x="352" y="284" textAnchor="middle" fill="#0F766E" fontSize="8.5">Air Bersih &amp; Toilet</text>
    </g>

    {/* Footer ribbon */}
    <text x="230" y="311" textAnchor="middle" fontSize="8.5" fill="#7F1D1D" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
      HANYA KERUSAKAN RINGAN NON-STRUKTURAL · DILARANG BANGUN GEDUNG BARU (PASAL 60 i-j)
    </text>
  </svg>
);

/** Clean Donut SVG showing percentage breakdown */
export interface DonutSegment {
  label: string;
  pct: number;
  color: string;
}

export const BudgetDonutSvg: React.FC<{
  segments: DonutSegment[];
  centerTitle: string;
  centerValue: string;
  size?: number;
}> = ({ segments, centerTitle, centerValue, size = 210 }) => {
  const radius = 78;
  const strokeWidth = 26;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.pct), 0) || 1;

  let cumulativeOffset = 0;

  return (
    <svg viewBox="0 0 210 210" width={size} height={size} className="shrink-0" role="img" aria-label="Diagram proporsi anggaran BOS Reguler SD">
      <circle cx="105" cy="105" r={radius} fill="none" stroke="#E7E5E4" strokeWidth={strokeWidth} />
      {segments.map((seg, idx) => {
        const ratio = Math.max(0, seg.pct) / total;
        const dashLength = ratio * circumference;
        const dashOffset = -cumulativeOffset;
        cumulativeOffset += dashLength;
        return (
          <circle
            key={`${seg.label}-${idx}`}
            cx="105"
            cy="105"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashLength} ${circumference}`}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 105 105)"
            className="transition-all duration-300"
          />
        );
      })}
      <text x="105" y="96" textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500">
        {centerTitle}
      </text>
      <text x="105" y="118" textAnchor="middle" fill="#102A43" fontSize="18" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
        {centerValue}
      </text>
    </svg>
  );
};

/** Horizontal 1:1 book ratio visual for Slide 7 (Komponen b: Pengembangan Perpustakaan) */
export const BookRatioSvg: React.FC = () => (
  <svg viewBox="0 0 260 66" className="w-full max-w-[240px]" aria-label="Ilustrasi rasio 1 buku untuk setiap 1 peserta didik">
    <rect x="0" y="0" width="260" height="66" rx="4" fill="#FEF3C7" fillOpacity="0.65" stroke="#D97706" strokeOpacity="0.45" strokeWidth="1" />
    {/* Student icon */}
    <circle cx="48" cy="23" r="8" fill="#102A43" />
    <path d="M 32 49 C 32 37 64 37 64 49" fill="#102A43" />
    {/* Colon */}
    <circle cx="88" cy="28" r="2.2" fill="#92400E" />
    <circle cx="88" cy="40" r="2.2" fill="#92400E" />
    {/* Book icon */}
    <path d="M 110 18 L 130 22 L 130 48 L 110 44 Z" fill="#92400E" />
    <path d="M 150 18 L 130 22 L 130 48 L 150 44 Z" fill="#B45309" />
    {/* Label */}
    <text x="166" y="29" fontSize="12" fontWeight="700" fill="#102A43" fontFamily="IBM Plex Mono, monospace">
      RASIO 1 : 1
    </text>
    <text x="166" y="45" fontSize="9.5" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
      Per tema / mapel
    </text>
  </svg>
);
