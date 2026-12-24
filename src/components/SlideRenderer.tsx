import React from 'react';
import { SLIDES_META } from '../data/slidesData';
import {
  Slide01Cover,
  Slide02Agenda,
  Slide03PayungHukum,
  Slide04ProfilLulusan,
  Slide05StrukturAnggaran,
  Slide06SNP,
  Slide06PPDB,
  Slide07Perpustakaan,
  Slide08PembelajaranEkskul,
  Slide09AsesmenAdministrasi,
} from './SlidesPartOne';
import {
  ChecklistItem,
  Slide10ProfesiGTK,
  Slide11DayaJasa,
  Slide12Sarpras,
  Slide13Multimedia,
  Slide14PengecualianJK,
  Slide15Pasal60A,
  Slide16Pasal60B,
  Slide17Simulasi,
  Slide18ChecklistPenutup,
} from './SlidesPartTwo';

import { SimulationState } from './BudgetSimulator';

interface SlideRendererProps {
  index: number;
  checklist: ChecklistItem[];
  onToggleCheck: (id: string) => void;
  onResetChecklist: () => void;
  simulation: SimulationState;
  onChangeSimulation: (next: SimulationState) => void;
  onJumpTo?: (index: number) => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  index,
  checklist,
  onToggleCheck,
  onResetChecklist,
  simulation,
  onChangeSimulation,
  onJumpTo,
}) => {
  const meta = SLIDES_META[index] ?? SLIDES_META[0];
  const totalSlides = SLIDES_META.length;

  switch (meta.id) {
    case 'cover':
      return <Slide01Cover meta={meta} totalSlides={totalSlides} />;
    case 'agenda':
      return <Slide02Agenda meta={meta} totalSlides={totalSlides} onJumpTo={onJumpTo} />;
    case 'payung-hukum':
      return <Slide03PayungHukum meta={meta} totalSlides={totalSlides} />;
    case 'arah-kebijakan':
      return <Slide04ProfilLulusan meta={meta} totalSlides={totalSlides} />;
    case 'struktur-anggaran':
      return <Slide05StrukturAnggaran meta={meta} totalSlides={totalSlides} />;
    case 'pemetaan-snp':
      return <Slide06SNP meta={meta} totalSlides={totalSlides} />;
    case 'komponen-a':
      return <Slide06PPDB meta={meta} totalSlides={totalSlides} />;
    case 'komponen-b':
      return <Slide07Perpustakaan meta={meta} totalSlides={totalSlides} />;
    case 'komponen-c':
      return <Slide08PembelajaranEkskul meta={meta} totalSlides={totalSlides} />;
    case 'komponen-de':
      return <Slide09AsesmenAdministrasi meta={meta} totalSlides={totalSlides} />;
    case 'komponen-f':
      return <Slide10ProfesiGTK meta={meta} totalSlides={totalSlides} />;
    case 'komponen-g':
      return <Slide11DayaJasa meta={meta} totalSlides={totalSlides} />;
    case 'komponen-h':
      return <Slide12Sarpras meta={meta} totalSlides={totalSlides} />;
    case 'komponen-i':
      return <Slide13Multimedia meta={meta} totalSlides={totalSlides} />;
    case 'pengecualian-jk':
      return <Slide14PengecualianJK meta={meta} totalSlides={totalSlides} />;
    case 'pasal-60-a':
      return <Slide15Pasal60A meta={meta} totalSlides={totalSlides} />;
    case 'pasal-60-b':
      return <Slide16Pasal60B meta={meta} totalSlides={totalSlides} />;
    case 'simulasi-anggaran':
      return (
        <Slide17Simulasi
          meta={meta}
          totalSlides={totalSlides}
          simulation={simulation}
          onChangeSimulation={onChangeSimulation}
        />
      );
    case 'checklist-penutup':
    default:
      return (
        <Slide18ChecklistPenutup
          meta={meta}
          totalSlides={totalSlides}
          checklist={checklist}
          onToggleCheck={onToggleCheck}
          onResetChecklist={onResetChecklist}
        />
      );
  }
};
