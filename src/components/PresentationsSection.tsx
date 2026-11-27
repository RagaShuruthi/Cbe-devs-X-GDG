import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PresentationDeck } from '../data/presentations';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  MonitorPlay,
} from 'lucide-react';

import { PageHeader } from './PageHeader';

interface PresentationsSectionProps {
  decks: PresentationDeck[];
  onBackHome: () => void;
}

export const PresentationsSection: React.FC<PresentationsSectionProps> = ({
  decks,
  onBackHome,
}) => {
  const [activeDeckIdx, setActiveDeckIdx] = useState(0);
  const [viewerMode, setViewerMode] = useState<'slides' | 'pdf'>('pdf');
  const [slideIdx, setSlideIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLDivElement | null>(null);

  const activeDeck = decks[activeDeckIdx] || decks[0];
  const slides = activeDeck?.slides || [];
  const currentSlide = slides[slideIdx] || slides[0];

  const selectDeck = (index: number) => {
    setActiveDeckIdx(index);
    setSlideIdx(0);
  };

  const handleToggleFullscreen = async () => {
    if (!viewerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await viewerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  const goPrevDeck = () => {
    const prev = (activeDeckIdx - 1 + decks.length) % decks.length;
    selectDeck(prev);
  };

  const goNextDeck = () => {
    const next = (activeDeckIdx + 1) % decks.length;
    selectDeck(next);
  };

  return (
    <section id="presentations" className="min-h-screen bg-[#f7f5ff] border-b border-[#1e1b4b]">
      <PageHeader
        eyebrow="01 // SESSION PRESENTATION & PDF"
        title="PPT &"
        accentWord="Presentations"
        description="Explore presentations, slides, and knowledge-sharing materials from our community. View the exact 21-slide PDF inline or download the PPTX and PDF files."
        breadcrumbLabel="PPT"
        onBackHome={onBackHome}
      />

      <div className="section-wrap py-14 md:py-20">

        {/* Deck Selector Cards (shown when multiple decks exist or as featured card) */}
        <div
          className={`gsap-stagger grid gap-5 mb-10 ${
            decks.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {decks.map((deck, index) => {
            const active = index === activeDeckIdx;
            return (
              <motion.div
                key={deck.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                onClick={() => selectDeck(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectDeck(index);
                  }
                }}
                className={`gsap-stagger-item cursor-pointer border-[1.5px] border-[#1e1b4b] flex flex-col md:flex-row justify-between transition-all ${
                  active
                    ? 'bg-[#ffffff] text-[#14112e] shadow-[6px_6px_0_#5b21b6]'
                    : 'bg-[#ede9fe] text-[#14112e] hover:bg-[#ffffff] hover:shadow-[4px_4px_0_#1e1b4b]'
                }`}
              >
                {/* PPT Thumbnail */}
                <div
                  className={`p-5 border-b md:border-b-0 ${
                    decks.length === 1 ? 'md:w-80 md:border-r' : ''
                  } border-[#1e1b4b] shrink-0`}
                  style={{
                    background:
                      'linear-gradient(135deg, #1e1b4b 0%, #5b21b6 65%, #a78bfa 100%)',
                  }}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] mb-3 text-[#ddd6fe]">
                    <span>
                      DECK {deck.number} {deck.isCustom ? '· UPLOADED' : ''}
                    </span>
                    <span>{deck.slideCount} SLIDES</span>
                  </div>
                  <div className="aspect-[16/9] border border-[#ffffff]/40 p-4 flex flex-col justify-between bg-[#14112e]/70 text-[#ffffff]">
                    <div className="font-mono-tech text-[9px] tracking-[0.12em] uppercase text-[#fde68a]">
                      {deck.topic}
                    </div>
                    <div className="font-display text-2xl font-black uppercase leading-none">
                      {deck.title}
                    </div>
                    <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#ddd6fe]">
                      <span>PPTX + PDF</span>
                      <span>ACTIVE DECK →</span>
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="eyebrow mb-1">{deck.topic}</div>
                    <h3 className="font-display text-3xl font-black uppercase tracking-tight mb-2 text-[#14112e]">
                      {deck.title}
                    </h3>
                    <p className="font-mono-tech text-xs md:text-[13px] leading-relaxed mb-4 text-[#3f3a6b]">
                      {deck.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {deck.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[10px] px-2.5 py-1 border border-[#1e1b4b] text-[#5b21b6] bg-[#f5f3ff] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Embedded Presentation Viewer */}
        {activeDeck && (
          <div
            ref={viewerRef}
            className={`border-2 border-[#1e1b4b] bg-[#ffffff] shadow-[5px_5px_0_#5b21b6] md:shadow-[8px_8px_0_#5b21b6] ${
              isFullscreen ? 'p-4 md:p-6 overflow-y-auto' : ''
            }`}
          >
            {/* Viewer Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:px-6 border-b border-[#1e1b4b] bg-[#f5f3ff]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="stamp shrink-0">DECK {activeDeck.number}</span>
                <div className="min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-black uppercase leading-tight text-[#14112e] truncate">
                    {activeDeck.title}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#5b21b6] mt-0.5 truncate">
                    {activeDeck.topic}
                  </div>
                </div>
              </div>

              {/* Mode Switch + Actions */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewerMode('slides')}
                  className={`px-3 py-2 font-mono-tech text-[11px] sm:text-xs font-bold uppercase border border-[#1e1b4b] inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    viewerMode === 'slides'
                      ? 'bg-[#5b21b6] text-[#ffffff]'
                      : 'bg-[#ffffff] text-[#14112e]'
                  }`}
                >
                  <MonitorPlay className="w-3.5 h-3.5" /> Slides ({slides.length})
                </button>
                {activeDeck.pdfUrl && (
                  <button
                    type="button"
                    onClick={() => setViewerMode('pdf')}
                    className={`px-3 py-2 font-mono-tech text-[11px] sm:text-xs font-bold uppercase border border-[#1e1b4b] inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      viewerMode === 'pdf'
                        ? 'bg-[#5b21b6] text-[#ffffff]'
                        : 'bg-[#ffffff] text-[#14112e]'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" /> PDF Viewer
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="hidden sm:inline-flex px-3 py-2 font-mono-tech text-xs font-bold uppercase border border-[#1e1b4b] bg-[#ffffff] text-[#14112e] hover:bg-[#ede9fe] items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" /> Exit
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
                    </>
                  )}
                </button>

                {activeDeck.pdfUrl && (
                  <a
                    href={activeDeck.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:hidden col-span-2 px-3 py-2 font-mono-tech text-[11px] font-bold uppercase border border-[#1e1b4b] bg-[#ffffff] text-[#14112e] inline-flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open Full PDF
                  </a>
                )}

                {activeDeck.pptxUrl && (
                  <a
                    href={activeDeck.pptxUrl}
                    download={`${activeDeck.id}.pptx`}
                    className="px-3 py-2 font-mono-tech text-[11px] sm:text-xs font-bold uppercase border border-[#1e1b4b] bg-[#5b21b6] text-[#ffffff] hover:bg-[#4c1d95] inline-flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> PPTX
                  </a>
                )}

                {activeDeck.pdfUrl && (
                  <a
                    href={activeDeck.pdfUrl}
                    download={`${activeDeck.id}.pdf`}
                    className="px-3 py-2 font-mono-tech text-[11px] sm:text-xs font-bold uppercase border border-[#1e1b4b] bg-[#ffffff] text-[#14112e] hover:bg-[#ede9fe] inline-flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF
                  </a>
                )}
              </div>
            </div>

            {/* Viewer Viewport */}
            <div className="p-3 sm:p-5 md:p-8 bg-[#ede9fe]/50">
              {viewerMode === 'pdf' && activeDeck.pdfUrl ? (
                <div className="w-full h-[320px] sm:h-[460px] md:h-[640px] border-[1.5px] border-[#1e1b4b] bg-[#ffffff]">
                  <iframe
                    src={activeDeck.pdfUrl}
                    title={`${activeDeck.title} PDF Presentation`}
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="border-[1.5px] border-[#1e1b4b] bg-[#14112e]">
                  <motion.div
                    key={`${activeDeck.id}-${slideIdx}`}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col"
                  >
                    <div className="relative w-full aspect-[16/9] bg-[#14112e] overflow-hidden">
                      <img
                        src={`/presentations/slides/slide-${String(slideIdx + 1).padStart(2, '0')}.png`}
                        alt={
                          currentSlide
                            ? `Slide ${slideIdx + 1}: ${currentSlide.heading}`
                            : `Slide ${slideIdx + 1}`
                        }
                        className="w-full h-full object-contain block"
                      />
                    </div>

                    <div className="p-4 sm:px-6 border-t border-[#312e81] bg-[#ffffff] flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono-tech text-[11px] font-bold text-[#5b21b6]">
                        SLIDE {String(slideIdx + 1).padStart(2, '0')} /{' '}
                        {String(activeDeck.slideCount).padStart(2, '0')} — {activeDeck.title}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={slideIdx === 0}
                          onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
                          className="px-3.5 py-2 border border-[#1e1b4b] bg-[#ffffff] text-[#14112e] font-mono-tech text-xs font-bold uppercase cursor-pointer disabled:opacity-40"
                        >
                          Prev Slide
                        </button>
                        <button
                          type="button"
                          disabled={slideIdx >= activeDeck.slideCount - 1}
                          onClick={() =>
                            setSlideIdx((s) => Math.min(activeDeck.slideCount - 1, s + 1))
                          }
                          className="px-3.5 py-2 border border-[#1e1b4b] bg-[#5b21b6] text-[#ffffff] font-mono-tech text-xs font-bold uppercase cursor-pointer disabled:opacity-40"
                        >
                          Next Slide
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {/* Quick Slide Jump Strip */}
              {viewerMode === 'slides' && slides.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={`${s.heading}-${idx}`}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`px-2.5 py-1 font-mono-tech text-[11px] font-bold border border-[#1e1b4b] cursor-pointer transition-colors ${
                        idx === slideIdx
                          ? 'bg-[#5b21b6] text-[#ffffff]'
                          : 'bg-[#ffffff] text-[#14112e] hover:bg-[#ddd6fe]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Previous & Next Presentation Navigation */}
            <div className="px-5 md:px-8 py-4 border-t border-[#1e1b4b] bg-[#f5f3ff] flex items-center justify-between text-[#14112e]">
              <button
                type="button"
                onClick={goPrevDeck}
                disabled={decks.length <= 1}
                className="font-mono-tech text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:text-[#5b21b6] cursor-pointer disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Presentation
              </button>
              <span className="font-mono-tech text-xs text-[#5b21b6] font-bold">
                {activeDeckIdx + 1} of {decks.length}
              </span>
              <button
                type="button"
                onClick={goNextDeck}
                disabled={decks.length <= 1}
                className="font-mono-tech text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:text-[#5b21b6] cursor-pointer disabled:opacity-40"
              >
                Next Presentation
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
