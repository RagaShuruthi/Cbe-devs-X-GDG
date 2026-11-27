import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumbLabel: string;
  onBackHome: () => void;
  rightSlot?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumbLabel,
  onBackHome,
  rightSlot,
}) => {
  return (
    <div
      className="w-full pt-28 pb-14 md:pt-36 md:pb-20 border-b border-[#1e1b4b]"
      style={{
        background:
          'linear-gradient(180deg, #1e1b4b 0%, #3b2d9f 55%, #6d5dfc 100%)',
      }}
    >
      <div className="section-wrap">
        {/* Breadcrumb & Back to Home */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#e9d5ff]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-[#fde68a] hover:underline font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span>{breadcrumbLabel}</span>
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#ddd6fe]">
            CBE DEVS × GDG COMMUNITY HUB
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#fde68a] mb-3">
              {eyebrow}
            </div>
            <h1 className="font-display font-black uppercase text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[0.88] text-[#ffffff]">
              {title}{' '}
              {accentWord && <span className="text-[#fde68a]">{accentWord}</span>}
            </h1>
            <p className="font-mono-tech text-sm md:text-base text-[#ede9fe] max-w-2xl leading-relaxed mt-5">
              {description}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </div>
  );
};
