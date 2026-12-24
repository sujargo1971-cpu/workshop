import PptxGenJS from 'pptxgenjs';
import { toPng } from 'html-to-image';
import {
  BUDGET_COMPONENTS_SD,
  DEFAULT_CHECKLIST,
  PASAL_60_ITEMS,
  REGULATION_INFO,
  SNP_LIST,
  SLIDES_META,
  SlideMeta,
} from '../data/slidesData';
import { SimulationState, formatIDR, getDefaultSimulation } from '../components/BudgetSimulator';
import { ChecklistItem } from '../components/SlidesPartTwo';

const COLORS = {
  lapis: '102A43',
  lapisMid: '1E3A8A',
  paper: 'FBF9F5',
  paperWarm: 'F4EFE6',
  ink: '1C1917',
  muted: '57534E',
  gold: 'D97706',
  goldLight: 'FCD34D',
  bronze: '92400E',
  crimson: '9A3412',
  crimsonDeep: '7F1D1D',
  crimsonSoft: 'FDF2EE',
  forest: '14532D',
  border: 'D6CEBE',
};

const FONT_HEAD = 'Georgia';
const FONT_BODY = 'Calibri';

function attachGuideNotes(slide: PptxGenJS.Slide, meta: SlideMeta) {
  const g = meta.visualGuide;
  slide.addNotes(
    [
      `SLIDE ${meta.number}: ${meta.title}`,
      `Sumber Dokumen: ${g.sumberDokumen}`,
      ``,
      `[TUJUAN SLIDE]`,
      g.tujuan,
      ``,
      `[PANDUAN VISUAL & TATA LETAK]`,
      `Tata Letak: ${g.tataLetak}`,
      `Arahan Visual: ${g.arahanVisual}`,
      `Elemen Kunci: ${g.elemenKunci}`,
      ``,
      `[CATATAN FASILITATOR]`,
      g.catatanFasilitator,
      ``,
      `---`,
      REGULATION_INFO.signature,
    ].join('\n')
  );
}

function decorateSlide(slide: PptxGenJS.Slide, meta: SlideMeta, total: number) {
  const isDark = meta.theme === 'dark';
  const isAlert = meta.theme === 'alert';
  const bg = isDark ? COLORS.lapis : isAlert ? 'FDF6F3' : COLORS.paper;
  const bar = isDark ? COLORS.gold : isAlert ? COLORS.crimson : COLORS.lapis;
  const kickerColor = isDark ? COLORS.goldLight : isAlert ? COLORS.crimson : COLORS.bronze;
  const titleColor = isDark ? COLORS.paper : COLORS.ink;
  const subColor = isDark ? 'CBD5E1' : COLORS.muted;
  const ruleColor = isDark ? '334155' : isAlert ? 'E7C7BE' : COLORS.border;

  slide.background = { color: bg };
  // Top rule
  slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.07, fill: { color: bar } });

  if (meta.number !== 1) {
    // Kicker + Source
    slide.addText(
      `${String(meta.number).padStart(2, '0')} · ${meta.section.toUpperCase()}`,
      {
        x: 0.6,
        y: 0.28,
        w: 5.5,
        h: 0.24,
        fontFace: FONT_BODY,
        fontSize: 9,
        bold: true,
        color: kickerColor,
        charSpacing: 1.2,
      }
    );
    slide.addText(meta.visualGuide.sumberDokumen, {
      x: 6.2,
      y: 0.28,
      w: 6.53,
      h: 0.24,
      fontFace: FONT_BODY,
      fontSize: 8.5,
      color: subColor,
      align: 'right',
    });

    // Title
    slide.addText(meta.title, {
      x: 0.6,
      y: 0.52,
      w: 12.13,
      h: 0.52,
      fontFace: FONT_HEAD,
      fontSize: 22,
      bold: true,
      color: titleColor,
    });

    if (meta.subtitle) {
      slide.addText(meta.subtitle, {
        x: 0.6,
        y: 1.03,
        w: 11.8,
        h: 0.34,
        fontFace: FONT_BODY,
        fontSize: 10.5,
        color: subColor,
      });
    }

    // Header divider
    slide.addShape('line', {
      x: 0.6,
      y: 1.44,
      w: 12.13,
      h: 0,
      line: { color: ruleColor, width: 0.75 },
    });
  }

  // Footer divider & signature
  slide.addShape('line', {
    x: 0.6,
    y: 6.96,
    w: 12.13,
    h: 0,
    line: { color: ruleColor, width: 0.5 },
  });
  slide.addText(`Workshop Penyusunan ARKAS 2027  ·  ${REGULATION_INFO.signature}`, {
    x: 0.6,
    y: 7.04,
    w: 10.5,
    h: 0.28,
    fontFace: FONT_BODY,
    fontSize: 8.5,
    italic: true,
    color: subColor,
  });
  slide.addText(
    `${String(meta.number).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
    {
      x: 11.3,
      y: 7.04,
      w: 1.43,
      h: 0.28,
      fontFace: FONT_BODY,
      fontSize: 8.5,
      bold: true,
      color: subColor,
      align: 'right',
    }
  );

  attachGuideNotes(slide, meta);
}

function addCard(
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  lineColor: string
) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: fill },
    line: { color: lineColor, width: 0.75 },
  });
}

function buildLiveSimulationSummary(simulation: SimulationState) {
  const { schoolStatus, students, unitCost, allocations } = simulation;
  const totalBudget = Math.max(0, students) * Math.max(0, unitCost);
  const honorMax = schoolStatus === 'negeri' ? 20 : 40;
  const totalPct = Object.values(allocations).reduce((acc, v) => acc + v, 0);

  const rows: PptxGenJS.TableRow[] = [
    [
      { text: 'Komponen', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper } },
      { text: 'SNP', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper } },
      { text: 'Porsi', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper, align: 'right' } },
      { text: 'Rumus / Nominal (Rp)', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper, align: 'right' } },
      { text: 'Status Pasal 38', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper } },
    ],
  ];

  BUDGET_COMPONENTS_SD.forEach((c) => {
    const pct = allocations[c.code] ?? 0;
    const nominal = (totalBudget * pct) / 100;
    let statusText = 'Fleksibel';
    let statusColor = COLORS.muted;

    if (c.code === 'b') {
      statusText = pct >= 10 ? 'MEMENUHI (≥10%)' : 'KURANG (<10%)';
      statusColor = pct >= 10 ? COLORS.forest : COLORS.crimsonDeep;
    } else if (c.code === 'h') {
      statusText = pct <= 20 ? 'AMAN (≤20%)' : 'MELEBIHI (>20%)';
      statusColor = pct <= 20 ? COLORS.forest : COLORS.crimsonDeep;
    } else if (c.code === 'l') {
      statusText = pct <= honorMax ? `AMAN (≤${honorMax}%)` : `MELEBIHI (>${honorMax}%)`;
      statusColor = pct <= honorMax ? COLORS.forest : COLORS.crimsonDeep;
    }

    rows.push([
      { text: `${c.code}. ${c.shortLabel}`, options: { color: COLORS.ink } },
      { text: c.snp.replace('SNP ', ''), options: { color: COLORS.muted } },
      { text: `${pct}%`, options: { align: 'right', bold: c.code === 'b' || c.code === 'h' || c.code === 'l', color: COLORS.lapis } },
      { text: formatIDR(nominal).replace('Rp', '').trim(), options: { align: 'right', color: COLORS.ink } },
      { text: statusText, options: { bold: c.code === 'b' || c.code === 'h' || c.code === 'l', color: statusColor } },
    ]);
  });

  rows.push([
    { text: 'TOTAL ALOKASI', options: { bold: true, fill: { color: COLORS.paperWarm }, color: COLORS.lapis } },
    { text: '8 SNP', options: { bold: true, fill: { color: COLORS.paperWarm }, color: COLORS.lapis } },
    { text: `${totalPct}%`, options: { bold: true, fill: { color: COLORS.paperWarm }, color: totalPct === 100 ? COLORS.forest : COLORS.crimsonDeep, align: 'right' } },
    { text: formatIDR((totalBudget * totalPct) / 100).replace('Rp', '').trim(), options: { bold: true, fill: { color: COLORS.paperWarm }, color: COLORS.lapis, align: 'right' } },
    { text: totalPct === 100 ? 'SEIMBANG (100%)' : `SELISIH ${100 - totalPct}%`, options: { bold: true, fill: { color: COLORS.paperWarm }, color: totalPct === 100 ? COLORS.forest : COLORS.crimsonDeep } },
  ]);

  return { totalBudget, totalPct, honorMax, rows };
}

/**
 * Pixel-identical 16:9 PPTX export using html-to-image on rendered DOM slide nodes.
 * Guarantees exact typography, spacing, SVGs, colors, and math/formula symbols (≥, ≤, ×, ÷, →)
 * across Microsoft PowerPoint, Google Slides, and WPS Office.
 * Also appends 1 editable Appendix Formula Table slide with the user's live simulation figures.
 */
export async function exportExactWorkshopPptx(
  getSlideElement: (index: number) => Promise<HTMLElement | null>,
  simulation: SimulationState,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in (16:9)
  pptx.author = 'Sujargo, M.Pd — Insight Digital';
  pptx.company = 'Insight Digital';
  pptx.subject = REGULATION_INFO.title;
  pptx.title = 'WORKSHOP PENYUSUNAN ARKAS 2027';

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness promise rejects
    }
  }

  const total = SLIDES_META.length;

  for (let i = 0; i < total; i++) {
    const meta = SLIDES_META[i];
    onProgress?.(i + 1, total);

    const node = await getSlideElement(i);
    if (!node) {
      throw new Error(`Slide ${i + 1} gagal dirender untuk ekspor.`);
    }

    const bgHex =
      meta.theme === 'dark' ? '#102A43' : meta.theme === 'alert' ? '#FDF6F3' : '#FBF9F5';

    const dataUrl = await toPng(node, {
      width: 1280,
      height: 720,
      pixelRatio: 1.5, // 1920x1080 Full HD crisp output
      backgroundColor: bgHex,
      cacheBust: false,
      skipAutoScale: true,
    });

    const slide = pptx.addSlide();
    slide.addImage({
      data: dataUrl,
      x: 0,
      y: 0,
      w: 13.333,
      h: 7.5,
    });
    attachGuideNotes(slide, meta);
  }

  // Bonus editable Lampiran Rumus & Tabel Anggaran slide using the user's exact live simulation
  const { totalBudget, honorMax, rows } = buildLiveSimulationSummary(simulation);
  const statusLabel = simulation.schoolStatus === 'negeri' ? 'SD Negeri' : 'SD Swasta';
  const appendixSlide = pptx.addSlide();
  appendixSlide.background = { color: COLORS.paper };
  appendixSlide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.07, fill: { color: COLORS.lapis } });
  appendixSlide.addText('LAMPIRAN · TABEL & RUMUS ANGGARAN (DAPAT DIEDIT)', {
    x: 0.6,
    y: 0.28,
    w: 9.0,
    h: 0.24,
    fontFace: FONT_BODY,
    fontSize: 9,
    bold: true,
    color: COLORS.bronze,
    charSpacing: 1.1,
  });
  appendixSlide.addText(`Rekap Simulasi & Rumus ARKAS 2027 — ${statusLabel}`, {
    x: 0.6,
    y: 0.52,
    w: 12.13,
    h: 0.48,
    fontFace: FONT_HEAD,
    fontSize: 21,
    bold: true,
    color: COLORS.ink,
  });
  appendixSlide.addText(
    `Rumus Pagu: ${simulation.students} siswa × ${formatIDR(simulation.unitCost)} = ${formatIDR(totalBudget)}   |   Rumus Komponen: Nominal = Pagu × (Persentase ÷ 100)   |   Batas Honor ${statusLabel}: ≤ ${honorMax}%`,
    {
      x: 0.6,
      y: 1.04,
      w: 12.13,
      h: 0.34,
      fontFace: FONT_BODY,
      fontSize: 10,
      bold: true,
      color: COLORS.lapis,
    }
  );
  appendixSlide.addShape('line', {
    x: 0.6,
    y: 1.44,
    w: 12.13,
    h: 0,
    line: { color: COLORS.border, width: 0.75 },
  });
  appendixSlide.addTable(rows, {
    x: 0.6,
    y: 1.68,
    w: 12.13,
    h: 4.85,
    fontFace: FONT_BODY,
    fontSize: 10,
    border: { color: COLORS.border, pt: 0.5 },
    colW: [3.2, 2.15, 1.05, 2.73, 3.0],
    valign: 'middle',
  });
  appendixSlide.addText(`Workshop Penyusunan ARKAS 2027  ·  ${REGULATION_INFO.signature}`, {
    x: 0.6,
    y: 7.04,
    w: 10.5,
    h: 0.28,
    fontFace: FONT_BODY,
    fontSize: 8.5,
    italic: true,
    color: COLORS.muted,
  });
  appendixSlide.addText('LAMPIRAN', {
    x: 11.3,
    y: 7.04,
    w: 1.43,
    h: 0.28,
    fontFace: FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: COLORS.muted,
    align: 'right',
  });
  appendixSlide.addNotes(
    `LAMPIRAN TABEL & RUMUS ANGGARAN (DAPAT DIEDIT)\nStatus: ${statusLabel}\nSiswa: ${simulation.students}\nSatuan Biaya: ${formatIDR(simulation.unitCost)}\nTotal Pagu = ${simulation.students} × ${formatIDR(simulation.unitCost)} = ${formatIDR(totalBudget)}\n\nSeluruh angka dapat disunting langsung di PowerPoint maupun disalin ke Excel/ARKAS.`
  );

  await pptx.writeFile({ fileName: 'Workshop_Penyusunan_ARKAS_2027_SD.pptx' });
}

export async function exportWorkshopPptx(
  simulation: SimulationState = getDefaultSimulation('negeri'),
  checklist: ChecklistItem[] = DEFAULT_CHECKLIST
): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 inches
  pptx.author = 'Sujargo, M.Pd — Insight Digital';
  pptx.company = 'Insight Digital';
  pptx.subject = REGULATION_INFO.title;
  pptx.title = 'WORKSHOP PENYUSUNAN ARKAS 2027';

  const total = SLIDES_META.length;

  // Slide 1: Cover
  {
    const m = SLIDES_META[0];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);

    s.addText('JENJANG SEKOLAH DASAR · TAHUN ANGGARAN 2027', {
      x: 0.75,
      y: 1.45,
      w: 7.5,
      h: 0.3,
      fontFace: FONT_BODY,
      fontSize: 10.5,
      bold: true,
      color: COLORS.goldLight,
      charSpacing: 1.5,
    });
    s.addText('WORKSHOP\nPENYUSUNAN\nARKAS 2027', {
      x: 0.75,
      y: 1.85,
      w: 7.4,
      h: 2.55,
      fontFace: FONT_HEAD,
      fontSize: 44,
      bold: true,
      color: COLORS.paper,
      lineSpacingMultiple: 1.05,
    });
    s.addText(
      'Panduan lengkap rincian komponen Dana BOS Reguler (hal. 33–38), struktur batas proporsi anggaran, serta 15 larangan penggunaan Dana BOSP Pasal 60 (hal. 23–24).',
      {
        x: 0.75,
        y: 4.55,
        w: 7.0,
        h: 0.85,
        fontFace: FONT_BODY,
        fontSize: 13,
        color: 'CBD5E1',
        lineSpacingMultiple: 1.3,
      }
    );
    s.addShape('line', {
      x: 0.75,
      y: 5.62,
      w: 6.8,
      h: 0,
      line: { color: '475569', width: 0.75 },
    });
    s.addText(`RUJUKAN UTAMA\n${REGULATION_INFO.title}\n${REGULATION_INFO.enacted}`, {
      x: 0.75,
      y: 5.8,
      w: 6.8,
      h: 0.85,
      fontFace: FONT_BODY,
      fontSize: 10.5,
      color: COLORS.paper,
    });

    // Right geometric emblem
    s.addShape('ellipse', {
      x: 8.6,
      y: 1.75,
      w: 3.7,
      h: 3.7,
      fill: { color: '0B1F33' },
      line: { color: COLORS.gold, width: 2 },
    });
    s.addShape('ellipse', {
      x: 9.05,
      y: 2.2,
      w: 2.8,
      h: 2.8,
      fill: { color: '102A43' },
      line: { color: '475569', width: 1, dashType: 'dash' },
    });
    s.addText('BOSP · SD\n2027\nPermendikdasmen 8/2025', {
      x: 9.05,
      y: 2.95,
      w: 2.8,
      h: 1.3,
      fontFace: FONT_HEAD,
      fontSize: 18,
      bold: true,
      color: COLORS.goldLight,
      align: 'center',
      valign: 'middle',
    });
    s.addText('≥10% Buku  ·  ≤20% Sarpras  ·  ≤20/40% Honor', {
      x: 8.2,
      y: 5.8,
      w: 4.5,
      h: 0.4,
      fontFace: FONT_BODY,
      fontSize: 10,
      bold: true,
      color: COLORS.goldLight,
      align: 'center',
    });
  }

  // Slide 2: Agenda
  {
    const m = SLIDES_META[1];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const items = [
      ['01', 'Payung Hukum & Konteks', 'Permendikdasmen 8/2025, 5 prinsip BOSP, Tim BOS Sekolah, & Pembelajaran Mendalam (Slide 03–04).'],
      ['02', 'Struktur, Plafon & 8 SNP', 'Batas wajib buku ≥10%, sarpras ≤20%, honor ≤20%/40%, serta pemetaan 8 SNP (Slide 05–06).'],
      ['03', 'Bedah Komponen & Larangan', 'Rincian pos sah BOS Reguler SD (a–i), pengecualian SMK (j–k), & 15 larangan Pasal 60 (Slide 07–17).'],
      ['04', 'Simulasi & Pengesahan', 'Praktik menghitung proporsi pagu ARKAS 2027 berbasis 8 SNP dan checklist (Slide 18–19).'],
    ];
    items.forEach(([num, title, desc], i) => {
      const x = 0.6 + i * 3.1;
      addCard(s, x, 1.85, 2.86, 2.85, COLORS.paperWarm, COLORS.border);
      s.addText(num, { x: x + 0.22, y: 2.05, w: 1, h: 0.5, fontFace: FONT_HEAD, fontSize: 26, bold: true, color: COLORS.lapis });
      s.addText(title, { x: x + 0.22, y: 2.68, w: 2.42, h: 0.55, fontFace: FONT_BODY, fontSize: 13.5, bold: true, color: COLORS.ink });
      s.addText(desc, { x: x + 0.22, y: 3.3, w: 2.42, h: 1.2, fontFace: FONT_BODY, fontSize: 10.5, color: COLORS.muted, lineSpacingMultiple: 1.25 });
    });

    s.addText('TIGA PILAR PEMBELAJARAN MENDALAM (DEEPER LEARNING)', {
      x: 0.6,
      y: 5.05,
      w: 12,
      h: 0.28,
      fontFace: FONT_BODY,
      fontSize: 9.5,
      bold: true,
      color: COLORS.bronze,
      charSpacing: 1,
    });
    const pillars = [
      ['1. Berkesadaran (Mindful)', 'Menyusun RKAS sadar hukum berpijak pada data Dapodik & Rapor Pendidikan.'],
      ['2. Bermakna (Meaningful)', 'Setiap anggaran terhubung langsung dengan mutu belajar & karakter murid SD.'],
      ['3. Menggembirakan (Joyful)', 'Diskusi aktif, studi kasus nyata, dan simulasi anggaran interaktif.'],
    ];
    pillars.forEach(([t, d], i) => {
      const x = 0.6 + i * 4.12;
      addCard(s, x, 5.4, 3.88, 1.15, COLORS.paper, COLORS.border);
      s.addText(t, { x: x + 0.2, y: 5.56, w: 3.5, h: 0.3, fontFace: FONT_BODY, fontSize: 12, bold: true, color: COLORS.lapis });
      s.addText(d, { x: x + 0.2, y: 5.88, w: 3.5, h: 0.55, fontFace: FONT_BODY, fontSize: 10, color: COLORS.muted });
    });
  }

  // Slide 3: Payung Hukum & Tim BOS
  {
    const m = SLIDES_META[2];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.72, 6.95, 1.25, COLORS.lapis, COLORS.lapis);
    s.addText('PEMBARUAN REGULASI · PASAL 68', { x: 0.85, y: 1.88, w: 6.4, h: 0.25, fontFace: FONT_BODY, fontSize: 9, bold: true, color: COLORS.goldLight });
    s.addText(`${REGULATION_INFO.title} (${REGULATION_INFO.gazette})`, { x: 0.85, y: 2.15, w: 6.4, h: 0.32, fontFace: FONT_BODY, fontSize: 12.5, bold: true, color: COLORS.paper });
    s.addText(`${REGULATION_INFO.replaces}. Acuan 8 SNP: ${REGULATION_INFO.snpBasis}.`, { x: 0.85, y: 2.5, w: 6.4, h: 0.38, fontFace: FONT_BODY, fontSize: 9.2, color: COLORS.goldLight });

    const principles = [
      ['a. Fleksibel', 'Sesuai kebutuhan Satuan Pendidikan berdasarkan komponen penggunaan dana.'],
      ['b. Efektif', 'Memberikan hasil, pengaruh, & daya guna mencapai tujuan pendidikan.'],
      ['c. Efisien', 'Meningkatkan kualitas belajar dengan biaya seminimal mungkin, hasil optimal.'],
      ['d. Akuntabel', 'Dapat dipertanggungjawabkan keseluruhan sesuai peraturan perundang-undangan.'],
      ['e. Transparan', 'Dikelola terbuka & mengakomodasi aspirasi pemangku kepentingan.'],
    ];
    s.addTable(
      [
        [{ text: 'Prinsip (Pasal 2)', options: { bold: true, fill: { color: COLORS.paperWarm }, color: COLORS.lapis } }, { text: 'Makna Operasional', options: { bold: true, fill: { color: COLORS.paperWarm }, color: COLORS.lapis } }],
        ...principles.map(([k, v]) => [{ text: k, options: { bold: true, color: COLORS.lapis } }, { text: v, options: { color: COLORS.ink } }]),
      ],
      { x: 0.6, y: 3.2, w: 6.95, h: 3.1, fontFace: FONT_BODY, fontSize: 10.5, border: { color: COLORS.border, pt: 0.6 }, colW: [1.85, 5.1], valign: 'middle' }
    );

    addCard(s, 7.85, 1.72, 4.88, 4.8, COLORS.paperWarm, COLORS.border);
    s.addText('Struktur Tim BOS Sekolah (Pasal 59)', { x: 8.1, y: 1.92, w: 4.38, h: 0.35, fontFace: FONT_BODY, fontSize: 13.5, bold: true, color: COLORS.lapis });
    addCard(s, 8.2, 2.45, 4.18, 0.72, COLORS.lapis, COLORS.lapis);
    s.addText('PENANGGUNG JAWAB\nKepala Sekolah', { x: 8.2, y: 2.52, w: 4.18, h: 0.58, fontFace: FONT_BODY, fontSize: 11, bold: true, color: COLORS.paper, align: 'center', valign: 'middle' });
    addCard(s, 8.2, 3.45, 4.18, 0.7, COLORS.paper, COLORS.lapis);
    s.addText('PENGELOLA KEUANGAN\nBendahara Sekolah', { x: 8.2, y: 3.52, w: 4.18, h: 0.56, fontFace: FONT_BODY, fontSize: 10.5, bold: true, color: COLORS.lapis, align: 'center', valign: 'middle' });
    ['1 Unsur\nGuru', '1 Komite\nSekolah', '1 Orang Tua /\nWali Murid'].forEach((label, i) => {
      const cx = 8.2 + i * 1.44;
      addCard(s, cx, 4.42, 1.3, 0.9, COLORS.paper, COLORS.border);
      s.addText(label, { x: cx, y: 4.5, w: 1.3, h: 0.74, fontFace: FONT_BODY, fontSize: 9.5, bold: true, color: COLORS.lapis, align: 'center', valign: 'middle' });
    });
    s.addText('Syarat Ayat (4): Unsur orang tua/wali dipilih di luar anggota Komite Sekolah, kredibel, & tidak memiliki konflik kepentingan.', {
      x: 8.15,
      y: 5.58,
      w: 4.28,
      h: 0.72,
      fontFace: FONT_BODY,
      fontSize: 9.5,
      color: COLORS.muted,
    });
  }

  // Slide 4: Profil Lulusan & Deep Learning
  {
    const m = SLIDES_META[3];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const priorities = [
      ['Pembelajaran Mendalam', 'Tercantum pada komponen (b) Buku Panduan Pendidik & (f) Pelatihan Guru.'],
      ['7 Kebiasaan Anak Indonesia Hebat', 'Didukung buku nonteks karakter & pengembangan profesi pendidik (hal. 33 & 35).'],
      ['Koding, Kecerdasan Artifisial & STEAM', 'Tercakup pada pelatihan GTK (f.3) dan ensiklopedia sains-teknologi-rekayasa.'],
    ];
    priorities.forEach(([t, d], i) => {
      const x = 0.6 + i * 4.12;
      addCard(s, x, 1.72, 3.88, 1.25, COLORS.paperWarm, COLORS.border);
      s.addText(`PRIORITAS 0${i + 1}`, { x: x + 0.2, y: 1.88, w: 3.4, h: 0.22, fontFace: FONT_BODY, fontSize: 8.5, bold: true, color: COLORS.bronze });
      s.addText(t, { x: x + 0.2, y: 2.12, w: 3.48, h: 0.34, fontFace: FONT_BODY, fontSize: 12.5, bold: true, color: COLORS.lapis });
      s.addText(d, { x: x + 0.2, y: 2.48, w: 3.48, h: 0.4, fontFace: FONT_BODY, fontSize: 9.5, color: COLORS.muted });
    });

    const dims = [
      ['01', 'Keimanan & Ketakwaan', 'Ekskul keagamaan, budi pekerti, buku karakter'],
      ['02', 'Kewargaan', 'Kebhinekaan, Pramuka/HW, anti kekerasan'],
      ['03', 'Penalaran Kritis', 'Asesmen diagnostik, literasi-numerasi, PBL'],
      ['04', 'Kreativitas', 'Media TIK, konten belajar, lomba seni/sains'],
      ['05', 'Kolaborasi', 'Komunitas belajar (Kombel) & proyek tim'],
      ['06', 'Kemandirian', 'Perpustakaan aktif, remedial & pengayaan'],
      ['07', 'Kesehatan', 'Sanitasi, air bersih, sabun, sarana UKS'],
      ['08', 'Komunikasi', 'Penguatan baca-tulis, presentasi, kamus bahasa'],
    ];
    s.addText('INTEGRASI 8 DIMENSI PROFIL LULUSAN KE POS BELANJA BOS REGULER SD', {
      x: 0.6,
      y: 3.25,
      w: 12,
      h: 0.28,
      fontFace: FONT_BODY,
      fontSize: 9.5,
      bold: true,
      color: COLORS.lapis,
      charSpacing: 1,
    });
    dims.forEach(([no, name, link], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 0.6 + col * 3.1;
      const y = 3.62 + row * 1.52;
      addCard(s, x, y, 2.86, 1.32, COLORS.paper, COLORS.border);
      s.addText(`Dimensi ${no}`, { x: x + 0.18, y: y + 0.15, w: 2.5, h: 0.22, fontFace: FONT_BODY, fontSize: 8.5, bold: true, color: COLORS.bronze });
      s.addText(name, { x: x + 0.18, y: y + 0.39, w: 2.5, h: 0.36, fontFace: FONT_BODY, fontSize: 12, bold: true, color: COLORS.lapis });
      s.addText(link, { x: x + 0.18, y: y + 0.78, w: 2.5, h: 0.42, fontFace: FONT_BODY, fontSize: 9.5, color: COLORS.muted });
    });
  }

  // Slide 5: Struktur Anggaran (with native PPTX Chart!)
  {
    const m = SLIDES_META[4];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);

    s.addChart(
      'bar',
      [
        {
          name: 'SD Negeri (%)',
          labels: ['Perpustakaan (Min)', 'Sarpras (Maks)', 'Honor (Maks)', 'Fleksibel (Sisa)'],
          values: [10, 20, 20, 50],
        },
        {
          name: 'SD Swasta (%)',
          labels: ['Perpustakaan (Min)', 'Sarpras (Maks)', 'Honor (Maks)', 'Fleksibel (Sisa)'],
          values: [10, 20, 40, 30],
        },
      ],
      {
        x: 0.6,
        y: 1.72,
        w: 6.1,
        h: 4.5,
        barDir: 'bar',
        chartColors: [COLORS.lapis, COLORS.bronze],
        showLegend: true,
        legendPos: 'b',
        showValue: true,
        valAxisMaxVal: 60,
        catAxisLabelFontSize: 10,
        valAxisLabelFontSize: 9,
      }
    );

    s.addTable(
      [
        [
          { text: 'Komponen (Pasal 38)', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper } },
          { text: 'Batas', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper, align: 'right' } },
          { text: 'Sifat', options: { bold: true, fill: { color: COLORS.lapis }, color: COLORS.paper } },
        ],
        [{ text: 'b. Pengembangan Perpustakaan' }, { text: '≥ 10%', options: { bold: true, color: COLORS.bronze, align: 'right' } }, { text: 'Wajib untuk buku' }],
        [{ text: 'h. Pemeliharaan Sarpras' }, { text: '≤ 20%', options: { bold: true, color: COLORS.lapis, align: 'right' } }, { text: 'Batas atas (ringan)' }],
        [{ text: 'l. Pembayaran Honor (Negeri)' }, { text: '≤ 20%', options: { bold: true, color: COLORS.crimson, align: 'right' } }, { text: 'Batas atas bulanan' }],
        [{ text: 'l. Pembayaran Honor (Swasta)' }, { text: '≤ 40%', options: { bold: true, color: COLORS.crimson, align: 'right' } }, { text: 'Batas atas bulanan' }],
        [{ text: 'a, c, d, e, f, g, i (Lainnya)' }, { text: 'Sisa', options: { bold: true, color: COLORS.forest, align: 'right' } }, { text: 'Sesuai kebutuhan SD' }],
      ],
      { x: 6.95, y: 1.78, w: 5.78, h: 2.95, fontFace: FONT_BODY, fontSize: 10.5, border: { color: COLORS.border, pt: 0.6 }, colW: [2.8, 0.98, 2.0], valign: 'middle' }
    );

    addCard(s, 6.95, 4.95, 5.78, 1.35, 'FEF3C7', COLORS.gold);
    s.addText('Syarat Honor (Pasal 39) & Catatan Redaksional', { x: 7.15, y: 5.08, w: 5.38, h: 0.28, fontFace: FONT_BODY, fontSize: 10.5, bold: true, color: COLORS.bronze });
    s.addText(
      'Guru: non-ASN, Dapodik, ber-NUPTK, belum tunjangan profesi. Tendik: non-ASN & SK Kepala Sekolah.\nCatatan PDF hal. 15: Pasal 38 ayat (4) memuat salah ketik menyebut "huruf j / BOP PAUD"; kontekstual merujuk huruf (l) Pembayaran Honor BOS Reguler.',
      { x: 7.15, y: 5.38, w: 5.38, h: 0.85, fontFace: FONT_BODY, fontSize: 9.2, color: COLORS.ink }
    );
  }

  // Slide 6 (New): 8 Standar Nasional Pendidikan (SNP) & Komponen BOSP
  {
    const m = SLIDES_META[5];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);

    addCard(s, 0.6, 1.66, 12.13, 0.54, COLORS.lapis, COLORS.lapis);
    s.addText(
      `8 SNP = Kriteria minimal sistem pendidikan NKRI  ·  ${REGULATION_INFO.snpBasis}`,
      {
        x: 0.85,
        y: 1.78,
        w: 11.6,
        h: 0.3,
        fontFace: FONT_BODY,
        fontSize: 10.5,
        bold: true,
        color: COLORS.goldLight,
      }
    );

    SNP_LIST.forEach((snp, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 0.6 + col * 3.1;
      const y = 2.4 + row * 2.04;
      addCard(s, x, y, 2.86, 1.84, COLORS.paperWarm, COLORS.border);
      s.addText(`SNP ${snp.number}`, {
        x: x + 0.16,
        y: y + 0.12,
        w: 2.54,
        h: 0.22,
        fontFace: FONT_BODY,
        fontSize: 8.5,
        bold: true,
        color: snp.color.replace('#', ''),
      });
      s.addText(snp.name, {
        x: x + 0.16,
        y: y + 0.35,
        w: 2.54,
        h: 0.42,
        fontFace: FONT_BODY,
        fontSize: 11,
        bold: true,
        color: COLORS.lapis,
      });
      s.addText(snp.definition, {
        x: x + 0.16,
        y: y + 0.78,
        w: 2.54,
        h: 0.5,
        fontFace: FONT_BODY,
        fontSize: 8.5,
        color: COLORS.muted,
      });
      s.addText(`BOS SD: ${snp.bosComponents}`, {
        x: x + 0.16,
        y: y + 1.32,
        w: 2.54,
        h: 0.42,
        fontFace: FONT_BODY,
        fontSize: 8.3,
        bold: true,
        color: COLORS.bronze,
      });
    });

    s.addText('Alur Perencanaan: Akar masalah Rapor Pendidikan → pilih SNP terkait → petakan ke komponen BOS Reguler (a–i, l) di ARKAS 2027.', {
      x: 0.6,
      y: 6.52,
      w: 12.13,
      h: 0.32,
      fontFace: FONT_BODY,
      fontSize: 9.8,
      bold: true,
      color: COLORS.lapis,
    });
  }

  // Slide 7: Komponen a PPDB
  {
    const m = SLIDES_META[6];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const items = [
      ['a.1', 'Formulir, Publikasi & Layanan Daring', 'Penggandaan formulir, publikasi/pengumuman PPDB, dan biaya layanan PPDB dalam jaringan.'],
      ['a.2', 'Pengenalan Lingkungan Sekolah (MPLS)', 'Biaya kegiatan pengenalan lingkungan sekolah bagi Peserta Didik baru.'],
      ['a.3', 'Peminatan / Tes Potensi Akademik', 'Penentuan peminatan (sekolah Pemda) & tes bakat skolastik/potensi akademik (swasta).'],
      ['a.4', 'Pendataan Ulang Peserta Didik Lama', 'Kegiatan pemutakhiran dan pendataan ulang bagi Peserta Didik lama.'],
      ['a.5', 'Kegiatan PPDB Relevan Lainnya', 'Kegiatan pendukung lainnya dalam rangkaian pelaksanaan penerimaan Peserta Didik baru.'],
    ];
    items.forEach(([no, title, desc], i) => {
      const col = i < 3 ? i : i - 3;
      const row = i < 3 ? 0 : 1;
      const w = i < 3 ? 3.86 : 5.91;
      const x = 0.6 + col * (w + 0.27);
      const y = 1.8 + row * 1.88;
      addCard(s, x, y, w, 1.65, COLORS.paperWarm, COLORS.border);
      s.addText(`Butir ${no}`, { x: x + 0.22, y: y + 0.18, w: 1.5, h: 0.24, fontFace: FONT_BODY, fontSize: 9.5, bold: true, color: COLORS.bronze });
      s.addText(title, { x: x + 0.22, y: y + 0.44, w: w - 0.44, h: 0.36, fontFace: FONT_BODY, fontSize: 13, bold: true, color: COLORS.lapis });
      s.addText(desc, { x: x + 0.22, y: y + 0.85, w: w - 0.44, h: 0.65, fontFace: FONT_BODY, fontSize: 10.5, color: COLORS.muted });
    });

    addCard(s, 0.6, 5.72, 12.13, 0.82, COLORS.crimsonSoft, COLORS.crimson);
    s.addText('Rambu Pasal 60 huruf (e): Biaya layanan PPDB daring diperbolehkan, tetapi DILARANG menyewa aplikasi pendataan atau aplikasi PPDB dalam jaringan.', {
      x: 0.85,
      y: 5.92,
      w: 11.6,
      h: 0.42,
      fontFace: FONT_BODY,
      fontSize: 11,
      bold: true,
      color: COLORS.crimsonDeep,
    });
  }

  // Slide 8: Komponen b Perpustakaan
  {
    const m = SLIDES_META[7];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const cols = [
      {
        tag: 'b.1 · WAJIB PRIORITAS',
        title: 'Buku Teks Utama (Cetak/Digital)',
        body: '• Sesuai kurikulum satuan pendidikan\n• Dinilai & ditetapkan di buku.kemdikbud.go.id\n• Rasio 1 buku : 1 Peserta Didik per tema/mapel\n• Memenuhi kebutuhan buku guru\n• Wajib dijadikan pegangan belajar di sekolah',
        fill: COLORS.paperWarm,
        border: COLORS.bronze,
      },
      {
        tag: 'b.2 · LITERASI & KARAKTER',
        title: 'Buku Nonteks (Sesuai Jenjang SD)',
        body: 'Mendukung baca-tulis, 7 Kebiasaan Anak Indonesia Hebat & Pembelajaran Mendalam:\n\n• Pengayaan/Ensiklopedia (7): Sains, Teknologi, Teknik, Matematika, B. Indonesia, B. Inggris, Karakter Budi Pekerti.\n• Referensi (5): Kamus Matematika, Sains, Indonesia, Inggris-Indonesia, & Buku Panduan Pendidik Pembelajaran Mendalam.',
        fill: COLORS.paper,
        border: COLORS.border,
      },
      {
        tag: 'b.3 & b.4 · PENDAMPING & LAYANAN',
        title: 'Buku Pendamping & Pengembangan',
        body: '• Buku teks pendamping cetak/digital yang dinilai & ditetapkan Kementerian (buku.kemdikbud.go.id).\n• Kegiatan pengembangan perpustakaan & peningkatan minat baca murid lainnya.\n\n[WAJIB MIN. 10% TOTAL PAGU BOS REGULER]',
        fill: COLORS.paper,
        border: COLORS.border,
      },
    ];
    cols.forEach((c, i) => {
      const x = 0.6 + i * 4.12;
      addCard(s, x, 1.8, 3.88, 4.7, c.fill, c.border);
      s.addText(c.tag, { x: x + 0.24, y: 2.02, w: 3.4, h: 0.25, fontFace: FONT_BODY, fontSize: 9, bold: true, color: COLORS.bronze });
      s.addText(c.title, { x: x + 0.24, y: 2.32, w: 3.4, h: 0.55, fontFace: FONT_BODY, fontSize: 13.5, bold: true, color: COLORS.lapis });
      s.addText(c.body, { x: x + 0.24, y: 2.98, w: 3.4, h: 3.3, fontFace: FONT_BODY, fontSize: 10.5, color: COLORS.ink, lineSpacingMultiple: 1.25 });
    });
  }

  // Slide 9: Komponen c Pembelajaran & Ekskul
  {
    const m = SLIDES_META[8];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.75, 7.1, 4.8, COLORS.paper, COLORS.border);
    s.addText('c.1 Kegiatan Pembelajaran (9 Cakupan)', { x: 0.85, y: 1.96, w: 6.6, h: 0.35, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.lapis });
    s.addText(
      [
        'a. Alat pendidikan & bahan pendukung pembelajaran',
        'b. Pembelajaran remedial, pengayaan, & persiapan ujian',
        'c. Biaya mengembangkan media pembelajaran berbasis TIK',
        'd. Penyediaan aplikasi / perangkat lunak untuk proses belajar',
        'e. Penyediaan dan/atau pengembangan konten pembelajaran',
        'f. Penguatan / pengembangan pembelajaran literasi & numerasi',
        'g. Penguatan karakter & budi pekerti (anti kekerasan & kebhinekaan)',
        'h. Pengembangan pembelajaran berbasis proyek (PBL)',
        'i. Pembiayaan kegiatan pembelajaran lain yang relevan',
      ].join('\n'),
      { x: 0.85, y: 2.45, w: 6.6, h: 3.8, fontFace: FONT_BODY, fontSize: 11.2, color: COLORS.ink, lineSpacingMultiple: 1.4 }
    );

    addCard(s, 7.98, 1.75, 4.75, 4.8, COLORS.paperWarm, COLORS.border);
    s.addText('c.2 Kegiatan Ekstrakurikuler', { x: 8.23, y: 1.96, w: 4.25, h: 0.35, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.lapis });
    s.addText(
      'c.2.a · Penyelenggaraan Ekskul SD\nKepanduan (Pramuka, Hizbul Wathan, dll.), olahraga, seni, keagamaan/kerohanian, sains, karakter & budi pekerti, pencegahan kekerasan, dan kebhinekaan.\n\nc.2.b · Lomba Dalam Negeri\nPembiayaan mengikuti kegiatan/lomba di dalam negeri.\n\nc.2.c · Operasional Lainnya\nPembiayaan lain yang relevan menunjang operasional ekstrakurikuler.',
      { x: 8.23, y: 2.45, w: 4.25, h: 3.85, fontFace: FONT_BODY, fontSize: 10.8, color: COLORS.ink, lineSpacingMultiple: 1.3 }
    );
  }

  // Slide 10: Komponen d & e
  {
    const m = SLIDES_META[9];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.8, 5.9, 4.7, COLORS.paper, COLORS.border);
    s.addText('d. Evaluasi & Asesmen Pembelajaran', { x: 0.88, y: 2.02, w: 5.34, h: 0.38, fontFace: FONT_HEAD, fontSize: 16, bold: true, color: COLORS.lapis });
    s.addText(
      [
        'd.1  Ulangan harian, UTS, UAS, dan ulangan kenaikan kelas.',
        'd.2  Dukungan partisipasi Asesmen Nasional & asesmen lain.',
        'd.3  Tes kemampuan akademik peserta didik.',
        'd.4  Refleksi pembelajaran untuk identifikasi tantangan.',
        'd.5  Pembiayaan lain relevan asesmen & evaluasi.',
      ].join('\n\n'),
      { x: 0.88, y: 2.6, w: 5.34, h: 3.6, fontFace: FONT_BODY, fontSize: 11.5, color: COLORS.ink, lineSpacingMultiple: 1.25 }
    );

    addCard(s, 6.83, 1.8, 5.9, 4.7, COLORS.paperWarm, COLORS.border);
    s.addText('e. Administrasi Kegiatan Sekolah', { x: 7.11, y: 2.02, w: 5.34, h: 0.38, fontFace: FONT_HEAD, fontSize: 16, bold: true, color: COLORS.lapis });
    s.addText(
      [
        'e.1  Operasional rutin sekolah tatap muka dan/atau PJJ (ATK, bahan habis pakai).',
        'e.2  Penyusunan perencanaan, pengawasan, evaluasi, & tata tertib sekolah.',
        'e.3  Pencetakan ijazah dan pengesahan fotokopi ijazah.',
        'e.4  Pembiayaan lain relevan administrasi kegiatan sekolah.',
      ].join('\n\n'),
      { x: 7.11, y: 2.6, w: 5.34, h: 3.6, fontFace: FONT_BODY, fontSize: 11.5, color: COLORS.ink, lineSpacingMultiple: 1.25 }
    );
  }

  // Slide 11: Komponen f Profesi GTK
  {
    const m = SLIDES_META[10];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.66, 12.13, 0.62, COLORS.lapis, COLORS.lapis);
    s.addText('Fokus Nasional: Baca-tulis  ·  STEAM  ·  7 Kebiasaan Anak Indonesia Hebat  ·  Pembelajaran Mendalam', {
      x: 0.85,
      y: 1.82,
      w: 11.6,
      h: 0.3,
      fontFace: FONT_BODY,
      fontSize: 11,
      bold: true,
      color: COLORS.goldLight,
    });
    const fItems = [
      'f.1  Pengembangan/peningkatan kompetensi pendidik & tendik.',
      'f.2  Pelatihan Pembelajaran Mendalam (Deep Learning). ★',
      'f.3  Pelatihan pembelajaran Koding & Kecerdasan Artifisial. ★',
      'f.4  Pengembangan kapasitas perencanaan pembelajaran.',
      'f.5  Inovasi konten dan metode pembelajaran.',
      'f.6  Peningkatan kompetensi pengadaan barang & jasa sekolah. ★',
      'f.7  Partisipasi komunitas belajar (Kombel) kolaborasi antar sekolah.',
      'f.8  Kegiatan lain relevan pengembangan profesi GTK.',
    ];
    fItems.forEach((txt, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 0.6 + col * 6.2;
      const y = 2.52 + row * 0.78;
      const hi = txt.includes('★');
      addCard(s, x, y, 5.93, 0.62, hi ? 'FEF3C7' : COLORS.paper, hi ? COLORS.gold : COLORS.border);
      s.addText(txt.replace(' ★', ''), { x: x + 0.2, y: y + 0.12, w: 5.5, h: 0.38, fontFace: FONT_BODY, fontSize: 11, bold: hi, color: COLORS.ink, valign: 'middle' });
    });

    addCard(s, 0.6, 5.8, 12.13, 0.76, COLORS.crimsonSoft, COLORS.crimson);
    s.addText('Rambu Pasal 60 huruf (l): Dilarang membiayai pelatihan, sosialisasi, & pendampingan Dana BOSP yang diselenggarakan pihak lain selain Dinas/Kementerian.', {
      x: 0.85,
      y: 5.98,
      w: 11.6,
      h: 0.4,
      fontFace: FONT_BODY,
      fontSize: 10.5,
      bold: true,
      color: COLORS.crimsonDeep,
    });
  }

  // Slide 12: Komponen g Daya & Jasa
  {
    const m = SLIDES_META[11];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const gs = [
      ['g.1', 'Energi Alternatif\n(Genset / Panel Surya)', 'Sewa atau beli genset/panel surya termasuk peralatan pendukung & perawatan bagi sekolah tanpa listrik atau listrik tidak stabil.'],
      ['g.2', 'Pulsa, Paket Data &\nLayanan Daring (PJJ)', 'Pembelian pulsa, paket data, dan layanan pendidikan daring berbayar bagi pendidik dan/atau Peserta Didik dalam rangka PJJ.'],
      ['g.3', 'Langganan Rutin\nUtilitas Sekolah', 'Pemasangan baru, tambah kapasitas, & pembayaran rutin listrik, air, telepon, internet, atau daya/jasa lain yang relevan.'],
    ];
    gs.forEach(([code, title, desc], i) => {
      const x = 0.6 + i * 4.12;
      addCard(s, x, 1.85, 3.88, 4.4, COLORS.paperWarm, COLORS.border);
      s.addText(code, { x: x + 0.25, y: 2.1, w: 1, h: 0.3, fontFace: FONT_BODY, fontSize: 11, bold: true, color: COLORS.bronze });
      s.addText(title, { x: x + 0.25, y: 2.52, w: 3.38, h: 0.85, fontFace: FONT_HEAD, fontSize: 17, bold: true, color: COLORS.lapis });
      s.addText(desc, { x: x + 0.25, y: 3.55, w: 3.38, h: 2.2, fontFace: FONT_BODY, fontSize: 11.5, color: COLORS.ink, lineSpacingMultiple: 1.35 });
    });
  }

  // Slide 13: Komponen h Pemeliharaan Sarpras
  {
    const m = SLIDES_META[12];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.75, 4.2, 4.75, COLORS.lapis, COLORS.lapis);
    s.addText('BATAS MAKSIMAL\n20%', { x: 0.85, y: 2.1, w: 3.7, h: 1.25, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.goldLight, align: 'center' });
    s.addText('6 Komponen Non-Struktural:\n• Penutup Atap\n• Penutup Plafon\n• Kelistrikan\n• Pintu, Jendela & Aksesoris\n• Pengecatan\n• Penutup Lantai\n\nHANYA KERUSAKAN RINGAN!', {
      x: 0.9,
      y: 3.5,
      w: 3.6,
      h: 2.7,
      fontFace: FONT_BODY,
      fontSize: 11.5,
      color: COLORS.paper,
      lineSpacingMultiple: 1.3,
    });

    s.addText(
      [
        'h.1   Perbaikan kerusakan ringan komponen non-struktural bangunan (6 elemen di kiri).',
        'h.2   Perbaikan meubelair / pembelian meja-kursi murid atau guru jika tidak berfungsi atau kurang.',
        'h.3   Perbaikan toilet sekolah, tempat cuci tangan, saluran air kotor & sanitasi.',
        'h.4   Penyediaan sumber air bersih termasuk pompa & instalasi (bila belum memiliki).',
        'h.5   Sarana kesehatan: sabun cuci tangan, disinfektan, masker, penunjang kesehatan.',
        'h.6   Pemeliharaan/perbaikan komputer, printer, laptop, proyektor, & AC.',
        'h.7   Pemeliharaan/perbaikan peralatan praktikum.',
        'h.8   Pemeliharaan taman dan fasilitas sekolah lainnya.',
        'h.9   Sarana/fasilitas/aksesibilitas bagi Peserta Didik berkebutuhan khusus (ABK).',
        'h.10 Pembiayaan lain yang relevan untuk pemeliharaan sarpras sekolah.',
      ].join('\n'),
      { x: 5.1, y: 1.75, w: 7.6, h: 4.8, fontFace: FONT_BODY, fontSize: 11, color: COLORS.ink, lineSpacingMultiple: 1.38 }
    );
  }

  // Slide 14: Komponen i Alat Multimedia
  {
    const m = SLIDES_META[13];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const devs = [
      ['i.1', 'PC / All-in-One Computer', 'Komputer desktop atau workstation all-in-one untuk proses pembelajaran.'],
      ['i.2', 'Printer / Printer + Scanner', 'Perangkat cetak dan pemindai pendukung pembelajaran & asesmen.'],
      ['i.3', 'Laptop Pembelajaran', 'Perangkat komputasi portabel untuk kegiatan belajar berbasis TIK.'],
      ['i.4', 'LCD Proyektor', 'Liquid Crystal Display proyektor untuk visualisasi kelas interaktif.'],
      ['i.5', 'Perangkat Praktik 3 Dimensi', 'Alat praktik pembelajaran 3D untuk pengalaman belajar konkret.'],
      ['i.6', 'Alat Multimedia Lainnya', 'Perangkat keras/lunak lainnya penunjang pembelajaran berbasis TIK.'],
    ];
    devs.forEach(([no, title, desc], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 0.6 + col * 4.12;
      const y = 1.85 + row * 2.15;
      addCard(s, x, y, 3.88, 1.88, COLORS.paperWarm, COLORS.border);
      s.addText(no, { x: x + 0.22, y: y + 0.2, w: 1, h: 0.28, fontFace: FONT_BODY, fontSize: 11, bold: true, color: COLORS.bronze });
      s.addText(title, { x: x + 0.22, y: y + 0.56, w: 3.44, h: 0.4, fontFace: FONT_BODY, fontSize: 13.5, bold: true, color: COLORS.lapis });
      s.addText(desc, { x: x + 0.22, y: y + 1.0, w: 3.44, h: 0.72, fontFace: FONT_BODY, fontSize: 10.5, color: COLORS.muted });
    });
    s.addText('Catatan: Pembelian perangkat baru = Komponen (i)  ·  Servis/perbaikan perangkat lama = Komponen (h.6).', {
      x: 0.6,
      y: 6.28,
      w: 12.13,
      h: 0.35,
      fontFace: FONT_BODY,
      fontSize: 10.5,
      bold: true,
      color: COLORS.lapis,
    });
  }

  // Slide 15: Pengecualian j & k
  {
    const m = SLIDES_META[14];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.8, 5.2, 4.7, COLORS.paperWarm, COLORS.forest);
    s.addText('BERLAKU UNTUK SD (a–i + l)', { x: 0.85, y: 2.02, w: 4.7, h: 0.3, fontFace: FONT_BODY, fontSize: 10, bold: true, color: COLORS.forest });
    s.addText(
      'a. Penerimaan Peserta Didik Baru\nb. Pengembangan Perpustakaan (≥10%)\nc. Pembelajaran & Ekstrakurikuler\nd. Asesmen & Evaluasi\ne. Administrasi Sekolah\nf. Pengembangan Profesi GTK\ng. Langganan Daya & Jasa\nh. Pemeliharaan Sarpras (≤20%)\ni. Alat Multimedia Pembelajaran\nl. Pembayaran Honor (Pasal 38–39)',
      { x: 0.85, y: 2.48, w: 4.7, h: 3.8, fontFace: FONT_BODY, fontSize: 11.5, color: COLORS.ink, lineSpacingMultiple: 1.4 }
    );

    addCard(s, 6.1, 1.8, 6.63, 2.0, COLORS.crimsonSoft, COLORS.crimson);
    s.addText('DIKECUALIKAN UNTUK SD · KHUSUS SMK & SMALB (Hal. 37)', { x: 6.38, y: 1.98, w: 6.08, h: 0.25, fontFace: FONT_BODY, fontSize: 9, bold: true, color: COLORS.crimson });
    s.addText('j. Peningkatan Kompetensi Keahlian', { x: 6.38, y: 2.28, w: 6.08, h: 0.36, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.crimsonDeep });
    s.addText('Uji kompetensi keahlian, sertifikasi kejuruan, uji bahasa asing internasional, PKL, magang industri, teaching factory, LSP-P1, & kerja sama industri.', { x: 6.38, y: 2.7, w: 6.08, h: 0.9, fontFace: FONT_BODY, fontSize: 10.8, color: COLORS.ink });

    addCard(s, 6.1, 4.02, 6.63, 1.65, COLORS.crimsonSoft, COLORS.crimson);
    s.addText('DIKECUALIKAN UNTUK SD · KHUSUS SMK & SMALB (Hal. 38)', { x: 6.38, y: 4.2, w: 6.08, h: 0.25, fontFace: FONT_BODY, fontSize: 9, bold: true, color: COLORS.crimson });
    s.addText('k. Mendukung Keterserapan Lulusan', { x: 6.38, y: 4.5, w: 6.08, h: 0.36, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.crimsonDeep });
    s.addText('Bursa kerja khusus (BKK) termasuk perjalanan dinas kerja sama industri & pemantauan kebekerjaan lulusan (tracer study).', { x: 6.38, y: 4.92, w: 6.08, h: 0.6, fontFace: FONT_BODY, fontSize: 10.8, color: COLORS.ink });

    addCard(s, 6.1, 5.88, 6.63, 0.62, COLORS.lapis, COLORS.lapis);
    s.addText('Pastikan ARKAS SD hanya dipetakan pada komponen huruf a–i dan l.', { x: 6.38, y: 6.02, w: 6.08, h: 0.34, fontFace: FONT_BODY, fontSize: 11, bold: true, color: COLORS.goldLight });
  }

  // Slide 16: Pasal 60 a–h
  {
    const m = SLIDES_META[15];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    PASAL_60_ITEMS.slice(0, 8).forEach((item, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 0.6 + col * 6.2;
      const y = 1.75 + row * 1.25;
      addCard(s, x, y, 5.93, 1.08, COLORS.paper, COLORS.crimson);
      s.addShape('roundRect', { x: x + 0.18, y: y + 0.24, w: 0.48, h: 0.48, rectRadius: 0.05, fill: { color: COLORS.crimson } });
      s.addText(item.letter, { x: x + 0.18, y: y + 0.24, w: 0.48, h: 0.48, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.paper, align: 'center', valign: 'middle' });
      s.addText(item.short, { x: x + 0.8, y: y + 0.14, w: 4.95, h: 0.28, fontFace: FONT_BODY, fontSize: 11.5, bold: true, color: COLORS.crimsonDeep });
      s.addText(item.text, { x: x + 0.8, y: y + 0.44, w: 4.95, h: 0.54, fontFace: FONT_BODY, fontSize: 9.5, color: COLORS.ink });
    });
  }

  // Slide 17: Pasal 60 i–o & Sanksi
  {
    const m = SLIDES_META[16];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    PASAL_60_ITEMS.slice(8).forEach((item, i) => {
      const y = 1.72 + i * 0.72;
      addCard(s, 0.6, y, 8.0, 0.62, COLORS.paper, COLORS.crimson);
      s.addShape('roundRect', { x: 0.74, y: y + 0.11, w: 0.4, h: 0.4, rectRadius: 0.04, fill: { color: COLORS.crimsonDeep } });
      s.addText(item.letter, { x: 0.74, y: y + 0.11, w: 0.4, h: 0.4, fontFace: FONT_BODY, fontSize: 12, bold: true, color: COLORS.paper, align: 'center', valign: 'middle' });
      s.addText(`${item.short} — ${item.text}`, { x: 1.28, y: y + 0.08, w: 7.15, h: 0.46, fontFace: FONT_BODY, fontSize: 9.3, color: COLORS.ink, valign: 'middle' });
    });

    addCard(s, 8.9, 1.72, 3.83, 4.94, COLORS.crimsonDeep, COLORS.crimsonDeep);
    s.addText('PASAL 60 AYAT (2)', { x: 9.18, y: 2.02, w: 3.27, h: 0.28, fontFace: FONT_BODY, fontSize: 10, bold: true, color: COLORS.goldLight });
    s.addText('Sanksi Pelanggaran', { x: 9.18, y: 2.38, w: 3.27, h: 0.5, fontFace: FONT_HEAD, fontSize: 20, bold: true, color: COLORS.paper });
    s.addText(
      '“Kepala Satuan Pendidikan yang melanggar ketentuan larangan sebagaimana dimaksud pada ayat (1) dikenai sanksi sesuai dengan ketentuan peraturan perundang-undangan.”',
      { x: 9.18, y: 3.1, w: 3.27, h: 2.2, fontFace: FONT_BODY, fontSize: 12, italic: true, color: COLORS.paper, lineSpacingMultiple: 1.35 }
    );
    s.addText('Halaman 24 · Permendikdasmen No. 8 Tahun 2025', { x: 9.18, y: 5.95, w: 3.27, h: 0.4, fontFace: FONT_BODY, fontSize: 9.5, color: 'FCA5A5' });
  }

  // Slide 18: Contoh Simulasi Struktur Anggaran (menggunakan input & rumus live pengguna)
  {
    const m = SLIDES_META[17];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    const { totalBudget, honorMax, rows } = buildLiveSimulationSummary(simulation);
    const statusLabel = simulation.schoolStatus === 'negeri' ? 'SD Negeri' : 'SD Swasta';

    s.addText(
      `Simulasi Live: ${statusLabel} · ${simulation.students} Siswa × ${formatIDR(simulation.unitCost)} = ${formatIDR(totalBudget)} (Batas Honor ≤ ${honorMax}%)`,
      {
        x: 0.6,
        y: 1.62,
        w: 12.13,
        h: 0.3,
        fontFace: FONT_BODY,
        fontSize: 10.5,
        bold: true,
        color: COLORS.lapis,
      }
    );
    s.addTable(rows, {
      x: 0.6,
      y: 2.02,
      w: 7.75,
      h: 4.55,
      fontFace: FONT_BODY,
      fontSize: 8.6,
      border: { color: COLORS.border, pt: 0.5 },
      colW: [1.95, 1.3, 0.68, 1.72, 2.1],
      valign: 'middle',
    });

    const bPct = simulation.allocations['b'] ?? 0;
    const cPct = simulation.allocations['c'] ?? 0;
    const lPct = simulation.allocations['l'] ?? 0;
    const hPct = simulation.allocations['h'] ?? 0;
    const otherPct = Math.max(
      0,
      Object.entries(simulation.allocations)
        .filter(([k]) => !['b', 'c', 'l', 'h'].includes(k))
        .reduce((acc, [, v]) => acc + v, 0)
    );

    s.addChart(
      'doughnut',
      [
        {
          name: 'Proporsi',
          labels: ['Perpustakaan', 'Pembelajaran', 'Honor', 'Sarpras', 'Lainnya'],
          values: [bPct, cPct, lPct, hPct, otherPct],
        },
      ],
      {
        x: 8.55,
        y: 2.02,
        w: 4.18,
        h: 4.25,
        chartColors: [COLORS.bronze, COLORS.forest, COLORS.crimson, COLORS.lapis, '64748B'],
        showLegend: true,
        legendPos: 'b',
        showPercent: true,
      }
    );
    s.addText('Rumus: Nominal = Pagu × (Persentase ÷ 100)', {
      x: 8.55,
      y: 6.32,
      w: 4.18,
      h: 0.28,
      fontFace: FONT_BODY,
      fontSize: 8.5,
      italic: true,
      color: COLORS.muted,
      align: 'center',
    });
  }

  // Slide 19: Checklist & Penutup
  {
    const m = SLIDES_META[18];
    const s = pptx.addSlide();
    decorateSlide(s, m, total);
    addCard(s, 0.6, 1.75, 7.1, 4.85, COLORS.paper, COLORS.paper);
    s.addText('Checklist Pra-Pengesahan ARKAS 2027', { x: 0.85, y: 1.98, w: 6.6, h: 0.35, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.lapis });
    s.addText(
      checklist.map((c) => `${c.checked ? '☑' : '☐'}  ${c.label}`).join('\n'),
      { x: 0.85, y: 2.48, w: 6.6, h: 3.9, fontFace: FONT_BODY, fontSize: 10.6, color: COLORS.ink, lineSpacingMultiple: 1.38 }
    );

    addCard(s, 8.0, 1.75, 4.73, 2.55, '1B3B5A', '334155');
    s.addText('SIKLUS PENGELOLAAN (LAMPIRAN II)', { x: 8.25, y: 1.95, w: 4.23, h: 0.28, fontFace: FONT_BODY, fontSize: 9.5, bold: true, color: COLORS.goldLight });
    s.addText(
      '1. Perencanaan & Penganggaran\n    Berbasis Rapor Pendidikan & rapat warga sekolah.\n2. Penatausahaan\n    Bukti lengkap & dokumentasi PBJ.\n3. Pelaporan & Audit\n    Verifikasi, validasi, & siap diaudit.',
      { x: 8.25, y: 2.3, w: 4.23, h: 1.85, fontFace: FONT_BODY, fontSize: 10.5, color: COLORS.paper, lineSpacingMultiple: 1.25 }
    );

    addCard(s, 8.0, 4.5, 4.73, 2.1, '1B3B5A', '334155');
    s.addText('TENGGAT PELAPORAN (PASAL 50 & 53)', { x: 8.25, y: 4.7, w: 4.23, h: 0.28, fontFace: FONT_BODY, fontSize: 9.5, bold: true, color: COLORS.goldLight });
    s.addText('31 Juli — Realisasi Tahap I (min. 50%)\n31 Januari — Realisasi Tahunan (Thn+1)\n\nSanksi keterlambatan: pengurangan penyaluran tahap berikutnya sebesar 2%, 3%, hingga 4%.', {
      x: 8.25,
      y: 5.05,
      w: 4.23,
      h: 1.4,
      fontFace: FONT_BODY,
      fontSize: 10.5,
      color: COLORS.paper,
      lineSpacingMultiple: 1.3,
    });
  }

  await pptx.writeFile({ fileName: 'Workshop_Penyusunan_ARKAS_2027_SD.pptx' });
}
