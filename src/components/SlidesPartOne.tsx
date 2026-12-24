import React from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { REGULATION_INFO, SNP_LIST, SlideMeta } from '../data/slidesData';
import { SlideFrame } from './SlideFrame';
import { BookRatioSvg, BudgetDonutSvg, CoverArchitectureSvg } from './SlideVisuals';

interface SlideProps {
  meta: SlideMeta;
  totalSlides: number;
  onJumpTo?: (index: number) => void;
}

/** Slide 1: Sampul Utama */
export const Slide01Cover: React.FC<SlideProps> = ({ meta, totalSlides }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides} hideHeader>
    <div className="flex-1 grid grid-cols-12 items-center gap-6 h-full py-2">
      <div className="col-span-7 flex flex-col justify-center gap-4">
        <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#FCD34D]">
          Jenjang Sekolah Dasar · Tahun Anggaran 2027
        </div>
        <h1
          className="font-display font-bold leading-[1.06] tracking-tight text-[#FBF9F5]"
          style={{ fontSize: 'clamp(2rem, 3.8vw, 3.55rem)' }}
        >
          WORKSHOP PENYUSUNAN ARKAS 2027
        </h1>
        <p className="text-[15px] leading-relaxed text-[#FBF9F5]/80 max-w-[54ch]">
          Panduan lengkap rincian komponen Dana BOS Reguler (halaman 33–38), struktur batas
          proporsi anggaran, serta 15 larangan penggunaan Dana BOSP Pasal 60 (halaman 23–24).
        </p>

        <div className="pt-4 mt-2 border-t border-[#FBF9F5]/20 grid grid-cols-2 gap-4 text-[12px]">
          <div>
            <div className="text-[#FCD34D] font-mono text-[10px] uppercase tracking-wider mb-0.5">
              Rujukan Utama
            </div>
            <div className="font-semibold text-[#FBF9F5]">{REGULATION_INFO.title}</div>
            <div className="text-[#FBF9F5]/70 text-[11px]">{REGULATION_INFO.enacted}</div>
          </div>
          <div>
            <div className="text-[#FCD34D] font-mono text-[10px] uppercase tracking-wider mb-0.5">
              Fokus Materi
            </div>
            <div className="font-semibold text-[#FBF9F5]">Komponen BOS SD &amp; Pasal 60</div>
            <div className="text-[#FBF9F5]/70 text-[11px]">Dilengkapi Simulasi &amp; Panduan Visual</div>
          </div>
        </div>
      </div>

      <div className="col-span-5 flex items-center justify-center">
        <CoverArchitectureSvg />
      </div>
    </div>
  </SlideFrame>
);

/** Slide 2: Agenda & Alur Workshop */
export const Slide02Agenda: React.FC<SlideProps> = ({ meta, totalSlides, onJumpTo }) => {
  const sessions = [
    {
      num: '01',
      title: 'Payung Hukum & Konteks',
      desc: 'Pembaruan Permendikdasmen 8/2025, 5 prinsip BOSP, Tim BOS Sekolah, dan arah Pembelajaran Mendalam.',
      slideRef: 'Slide 03–04',
      targetIdx: 2,
    },
    {
      num: '02',
      title: 'Struktur, Plafon & 8 SNP',
      desc: 'Batas wajib buku ≥10%, sarpras ≤20%, honor ≤20%/40%, serta pemetaan 8 Standar Nasional Pendidikan.',
      slideRef: 'Slide 05–06',
      targetIdx: 4,
    },
    {
      num: '03',
      title: 'Bedah Komponen & Larangan',
      desc: 'Rincian pos sah BOS Reguler SD (a–i), pengecualian SMK (j–k), serta 15 larangan mutlak Pasal 60.',
      slideRef: 'Slide 07–17',
      targetIdx: 6,
    },
    {
      num: '04',
      title: 'Simulasi & Pengesahan',
      desc: 'Praktik menghitung proporsi pagu ARKAS 2027 berbasis 8 SNP dan verifikasi checklist pengesahan.',
      slideRef: 'Slide 18–19',
      targetIdx: 17,
    },
  ];

  const pillars = [
    {
      name: 'Berkesadaran (Mindful)',
      desc: 'Menyusun RKAS secara sadar hukum, berpijak pada data riil Dapodik & Rapor Pendidikan.',
    },
    {
      name: 'Bermakna (Meaningful)',
      desc: 'Setiap rupiah terhubung langsung dengan mutu belajar, literasi, numerasi, dan karakter murid SD.',
    },
    {
      name: 'Menggembirakan (Joyful)',
      desc: 'Workshop interaktif, kolaboratif, disertai studi kasus nyata & simulasi anggaran langsung.',
    },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-5 py-1">
        {/* 4-Step horizontal journey */}
        <div className="grid grid-cols-4 gap-4 relative">
          {sessions.map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => onJumpTo?.(s.targetIdx)}
              className="text-left group bg-[#F4EFE6] hover:bg-[#EDE6DA] border border-[#1C1917]/12 rounded-md p-4 flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-2 mb-3">
                  <span className="font-display text-2xl font-bold text-[#102A43] tabular-nums">
                    {s.num}
                  </span>
                  <span className="text-[10px] font-mono text-[#92400E]">{s.slideRef}</span>
                </div>
                <h3 className="font-semibold text-[13.5px] text-[#1C1917] leading-snug mb-1.5 group-hover:text-[#1E3A8A]">
                  {s.title}
                </h3>
                <p className="text-[11.5px] text-[#57534E] leading-relaxed">{s.desc}</p>
              </div>
              <span className="mt-3 text-[10.5px] font-semibold text-[#102A43] underline underline-offset-4 decoration-[#92400E]/60">
                Buka bagian →
              </span>
            </button>
          ))}
        </div>

        {/* 3 Pillars of Deeper Learning */}
        <div className="border-t border-[#1C1917]/15 pt-4">
          <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#92400E] mb-2.5">
            Pendekatan Fasilitasi · Tiga Pilar Pembelajaran Mendalam
          </div>
          <div className="grid grid-cols-3 gap-5">
            {pillars.map((p, idx) => (
              <div key={p.name} className="flex gap-3">
                <span className="font-mono text-xs font-bold text-[#102A43] pt-0.5 tabular-nums">
                  {idx + 1}.
                </span>
                <div>
                  <div className="text-[13px] font-bold text-[#102A43]">{p.name}</div>
                  <p className="text-[11.5px] text-[#57534E] leading-snug mt-0.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 3: Payung Hukum, 5 Prinsip & Tim BOS Sekolah */
export const Slide03PayungHukum: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const principles = [
    { key: 'a', name: 'Fleksibel', desc: 'Sesuai kebutuhan Satuan Pendidikan berdasarkan komponen penggunaan dana.' },
    { key: 'b', name: 'Efektif', desc: 'Memberikan hasil, pengaruh, dan daya guna mencapai tujuan pendidikan.' },
    { key: 'c', name: 'Efisien', desc: 'Meningkatkan kualitas belajar dengan biaya seminimal mungkin, hasil optimal.' },
    { key: 'd', name: 'Akuntabel', desc: 'Dapat dipertanggungjawabkan secara keseluruhan sesuai peraturan.' },
    { key: 'e', name: 'Transparan', desc: 'Dikelola terbuka dan mengakomodasi aspirasi pemangku kepentingan.' },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        {/* Left: Legal basis & 5 Principles */}
        <div className="col-span-7 flex flex-col justify-between gap-3">
          <div className="bg-[#102A43] text-[#FBF9F5] p-3.5 rounded-md space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#FCD34D]">
              Hierarki Payung Hukum · Pasal 68
            </div>
            <div className="text-[13.5px] font-semibold leading-snug">
              {REGULATION_INFO.title} ({REGULATION_INFO.gazette})
            </div>
            <p className="text-[11px] text-[#FBF9F5]/80 leading-snug">
              {REGULATION_INFO.replaces}. Berlaku <strong>14 Mei 2025</strong>.
            </p>
            <div className="pt-1.5 border-t border-[#FBF9F5]/15 text-[10.5px] text-[#FCD34D]/95">
              <strong>Acuan 8 SNP:</strong> {REGULATION_INFO.snpBasis}.
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#92400E] mb-2">
              5 Prinsip Pengelolaan Dana BOSP (Pasal 2)
            </h3>
            <div className="divide-y divide-[#1C1917]/10 border-t border-b border-[#1C1917]/10">
              {principles.map((p) => (
                <div key={p.key} className="grid grid-cols-12 py-1.5 items-baseline gap-2">
                  <span className="col-span-3 text-[12.5px] font-bold text-[#102A43]">
                    {p.key}. {p.name}
                  </span>
                  <span className="col-span-9 text-[11.5px] text-[#57534E] leading-snug">
                    {p.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Organizational Chart Tim BOS SD (Pasal 59) */}
        <div className="col-span-5 bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#102A43] mb-1">
              <Users className="w-4 h-4" />
              <h3 className="text-[13px] font-bold">Struktur Tim BOS Sekolah (Pasal 59)</h3>
            </div>
            <p className="text-[11px] text-[#57534E] mb-3">
              Wajib dibentuk Kepala Sekolah penerima Dana BOS jenjang SD.
            </p>

            {/* Mini Org Chart */}
            <div className="space-y-2.5">
              <div className="bg-[#102A43] text-[#FBF9F5] p-2.5 rounded text-center">
                <div className="text-[10px] font-mono text-[#FCD34D] uppercase">Penanggung Jawab</div>
                <div className="text-[12.5px] font-semibold">Kepala Sekolah</div>
              </div>
              <div className="flex justify-center">
                <div className="w-px h-2.5 bg-[#102A43]/40" />
              </div>
              <div className="bg-[#FBF9F5] border border-[#102A43]/25 p-2 rounded text-center">
                <div className="text-[10px] font-mono text-[#92400E] uppercase">Pengelola Keuangan</div>
                <div className="text-[12px] font-semibold text-[#102A43]">Bendahara Sekolah</div>
              </div>
              <div className="flex justify-center">
                <div className="w-px h-2.5 bg-[#102A43]/40" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#FBF9F5] border border-[#1C1917]/15 p-2 rounded text-center">
                  <div className="text-[10px] font-mono text-[#57534E]">Anggota 1</div>
                  <div className="text-[11px] font-semibold text-[#102A43] mt-0.5">1 Unsur Guru</div>
                </div>
                <div className="bg-[#FBF9F5] border border-[#1C1917]/15 p-2 rounded text-center">
                  <div className="text-[10px] font-mono text-[#57534E]">Anggota 2</div>
                  <div className="text-[11px] font-semibold text-[#102A43] mt-0.5">1 Komite Sekolah</div>
                </div>
                <div className="bg-[#FBF9F5] border border-[#1C1917]/15 p-2 rounded text-center">
                  <div className="text-[10px] font-mono text-[#57534E]">Anggota 3</div>
                  <div className="text-[11px] font-semibold text-[#102A43] mt-0.5">1 Orang Tua / Wali</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#1C1917]/12 text-[10.5px] text-[#57534E] leading-snug">
            <strong className="text-[#102A43]">Syarat Ayat (4):</strong> Unsur orang tua/wali dipilih di
            luar anggota Komite Sekolah, kredibel, dan <strong>tidak memiliki konflik kepentingan</strong>.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 4: Arah Kebijakan SD & 8 Dimensi Profil Lulusan */
export const Slide04ProfilLulusan: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const dimensions = [
    { no: '01', name: 'Keimanan & Ketakwaan terhadap Tuhan YME', link: 'Ekskul keagamaan, budi pekerti, buku karakter' },
    { no: '02', name: 'Kewargaan', link: 'Kebhinekaan, Pramuka/Hizbul Wathan, pencegahan kekerasan' },
    { no: '03', name: 'Penalaran Kritis', link: 'Asesmen diagnostik, literasi-numerasi, proyek berbasis masalah' },
    { no: '04', name: 'Kreativitas', link: 'Media TIK, konten pembelajaran, lomba seni & sains' },
    { no: '05', name: 'Kolaborasi', link: 'Komunitas belajar guru (Kombel) & kerja kelompok murid' },
    { no: '06', name: 'Kemandirian', link: 'Perpustakaan aktif, pembelajaran remedial & pengayaan' },
    { no: '07', name: 'Kesehatan', link: 'Sanitasi, air bersih, sabun, sarana kesehatan sekolah' },
    { no: '08', name: 'Komunikasi', link: 'Penguatan baca-tulis, presentasi proyek, bahasa Indonesia/Inggris' },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-4 min-h-0">
        {/* Highlight ribbon linking Juknis 2025 to Deep Learning */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-3">
            <div className="text-[10px] font-mono uppercase text-[#92400E] mb-0.5">Program Prioritas 1</div>
            <div className="text-[13.5px] font-bold text-[#102A43]">Pembelajaran Mendalam</div>
            <p className="text-[11px] text-[#57534E] mt-0.5">
              Tertulis eksplisit pada komponen (b) Buku Panduan Pendidik &amp; (f) Pelatihan Guru.
            </p>
          </div>
          <div className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-3">
            <div className="text-[10px] font-mono uppercase text-[#92400E] mb-0.5">Program Prioritas 2</div>
            <div className="text-[13.5px] font-bold text-[#102A43]">7 Kebiasaan Anak Indonesia Hebat</div>
            <p className="text-[11px] text-[#57534E] mt-0.5">
              Didukung melalui buku nonteks karakter &amp; pengembangan profesi pendidik (hal. 33 &amp; 35).
            </p>
          </div>
          <div className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-3">
            <div className="text-[10px] font-mono uppercase text-[#92400E] mb-0.5">Program Prioritas 3</div>
            <div className="text-[13.5px] font-bold text-[#102A43]">Koding, Kecerdasan Artifisial &amp; STEAM</div>
            <p className="text-[11px] text-[#57534E] mt-0.5">
              Tercakup pada pelatihan GTK komponen (f.3) dan ensiklopedia sains-teknologi-rekayasa.
            </p>
          </div>
        </div>

        {/* 8 Dimensi Profil Lulusan Grid */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#102A43] font-semibold">
              Integrasi 8 Dimensi Profil Lulusan ke Pos Belanja BOS Reguler SD
            </h3>
            <span className="text-[10.5px] text-[#57534E]">Fokus HOTS &amp; Karakter Murid SD</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {dimensions.map((d) => (
              <div
                key={d.no}
                className="border-t-2 border-[#102A43]/20 pt-2 pb-1 pr-2 flex flex-col gap-0.5"
              >
                <span className="font-mono text-[10px] text-[#92400E] font-semibold tabular-nums">
                  Dimensi {d.no}
                </span>
                <div className="text-[12.5px] font-bold text-[#1C1917] leading-tight">
                  {d.name}
                </div>
                <div className="text-[11px] text-[#57534E] leading-snug mt-0.5">{d.link}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 5: Struktur & Batas Proporsi Anggaran BOS Reguler SD */
export const Slide05StrukturAnggaran: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const negeriSegments = [
    { label: 'Buku / Perpustakaan', pct: 10, color: '#92400E' },
    { label: 'Sarpras (Maks)', pct: 20, color: '#102A43' },
    { label: 'Honor Negeri (Maks)', pct: 20, color: '#9A3412' },
    { label: 'Operasional Fleksibel', pct: 50, color: '#14532D' },
  ];

  const swastaSegments = [
    { label: 'Buku / Perpustakaan', pct: 10, color: '#92400E' },
    { label: 'Sarpras (Maks)', pct: 20, color: '#102A43' },
    { label: 'Honor Swasta (Maks)', pct: 40, color: '#9A3412' },
    { label: 'Operasional Fleksibel', pct: 30, color: '#14532D' },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-6 items-center min-h-0">
        {/* Left: Dual Donut Visual Comparison */}
        <div className="col-span-6 grid grid-cols-2 gap-4 bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-4">
          <div className="flex flex-col items-center">
            <BudgetDonutSvg
              segments={negeriSegments}
              centerTitle="SD Negeri"
              centerValue="≤20%"
              size={156}
            />
            <div className="mt-2 text-center">
              <div className="text-[12.5px] font-bold text-[#102A43]">Batas Honor SD Negeri</div>
              <div className="text-[11px] text-[#57534E]">Operasional fleksibel min. 50%</div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <BudgetDonutSvg
              segments={swastaSegments}
              centerTitle="SD Swasta"
              centerValue="≤40%"
              size={156}
            />
            <div className="mt-2 text-center">
              <div className="text-[12.5px] font-bold text-[#102A43]">Batas Honor SD Swasta</div>
              <div className="text-[11px] text-[#57534E]">Diselenggarakan masyarakat</div>
            </div>
          </div>

          {/* Shared Legend */}
          <div className="col-span-2 pt-2.5 border-t border-[#1C1917]/12 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#92400E]" />
              <span>Buku / Perpustakaan (<strong>Wajib ≥ 10%</strong>)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#102A43]" />
              <span>Pemeliharaan Sarpras (<strong>Maks ≤ 20%</strong>)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#9A3412]" />
              <span>Honor Guru &amp; Tendik (<strong>≤20% / ≤40%</strong>)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#14532D]" />
              <span>Komponen a, c, d, e, f, g, i (<strong>Fleksibel</strong>)</span>
            </div>
          </div>
        </div>

        {/* Right: Regulatory Rules Summary Table */}
        <div className="col-span-6 flex flex-col justify-between gap-3 h-full">
          <div className="overflow-hidden border border-[#1C1917]/15 rounded-md">
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead className="bg-[#102A43] text-[#FBF9F5]">
                <tr>
                  <th className="py-2 px-3 font-semibold">Komponen (Pasal 38)</th>
                  <th className="py-2 px-2 font-semibold text-right whitespace-nowrap">Batas</th>
                  <th className="py-2 px-3 font-semibold">Sifat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1917]/10 bg-[#FBF9F5]">
                <tr>
                  <td className="py-2 px-3 font-medium">b. Pengembangan Perpustakaan</td>
                  <td className="py-2 px-2 font-mono tabular-nums text-right font-bold text-[#92400E]">≥ 10%</td>
                  <td className="py-2 px-3 text-[#57534E]">Wajib untuk buku</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">h. Pemeliharaan Sarpras</td>
                  <td className="py-2 px-2 font-mono tabular-nums text-right font-bold text-[#102A43]">≤ 20%</td>
                  <td className="py-2 px-3 text-[#57534E]">Batas atas (ringan)</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">l. Pembayaran Honor (Negeri)</td>
                  <td className="py-2 px-2 font-mono tabular-nums text-right font-bold text-[#9A3412]">≤ 20%</td>
                  <td className="py-2 px-3 text-[#57534E]">Batas atas bulanan</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">l. Pembayaran Honor (Swasta)</td>
                  <td className="py-2 px-2 font-mono tabular-nums text-right font-bold text-[#9A3412]">≤ 40%</td>
                  <td className="py-2 px-3 text-[#57534E]">Batas atas bulanan</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">a, c, d, e, f, g, i (Lainnya)</td>
                  <td className="py-2 px-2 font-mono tabular-nums text-right font-semibold text-[#14532D]">Sisa</td>
                  <td className="py-2 px-3 text-[#57534E]">Sesuai kebutuhan SD</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pasal 39 Honor eligibility + Drafting note */}
          <div className="bg-[#FEF3C7]/55 border border-[#D97706]/40 rounded-md p-3 text-[11px] leading-snug text-[#1C1917]">
            <div className="font-bold text-[#92400E] mb-1">
              Syarat Penerima Honor (Pasal 39) &amp; Catatan Redaksional
            </div>
            <p className="text-[#57534E]">
              <strong>Guru:</strong> non-ASN, tercatat di Dapodik, memiliki NUPTK, &amp; belum menerima tunjangan profesi.{' '}
              <strong>Tendik:</strong> non-ASN &amp; memiliki SK/surat penugasan Kepala Sekolah.
            </p>
            <p className="mt-1 text-[10px] text-[#78350F] italic">
              Catatan naskah PDF hal. 15: Pasal 38 ayat (4) memuat salah ketik redaksional yang menyebut “huruf j” dan “Dana BOP PAUD”; secara sistematis merujuk pada huruf (l) Pembayaran Honor BOS Reguler.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 6: Komponen a — PPDB (hal. 33) */
export const Slide06PPDB: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const items = [
    {
      num: '1',
      phase: 'Pra & Pendaftaran',
      title: 'Formulir, Publikasi & Layanan Daring',
      desc: 'Penggandaan formulir, publikasi atau pengumuman PPDB, dan biaya layanan penerimaan Peserta Didik baru dalam jaringan.',
    },
    {
      num: '2',
      phase: 'Pasca Penerimaan',
      title: 'Pengenalan Lingkungan Sekolah (MPLS)',
      desc: 'Biaya pelaksanaan kegiatan pengenalan lingkungan sekolah bagi Peserta Didik baru agar ramah dan menggembirakan.',
    },
    {
      num: '3',
      phase: 'Seleksi / Pemetaan',
      title: 'Peminatan / Tes Potensi Akademik',
      desc: 'Penentuan peminatan (sekolah Pemda) dan tes bakat skolastik atau tes potensi akademik (sekolah masyarakat).',
    },
    {
      num: '4',
      phase: 'Pemutakhiran Data',
      title: 'Pendataan Ulang Peserta Didik Lama',
      desc: 'Kegiatan verifikasi dan pendataan ulang bagi seluruh Peserta Didik lama guna memastikan validitas Dapodik.',
    },
    {
      num: '5',
      phase: 'Pendukung Lainnya',
      title: 'Kegiatan PPDB Relevan Lainnya',
      desc: 'Kegiatan lain yang relevan dalam rangka pelaksanaan rangkaian penerimaan Peserta Didik baru.',
    },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-4">
        {/* Horizontal Timeline Flow */}
        <div className="grid grid-cols-3 gap-4 border-b border-[#1C1917]/15 pb-3">
          {['01 · Persiapan & Publikasi', '02 · Seleksi & Pendataan Ulang', '03 · MPLS & Pasca Penerimaan'].map(
            (step, idx) => (
              <div key={step} className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#102A43] text-[#FBF9F5] flex items-center justify-center text-[11px] font-mono font-bold shrink-0">
                  {idx + 1}
                </div>
                <span className="text-[12.5px] font-semibold text-[#102A43]">{step}</span>
              </div>
            )
          )}
        </div>

        {/* 5 official items */}
        <div className="grid grid-cols-12 gap-3.5 flex-1">
          {items.map((item, idx) => (
            <div
              key={item.num}
              className={`${idx < 3 ? 'col-span-4' : 'col-span-6'} bg-[#F4EFE6] border border-[#1C1917]/10 rounded-md p-3.5 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#92400E] mb-1">
                  <span>Butir a.{item.num}</span>
                  <span>{item.phase}</span>
                </div>
                <h3 className="text-[13.5px] font-bold text-[#102A43] leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-[11.5px] text-[#57534E] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Cross-reference warning to Pasal 60 e */}
        <div className="flex items-center gap-3 bg-[#FDF2EE] border border-[#9A3412]/35 rounded-md px-4 py-2.5 text-[11.5px]">
          <AlertCircle className="w-4 h-4 text-[#9A3412] shrink-0" />
          <span>
            <strong className="text-[#7F1D1D]">Rambu Kepatuhan Pasal 60 huruf (e):</strong> Biaya layanan PPDB
            daring resmi diperbolehkan, tetapi sekolah <strong>DILARANG menyewa aplikasi pendataan atau aplikasi PPDB dalam jaringan</strong>.
          </span>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 7: Komponen b — Pengembangan Perpustakaan (hal. 33–34) */
export const Slide07Perpustakaan: React.FC<SlideProps> = ({ meta, totalSlides }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides}>
    <div className="flex-1 flex flex-col justify-between gap-3.5 min-h-0">
      {/* Top 3 columns */}
      <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
        {/* Col 1: Buku Teks Utama */}
        <div className="bg-[#F4EFE6] border border-[#92400E]/35 rounded-md p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono uppercase text-[#92400E] font-bold">b.1 · Wajib Prioritas</span>
              <BookOpen className="w-4 h-4 text-[#92400E]" />
            </div>
            <h3 className="text-[14px] font-bold text-[#102A43] mb-2">Buku Teks Utama (Termasuk Digital)</h3>
            <ul className="space-y-1.5 text-[11.5px] text-[#1C1917] leading-snug">
              <li className="flex gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                <span>Sesuai kurikulum yang diselenggarakan sekolah.</span>
              </li>
              <li className="flex gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                <span>Dinilai &amp; ditetapkan Kementerian di <span className="font-mono text-[10.5px]">buku.kemdikbud.go.id</span>.</span>
              </li>
              <li className="flex gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                <span>Memenuhi kebutuhan buku guru setiap tema/mapel.</span>
              </li>
              <li className="flex gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                <span>Wajib dijadikan pegangan proses belajar di kelas.</span>
              </li>
            </ul>
          </div>
          <div className="mt-2 pt-2">
            <BookRatioSvg />
          </div>
        </div>

        {/* Col 2: Buku Nonteks */}
        <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase text-[#102A43] font-bold mb-1.5">b.2 · Penguatan Literasi &amp; Karakter</div>
            <h3 className="text-[14px] font-bold text-[#102A43] mb-1">Buku Nonteks (Sesuai Jenjang SD)</h3>
            <p className="text-[10.5px] text-[#57534E] mb-2">
              Mendukung baca-tulis, 7 Kebiasaan Anak Indonesia Hebat, &amp; Pembelajaran Mendalam.
            </p>
            <div className="space-y-2 text-[11px]">
              <div>
                <div className="font-bold text-[#92400E] mb-0.5">Pengayaan &amp; Ensiklopedia (7):</div>
                <p className="text-[#57534E] leading-snug">
                  Sains · Teknologi · Teknik · Matematika · Bahasa Indonesia · Bahasa Inggris · Pengembangan karakter budi pekerti Indonesia.
                </p>
              </div>
              <div className="pt-1.5 border-t border-[#1C1917]/10">
                <div className="font-bold text-[#102A43] mb-0.5">Buku Referensi (5):</div>
                <p className="text-[#57534E] leading-snug">
                  Kamus Matematika · Kamus Sains · Kamus Bahasa Indonesia · Kamus Inggris–Indonesia · <strong>Buku Panduan Pendidik Pembelajaran Mendalam</strong>.
                </p>
              </div>
            </div>
          </div>
          <div className="text-[10px] font-mono text-[#57534E] pt-2 border-t border-[#1C1917]/10">
            Wajib dinilai/ditetapkan Kementerian.
          </div>
        </div>

        {/* Col 3: Buku Pendamping & Pengembangan Lain */}
        <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <div className="text-[10px] font-mono uppercase text-[#102A43] font-bold mb-1">b.3 · Kurikulum</div>
              <h3 className="text-[14px] font-bold text-[#102A43] mb-1">Buku Teks Pendamping</h3>
              <p className="text-[11.5px] text-[#57534E] leading-relaxed">
                Sesuai kurikulum satuan pendidikan, termasuk buku digital yang telah dinilai dan ditetapkan Kementerian pada{' '}
                <span className="font-mono text-[10.5px] text-[#102A43]">buku.kemdikbud.go.id</span>.
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#1C1917]/10">
              <div className="text-[10px] font-mono uppercase text-[#102A43] font-bold mb-1">b.4 · Ekosistem Baca</div>
              <h3 className="text-[13.5px] font-bold text-[#102A43] mb-1">Pengembangan Perpustakaan Lainnya</h3>
              <p className="text-[11.5px] text-[#57534E] leading-relaxed">
                Kegiatan peningkatan layanan perpustakaan dan minat baca murid di lingkungan sekolah dasar.
              </p>
            </div>
          </div>

          <div className="bg-[#102A43] text-[#FBF9F5] p-3 rounded text-center">
            <div className="text-[10px] font-mono text-[#FCD34D] uppercase tracking-wider">Pasal 38 ayat (2)</div>
            <div className="font-display text-2xl font-bold tabular-nums">MIN. 10%</div>
            <div className="text-[10.5px] text-[#FBF9F5]/80">dari total alokasi BOS Reguler</div>
          </div>
        </div>
      </div>
    </div>
  </SlideFrame>
);

/** Slide 8: Komponen c — Pembelajaran & Ekstrakurikuler (hal. 34) */
export const Slide08PembelajaranEkskul: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const pembelajaranItems = [
    ['a', 'Alat pendidikan & bahan pendukung pembelajaran'],
    ['b', 'Pembelajaran remedial, pengayaan, & persiapan ujian'],
    ['c', 'Pengembangan media pembelajaran berbasis TIK'],
    ['d', 'Penyediaan aplikasi / perangkat lunak untuk proses belajar'],
    ['e', 'Penyediaan dan/atau pengembangan konten pembelajaran'],
    ['f', 'Penguatan / pengembangan literasi dan numerasi'],
    ['g', 'Penguatan karakter & budi pekerti (anti kekerasan & kebhinekaan)'],
    ['h', 'Pengembangan pembelajaran berbasis proyek (PBL)'],
    ['i', 'Pembiayaan kegiatan pembelajaran lain yang relevan'],
  ];

  const ekskulItems = [
    {
      code: 'c.2.a',
      title: 'Penyelenggaraan Ekstrakurikuler SD',
      desc: 'Kepanduan (Pramuka, Hizbul Wathan, dll.), olahraga, seni, keagamaan/kerohanian, sains, penguatan karakter & budi pekerti, pencegahan kekerasan, dan kebhinekaan.',
    },
    {
      code: 'c.2.b',
      title: 'Kegiatan / Lomba di Dalam Negeri',
      desc: 'Pembiayaan partisipasi siswa dalam ajang kompetensi, festival, atau perlombaan resmi di dalam negeri.',
    },
    {
      code: 'c.2.c',
      title: 'Operasional Ekstrakurikuler Lainnya',
      desc: 'Pembiayaan lain yang relevan guna menunjang operasional rutin ekstrakurikuler sekolah.',
    },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Left 62%: c.1 Kegiatan Pembelajaran */}
        <div className="col-span-7 flex flex-col justify-between bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md p-4">
          <div>
            <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-2 mb-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#14532D]" />
                <h3 className="text-[14px] font-bold text-[#102A43]">c.1 Kegiatan Pembelajaran (9 Cakupan)</h3>
              </div>
              <span className="text-[10px] font-mono text-[#14532D] font-semibold">Inti Kurikulum</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {pembelajaranItems.map(([code, text]) => (
                <div key={code} className="flex items-baseline gap-2.5 text-[11.5px] py-0.5">
                  <span className="font-mono text-[11px] font-bold text-[#92400E] w-4 shrink-0">
                    {code}.
                  </span>
                  <span className="text-[#1C1917] leading-snug">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-[#1C1917]/10 text-[10.5px] text-[#57534E]">
            Tip ARKAS: Pastikan butir (d) adalah perangkat lunak untuk <strong>proses belajar</strong> — bukan pelaporan keuangan (dilarang Pasal 60 d).
          </div>
        </div>

        {/* Right 38%: c.2 Ekstrakurikuler */}
        <div className="col-span-5 flex flex-col justify-between bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-4">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1C1917]/12 pb-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#92400E]" />
              <h3 className="text-[14px] font-bold text-[#102A43]">c.2 Kegiatan Ekstrakurikuler</h3>
            </div>
            <div className="space-y-3">
              {ekskulItems.map((e) => (
                <div key={e.code}>
                  <div className="text-[10px] font-mono text-[#92400E] font-semibold">{e.code}</div>
                  <div className="text-[12.5px] font-bold text-[#102A43] leading-tight">{e.title}</div>
                  <p className="text-[11px] text-[#57534E] leading-snug mt-0.5">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#1C1917]/12 flex items-center gap-2 text-[11px] text-[#14532D] font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Membangun bakat, minat &amp; 8 Dimensi Profil Lulusan SD.</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 9: Komponen d & e — Asesmen & Administrasi (hal. 35) */
export const Slide09AsesmenAdministrasi: React.FC<SlideProps> = ({ meta, totalSlides }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides}>
    <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
      {/* d. Evaluasi & Asesmen */}
      <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between border-b border-[#1C1917]/12 pb-2.5 mb-3.5">
            <h3 className="text-[15px] font-bold text-[#102A43]">Evaluasi &amp; Asesmen Pembelajaran</h3>
            <span className="font-display text-3xl font-bold text-[#0F766E] leading-none">d</span>
          </div>
          <ol className="space-y-2.5 text-[12px] text-[#1C1917] leading-snug">
            {[
              'Penyelenggaraan ulangan harian, ulangan tengah semester (UTS), ulangan akhir semester (UAS), dan ulangan kenaikan kelas.',
              'Dukungan partisipasi dalam pelaksanaan Asesmen Nasional (ANBK) dan/atau asesmen lainnya.',
              'Tes kemampuan akademik peserta didik.',
              'Pelaksanaan refleksi pembelajaran dalam rangka pengidentifikasian tantangan dalam pembelajaran.',
              'Pembiayaan lain yang relevan untuk kegiatan asesmen dan evaluasi pembelajaran.',
            ].map((text, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="font-mono text-[11px] font-bold text-[#0F766E] tabular-nums shrink-0 mt-0.5">
                  d.{i + 1}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-3 pt-2.5 border-t border-[#1C1917]/10 text-[10.5px] text-[#57534E]">
          Arah mutu: Hasil asesmen &amp; refleksi menjadi umpan balik penyusunan RKAS tahun berikutnya.
        </div>
      </div>

      {/* e. Administrasi Kegiatan Satuan Pendidikan */}
      <div className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between border-b border-[#1C1917]/12 pb-2.5 mb-3.5">
            <h3 className="text-[15px] font-bold text-[#102A43]">Administrasi Kegiatan Sekolah</h3>
            <span className="font-display text-3xl font-bold text-[#475569] leading-none">e</span>
          </div>
          <ol className="space-y-3 text-[12px] text-[#1C1917] leading-snug">
            {[
              'Pengelolaan dan operasional rutin sekolah baik dalam rangka pembelajaran tatap muka dan/atau pembelajaran jarak jauh (mis. ATK, bahan habis pakai).',
              'Penyusunan perencanaan (RKAS), pelaksanaan pengawasan, pelaksanaan evaluasi, dan penyusunan tata tertib dalam rangka penguatan tata kelola satuan pendidikan.',
              'Pencetakan ijazah dan pengesahan fotokopi ijazah.',
              'Pembiayaan lainnya yang relevan dalam rangka pemenuhan administrasi kegiatan sekolah.',
            ].map((text, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="font-mono text-[11px] font-bold text-[#475569] tabular-nums shrink-0 mt-0.5">
                  e.{i + 1}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-3 pt-2.5 border-t border-[#1C1917]/12 text-[10.5px] text-[#57534E]">
          Dokumentasi: Setiap pembelian wajib didukung kuitansi/nota sah &amp; bukti pengadaan barang/jasa (Lampiran II).
        </div>
      </div>
    </div>
  </SlideFrame>
);

/** Slide 6 (New): Pemetaan 8 Standar Nasional Pendidikan (SNP) & Komponen BOSP */
export const Slide06SNP: React.FC<SlideProps> = ({ meta, totalSlides }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides}>
    <div className="flex-1 flex flex-col justify-between gap-3 min-h-0">
      {/* Legal basis strip for 8 SNP */}
      <div className="bg-[#102A43] text-[#FBF9F5] px-4 py-2 rounded-md flex flex-wrap items-center justify-between gap-3 text-[11px]">
        <span>
          <strong className="text-[#FCD34D]">8 SNP:</strong> Kriteria minimal sistem pendidikan di seluruh wilayah hukum NKRI sebagai dasar penyusunan program &amp; kode ARKAS.
        </span>
        <span className="font-mono text-[10px] text-[#FCD34D] whitespace-nowrap">
          PP 57/2021 jo. PP 4/2022 · UU 20/2003
        </span>
      </div>

      {/* 4x2 editorial matrix */}
      <div className="grid grid-cols-4 gap-3 flex-1 min-h-0">
        {SNP_LIST.map((snp) => (
          <div
            key={snp.number}
            className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-1.5 mb-2">
                <span
                  className="font-mono text-[11px] font-bold tabular-nums"
                  style={{ color: snp.color }}
                >
                  SNP {snp.number}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: snp.color }}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-[12.5px] font-bold text-[#102A43] leading-snug mb-1">
                {snp.name}
              </h3>
              <p className="text-[10.5px] text-[#57534E] leading-snug">
                {snp.definition}
              </p>
            </div>

            <div className="mt-2 pt-1.5 border-t border-[#1C1917]/10">
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#92400E] font-semibold">
                Pos Dana BOS SD
              </div>
              <div className="text-[10.5px] font-semibold text-[#1C1917] leading-snug mt-0.5">
                {snp.bosComponents}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom connection note */}
      <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md px-4 py-2 text-[11px] text-[#57534E] flex items-center justify-between gap-4">
        <span>
          <strong className="text-[#102A43]">Keterpaduan Perencanaan:</strong> Akar masalah pada Rapor Pendidikan → pilih <strong>SNP terkait</strong> → petakan ke komponen <strong>BOS Reguler (a–i, l)</strong> pada ARKAS 2027.
        </span>
        <span className="font-mono text-[10px] text-[#102A43] font-semibold whitespace-nowrap">
          Bab II–III PP 57/2021 jo. PP 4/2022
        </span>
      </div>
    </div>
  </SlideFrame>
);
