export interface CommunityProject {
  id: string;
  code: string;
  title: string;
  domain: string;
  summary: string;
  goals: string[];
  exploreUrl: string;
  contributeUrl: string;
}

export const COMMUNITY_PROJECTS: CommunityProject[] = [
  {
    id: 'the-vission',
    code: '01',
    title: 'THE VISSION',
    domain: 'AI News Agent',
    summary:
      'The daily record of artificial intelligence — an automated, source-linked AI news briefing that collects, clusters, and ranks headlines across Infrastructure, Models, Society, Research, and Business.',
    goals: [
      'Automated daily AI news collection & ranking',
      'Zero generated prose — source-linked publisher headlines',
      'Transparent source labels & searchable archive',
      'Static build output via GitHub Pages & Actions',
      'Built by Jayaragul N · CBE Devs',
    ],
    exploreUrl: 'https://jayaragul.github.io/THE_VISSION/',
    contributeUrl: 'https://github.com/Jayaragul/THE_VISSION',
  },
  {
    id: 'certibatch-pro',
    code: '02',
    title: 'CertiBatch Pro',
    domain: 'Automation & Developer Tools',
    summary:
      'A bulk certificate generation project designed to simplify certificate creation for workshops, hackathons, conferences and community events.',
    goals: [
      'Bulk certificate generation',
      'Custom certificate templates',
      'Participant data integration',
      'Automated personalization',
      'Reduce repetitive manual work',
    ],
    exploreUrl: 'https://cbedevs.pages.dev/',
    contributeUrl: 'https://forms.gle/pPXyXaZBRDRKAYoGA',
  },
];
