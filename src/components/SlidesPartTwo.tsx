import React from 'react';
import {
  AlertOctagon,
  Ban,
  CheckCircle2,
  Cpu,
  Laptop,
  Monitor,
  Printer,
  Projector,
  Scale,
  Square,
  SquareCheck,
  Wifi,
  Wrench,
  Zap,
} from 'lucide-react';
import { PASAL_60_ITEMS, SlideMeta } from '../data/slidesData';
import { SlideFrame } from './SlideFrame';
import { SchoolMaintenanceSvg } from './SlideVisuals';
import { BudgetSimulator, SimulationState } from './BudgetSimulator';

interface SlideProps {
  meta: SlideMeta;
  totalSlides: number;
}

/** Slide 10: Komponen f — Pengembangan Profesi GTK (hal. 35) */
export const Slide10ProfesiGTK: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const items = [
    { no: 'f.1', text: 'Pengembangan / peningkatan kompetensi pendidik dan tenaga kependidikan.', highlight: false },
    { no: 'f.2', text: 'Pelatihan Pembelajaran Mendalam (Deep Learning).', highlight: true },
    { no: 'f.3', text: 'Pelatihan pembelajaran Koding dan Kecerdasan Artifisial (KA).', highlight: true },
    { no: 'f.4', text: 'Pengembangan pendidik & tendik terkait kapasitas perencanaan pembelajaran.', highlight: false },
    { no: 'f.5', text: 'Pengembangan inovasi terkait konten pembelajaran dan metode pembelajaran.', highlight: false },
    { no: 'f.6', text: 'Peningkatan kompetensi terkait pengadaan barang dan jasa satuan pendidikan.', highlight: true },
    { no: 'f.7', text: 'Partisipasi di komunitas belajar (Kombel) untuk kolaborasi antar satuan pendidikan.', highlight: false },
    { no: 'f.8', text: 'Kegiatan lain yang relevan dalam rangka pengembangan profesi GTK.', highlight: false },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-3.5 min-h-0">
        <div className="bg-[#102A43] text-[#FBF9F5] px-4 py-2.5 rounded-md flex items-center justify-between gap-4 text-[11.5px]">
          <span>
            <strong className="text-[#FCD34D]">Fokus Nasional:</strong> Baca-tulis · STEAM (Sains, Teknologi, Rekayasa, Seni, Matematika) · 7 Kebiasaan Anak Indonesia Hebat · Pembelajaran Mendalam.
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {items.map((item) => (
            <div
              key={item.no}
              className={`rounded-md px-3.5 py-2.5 border flex items-start gap-3 ${
                item.highlight
                  ? 'bg-[#FEF3C7]/45 border-[#D97706]/50'
                  : 'bg-[#FBF9F5] border-[#1C1917]/12'
              }`}
            >
              <span className="font-mono text-[11px] font-bold text-[#102A43] tabular-nums shrink-0 mt-0.5">
                {item.no}
              </span>
              <span className="text-[12px] text-[#1C1917] leading-snug font-medium">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 bg-[#FDF2EE] border border-[#9A3412]/35 rounded-md px-3.5 py-2 text-[11px]">
          <AlertOctagon className="w-4 h-4 text-[#9A3412] shrink-0" />
          <span>
            <strong className="text-[#7F1D1D]">Rambu Pasal 60 huruf (l):</strong> Dilarang membiayai pelatihan,
            sosialisasi, dan pendampingan terkait program Dana BOSP yang diselenggarakan oleh pihak lain selain <strong>Dinas dan/atau Kementerian</strong>.
          </span>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 11: Komponen g — Langganan Daya & Jasa (hal. 35–36) */
export const Slide11DayaJasa: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const pillars = [
    {
      code: 'g.1',
      icon: Zap,
      title: 'Energi Alternatif (Genset / Panel Surya)',
      condition: 'Bagi sekolah tanpa jaringan listrik atau kondisi listrik tidak stabil.',
      desc: 'Sewa atau pembelian genset atau panel surya, termasuk peralatan/bahan pendukung sesuai kebutuhan serta biaya perawatan dan/atau perbaikannya.',
      accent: 'text-[#92400E]',
    },
    {
      code: 'g.2',
      icon: Wifi,
      title: 'Pulsa, Paket Data & Layanan Daring',
      condition: 'Dalam rangka pelaksanaan Pembelajaran Jarak Jauh (PJJ).',
      desc: 'Pembelian pulsa, paket data, dan/atau layanan pendidikan daring berbayar bagi pendidik dan/atau Peserta Didik.',
      accent: 'text-[#0369A1]',
    },
    {
      code: 'g.3',
      icon: Wrench,
      title: 'Utilitas & Langganan Rutin Sekolah',
      condition: 'Operasional rutin harian satuan pendidikan.',
      desc: 'Pemasangan baru, penambahan kapasitas, pembayaran langganan rutin listrik, air, telepon, internet, atau daya/jasa lain yang relevan.',
      accent: 'text-[#14532D]',
    },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-3 gap-5 flex-1">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.code}
                className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-xs font-bold ${p.accent}`}>{p.code}</span>
                    <Icon className={`w-5 h-5 ${p.accent}`} />
                  </div>
                  <h3 className="font-display text-[17px] font-bold text-[#102A43] leading-snug mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[12px] text-[#1C1917] leading-relaxed">{p.desc}</p>
                </div>
                <div className="mt-4 pt-2.5 border-t border-[#1C1917]/12 text-[11px] text-[#57534E]">
                  <strong className="text-[#102A43]">Ketentuan:</strong> {p.condition}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md px-4 py-2.5 text-[11.5px] text-[#57534E] flex items-center justify-between">
          <span>
            <strong className="text-[#102A43]">Prinsip Akuntabilitas:</strong> Langganan atas nama sekolah (bukan rumah pribadi), disertai tagihan resmi penyedia.
          </span>
          <span className="font-mono text-[10.5px] text-[#102A43] font-semibold">Lampiran I hal. 35–36</span>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 12: Komponen h — Pemeliharaan Sarpras (hal. 36) */
export const Slide12Sarpras: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const list = [
    'Perbaikan kerusakan ringan non-struktural: penutup atap, plafon, kelistrikan, pintu/jendela & aksesoris, pengecatan, penutup lantai.',
    'Perbaikan meubelair, dan/atau pembelian meja/kursi murid atau guru (bila tidak berfungsi / kurang).',
    'Perbaikan toilet sekolah, tempat cuci tangan, saluran air kotor & sanitasi lainnya.',
    'Penyediaan sumber air bersih termasuk pompa & instalasi (bila belum memiliki).',
    'Sarana kesehatan: sabun/cairan cuci tangan, disinfektan, masker, penunjang kesehatan lain.',
    'Pemeliharaan/perbaikan komputer, printer, laptop, proyektor, & pendingin ruangan.',
    'Pemeliharaan/perbaikan peralatan praktikum.',
    'Pemeliharaan taman & fasilitas sekolah lainnya.',
    'Sarana/peralatan/fasilitas/aksesibilitas Peserta Didik berkebutuhan khusus (ABK).',
    'Pembiayaan lain yang relevan untuk pemeliharaan sarpras.',
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-5 items-stretch min-h-0">
        {/* Left: Cross-section Diagram */}
        <div className="col-span-6 flex flex-col justify-between gap-2">
          <div className="flex-1 flex items-center justify-center">
            <SchoolMaintenanceSvg />
          </div>
          <div className="bg-[#102A43] text-[#FBF9F5] px-3.5 py-2 rounded text-[11px] flex items-center justify-between">
            <span>Plafon Anggaran (Pasal 38 ayat 3)</span>
            <span className="font-mono font-bold text-[#FCD34D] tabular-nums">MAKS. 20%</span>
          </div>
        </div>

        {/* Right: 10 official items */}
        <div className="col-span-6 flex flex-col justify-between min-h-0">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#92400E] mb-1.5">
            10 Ruang Lingkup Pemeliharaan Sarpras (Hal. 36)
          </div>
          <ol className="flex-1 space-y-1.5 overflow-y-auto deck-scroll pr-1 text-[11px] text-[#1C1917] leading-snug">
            {list.map((text, idx) => (
              <li key={idx} className="flex gap-2 pb-1 border-b border-[#1C1917]/8 last:border-0">
                <span className="font-mono text-[10.5px] font-bold text-[#102A43] tabular-nums w-6 shrink-0">
                  h.{idx + 1}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 13: Komponen i — Alat Multimedia Pembelajaran (hal. 36–37) */
export const Slide13Multimedia: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const devices = [
    { no: 'i.1', icon: Monitor, title: 'Komputer Desktop / All-in-One', desc: 'PC atau workstation all-in-one computer untuk digunakan dalam proses pembelajaran.' },
    { no: 'i.2', icon: Printer, title: 'Printer / Printer + Scanner', desc: 'Perangkat cetak dan pemindai pendukung aktivitas belajar serta evaluasi.' },
    { no: 'i.3', icon: Laptop, title: 'Laptop Pembelajaran', desc: 'Perangkat komputasi portabel untuk menunjang kegiatan belajar interaktif TIK.' },
    { no: 'i.4', icon: Projector, title: 'LCD Proyektor', desc: 'Liquid Crystal Display proyektor untuk visualisasi kelas yang menarik.' },
    { no: 'i.5', icon: Cpu, title: 'Perangkat Praktik 3 Dimensi', desc: 'Perangkat praktik pembelajaran tiga dimensi guna memperkuat pemahaman konkret.' },
    { no: 'i.6', icon: Wifi, title: 'Alat Multimedia Lainnya', desc: 'Perangkat keras & lunak multimedia lainnya penunjang pembelajaran berbasis TIK.' },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-3 gap-4 flex-1">
          {devices.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.no}
                className="bg-[#F4EFE6] border border-[#1C1917]/12 rounded-md p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#92400E]">{d.no}</span>
                    <div className="w-9 h-9 rounded bg-[#102A43] text-[#FBF9F5] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-[13.5px] font-bold text-[#102A43] leading-snug mb-1.5">
                    {d.title}
                  </h3>
                  <p className="text-[11.5px] text-[#57534E] leading-relaxed">{d.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-md px-4 py-2.5 text-[11.5px] flex items-center justify-between gap-4">
          <span className="text-[#57534E]">
            <strong className="text-[#102A43]">Bedakan pos anggaran:</strong> Pengadaan unit baru masuk <strong>Komponen (i)</strong> · Servis/perbaikan perangkat lama masuk <strong>Komponen (h.6)</strong>.
          </span>
          <span className="font-mono text-[10.5px] text-[#102A43] whitespace-nowrap">Hal. 36–37</span>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 14: Pengecualian SD — Komponen j & k (hal. 37–38) */
export const Slide14PengecualianJK: React.FC<SlideProps> = ({ meta, totalSlides }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides}>
    <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
      {/* Left: SD Allowed summary */}
      <div className="col-span-5 bg-[#F4EFE6] border border-[#14532D]/30 rounded-md p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-[#14532D] mb-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
              Berlaku untuk SD
            </span>
          </div>
          <h3 className="text-[15px] font-bold text-[#102A43] mb-2.5">
            10 Komponen Terbuka di ARKAS SD
          </h3>
          <div className="grid grid-cols-1 gap-1.5 text-[11.5px] text-[#1C1917]">
            {[
              ['a', 'Penerimaan Peserta Didik Baru'],
              ['b', 'Pengembangan Perpustakaan (≥10%)'],
              ['c', 'Pembelajaran & Ekstrakurikuler'],
              ['d', 'Asesmen & Evaluasi Pembelajaran'],
              ['e', 'Administrasi Kegiatan Sekolah'],
              ['f', 'Pengembangan Profesi GTK'],
              ['g', 'Langganan Daya dan Jasa'],
              ['h', 'Pemeliharaan Sarpras (≤20%)'],
              ['i', 'Alat Multimedia Pembelajaran'],
              ['l', 'Pembayaran Honor (Pasal 38–39)'],
            ].map(([code, label]) => (
              <div key={code} className="flex items-center gap-2">
                <span className="font-mono text-[10.5px] font-bold text-[#14532D] w-4">{code}.</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Excluded j & k */}
      <div className="col-span-7 flex flex-col justify-between gap-4">
        <div className="bg-[#FDF2EE] border border-[#9A3412]/40 rounded-md p-4">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-[#9A3412]">
              <Ban className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                Dikecualikan untuk SD · Khusus SMK &amp; SMALB
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-[#7F1D1D]">Hal. 37</span>
          </div>
          <h3 className="text-[14.5px] font-bold text-[#7F1D1D] mb-1">
            j. Peningkatan Kompetensi Keahlian
          </h3>
          <p className="text-[11.5px] text-[#1C1917] leading-relaxed">
            Mencakup uji kompetensi keahlian/sertifikasi kejuruan, uji bahasa asing internasional kelas akhir,
            praktik kerja industri/lapangan (PKL), magang industri, <em>teaching factory</em>, LSP-P1, dan kerja sama industri.
          </p>
        </div>

        <div className="bg-[#FDF2EE] border border-[#9A3412]/40 rounded-md p-4">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-[#9A3412]">
              <Ban className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                Dikecualikan untuk SD · Khusus SMK &amp; SMALB
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-[#7F1D1D]">Hal. 38</span>
          </div>
          <h3 className="text-[14.5px] font-bold text-[#7F1D1D] mb-1">
            k. Mendukung Keterserapan Lulusan
          </h3>
          <p className="text-[11.5px] text-[#1C1917] leading-relaxed">
            Mencakup penyelenggaraan bursa kerja khusus (BKK) termasuk perjalanan dinas kerja sama industri,
            serta pemantauan kebekerjaan lulusan (<em>tracer study</em>).
          </p>
        </div>

        <div className="bg-[#102A43] text-[#FBF9F5] p-3.5 rounded-md text-[11.5px] leading-snug">
          <strong className="text-[#FCD34D]">Pesan Penting untuk Bendahara SD:</strong> Daftar pada halaman 33–38 Lampiran I mencakup seluruh jenjang BOS Reguler. Pastikan tim hanya memetakan ARKAS SD pada huruf <strong>a–i dan l</strong>.
        </div>
      </div>
    </div>
  </SlideFrame>
);

/** Slide 15: Pasal 60 Bagian 1 (a–h, hal. 23) */
export const Slide15Pasal60A: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const firstEight = PASAL_60_ITEMS.slice(0, 8);
  const groups = [
    { title: 'Kas & Rekening Bank', items: firstEight.slice(0, 3) },
    { title: 'Aplikasi & Perangkat Lunak', items: firstEight.slice(3, 5) },
    { title: 'Prioritas & Mekanisme Iuran', items: firstEight.slice(5, 7) },
    { title: 'Kebutuhan Pribadi', items: firstEight.slice(7, 8) },
  ];

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        {groups.map((group) => (
          <div
            key={group.title}
            className="bg-[#FBF9F5] border border-[#9A3412]/30 rounded-md p-3.5 flex flex-col justify-start"
          >
            <div className="flex items-center justify-between border-b border-[#9A3412]/20 pb-1.5 mb-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#9A3412]">
                {group.title}
              </span>
              <span className="text-[10px] font-semibold text-[#7F1D1D] flex items-center gap-1">
                <Ban className="w-3 h-3" /> DILARANG
              </span>
            </div>
            <div className="space-y-2">
              {group.items.map((item) => (
                <div key={item.letter} className="flex gap-2.5 items-start">
                  <span className="w-6 h-6 rounded bg-[#9A3412] text-[#FBF9F5] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {item.letter}
                  </span>
                  <div>
                    <div className="text-[12px] font-bold text-[#1C1917] leading-tight">
                      {item.short}
                    </div>
                    <p className="text-[11px] text-[#57534E] leading-snug mt-0.5">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
};

/** Slide 16: Pasal 60 Bagian 2 (i–o & Ayat 2 Sanksi, hal. 23–24) */
export const Slide16Pasal60B: React.FC<SlideProps> = ({ meta, totalSlides }) => {
  const rest = PASAL_60_ITEMS.slice(8);

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Left: i–o */}
        <div className="col-span-8 flex flex-col justify-between gap-2">
          {rest.map((item) => (
            <div
              key={item.letter}
              className="bg-[#FBF9F5] border border-[#9A3412]/28 rounded-md px-3 py-2 flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded bg-[#7F1D1D] text-[#FBF9F5] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {item.letter}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-[#1C1917]">{item.short}</span>
                  <span className="text-[10px] font-mono text-[#9A3412]">· {item.cluster}</span>
                </div>
                <p className="text-[11px] text-[#57534E] leading-snug">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Pasal 60 ayat (2) Sanksi */}
        <div className="col-span-4 flex flex-col justify-between gap-3">
          <div className="bg-[#7F1D1D] text-[#FBF9F5] rounded-md p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#FCD34D] mb-2">
                <Scale className="w-5 h-5" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold">
                  Pasal 60 Ayat (2)
                </span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug mb-3">
                Konsekuensi Pelanggaran &amp; Sanksi
              </h3>
              <p className="text-[12.5px] leading-relaxed text-[#FBF9F5]/90">
                “Kepala Satuan Pendidikan yang melanggar ketentuan larangan sebagaimana dimaksud pada ayat (1)
                <strong> dikenai sanksi sesuai dengan ketentuan peraturan perundang-undangan.</strong>”
              </p>
            </div>

            <div className="pt-3 border-t border-[#FBF9F5]/20 text-[11px] text-[#FBF9F5]/80 space-y-1">
              <div><strong>Halaman 24 · Juknis BOSP 2025</strong></div>
              <div>Tanggung jawab melekat pada Kepala Sekolah &amp; Tim BOS SD (Pasal 58–60).</div>
            </div>
          </div>

          <div className="bg-[#FBF9F5] border border-[#9A3412]/30 rounded-md p-3 text-[11px] text-[#57534E] leading-snug">
            <strong className="text-[#7F1D1D]">Prinsip Emas:</strong> Jika ragu pada satu item belanja,
            periksa ulang komponen Lampiran I dan uji terhadap 15 huruf Pasal 60 sebelum membelanjakan.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/** Slide 18: Simulasi Interaktif Struktur Anggaran ARKAS SD 2027 */
export const Slide17Simulasi: React.FC<
  SlideProps & {
    simulation: SimulationState;
    onChangeSimulation: (next: SimulationState) => void;
  }
> = ({ meta, totalSlides, simulation, onChangeSimulation }) => (
  <SlideFrame meta={meta} totalSlides={totalSlides}>
    <BudgetSimulator simulation={simulation} onChangeSimulation={onChangeSimulation} />
  </SlideFrame>
);

/** Slide 18: Checklist Pra-Pengesahan & Penutup */
export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export const Slide18ChecklistPenutup: React.FC<
  SlideProps & {
    checklist: ChecklistItem[];
    onToggleCheck: (id: string) => void;
    onResetChecklist: () => void;
  }
> = ({ meta, totalSlides, checklist, onToggleCheck, onResetChecklist }) => {
  const doneCount = checklist.filter((c) => c.checked).length;

  return (
    <SlideFrame meta={meta} totalSlides={totalSlides}>
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Left: Persistent interactive checklist */}
        <div className="col-span-7 bg-[#FBF9F5] text-[#1C1917] rounded-md p-4 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-2 mb-2">
            <div>
              <h3 className="text-[13.5px] font-bold text-[#102A43]">
                Checklist Pra-Pengesahan ARKAS 2027
              </h3>
              <p className="text-[10.5px] text-[#57534E]">
                Tersimpan otomatis di peramban · {doneCount} / {checklist.length} selesai
              </p>
            </div>
            <button
              type="button"
              onClick={onResetChecklist}
              className="text-[10.5px] font-semibold text-[#9A3412] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="flex-1 overflow-y-auto deck-scroll space-y-1 pr-1">
            {checklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleCheck(item.id)}
                className="w-full text-left flex items-start gap-2.5 py-1.5 px-2 rounded hover:bg-[#F4EFE6] transition-colors cursor-pointer"
              >
                {item.checked ? (
                  <SquareCheck className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#57534E] shrink-0 mt-0.5" />
                )}
                <span
                  className={`text-[11.5px] leading-snug ${
                    item.checked ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Lampiran II Cycle & Deadlines (Pasal 50 & 53) */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <div className="bg-[#FBF9F5]/8 border border-[#FBF9F5]/20 rounded-md p-4 space-y-3">
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#FCD34D]">
              Siklus Pengelolaan (Lampiran II, Hal. 43–44)
            </div>
            <div className="space-y-2 text-[11.5px]">
              <div className="flex gap-2.5">
                <span className="font-mono text-[#FCD34D] font-bold">1.</span>
                <span><strong>Perencanaan &amp; Penganggaran:</strong> Berdasarkan kebutuhan &amp; Rapor Pendidikan, rapat warga sekolah &amp; Komite, lalu input ke ARKAS.</span>
              </div>
              <div className="flex gap-2.5">
                <span className="font-mono text-[#FCD34D] font-bold">2.</span>
                <span><strong>Penatausahaan:</strong> Realisasi dicatat lengkap beserta bukti dukung &amp; dokumentasi PBJ.</span>
              </div>
              <div className="flex gap-2.5">
                <span className="font-mono text-[#FCD34D] font-bold">3.</span>
                <span><strong>Pelaporan &amp; Audit:</strong> Verifikasi, validasi, &amp; siap diaudit sesuai peraturan.</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF9F5]/8 border border-[#FBF9F5]/20 rounded-md p-4">
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#FCD34D] mb-2">
              Tenggat Laporan (Pasal 50 &amp; 53)
            </div>
            <div className="grid grid-cols-2 gap-3 text-[11.5px] mb-2">
              <div>
                <div className="font-mono text-[15px] font-bold text-[#FBF9F5]">31 Juli</div>
                <div className="text-[10.5px] text-[#FBF9F5]/70">Realisasi Tahap I (min. 50%)</div>
              </div>
              <div>
                <div className="font-mono text-[15px] font-bold text-[#FBF9F5]">31 Jan</div>
                <div className="text-[10.5px] text-[#FBF9F5]/70">Realisasi Tahunan (Thn+1)</div>
              </div>
            </div>
            <p className="text-[10.5px] text-[#FCD34D]/90 leading-snug">
              Keterlambatan pelaporan berakibat pengurangan penyaluran tahap berikutnya sebesar <strong>2%, 3%, hingga 4%</strong> (Pasal 53).
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
