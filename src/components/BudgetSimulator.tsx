import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { BUDGET_COMPONENTS_SD } from '../data/slidesData';
import { BudgetDonutSvg } from './SlideVisuals';

export type SchoolStatus = 'negeri' | 'swasta';

export interface SimulationState {
  schoolStatus: SchoolStatus;
  students: number;
  unitCost: number;
  allocations: Record<string, number>;
}

export const getDefaultAllocations = (status: SchoolStatus): Record<string, number> => {
  const result: Record<string, number> = {};
  BUDGET_COMPONENTS_SD.forEach((c) => {
    result[c.code] = status === 'negeri' ? c.defaultPctNegeri : c.defaultPctSwasta;
  });
  return result;
};

export const getDefaultSimulation = (status: SchoolStatus = 'negeri'): SimulationState => ({
  schoolStatus: status,
  students: 180,
  unitCost: 940000,
  allocations: getDefaultAllocations(status),
});

export const formatIDR = (val: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(val));

interface BudgetSimulatorProps {
  simulation: SimulationState;
  onChangeSimulation: (next: SimulationState) => void;
}

export const BudgetSimulator: React.FC<BudgetSimulatorProps> = ({
  simulation,
  onChangeSimulation,
}) => {
  const { schoolStatus, students, unitCost, allocations } = simulation;

  const totalBudget = Math.max(0, students) * Math.max(0, unitCost);
  const totalPct = useMemo(
    () => Object.values(allocations).reduce((acc, v) => acc + v, 0),
    [allocations]
  );

  const honorMax = schoolStatus === 'negeri' ? 20 : 40;
  const bukuPct = allocations['b'] ?? 0;
  const sarprasPct = allocations['h'] ?? 0;
  const honorPct = allocations['l'] ?? 0;

  const isBukuOk = bukuPct >= 10;
  const isSarprasOk = sarprasPct <= 20;
  const isHonorOk = honorPct <= honorMax;
  const isTotalOk = totalPct === 100;

  const handleStatusChange = (next: SchoolStatus) => {
    onChangeSimulation({
      ...simulation,
      schoolStatus: next,
      allocations: getDefaultAllocations(next),
    });
  };

  const handleSlider = (code: string, value: number) => {
    onChangeSimulation({
      ...simulation,
      allocations: { ...allocations, [code]: value },
    });
  };

  const applyPreset = (jmlSiswa: number) => {
    onChangeSimulation({ ...simulation, students: jmlSiswa });
  };

  const donutSegments = BUDGET_COMPONENTS_SD.map((c) => ({
    label: c.shortLabel,
    pct: allocations[c.code] ?? 0,
    color: c.color,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full min-h-0">
      {/* Left: Inputs & Allocation Sliders */}
      <div className="lg:col-span-7 flex flex-col gap-2.5 min-h-0">
        {/* Top control bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-[#F4EFE6] p-2.5 rounded-md border border-[#1C1917]/10">
          <div className="sm:col-span-4 flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-[#57534E]">Status SD</span>
            <div className="flex items-center gap-1 bg-[#EAE5DC] p-0.5 rounded">
              <button
                type="button"
                onClick={() => handleStatusChange('negeri')}
                className={`flex-1 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  schoolStatus === 'negeri'
                    ? 'bg-[#102A43] text-[#FBF9F5]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Negeri (≤20%)
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange('swasta')}
                className={`flex-1 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  schoolStatus === 'swasta'
                    ? 'bg-[#102A43] text-[#FBF9F5]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Swasta (≤40%)
              </button>
            </div>
          </div>

          <div className="sm:col-span-3 flex flex-col gap-1">
            <label htmlFor="sim-students" className="text-[10px] font-semibold text-[#57534E]">
              Siswa (Dapodik)
            </label>
            <input
              id="sim-students"
              type="number"
              min={1}
              max={2000}
              value={students}
              onChange={(e) =>
                onChangeSimulation({ ...simulation, students: Number(e.target.value) || 0 })
              }
              className="w-full px-2 py-1 text-xs font-mono tabular-nums bg-[#FBF9F5] border border-[#1C1917]/20 rounded focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>

          <div className="sm:col-span-5 flex flex-col gap-1">
            <label htmlFor="sim-unit-cost" className="text-[10px] font-semibold text-[#57534E]">
              Satuan Biaya / Siswa (Rp)
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="sim-unit-cost"
                type="number"
                step={10000}
                min={100000}
                value={unitCost}
                onChange={(e) =>
                  onChangeSimulation({ ...simulation, unitCost: Number(e.target.value) || 0 })
                }
                className="w-full px-2 py-1 text-xs font-mono tabular-nums bg-[#FBF9F5] border border-[#1C1917]/20 rounded focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
              <button
                type="button"
                onClick={() =>
                  onChangeSimulation({
                    ...simulation,
                    allocations: getDefaultAllocations(schoolStatus),
                  })
                }
                title="Reset proporsi ideal"
                className="p-1.5 bg-[#FBF9F5] border border-[#1C1917]/20 rounded text-[#102A43] hover:bg-[#EAE5DC] transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Presets & Explicit Formula Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#57534E]">
          <div className="flex items-center gap-1.5">
            <span>Contoh:</span>
            {[60, 120, 180, 320].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => applyPreset(n)}
                className={`px-2 py-0.5 rounded border text-[10px] font-mono tabular-nums cursor-pointer transition-colors ${
                  students === n
                    ? 'bg-[#102A43] text-[#FBF9F5] border-[#102A43]'
                    : 'bg-[#FBF9F5] border-[#1C1917]/20 hover:bg-[#F4EFE6]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <span className="font-mono tabular-nums font-semibold text-[#102A43]">
            Pagu = {students} × {formatIDR(unitCost)} = {formatIDR(totalBudget)}
          </span>
        </div>

        {/* Component sliders table */}
        <div className="flex-1 overflow-y-auto deck-scroll pr-1 space-y-1">
          {BUDGET_COMPONENTS_SD.map((comp) => {
            const pct = allocations[comp.code] ?? 0;
            const rupiah = (totalBudget * pct) / 100;
            const isWarn =
              (comp.code === 'b' && pct < 10) ||
              (comp.code === 'h' && pct > 20) ||
              (comp.code === 'l' && pct > honorMax);

            return (
              <div
                key={comp.code}
                className={`grid grid-cols-12 items-center gap-2 px-2 py-1 rounded border ${
                  isWarn ? 'bg-[#FEF2F2] border-[#9A3412]/40' : 'bg-[#FBF9F5] border-[#1C1917]/10'
                }`}
              >
                <div className="col-span-5 flex items-center gap-1.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0"
                    style={{ backgroundColor: comp.color }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex flex-col">
                    <span className="text-[11px] font-semibold text-[#1C1917] truncate leading-tight">
                      {comp.code}. {comp.shortLabel}
                    </span>
                    <span className="text-[9px] font-mono text-[#57534E] truncate leading-tight">
                      {comp.snp}
                    </span>
                  </div>
                </div>
                <div className="col-span-4 flex items-center gap-1.5">
                  <input
                    type="range"
                    min={0}
                    max={comp.code === 'l' ? 50 : 40}
                    value={pct}
                    aria-label={`Persentase ${comp.label}`}
                    onChange={(e) => handleSlider(comp.code, Number(e.target.value))}
                    className="w-full accent-[#102A43] h-1.5 cursor-pointer"
                  />
                  <span
                    className={`text-[11px] font-mono tabular-nums w-8 text-right font-semibold ${
                      isWarn ? 'text-[#9A3412]' : 'text-[#102A43]'
                    }`}
                  >
                    {pct}%
                  </span>
                </div>
                <div className="col-span-3 text-right text-[10.5px] font-mono tabular-nums text-[#57534E] whitespace-nowrap">
                  {formatIDR(rupiah)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Donut visual & Pasal 38 Compliance Validation */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4EFE6] p-3.5 rounded-md border border-[#1C1917]/10 min-h-0">
        <div className="flex flex-col items-center">
          <BudgetDonutSvg
            segments={donutSegments}
            centerTitle="Total Alokasi"
            centerValue={`${totalPct}%`}
            size={168}
          />
          <div className="mt-1.5 px-2.5 py-1 rounded bg-[#FBF9F5] border border-[#1C1917]/10 text-[9.5px] font-mono text-[#102A43] text-center">
            Rumus: Nominal = Pagu × (Persentase ÷ 100)
          </div>
          <p className="mt-1 text-[9.5px] text-[#57534E] text-center">
            Data tersimpan otomatis &amp; ikut diekspor persis ke file PPTX.
          </p>
        </div>

        {/* Compliance checks */}
        <div className="space-y-1.5 pt-2 border-t border-[#1C1917]/10">
          <ComplianceRow ok={isTotalOk} label="Total Proporsi = 100%" detail={`${totalPct}%`} />
          <ComplianceRow
            ok={isBukuOk}
            label="Buku / Perpustakaan (≥ 10%)"
            detail={`${bukuPct}% · ${isBukuOk ? 'Memenuhi' : 'Kurang dari wajib'}`}
          />
          <ComplianceRow
            ok={isSarprasOk}
            label="Pemeliharaan Sarpras (≤ 20%)"
            detail={`${sarprasPct}% · ${isSarprasOk ? 'Aman' : 'Melebihi batas'}`}
          />
          <ComplianceRow
            ok={isHonorOk}
            label={`Pembayaran Honor (≤ ${honorMax}%)`}
            detail={`${honorPct}% · ${isHonorOk ? 'Aman' : 'Melebihi batas'}`}
          />
        </div>
      </div>
    </div>
  );
};

const ComplianceRow: React.FC<{ ok: boolean; label: string; detail: string }> = ({
  ok,
  label,
  detail,
}) => (
  <div className="flex items-center justify-between gap-2 text-[11px]">
    <div className="flex items-center gap-1.5 min-w-0">
      {ok ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-[#14532D] shrink-0" />
      ) : (
        <AlertTriangle className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
      )}
      <span className={`font-medium truncate ${ok ? 'text-[#1C1917]' : 'text-[#7F1D1D]'}`}>
        {label}
      </span>
    </div>
    <span
      className={`font-mono tabular-nums text-[10.5px] font-semibold whitespace-nowrap ${
        ok ? 'text-[#14532D]' : 'text-[#9A3412]'
      }`}
    >
      {detail}
    </span>
  </div>
);
