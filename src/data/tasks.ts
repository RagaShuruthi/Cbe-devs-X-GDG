export const TASK_01_BUILD_PROMPT = `Act as an experienced AI engineer and programming mentor.

Inspect the provided CBE Agent Core codebase and help me build my own AI agent from first principles.

Start by explaining the existing architecture, including the model integration, agent loop, tool calling, memory, context management, skills, guardrails and execution logs.

Ask me what problem I want my agent to solve.

Based on my requirements:

- Design an appropriate agent architecture.
- Reuse and extend the existing lightweight harness.
- Configure an available model provider using its supported authentication method.
- Implement the necessary tools and custom skills.
- Add appropriate context and memory management.
- Implement human-in-the-loop approval for sensitive actions.
- Add maximum iteration limits, error handling and execution logging.
- Create evaluation cases covering correctness, consistency and control.
- Run automated tests and demonstrate the agent locally.
- Explain every important architectural decision and code modification.

Do not replace the core harness with a complex external agent framework. The purpose of this exercise is to understand how agents work internally.

Do not expose credentials or claim that untested provider integrations are working.`;

export const TASK_02_DEPLOY_PROMPT = `Set up branch-based GitHub Pages deployment for this project.

Work on my own fork of the repository, not the original CBE Devs repository.

1. Inspect the repository to identify its default branch, build command, output directory, and existing deployment workflow. Use the project's existing tools and settings. If it needs a server at runtime, identify which parts can run as a static site and explain what needs separate hosting.

2. Run the relevant tests and build the site. Verify that pages, assets, and data load under the GitHub Pages project URL, including the repository subpath.

3. Publish only the static build output to the root of the existing publishing branch, or use gh-pages for a new setup. Include .nojekyll when the output is already built. Configure Pages to Deploy from a branch and select that branch and / (root).

4. Add or update GitHub Actions to test, build, and publish. Preserve any existing refresh schedule and support manual runs. Keep the last successful site live if a build fails. For automated branch publishing, GitHub's default GITHUB_TOKEN does not trigger a Pages build from its branch push. Use an authorized repository-scoped publishing credential stored in Actions secrets.

5. Verify deployment by opening the public URL and checking that the site and its key assets or data load. Report the live URL, the published commit, and the workflow result. If access is missing, identify the exact setting or credential needed.`;

export const TASK_01_IDEAS = [
  'Study Planner Agent',
  'Research Agent',
  'AI News Agent',
  'Email Assistant Agent',
  'GitHub Repository Agent',
  'Data Analysis Agent',
  'Personal Productivity Agent',
  'Or your own original idea!',
];

export const TASK_01_STEPS = [
  'Download the CBE Agent Core ZIP file provided by CBE Devs.',
  'Extract the ZIP file.',
  'Open the extracted folder in Google Antigravity.',
  'Read the README and understand the existing architecture.',
  'Choose a real-world problem you want to solve.',
  'Copy the prompt below into Antigravity.',
  'Build, test and experiment with your own agent.',
];

export const TASK_02_STEPS = [
  'Open the source repository.',
  'Fork the repository to your own GitHub account.',
  'Clone your fork to your local computer.',
  'Open the cloned project in Google Antigravity.',
  'Install the required dependencies and run the project locally.',
  'Understand how the existing agents, data generation and website architecture work.',
  'Authenticate your GitHub account using GitHub CLI (gh auth login & gh auth status).',
  'Copy the deployment prompt below into Antigravity.',
  'Deploy the project to your own GitHub Pages URL.',
  'Verify that the automated workflows execute successfully.',
];
