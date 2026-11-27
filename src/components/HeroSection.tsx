import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Presentation } from 'lucide-react';
import { HubRoute } from './HubCardsSection';

interface HeroSectionProps {
  onNavigate: (route: HubRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();

  const words = ['CBE DEVS', '× GDG', 'COMMUNITY', 'HUB.'];

  return (
    <section
      id="top"
      className="relative w-full min-h-[82vh] flex flex-col justify-center pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#1e1b4b] overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #1e1b4b 0%, #3b2d9f 42%, #7c6cf0 78%, #ebe6ff 100%)',
      }}
    >
      {/* Subtle Cosmic Grid & Starlight */}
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
        {/* Top Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 md:mb-12">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#fde68a]">
            <span className="w-2 h-2 bg-[#fde68a] inline-block animate-pulse" aria-hidden="true" />
            <span>GDG PRE-DEVFEST × CBE DEVS · COIMBATORE</span>
          </div>
          <div className="font-mono-tech text-[11px] text-[#e9d5ff] tracking-[0.08em]">
            LEARN · BUILD · SHARE · GROW TOGETHER
          </div>
        </div>

        {/* Main Full-Width Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="font-display font-black uppercase tracking-[-0.025em] leading-[0.86] text-[clamp(44px,9vw,118px)] text-[#ffffff] m-0">
              {words.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden mr-3 md:mr-4 align-top">
                  <motion.span
                    className={idx >= 2 ? 'text-[#fde68a] inline-block' : 'inline-block'}
                    initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.08 * idx,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.55 }}
              className="font-mono-tech text-sm sm:text-base md:text-lg text-[#f5f3ff] leading-relaxed max-w-2xl mt-7"
            >
              “A community to learn, build, share, and grow together.” Explore our AI Agents
              session decks, 47 curated engineering resources, hands-on tasks, and collaborative
              community projects.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.55 }}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.06em] px-6 py-4 bg-[#fde68a] text-[#14112e] border-[1.5px] border-[#14112e] inline-flex items-center gap-2.5 shadow-[4px_4px_0_#14112e] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
              >
                Explore Our Community
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('ppt')}
                className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.06em] px-6 py-4 bg-[#ffffff]/95 text-[#14112e] border-[1.5px] border-[#14112e] inline-flex items-center gap-2.5 shadow-[4px_4px_0_#14112e] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <Presentation className="w-4 h-4 text-[#5b21b6]" />
                View Session PPT
              </button>
            </motion.div>
          </div>

          {/* Right Cosmic Community Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.28, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[400px] border-2 border-[#14112e] bg-[#ffffff] p-6 md:p-7 shadow-[8px_8px_0_#14112e]">
              <div className="flex items-center justify-between border-b border-[#ddd6fe] pb-3 mb-5">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#5b21b6]">
                  CBE_DEVS × GDG
                </span>
                <span className="font-mono-tech text-[11px] text-[#3f3a6b]">EST. 2023</span>
              </div>

              <div
                className="flex justify-center py-5 border border-[#1e1b4b]"
                style={{
                  background:
                    'linear-gradient(180deg, #1e1b4b 0%, #5b21b6 65%, #c4b5fd 100%)',
                }}
              >
                <div className="bg-[#ffffff] p-3 border-[1.5px] border-[#1e1b4b]">
                  <img
                    src="/cbe-devs-logo.png"
                    alt="CBE DEVS pixel dinosaur logo"
                    className="w-40 h-40 md:w-48 md:h-48 object-contain"
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 font-mono-tech text-xs text-[#3f3a6b]">
                <div>
                  <strong className="block text-[#14112e] uppercase tracking-wider">
                    COIMBATORE // 11° 00′ N
                  </strong>
                  <span>Developers, Designers &amp; Makers</span>
                </div>
                <span className="stamp">HUB v2.0</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-12 md:mt-16 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#14112e] font-bold">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#5b21b6]" />
          <span>scroll to explore our community &amp; hub</span>
        </div>
      </div>
    </section>
  );
};
