import React from 'react';
import { REGULATION_INFO, SlideMeta } from '../data/slidesData';

interface SlideFrameProps {
  meta: SlideMeta;
  totalSlides: number;
  children: React.ReactNode;
  hideHeader?: boolean;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  meta,
  totalSlides,
  children,
  hideHeader = false,
}) => {
  const isDark = meta.theme === 'dark';
  const isAlert = meta.theme === 'alert';

  const bgClass = isDark
    ? 'bg-[#102A43] text-[#FBF9F5]'
    : isAlert
    ? 'bg-[#FDF6F3] text-[#1C1917]'
    : 'bg-[#FBF9F5] text-[#1C1917]';

  const dividerClass = isDark
    ? 'border-[#FBF9F5]/15'
    : isAlert
    ? 'border-[#9A3412]/20'
    : 'border-[#1C1917]/12';

  const kickerClass = isDark
    ? 'text-[#FCD34D]'
    : isAlert
    ? 'text-[#9A3412]'
    : 'text-[#92400E]';

  const subTextClass = isDark ? 'text-[#FBF9F5]/75' : 'text-[#57534E]';

  return (
    <div
      className={`slide-canvas relative w-full h-full flex flex-col justify-between overflow-hidden select-none ${bgClass}`}
    >
      {/* Top thin architectural rule */}
      <div
        className={`h-[3px] w-full shrink-0 ${
          isDark ? 'bg-[#D97706]' : isAlert ? 'bg-[#9A3412]' : 'bg-[#102A43]'
        }`}
        aria-hidden="true"
      />

      {/* Slide Content Area */}
      <div className="flex-1 flex flex-col min-h-0 px-[4.2%] pt-[2.8%] pb-[1.8%]">
        {!hideHeader && (
          <header className={`pb-3 mb-3.5 border-b ${dividerClass} shrink-0`}>
            <div className="flex items-center justify-between gap-4 text-[11px] font-mono tracking-wider uppercase mb-1">
              <div className="flex items-center gap-2">
                <span className={kickerClass}>
                  {String(meta.number).padStart(2, '0')} · {meta.section}
                </span>
              </div>
              <span className={`${subTextClass} font-sans normal-case tracking-normal text-[11px] truncate`}>
                {meta.visualGuide.sumberDokumen}
              </span>
            </div>
            <h2
              className="font-display font-bold leading-[1.15] tracking-tight"
              style={{ fontSize: 'clamp(1.25rem, 2.3vw, 2rem)' }}
            >
              {meta.title}
            </h2>
            {meta.subtitle && (
              <p className={`mt-1 text-[12.5px] leading-snug max-w-[78ch] ${subTextClass}`}>
                {meta.subtitle}
              </p>
            )}
          </header>
        )}

        <div className="flex-1 min-h-0 flex flex-col">{children}</div>
      </div>

      {/* Institutional Slide Footer */}
      <footer
        className={`px-[4.2%] py-2 border-t ${dividerClass} flex items-center justify-between gap-4 text-[10px] shrink-0 ${
          isDark ? 'text-[#FBF9F5]/65' : 'text-[#57534E]'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <span className="font-semibold tracking-tight whitespace-nowrap">
            Workshop Penyusunan ARKAS 2027
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate italic">{REGULATION_INFO.signature}</span>
        </div>
        <div className="font-mono tabular-nums font-semibold whitespace-nowrap shrink-0">
          {String(meta.number).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </div>
      </footer>
    </div>
  );
};
