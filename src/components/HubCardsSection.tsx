import React from 'react';
import { motion } from 'framer-motion';
import { Presentation, BookOpen, ListChecks, Rocket, ArrowRight, MessageSquare } from 'lucide-react';

export type HubRoute = 'home' | 'ppt' | 'resources' | 'tasks' | 'projects';

interface HubCardsSectionProps {
  onNavigate: (route: HubRoute) => void;
}

const HUB_CARDS: {
  route: Exclude<HubRoute, 'home'>;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  meta: string;
}[] = [
  {
    route: 'ppt',
    number: '01',
    title: 'PPT',
    description:
      'Explore presentations, slides and knowledge-sharing materials from our community.',
    icon: <Presentation className="w-6 h-6" />,
    meta: '21 Slides · PDF & PPTX',
  },
  {
    route: 'resources',
    number: '02',
    title: 'Resources',
    description:
      'Access useful learning materials, documents, guides and community resources.',
    icon: <BookOpen className="w-6 h-6" />,
    meta: '47 Curated Links',
  },
  {
    route: 'tasks',
    number: '03',
    title: 'Tasks',
    description:
      'Explore assigned activities, challenges, tasks and learning opportunities.',
    icon: <ListChecks className="w-6 h-6" />,
    meta: '2 Workshop Tasks',
  },
  {
    route: 'projects',
    number: '04',
    title: 'Community Projects',
    description:
      'Discover our initiatives, collaborative projects and community contributions.',
    icon: <Rocket className="w-6 h-6" />,
    meta: '2 Community Projects',
  },
];

export const HubCardsSection: React.FC<HubCardsSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="hub"
      className="w-full py-20 md:py-28 border-b border-[#1e1b4b] bg-[#ebe6ff]"
    >
      <div className="section-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-7xl tracking-tight leading-[0.88] text-[#14112e]">
              Takeaways
            </h2>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm text-[#3f3a6b] max-w-md">
            Select any card below to open its dedicated full-page experience.
          </p>
        </div>

        {/* Exactly FOUR main navigation cards in a single horizontal row on large desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HUB_CARDS.map((card) => (
            <motion.button
              key={card.route}
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => onNavigate(card.route)}
              className="group text-left border-2 border-[#1e1b4b] bg-[#ffffff] p-6 md:p-7 flex flex-col justify-between min-h-[290px] cursor-pointer shadow-[5px_5px_0_#1e1b4b] hover:shadow-[7px_7px_0_#5b21b6] hover:border-[#5b21b6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b21b6] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 border-[1.5px] border-[#1e1b4b] bg-[#ede9fe] text-[#5b21b6] group-hover:bg-[#5b21b6] group-hover:text-[#ffffff] flex items-center justify-center transition-colors">
                    {card.icon}
                  </div>
                  <span className="font-mono-tech text-xs font-bold text-[#5b21b6]">
                    {card.number}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-black uppercase tracking-tight text-[#14112e] mb-3 group-hover:text-[#5b21b6] transition-colors">
                  {card.title}
                </h3>

                <p className="font-mono-tech text-xs md:text-[13px] text-[#3f3a6b] leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#ddd6fe] flex items-center justify-between font-mono-tech text-xs font-bold uppercase text-[#14112e] group-hover:text-[#5b21b6]">
                <span>{card.meta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Session Feedback Strip */}
        <div className="mt-10 border-2 border-[#1e1b4b] bg-[#ffffff] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[5px_5px_0_#5b21b6]">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#5b21b6] mb-1">
              WE VALUE YOUR INPUT
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-[#14112e]">
              Share Your Session Feedback
            </h3>
            <p className="font-mono-tech text-xs sm:text-sm text-[#3f3a6b] mt-1">
              Let CBE DEVS × GDG know what you learned and what topics you want next.
            </p>
          </div>
          <a
            href="https://forms.gle/pPXyXaZBRDRKAYoGA"
            target="_blank"
            rel="noopener noreferrer"
            className="button-dark shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            Give Feedback
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
