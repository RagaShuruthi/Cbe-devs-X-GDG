import React, { useMemo, useState } from 'react';
import {
  LEARNING_ROADMAP,
  RESOURCE_CATEGORIES,
  RESOURCE_STATS,
  RESOURCES,
  ResourceCategory,
} from '../data/resources';
import { ArrowUpRight, Search, Compass } from 'lucide-react';
import { PageHeader } from './PageHeader';

interface ResourcesSectionProps {
  onBackHome: () => void;
}

export const ResourcesSection: React.FC<ResourcesSectionProps> = ({ onBackHome }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ResourceCategory>('All');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        (item.badge && item.badge.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="resources" className="min-h-screen border-b border-[#1e1b4b] bg-[#ebe6ff]">
      <PageHeader
        eyebrow="02 // GDG PRE-DEVFEST × CBE DEVS"
        title="AI Agents"
        accentWord="Reference Library"
        description="A curated collection of 47 official engineering blogs, original research papers, open-source repositories, developer documentation, and free learning resources."
        breadcrumbLabel="Resources"
        onBackHome={onBackHome}
      />

      <div className="section-wrap py-14 md:py-20">

        {/* 47 Curated Resources Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-8 md:mb-10">
          {RESOURCE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`border-[1.5px] border-[#1e1b4b] bg-[#ffffff] p-3.5 sm:p-4 flex flex-col justify-between shadow-[3px_3px_0_#5b21b6] ${
                idx === 0 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-[#5b21b6] leading-none">
                {String(stat.count).padStart(2, '0')}
              </div>
              <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-[#3f3a6b] mt-1.5 font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 md:mb-8">
          <div className="flex overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap gap-2">
            {(['All', ...RESOURCE_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2 font-mono-tech text-[11px] sm:text-xs font-bold uppercase tracking-[0.05em] border-[1.5px] border-[#1e1b4b] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#5b21b6] text-[#ffffff]'
                    : 'bg-[#ffffff] text-[#14112e] hover:bg-[#f5f3ff]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#5b21b6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search papers, repos, docs..."
              aria-label="Search curated resources"
              className="w-full border-[1.5px] border-[#1e1b4b] bg-[#ffffff] text-[#14112e] pl-10 pr-4 py-2.5 font-mono-tech text-xs focus:border-[#5b21b6] outline-none"
            />
          </div>
        </div>

        {/* Resource Directory */}
        <div className="border-t-2 border-[#1e1b4b] mb-20">
          {items.length === 0 ? (
            <div className="py-12 px-4 border-b border-[#1e1b4b] bg-[#ffffff] text-center font-mono-tech text-sm text-[#3f3a6b]">
              No matching resources found for "{query}".
            </div>
          ) : (
            items.map((item) => (
              <a
                key={`${item.category}-${item.url}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col md:grid md:grid-cols-12 gap-3 md:gap-4 md:items-center py-5 px-4 border-b border-[#c4b5fd] bg-[#ffffff] hover:bg-[#5b21b6] hover:text-[#ffffff] transition-colors"
              >
                <div className="flex items-center justify-between md:contents">
                  <div className="md:col-span-2 flex flex-wrap md:flex-col gap-1.5 md:gap-1 items-center md:items-start">
                    <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#5b21b6] group-hover:text-[#fde68a]">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="inline-block w-fit font-mono-tech text-[10px] px-2 py-0.5 border border-[#1e1b4b] group-hover:border-[#ffffff]/60 text-[#14112e] group-hover:text-[#ffffff] bg-[#f5f3ff] group-hover:bg-transparent">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="md:hidden">
                    <span className="w-8 h-8 border border-[#1e1b4b] group-hover:border-[#ffffff] text-[#5b21b6] group-hover:text-[#ffffff] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="md:col-span-4">
                  <div className="font-display text-2xl font-bold uppercase tracking-tight text-[#14112e] group-hover:text-[#ffffff]">
                    {item.title}
                  </div>
                  <div className="font-mono-tech text-[11px] sm:text-xs text-[#5b21b6] group-hover:text-[#ddd6fe] mt-0.5">
                    {item.organization} · {item.meta}
                  </div>
                </div>
                <div className="md:col-span-5 font-mono-tech text-xs md:text-[13px] text-[#3f3a6b] group-hover:text-[#ede9fe] leading-relaxed">
                  {item.description}
                </div>
                <div className="hidden md:flex md:col-span-1 md:justify-end">
                  <span className="w-9 h-9 border border-[#1e1b4b] group-hover:border-[#ffffff] text-[#5b21b6] group-hover:text-[#ffffff] flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            ))
          )}
        </div>

        {/* 7. Recommended Learning Roadmap */}
        <div id="roadmap" className="pt-4">
          <div className="flex items-center gap-2.5 eyebrow mb-4">
            <Compass className="w-4 h-4" />
            <span>03 // RECOMMENDED LEARNING ROADMAP</span>
          </div>
          <h3 className="font-display text-4xl md:text-5xl font-black uppercase text-[#14112e] mb-8">
            From Foundations to <span className="outline-text">Production</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEARNING_ROADMAP.map((stage) => (
              <div
                key={stage.step}
                className="editorial-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-block font-mono-tech text-xs font-bold bg-[#5b21b6] text-[#ffffff] px-2.5 py-1 mb-3">
                    {stage.step}
                  </div>
                  <h4 className="font-display text-3xl font-black uppercase text-[#14112e] mb-2">
                    {stage.title}
                  </h4>
                  <p className="font-mono-tech text-xs text-[#3f3a6b] leading-relaxed">
                    {stage.path}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
