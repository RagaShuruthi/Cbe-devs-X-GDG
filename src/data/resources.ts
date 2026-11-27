export type ResourceCategory =
  | 'Harness & Engineering'
  | 'Research Papers'
  | 'Eval & Reliability'
  | 'Open-Source Frameworks'
  | 'Free Courses'
  | 'Deployment Docs';

export interface ResourceItem {
  title: string;
  organization: string;
  meta: string;
  description: string;
  url: string;
  category: ResourceCategory;
  badge?: string;
}

export interface RoadmapStep {
  step: string;
  title: string;
  path: string;
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Harness & Engineering',
  'Research Papers',
  'Eval & Reliability',
  'Open-Source Frameworks',
  'Free Courses',
  'Deployment Docs',
];

export const RESOURCE_STATS = [
  { count: 16, label: 'Original Research Papers' },
  { count: 10, label: 'Official Engineering Resources' },
  { count: 10, label: 'Open-Source Repositories' },
  { count: 4, label: 'Educational Courses' },
  { count: 7, label: 'Deployment Guides' },
];

export const LEARNING_ROADMAP: RoadmapStep[] = [
  { step: '01', title: 'Understand', path: 'Building Effective Agents — Anthropic' },
  { step: '02', title: 'Explore the research', path: 'MRKL → ReAct → Toolformer → Gorilla → ToolLLM' },
  { step: '03', title: 'Understand the harness', path: 'OpenAI Harness Engineering → Pi → Hermes' },
  { step: '04', title: 'Build', path: 'Hugging Face Agents Course → Google ADK or OpenAI SDK' },
  { step: '05', title: 'Evaluate', path: 'AgentBench → Agentic Evals → Guardrails' },
  { step: '06', title: 'Deploy', path: 'GitHub Actions → Cloud Run → Web applications' },
];

export const RESOURCES: ResourceItem[] = [
  // 1. AI agents and harness engineering (5)
  {
    title: 'Building Effective Agents',
    organization: 'Anthropic',
    meta: 'Official Engineering Blog',
    description: 'Practical patterns for workflows vs autonomous agents, tool design, and simplicity.',
    url: 'https://www.anthropic.com/research/building-effective-agents',
    category: 'Harness & Engineering',
  },
  {
    title: 'A Practical Guide to Building AI Agents',
    organization: 'OpenAI',
    meta: 'Official Engineering Guide',
    description: 'Core components of agent systems: models, tools, instructions, and orchestration.',
    url: 'https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/',
    category: 'Harness & Engineering',
  },
  {
    title: 'Harness Engineering',
    organization: 'OpenAI',
    meta: 'Official Engineering Blog',
    description: 'Designing the runtime harness, feedback loops, and constraints around agent models.',
    url: 'https://openai.com/index/harness-engineering/',
    category: 'Harness & Engineering',
  },
  {
    title: 'Effective Context Engineering for AI Agents',
    organization: 'Anthropic',
    meta: 'Official Engineering Blog',
    description: 'Managing context windows, tool outputs, and memory retrieval for reliable agents.',
    url: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
    category: 'Harness & Engineering',
  },
  {
    title: 'Effective Harnesses for Long-Running Agents',
    organization: 'Anthropic',
    meta: 'Official Engineering Blog',
    description: 'Patterns for multi-session continuity, progress state, and safe autonomous execution.',
    url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
    category: 'Harness & Engineering',
  },

  // 2. Research papers (10)
  {
    title: 'MRKL Systems',
    organization: 'AI21 Labs',
    meta: '2022 · Tool Integration',
    description: 'Combining language models with external knowledge sources, calculators and specialist modules.',
    url: 'https://arxiv.org/abs/2205.00445',
    category: 'Research Papers',
  },
  {
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    organization: 'Princeton University & Google Research',
    meta: 'ICLR 2023',
    description: 'The research behind the reasoning, action and observation loop used in many modern agents.',
    url: 'https://arxiv.org/abs/2210.03629',
    category: 'Research Papers',
  },
  {
    title: 'Toolformer: Language Models Can Teach Themselves to Use Tools',
    organization: 'Meta AI',
    meta: 'NeurIPS 2023',
    description: 'How language models can learn when and how to call external APIs using self-supervised training.',
    url: 'https://arxiv.org/abs/2302.04761',
    category: 'Research Papers',
  },
  {
    title: 'Gorilla: Large Language Model Connected with Massive APIs',
    organization: 'UC Berkeley & Microsoft Research',
    meta: '2023 · API Selection',
    description: 'Improving API selection and reducing hallucinated API calls.',
    url: 'https://arxiv.org/abs/2305.15334',
    category: 'Research Papers',
  },
  {
    title: 'ToolLLM: Facilitating Large Language Models to Master 16,000+ Real-world APIs',
    organization: 'ToolLLM Authors',
    meta: 'ICLR 2024 · Large-scale Tool Calling',
    description: 'Training and evaluating models to work with thousands of external APIs.',
    url: 'https://arxiv.org/abs/2307.16789',
    category: 'Research Papers',
  },
  {
    title: 'Reflexion: Language Agents with Verbal Reinforcement Learning',
    organization: 'NeurIPS 2023',
    meta: '2023 · Feedback & Reflection',
    description: 'Improving agent performance through feedback and reflection without updating model weights.',
    url: 'https://arxiv.org/abs/2303.11366',
    category: 'Research Papers',
  },
  {
    title: 'Generative Agents: Interactive Simulacra of Human Behavior',
    organization: 'Stanford University & Google Research',
    meta: '2023 · Memory & Planning',
    description: 'Agent architectures that combine memory, reflection and planning.',
    url: 'https://arxiv.org/abs/2304.03442',
    category: 'Research Papers',
  },
  {
    title: 'MemGPT: Towards LLMs as Operating Systems',
    organization: 'UC Berkeley',
    meta: '2023 · Memory Management',
    description: 'Managing limited context windows using concepts inspired by operating systems.',
    url: 'https://arxiv.org/abs/2310.08560',
    category: 'Research Papers',
  },
  {
    title: 'Attention Is All You Need',
    organization: 'Google',
    meta: 'NeurIPS 2017',
    description: 'The foundational Transformer architecture behind many modern language models.',
    url: 'https://arxiv.org/abs/1706.03762',
    category: 'Research Papers',
  },
  {
    title: 'Lost in the Middle: How Language Models Use Long Contexts',
    organization: 'Stanford / UC Berkeley',
    meta: '2023 · Context Engineering',
    description: 'Understanding why larger context windows do not automatically guarantee better performance.',
    url: 'https://arxiv.org/abs/2307.03172',
    category: 'Research Papers',
  },

  // 3. Agent evaluation and reliability (5 official + 6 benchmark papers = 11)
  {
    title: 'Demystifying Evals for AI Agents',
    organization: 'Anthropic',
    meta: 'Official Engineering Resource',
    description: 'Designing automated capability and regression evals for multi-step agent systems.',
    url: 'https://www.anthropic.com/research/demystifying-evals-for-ai-agents',
    category: 'Eval & Reliability',
    badge: 'Engineering',
  },
  {
    title: 'Evaluation Best Practices',
    organization: 'OpenAI',
    meta: 'Official Engineering Resource',
    description: 'Structured evaluation workflows, graders, and dataset design for LLM applications.',
    url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
    category: 'Eval & Reliability',
    badge: 'Engineering',
  },
  {
    title: 'The Anatomy of Harness Engineering',
    organization: 'Google',
    meta: 'Official Engineering Resource',
    description: 'How to evaluate, iterate, and guard AI coding agents in production harnesses.',
    url: 'https://developers.googleblog.com/en/the-anatomy-of-harness-engineering-how-to-evaluate-iterate-and-guard-ai-coding-agents/',
    category: 'Eval & Reliability',
    badge: 'Engineering',
  },
  {
    title: 'Agent Evaluation (ADK Docs)',
    organization: 'Google',
    meta: 'Official Engineering Resource',
    description: 'Evaluating agent trajectories, tool-call accuracy, and final response quality in Google ADK.',
    url: 'https://google.github.io/adk-docs/evaluate/',
    category: 'Eval & Reliability',
    badge: 'Engineering',
  },
  {
    title: 'OWASP GenAI Security Project',
    organization: 'OWASP',
    meta: 'Security Standard',
    description: 'Top risks, prompt injection mitigations, and security guardrails for GenAI & agentic apps.',
    url: 'https://genai.owasp.org/',
    category: 'Eval & Reliability',
    badge: 'Security',
  },
  {
    title: 'AgentBench',
    organization: 'arXiv · 2308.03688',
    meta: 'Research Benchmark',
    description: 'Evaluating LLMs as agents across operating systems, databases, web, and coding environments.',
    url: 'https://arxiv.org/abs/2308.03688',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },
  {
    title: 'GAIA',
    organization: 'arXiv · 2311.12983',
    meta: 'Research Benchmark',
    description: 'Evaluating general-purpose AI assistants on real-world multi-step reasoning tasks.',
    url: 'https://arxiv.org/abs/2311.12983',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },
  {
    title: 'SWE-bench',
    organization: 'arXiv · 2310.06770',
    meta: 'Research Benchmark',
    description: 'Evaluating autonomous software engineering agents on solving real-world GitHub issues.',
    url: 'https://arxiv.org/abs/2310.06770',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },
  {
    title: 'WebArena',
    organization: 'arXiv · 2307.13854',
    meta: 'Research Benchmark',
    description: 'Evaluating web-based autonomous agents in realistic self-hosted web environments.',
    url: 'https://arxiv.org/abs/2307.13854',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },
  {
    title: 'AgentDojo',
    organization: 'arXiv · 2406.13352',
    meta: 'Research Benchmark',
    description: 'Dynamic environment for evaluating prompt injection attacks and defences in tool-using agents.',
    url: 'https://arxiv.org/abs/2406.13352',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },
  {
    title: 'Agent Security Bench',
    organization: 'arXiv · 2410.02644',
    meta: 'Research Benchmark',
    description: 'Comprehensive benchmark for agent security evaluation across attack surfaces.',
    url: 'https://arxiv.org/abs/2410.02644',
    category: 'Eval & Reliability',
    badge: 'Paper',
  },

  // 4. Open-source agent harnesses and frameworks (10)
  {
    title: 'Pi Agent Harness',
    organization: 'earendil-works/pi',
    meta: 'Open-Source Repository',
    description: 'Minimal, extensible agent harness built in TypeScript.',
    url: 'https://github.com/earendil-works/pi',
    category: 'Open-Source Frameworks',
    badge: 'TypeScript',
  },
  {
    title: 'Hermes Agent',
    organization: 'NousResearch/hermes-agent',
    meta: 'Open-Source Repository',
    description: 'Open-source autonomous agent runtime and tool orchestration framework.',
    url: 'https://github.com/NousResearch/hermes-agent',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'OpenAI Agents SDK',
    organization: 'openai/openai-agents-python',
    meta: 'Open-Source Repository',
    description: 'Lightweight Python SDK for multi-agent workflows, handoffs, guardrails, and tracing.',
    url: 'https://github.com/openai/openai-agents-python',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'Google ADK',
    organization: 'google/adk-python',
    meta: 'Open-Source Repository',
    description: 'Google Agent Development Kit for building, evaluating, and deploying modular AI agents.',
    url: 'https://github.com/google/adk-python',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'LangGraph',
    organization: 'langchain-ai/langgraph',
    meta: 'Open-Source Repository',
    description: 'Build resilient language agents as stateful, cyclic graphs with human-in-the-loop control.',
    url: 'https://github.com/langchain-ai/langgraph',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'Smolagents',
    organization: 'huggingface/smolagents',
    meta: 'Open-Source Repository',
    description: 'Minimalist Hugging Face library for code-first and tool-calling agents.',
    url: 'https://github.com/huggingface/smolagents',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'CrewAI',
    organization: 'crewAIInc/crewAI',
    meta: 'Open-Source Repository',
    description: 'Framework for orchestrating role-playing, collaborative autonomous AI agents.',
    url: 'https://github.com/crewAIInc/crewAI',
    category: 'Open-Source Frameworks',
    badge: 'Python',
  },
  {
    title: 'Model Context Protocol',
    organization: 'modelcontextprotocol',
    meta: 'Open-Source Repository',
    description: 'Open protocol and SDKs for connecting AI agents to external tools, data, and prompts.',
    url: 'https://github.com/modelcontextprotocol',
    category: 'Open-Source Frameworks',
    badge: 'Multiple',
  },
  {
    title: 'Codex',
    organization: 'openai/codex',
    meta: 'Open-Source Repository',
    description: 'Lightweight coding agent CLI running directly in your terminal.',
    url: 'https://github.com/openai/codex',
    category: 'Open-Source Frameworks',
    badge: 'Rust',
  },
  {
    title: 'Gemini CLI',
    organization: 'google-gemini/gemini-cli',
    meta: 'Open-Source Repository',
    description: 'Open-source AI agent bringing Gemini directly into your developer terminal.',
    url: 'https://github.com/google-gemini/gemini-cli',
    category: 'Open-Source Frameworks',
    badge: 'TypeScript',
  },

  // 5. Official free courses (4)
  {
    title: 'AI Agents Course',
    organization: 'Hugging Face',
    meta: 'Beginner to Advanced',
    description: 'Agent fundamentals, tools, frameworks, and practical end-to-end implementation.',
    url: 'https://huggingface.co/learn/agents-course',
    category: 'Free Courses',
    badge: 'Course',
  },
  {
    title: 'AI Agents for Beginners',
    organization: 'Microsoft',
    meta: 'Beginner',
    description: 'Structured lessons and hands-on programming exercises for building AI agents.',
    url: 'https://github.com/microsoft/ai-agents-for-beginners',
    category: 'Free Courses',
    badge: 'Course',
  },
  {
    title: 'Agent Development Kit Documentation',
    organization: 'Google',
    meta: 'Intermediate',
    description: 'Official Google ADK curriculum covering agent development, tools, evaluation, and deployment.',
    url: 'https://google.github.io/adk-docs/',
    category: 'Free Courses',
    badge: 'Docs',
  },
  {
    title: 'OpenAI Cookbook',
    organization: 'OpenAI',
    meta: 'Intermediate',
    description: 'Practical implementation examples, notebooks, and production engineering patterns.',
    url: 'https://cookbook.openai.com/',
    category: 'Free Courses',
    badge: 'Cookbook',
  },

  // 6. Official deployment documentation (7)
  {
    title: 'GitHub Actions',
    organization: 'GitHub',
    meta: 'CI/CD & Automation',
    description: 'Automate agent evaluations, builds, and scheduled workflows directly in your repository.',
    url: 'https://docs.github.com/en/actions',
    category: 'Deployment Docs',
  },
  {
    title: 'GitHub Pages',
    organization: 'GitHub',
    meta: 'Static Web Hosting',
    description: 'Publish agent documentation, playgrounds, and static web frontends from Git.',
    url: 'https://docs.github.com/en/pages',
    category: 'Deployment Docs',
  },
  {
    title: 'Google Cloud Run',
    organization: 'Google Cloud',
    meta: 'Serverless Containers',
    description: 'Deploy containerized agent APIs and MCP servers with automatic scaling and HTTPS.',
    url: 'https://cloud.google.com/run/docs',
    category: 'Deployment Docs',
  },
  {
    title: 'Hugging Face Spaces',
    organization: 'Hugging Face',
    meta: 'Interactive Demos',
    description: 'Host interactive Gradio, Streamlit, or Docker-based AI agent demos in minutes.',
    url: 'https://huggingface.co/docs/hub/spaces-overview',
    category: 'Deployment Docs',
  },
  {
    title: 'Render',
    organization: 'Render',
    meta: 'Cloud Platform',
    description: 'Managed web services, background workers, and databases for agent backends.',
    url: 'https://render.com/docs',
    category: 'Deployment Docs',
  },
  {
    title: 'Railway',
    organization: 'Railway',
    meta: 'Cloud Infrastructure',
    description: 'Instant deployments for Python/Node agent services, queues, and persistent volumes.',
    url: 'https://docs.railway.com/',
    category: 'Deployment Docs',
  },
  {
    title: 'Docker',
    organization: 'Docker',
    meta: 'Containerization',
    description: 'Package agent runtimes and sandboxed tool environments for reproducible deployment.',
    url: 'https://docs.docker.com/get-started/',
    category: 'Deployment Docs',
  },
];
