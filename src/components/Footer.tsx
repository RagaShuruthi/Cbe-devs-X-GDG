import React from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14112e] text-[#ffffff] pt-16 pb-10 border-t-2 border-[#1e1b4b]">
      <div className="section-wrap">
        {/* COME MAKE NOISE. Layout matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 border-b border-[#312e81]">
          {/* Left Column: Giant Stacked Typography */}
          <div className="lg:col-span-6">
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#c4b5fd] mb-5">
              07 / YOUR MOVE
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.82] text-[clamp(64px,11vw,144px)] m-0 select-none">
              <span className="block text-[#ffffff]">COME</span>
              <span className="block text-[#a78bfa]">MAKE</span>
              <span className="block text-[#ffffff]">NOISE.</span>
            </h2>
          </div>

          {/* Right Column: Copy + 3 Action Rows + Stamp */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:pt-8">
            <p className="font-mono-tech text-sm md:text-base text-[#ede9fe] leading-relaxed max-w-lg mb-8">
              No application. No membership tier. Just bring your curiosity and a willingness to say
              hello. The group is waiting.
            </p>

            <div className="border-t border-[#312e81]">
              <a
                href="https://chat.whatsapp.com/B6x1szUT0hd4yhPhDDqfVI?s=qt&p=a&ilr=4"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-[#312e81] font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#fde68a] transition-colors"
              >
                <span>JOIN THE WHATSAPP GROUP</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://github.com/CBE-DEVS"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-[#312e81] font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#fde68a] transition-colors"
              >
                <span>BROWSE OUR GITHUB</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/cbe-devs/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-[#312e81] font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#fde68a] transition-colors"
              >
                <span>FIND US ON LINKEDIN</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/cbedevs.ai?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-[#312e81] font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#fde68a] transition-colors"
              >
                <span>FOLLOW US ON INSTAGRAM</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://cbedevs.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-[#312e81] font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#fde68a] transition-colors"
              >
                <span>VISIT OUR WEBSITE</span>
                <Globe className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </a>
            </div>

            <div className="mt-6 flex justify-end">
              <span className="font-mono-tech text-xs tracking-[0.14em] text-[#a78bfa] uppercase">
                CBE / 641001 / IN
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 pr-16 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[#c4b5fd]">
          <span>CBE DEVS × GDG — developers &amp; makers in Coimbatore</span>
          <a
            href="https://forms.gle/pPXyXaZBRDRKAYoGA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#fde68a] hover:underline font-bold"
          >
            Session Feedback Form ↗
          </a>
        </div>
      </div>
    </footer>
  );
};
