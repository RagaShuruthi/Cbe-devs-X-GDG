import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { HubRoute } from './HubCardsSection';

interface NavbarProps {
  currentRoute: HubRoute;
  onNavigate: (route: HubRoute, hashAnchor?: string) => void;
}

const NAV_ITEMS: { label: string; route: HubRoute; anchor?: string }[] = [
  { label: 'Home', route: 'home', anchor: 'top' },
  { label: 'About', route: 'home', anchor: 'about' },
  { label: 'PPT', route: 'ppt' },
  { label: 'Resources', route: 'resources' },
  { label: 'Tasks', route: 'tasks' },
  { label: 'Projects', route: 'projects' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleClick = (route: HubRoute, anchor?: string) => {
    setMobileOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <header className="site-nav fixed top-0 left-0 right-0 z-30 bg-[#f7f5ff]/90 backdrop-blur-md border-b border-[#1e1b4b]">
      <div className="section-wrap h-20 md:h-24 flex items-center justify-between gap-4">
        {/* Permanent Navigation Logo */}
        <motion.a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleClick('home', 'top');
          }}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group flex items-center gap-3.5 shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
          aria-label="CBE DEVS × GDG Home"
        >
          <div className="w-11 h-11 md:w-[52px] md:h-[52px] border-[1.5px] border-[#1e1b4b] bg-[#ffffff] overflow-hidden shrink-0 transition-all duration-200 group-hover:-rotate-3 group-hover:scale-105 group-hover:shadow-[3px_3px_0_#5b21b6]">
            <img
              src="/cbe-devs-logo.png"
              alt="CBE DEVS pixel dinosaur logo"
              className="w-full h-full object-cover object-top block transition-[filter] duration-200 group-hover:contrast-125"
            />
          </div>
          <div className="leading-none">
            <div className="font-display font-bold text-lg md:text-xl tracking-wide uppercase text-[#14112e]">
              CBE DEVS <span className="text-[#5b21b6]">× GDG</span>
            </div>
            <span className="block font-mono-tech text-[10px] md:text-[11px] tracking-[0.1em] uppercase text-[#5b21b6] mt-1">
              community hub
            </span>
          </div>
        </motion.a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-7 font-mono-tech text-xs font-semibold uppercase tracking-[0.06em]"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.anchor === 'about'
                ? false
                : currentRoute === item.route;
            return (
              <a
                key={item.label}
                href={`#/${item.route === 'home' ? '' : item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.route, item.anchor);
                }}
                className={`relative py-1 transition-colors hover:text-[#5b21b6] ${
                  isActive ? 'text-[#5b21b6]' : 'text-[#3f3a6b]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#5b21b6] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://forms.gle/pPXyXaZBRDRKAYoGA"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-xs font-semibold uppercase tracking-[0.06em] px-3.5 py-2.5 border-[1.5px] border-[#1e1b4b] bg-[#ffffff] text-[#14112e] hover:bg-[#fef3c7] inline-flex items-center gap-1.5 transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#5b21b6]" />
            Feedback
          </a>

          <button
            type="button"
            onClick={() => handleClick('ppt')}
            className="font-mono-tech text-xs font-bold uppercase tracking-[0.06em] px-4 py-2.5 bg-[#5b21b6] text-[#ffffff] border-[1.5px] border-[#1e1b4b] inline-flex items-center gap-1.5 transition-all hover:bg-[#4c1d95] hover:-translate-y-0.5 cursor-pointer"
          >
            Open PPT
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden border-[1.5px] border-[#1e1b4b] p-2.5 bg-[#ffffff] text-[#14112e] cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1e1b4b] bg-[#f7f5ff] px-6 py-5">
          <nav
            className="flex flex-col gap-3 font-mono-tech text-sm font-semibold uppercase tracking-[0.06em]"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={`#/${item.route === 'home' ? '' : item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.route, item.anchor);
                }}
                className="py-2 border-b border-[#ddd6fe] text-[#14112e] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#5b21b6]" />
              </a>
            ))}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://forms.gle/pPXyXaZBRDRKAYoGA"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="button-light py-3 px-4 text-xs flex-1"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#5b21b6]" />
                Feedback
              </a>
              <button
                type="button"
                onClick={() => handleClick('ppt')}
                className="button-dark py-3 px-4 text-xs flex-1"
              >
                Open PPT
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
