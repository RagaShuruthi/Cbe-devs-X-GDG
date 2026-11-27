import React from 'react';
import { Newspaper, FileSearch, Code2, Calendar, Users } from 'lucide-react';

const ACTIVITIES = [
  {
    icon: <Newspaper className="w-5 h-5" />,
    title: 'Tech Updates & Opinions',
    detail: 'We share AI and engineering news, insights, and practical perspectives.',
  },
  {
    icon: <FileSearch className="w-5 h-5" />,
    title: 'Paper Reading & Sharing',
    detail: 'We explore foundational research papers and discuss key ideas together.',
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Community Projects',
    detail: 'We collaborate on real projects, experiments, prototypes, and live demos.',
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    title: 'Events & Sessions',
    detail: 'Workshops, Pre-DevFest tracks, sharing sessions, and hands-on learning.',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'And More',
    detail: 'Opportunities to connect, mentor, learn, and contribute with local makers.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full py-20 md:py-28 border-b border-[#1e1b4b] bg-[#f7f5ff]"
    >
      <div className="section-wrap">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14">
          <div className="lg:col-span-6">
            <div className="eyebrow mb-3">ABOUT OUR COMMUNITY</div>
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-7xl tracking-tight leading-[0.88] text-[#14112e]">
              What is <span className="outline-text">CBE Devs?</span>
            </h2>
            <p className="font-mono-tech text-sm md:text-base text-[#5b21b6] font-bold mt-4">
              “A community to learn, build, share, and grow together.”
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 font-mono-tech text-sm md:text-base text-[#3f3a6b] leading-relaxed">
            <p className="text-[#14112e] font-medium">
              CBE DEVS is a room for the people who ask “what if we built it?” before asking if it
              has been built before. We care about the messy middle: the prototypes, the late-night
              fixes, the lessons worth passing on.
            </p>
            <p>
              Together with Google Developer Groups (GDG), we host hands-on sessions like{' '}
              <strong className="text-[#14112e]">AI Agents: From Architecture to Deployment</strong>{' '}
              for developers, designers, and makers building in and around Coimbatore.
            </p>
          </div>
        </div>

        {/* Community Activities Grid */}
        <div className="gsap-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ACTIVITIES.map((item) => (
            <div
              key={item.title}
              className="gsap-stagger-item border-[1.5px] border-[#1e1b4b] bg-[#ffffff] p-5 flex flex-col justify-between shadow-[4px_4px_0_#ddd6fe]"
            >
              <div>
                <div className="w-10 h-10 border border-[#1e1b4b] bg-[#ede9fe] text-[#5b21b6] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#14112e] mb-2 leading-tight">
                  {item.title}
                </h3>
                <p className="font-mono-tech text-xs text-[#3f3a6b] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
