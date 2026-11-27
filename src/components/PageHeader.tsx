import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative w-full pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#1e1b4b] overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #1e1b4b 0%, #3b2d9f 42%, #7c6cf0 78%, #ebe6ff 100%)',
      }}
    >
      {/* Subtle Cosmic Grid matching Homepage Hero */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { backgroundPosition: ['0px 0px', '42px 42px'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="section-wrap relative z-10">
        {/* Top Kicker & Breadcrumb matching Homepage Hero */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 md:mb-10">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#fde68a]">
            <span className="w-2 h-2 bg-[#fde68a] inline-block animate-pulse" aria-hidden="true" />
            <span>GDG PRE-DEVFEST × CBE DEVS · COIMBATORE</span>
          </div>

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
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#fde68a] mb-3">
              {eyebrow}
            </div>
            <h1 className="font-display font-black uppercase tracking-[-0.025em] leading-[0.86] text-[clamp(44px,8.5vw,108px)] text-[#ffffff] m-0">
              {title}{' '}
              {accentWord && <span className="text-[#fde68a]">{accentWord}</span>}
            </h1>
            <p className="font-mono-tech text-sm sm:text-base md:text-lg text-[#14112e] font-medium max-w-2xl leading-relaxed mt-6 bg-[#ffffff]/80 backdrop-blur-sm border border-[#1e1b4b] px-4 py-3">
              {description}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </div>
  );
};
