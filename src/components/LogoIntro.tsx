import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LogoIntroProps {
  forceShow?: boolean;
  onComplete: () => void;
}

export const LogoIntro: React.FC<LogoIntroProps> = ({ forceShow = false, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion && !forceShow) {
      setVisible(false);
      onComplete();
      return;
    }

    const duration = prefersReducedMotion ? 450 : 1900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 420);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [forceShow, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="logo-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1e1b4b] text-[#ffffff] px-6"
          role="dialog"
          aria-label="CBE DEVS × GDG Loading Sequence"
        >
          {/* Cosmic twilight sky gradient matching PPT Slide 1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #1e1b4b 0%, #4c3fd6 58%, #c4b5fd 100%)',
              opacity: 0.45,
            }}
          />
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            {/* Mask Reveal around actual CBE DEVS logo */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.92, opacity: 0.2 }
              }
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative border-2 border-[#ffffff] bg-[#ffffff] p-3 shadow-[6px_6px_0_#5b21b6]"
            >
              <img
                src="/cbe-devs-logo.png"
                alt="CBE DEVS pixel dinosaur logo"
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover object-top block"
              />
              <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-[#f59e0b]" />
              <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-[#f59e0b]" />
            </motion.div>

            {/* CBE DEVS x GDG Identity Reveal */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7"
            >
              <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#ddd6fe] mb-2">
                GDG PRE-DEVFEST × CBE DEVS
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none text-[#ffffff]">
                CBE DEVS <span className="text-[#fde68a]">×</span> GDG
              </h2>
              <p className="font-mono-tech text-xs text-[#e9d5ff] tracking-[0.14em] uppercase mt-2">
                AI Agents: From Architecture to Deployment
              </p>
            </motion.div>

            {/* Minimal Loading Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.35 }}
              className="mt-8 w-56"
            >
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#ddd6fe] mb-1.5">
                <span>LOADING_MISSION</span>
                <span>{String(progress).padStart(3, '0')}%</span>
              </div>
              <div className="h-[4px] w-full bg-[#312e81] overflow-hidden border border-[#a78bfa]">
                <div
                  className="h-full bg-[#fde68a] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#ddd6fe] hover:text-[#ffffff] underline underline-offset-4 cursor-pointer"
            >
              Skip intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
