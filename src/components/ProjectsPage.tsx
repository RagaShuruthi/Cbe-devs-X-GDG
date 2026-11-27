import React from 'react';
import { COMMUNITY_PROJECTS } from '../data/projects';
import { PageHeader } from './PageHeader';
import { Rocket, ExternalLink, GitPullRequest } from 'lucide-react';

interface ProjectsPageProps {
  onBackHome: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-screen bg-[#ebe6ff]">
      <PageHeader
        eyebrow="04 // COLLABORATIVE INITIATIVES"
        title="Community"
        accentWord="Projects"
        description="Discover our initiatives, collaborative projects and community contributions."
        breadcrumbLabel="Community Projects"
        onBackHome={onBackHome}
      />

      <div className="section-wrap py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COMMUNITY_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="editorial-card p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 border border-[#1e1b4b] bg-[#ede9fe] text-[#5b21b6] flex items-center justify-center">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-[10px] font-bold uppercase px-2.5 py-1 border border-[#1e1b4b] bg-[#fef3c7] text-[#92400e]">
                    {project.domain}
                  </span>
                </div>

                <div className="font-mono-tech text-xs font-bold text-[#5b21b6] mb-1">
                  {project.code} — {project.title}
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-[#14112e] mb-3">
                  {project.title}
                </h2>

                <p className="font-mono-tech text-xs md:text-sm text-[#3f3a6b] leading-relaxed mb-6">
                  {project.summary}
                </p>

                <div className="border border-[#1e1b4b] bg-[#f5f3ff] p-4 mb-6">
                  <div className="eyebrow mb-2.5">PROJECT GOALS</div>
                  <ul className="space-y-2 font-mono-tech text-xs text-[#14112e] list-none p-0 m-0">
                    {project.goals.map((goal) => (
                      <li key={goal}>✓ {goal}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#ddd6fe] flex flex-wrap gap-3">
                <a
                  href={project.exploreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-dark py-2.5 px-4 text-xs flex-1"
                >
                  Explore Project
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {project.contributeUrl && (
                  <a
                    href={project.contributeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-light py-2.5 px-4 text-xs flex-1"
                  >
                    <GitPullRequest className="w-3.5 h-3.5 text-[#5b21b6]" />
                    Contribute
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
