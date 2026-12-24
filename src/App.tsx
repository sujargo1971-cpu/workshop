import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Grid,
  LayoutTemplate,
  Loader2,
  Maximize2,
  Minimize2,
  Printer,
  X,
} from 'lucide-react';
import { DEFAULT_CHECKLIST, REGULATION_INFO, SLIDES_META } from './data/slidesData';
import { SlideRenderer } from './components/SlideRenderer';
import { ChecklistItem } from './components/SlidesPartTwo';
import { SimulationState, getDefaultSimulation } from './components/BudgetSimulator';

const CHECKLIST_STORAGE_KEY = 'arkas-2027-sd-checklist-v2';
const SIMULATION_STORAGE_KEY = 'arkas-2027-sd-simulation-v1';

type ExportMode = 'exact' | 'editable';

const waitForPaint = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.setTimeout(resolve, 40);
      });
    });
  });

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [exportMode, setExportMode] = useState<ExportMode>('exact');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<string | null>(null);
  const [exportNote, setExportNote] = useState<string | null>(null);
  const [captureIndex, setCaptureIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const captureNodeRef = useRef<HTMLDivElement | null>(null);

  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChecklistItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default checklist
    }
    return DEFAULT_CHECKLIST;
  });

  const [simulation, setSimulation] = useState<SimulationState>(() => {
    try {
      const saved = window.localStorage.getItem(SIMULATION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SimulationState;
        if (parsed && typeof parsed.students === 'number' && parsed.allocations) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default simulation
    }
    return getDefaultSimulation('negeri');
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
    } catch {
      // Ignore storage quota errors
    }
  }, [checklist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SIMULATION_STORAGE_KEY, JSON.stringify(simulation));
    } catch {
      // Ignore storage quota errors
    }
  }, [simulation]);

  const totalSlides = SLIDES_META.length;
  const activeSlide = SLIDES_META[currentIndex] ?? SLIDES_META[0];

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const jumpTo = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
      setCurrentIndex(clamped);
      setShowOverview(false);
    },
    [totalSlides]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentIndex(totalSlides - 1);
      } else if (e.key === 'Escape') {
        setShowOverview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, totalSlides]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const target = stageRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside some sandboxed iframes
    }
  };

  const handleExportPptx = async () => {
    setIsExporting(true);
    setExportNote(null);
    setExportProgress(null);
    try {
      const { exportExactWorkshopPptx, exportWorkshopPptx } = await import('./utils/exportPptx');
      if (exportMode === 'exact') {
        await exportExactWorkshopPptx(
          async (idx) => {
            setCaptureIndex(idx);
            await waitForPaint();
            return captureNodeRef.current;
          },
          simulation,
          (cur, tot) => setExportProgress(`${cur} / ${tot}`)
        );
        setExportNote(
          'PPTX Identik (19 slide visual persis + 1 lampiran tabel & rumus live) berhasil diunduh.'
        );
      } else {
        await exportWorkshopPptx(simulation, checklist);
        setExportNote('PPTX Editable (teks, grafik, & rumus simulasi live) berhasil diunduh.');
      }
      setTimeout(() => setExportNote(null), 5000);
    } catch {
      try {
        const { exportWorkshopPptx } = await import('./utils/exportPptx');
        await exportWorkshopPptx(simulation, checklist);
        setExportNote(
          'Mode visual identik terkendala di peramban ini; file PPTX Editable dengan rumus live berhasil diunduh.'
        );
      } catch {
        setExportNote('Gagal membuat PPTX. Silakan gunakan tombol Cetak PDF.');
      }
    } finally {
      setCaptureIndex(null);
      setExportProgress(null);
      setIsExporting(false);
    }
  };

  const handleToggleCheck = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleResetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
  };

  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <>
      <div className="no-print min-h-screen flex flex-col bg-[#EAE5DC] text-[#1C1917]">
        {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
        <header className="bg-[#FBF9F5] border-b border-[#1C1917]/12 px-6 py-3.5 flex items-center justify-between gap-8 shrink-0">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className="font-display text-lg font-bold tracking-tight text-[#102A43] whitespace-nowrap shrink-0 cursor-pointer"
          >
            ARKAS 2027
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#57534E]">
            <button
              type="button"
              onClick={() => jumpTo(0)}
              className={`hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentIndex <= 3 ? 'text-[#102A43] underline underline-offset-4 decoration-[#92400E]' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => jumpTo(4)}
              className={`hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentIndex >= 4 && currentIndex <= 5
                  ? 'text-[#102A43] underline underline-offset-4 decoration-[#92400E]'
                  : ''
              }`}
            >
              Struktur
            </button>
            <button
              type="button"
              onClick={() => jumpTo(6)}
              className={`hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentIndex >= 6 && currentIndex <= 14
                  ? 'text-[#102A43] underline underline-offset-4 decoration-[#92400E]'
                  : ''
              }`}
            >
              Komponen
            </button>
            <button
              type="button"
              onClick={() => jumpTo(15)}
              className={`hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentIndex >= 15 && currentIndex <= 16
                  ? 'text-[#9A3412] underline underline-offset-4 decoration-[#9A3412]'
                  : ''
              }`}
            >
              Pasal 60
            </button>
            <button
              type="button"
              onClick={() => jumpTo(17)}
              className={`hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentIndex >= 17 ? 'text-[#102A43] underline underline-offset-4 decoration-[#92400E]' : ''
              }`}
            >
              Simulasi
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportPptx}
              disabled={isExporting}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#102A43] hover:bg-[#1E3A8A] disabled:opacity-70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isExporting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>
                {isExporting
                  ? exportProgress
                    ? `Menyiapkan ${exportProgress}`
                    : 'Menyiapkan...'
                  : 'Unduh PPTX'}
              </span>
            </button>
          </div>
        </header>

        {/* Export feedback notice */}
        {exportNote && (
          <div className="bg-[#102A43] text-[#FBF9F5] text-xs px-6 py-2 text-center">
            {exportNote}
          </div>
        )}

        {/* Main Workspace Stage */}
        <main className="flex-1 flex flex-col xl:flex-row gap-5 p-4 md:p-6 max-w-[1680px] w-full mx-auto min-h-0">
          {/* Left / Primary: 16:9 Slide Viewport + Controls Toolbar */}
          <section className="flex-1 flex flex-col gap-3 min-w-0 justify-center">
            <div
              ref={stageRef}
              className={`w-full rounded-lg overflow-hidden shadow-[0_14px_40px_rgba(16,42,67,0.16)] border border-[#1C1917]/12 bg-[#102A43] ${
                isFullscreen ? 'flex items-center justify-center p-4 bg-[#0B1F33]' : ''
              }`}
            >
              <div
                key={activeSlide.id}
                className={`slide-enter w-full ${isFullscreen ? 'max-w-[1600px]' : ''}`}
              >
                <SlideRenderer
                  index={currentIndex}
                  checklist={checklist}
                  onToggleCheck={handleToggleCheck}
                  onResetChecklist={handleResetChecklist}
                  simulation={simulation}
                  onChangeSimulation={setSimulation}
                  onJumpTo={jumpTo}
                />
              </div>
            </div>

            {/* Thin progress rail */}
            <div className="w-full h-1 bg-[#1C1917]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#102A43] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Slide Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FBF9F5] border border-[#1C1917]/12 rounded-md px-3.5 py-2">
              {/* Prev / Counter / Next */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIndex === 0}
                  aria-label="Slide sebelumnya"
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-[#1C1917]/15 text-[#102A43] hover:bg-[#F4EFE6] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Sebelumnya</span>
                </button>

                <span className="px-2 font-mono tabular-nums text-xs font-semibold text-[#102A43] whitespace-nowrap">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentIndex === totalSlides - 1}
                  aria-label="Slide berikutnya"
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-[#1C1917]/15 text-[#102A43] hover:bg-[#F4EFE6] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Workspace Tools */}
              <div className="flex items-center gap-2 flex-wrap">
                {/* Format PPTX Selector */}
                <div
                  className="flex items-center gap-0.5 p-0.5 bg-[#EAE5DC] rounded border border-[#1C1917]/10"
                  role="group"
                  aria-label="Mode format ekspor PPTX"
                >
                  <button
                    type="button"
                    onClick={() => setExportMode('exact')}
                    title="Format halaman, font, grafik, dan rumus dikunci 100% persis seperti tampilan web + lampiran tabel rumus"
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                      exportMode === 'exact'
                        ? 'bg-[#102A43] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    PPTX Identik
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportMode('editable')}
                    title="Teks, tabel, dan grafik native PowerPoint yang dapat disunting bebas"
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                      exportMode === 'editable'
                        ? 'bg-[#102A43] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Editable
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOverview(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#1C1917]/15 text-[#1C1917] hover:bg-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Semua Slide</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowGuide((prev) => !prev)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                    showGuide
                      ? 'bg-[#102A43] text-[#FBF9F5] border-[#102A43]'
                      : 'border-[#1C1917]/15 text-[#1C1917] hover:bg-[#F4EFE6]'
                  }`}
                >
                  <LayoutTemplate className="w-3.5 h-3.5" />
                  <span>Panduan Visual</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#1C1917]/15 text-[#1C1917] hover:bg-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak PDF</span>
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  title="Mode Presentasi Layar Penuh"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border border-[#1C1917]/15 text-[#1C1917] hover:bg-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">Presentasi</span>
                </button>
              </div>
            </div>
          </section>

          {/* Right Panel: Panduan Visual & Catatan Fasilitator per Slide */}
          {showGuide && (
            <aside className="xl:w-[340px] shrink-0 bg-[#FBF9F5] border border-[#1C1917]/12 rounded-lg p-5 flex flex-col justify-between gap-4 self-stretch">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#1C1917]/12">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#92400E] font-semibold">
                      Panduan Visual · Slide {String(activeSlide.number).padStart(2, '0')}
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-[#102A43] leading-snug mt-0.5">
                      {activeSlide.shortTitle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGuide(false)}
                    aria-label="Tutup panel panduan visual"
                    className="p-1 rounded text-[#57534E] hover:bg-[#F4EFE6] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <GuideBlock label="Tujuan Slide" content={activeSlide.visualGuide.tujuan} />
                <GuideBlock label="Tata Letak & Komposisi" content={activeSlide.visualGuide.tataLetak} />
                <GuideBlock label="Arahan Visual & Warna" content={activeSlide.visualGuide.arahanVisual} />
                <GuideBlock label="Elemen Kunci" content={activeSlide.visualGuide.elemenKunci} />

                <div className="bg-[#F4EFE6] border border-[#1C1917]/10 rounded-md p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#102A43] font-bold mb-1">
                    Catatan Fasilitator (Deeper Learning)
                  </div>
                  <p className="text-[12px] text-[#1C1917] leading-relaxed">
                    {activeSlide.visualGuide.catatanFasilitator}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1C1917]/12 space-y-1 text-[11px] text-[#57534E]">
                <div>
                  <strong className="text-[#102A43]">Sumber:</strong>{' '}
                  {activeSlide.visualGuide.sumberDokumen}
                </div>
                <div className="text-[10px]">
                  Gunakan tombol panah ← / → untuk berpindah slide. Seluruh panduan visual juga disertakan di Speaker Notes saat mengunduh PPTX.
                </div>
              </div>
            </aside>
          )}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="px-6 py-3 border-t border-[#1C1917]/10 text-center text-[11px] text-[#57534E]">
          <span>{REGULATION_INFO.title} · {REGULATION_INFO.replaces}</span>
          <span className="mx-2" aria-hidden="true">|</span>
          <span className="italic">{REGULATION_INFO.signature}</span>
        </footer>

        {/* Slide Overview Grid Modal */}
        {showOverview && (
          <div
            className="fixed inset-0 z-50 bg-[#0B1F33]/80 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
            onClick={() => setShowOverview(false)}
          >
            <div
              className="bg-[#FBF9F5] border border-[#1C1917]/15 rounded-lg max-w-5xl w-full max-h-[86vh] flex flex-col overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#1C1917]/12">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#102A43]">
                    Semua Slide ({totalSlides})
                  </h2>
                  <p className="text-xs text-[#57534E]">
                    Pilih salah satu slide untuk berpindah langsung.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  className="p-2 rounded hover:bg-[#F4EFE6] text-[#1C1917] cursor-pointer"
                  aria-label="Tutup daftar slide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 overflow-y-auto deck-scroll grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {SLIDES_META.map((s, idx) => {
                  const isActive = idx === currentIndex;
                  const isAlert = s.theme === 'alert';
                  const isDark = s.theme === 'dark';
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpTo(idx)}
                      className={`text-left rounded-md p-3 border transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                        isActive
                          ? 'ring-2 ring-[#92400E] border-[#92400E]'
                          : 'border-[#1C1917]/15 hover:border-[#102A43]'
                      } ${
                        isDark
                          ? 'bg-[#102A43] text-[#FBF9F5]'
                          : isAlert
                          ? 'bg-[#FDF2EE] text-[#1C1917]'
                          : 'bg-[#F4EFE6] text-[#1C1917]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className={isDark ? 'text-[#FCD34D]' : isAlert ? 'text-[#9A3412]' : 'text-[#92400E]'}>
                          {String(s.number).padStart(2, '0')}
                        </span>
                        <span className={isDark ? 'text-[#FBF9F5]/70' : 'text-[#57534E]'}>
                          {s.section}
                        </span>
                      </div>
                      <div className="text-[12.5px] font-bold leading-snug mt-2">
                        {s.shortTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Offscreen 1280x720 fixed 16:9 stage for pixel-identical PPTX capture */}
      {captureIndex !== null && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-10000px',
            top: 0,
            width: '1280px',
            height: '720px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: -1,
          }}
        >
          <div ref={captureNodeRef} style={{ width: '1280px', height: '720px' }}>
            <SlideRenderer
              index={captureIndex}
              checklist={checklist}
              onToggleCheck={handleToggleCheck}
              onResetChecklist={handleResetChecklist}
              simulation={simulation}
              onChangeSimulation={setSimulation}
            />
          </div>
        </div>
      )}

      {/* Dedicated Print / PDF Deck (hidden on screen, shown only during print) */}
      <div className="print-deck-only hidden">
        {SLIDES_META.map((s, idx) => (
          <div key={`print-${s.id}`} className="print-slide-page">
            <SlideRenderer
              index={idx}
              checklist={checklist}
              onToggleCheck={handleToggleCheck}
              onResetChecklist={handleResetChecklist}
              simulation={simulation}
              onChangeSimulation={setSimulation}
            />
          </div>
        ))}
      </div>
    </>
  );
}

const GuideBlock: React.FC<{ label: string; content: string }> = ({ label, content }) => (
  <div>
    <div className="text-[10px] font-mono uppercase tracking-wider text-[#57534E] font-semibold mb-0.5">
      {label}
    </div>
    <p className="text-[12px] text-[#1C1917] leading-relaxed">{content}</p>
  </div>
);
