import React, { useState } from 'react';
import {
  TASK_01_BUILD_PROMPT,
  TASK_01_IDEAS,
  TASK_01_STEPS,
  TASK_02_DEPLOY_PROMPT,
  TASK_02_STEPS,
} from '../data/tasks';
import { PageHeader } from './PageHeader';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GitFork,
  Terminal,
  Sparkles,
  Clock,
} from 'lucide-react';

interface TasksPageProps {
  onBackHome: () => void;
}

export const TasksPage: React.FC<TasksPageProps> = ({ onBackHome }) => {
  const [copiedPrompt, setCopiedPrompt] = useState<'t1' | 't2' | null>(null);

  const handleCopy = async (key: 't1' | 't2', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(key);
      setTimeout(() => setCopiedPrompt(null), 2000);
    } catch {
      setCopiedPrompt(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#ebe6ff]">
      <PageHeader
        eyebrow="GDG × CBE DEVS WORKSHOP // HANDS-ON TASKS"
        title="Build. Experiment."
        accentWord="Deploy."
        description="Two practical challenges for participants attending the AI Agents: From Architecture to Deployment session."
        breadcrumbLabel="Tasks"
        onBackHome={onBackHome}
      />

      <div className="section-wrap py-12 md:py-20 space-y-12">
        {/* TASK 01 */}
        <article className="border-2 border-[#1e1b4b] bg-[#ffffff] p-6 sm:p-8 md:p-10 shadow-[6px_6px_0_#5b21b6]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ddd6fe] pb-5 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs font-bold uppercase px-3 py-1 bg-[#5b21b6] text-[#ffffff]">
                TASK 01
              </span>
              <span className="stamp">Beginner to Intermediate</span>
            </div>
            <span className="font-mono-tech text-xs text-[#3f3a6b] font-semibold">
              CBE Agent Core (.zip)
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-[#14112e] mb-3">
            Build an AI Agent from First Principles
          </h2>
          <p className="font-mono-tech text-sm md:text-base text-[#3f3a6b] leading-relaxed mb-8 max-w-4xl">
            <strong className="text-[#14112e]">Objective:</strong> Understand how AI agents work
            internally by building your own agent using a lightweight Python harness and Google
            Antigravity.
          </p>

          {/* CBE Agent Core Overview */}
          <div className="border-[1.5px] border-[#1e1b4b] bg-[#f7f5ff] p-5 md:p-6 mb-8">
            <h3 className="font-display text-2xl font-black uppercase text-[#14112e] mb-3">
              CBE Agent Core — Build Your Own AI Agent
            </h3>
            <ul className="space-y-2 font-mono-tech text-xs md:text-[13px] text-[#3f3a6b] list-none p-0 m-0 mb-4">
              <li>
                → A lightweight, Python-based, Pi-inspired agent harness designed for learning and
                building custom AI agents from scratch.
              </li>
              <li>
                → Designed to support Google Antigravity, OpenAI Codex, Gemini, Ollama and other
                LiteLLM providers, with supported local account authentication options where
                available.
              </li>
              <li>
                → Includes an agent execution loop, conversation context, tool registry, custom
                skills, guardrails and execution logging.
              </li>
              <li>
                → Provides extensible source code, configuration templates, evaluation guidelines,
                automated tests and beginner-friendly setup documentation.
              </li>
              <li>
                → Designed as a starting point for developers to build their own AI agents without
                relying on complex agent frameworks.
              </li>
            </ul>
            <p className="font-mono-tech text-xs text-[#5b21b6] border-t border-[#ddd6fe] pt-3 m-0">
              <strong>Note:</strong> This is an educational starter kit, not a prebuilt application.
              Developers can define their own agent&apos;s purpose, tools and workflows. Live
              provider authentication testing is pending.
            </p>
          </div>

          {/* Getting Started & What Can You Build */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <div className="lg:col-span-7 border border-[#1e1b4b] bg-[#ffffff] p-5 md:p-6">
              <div className="eyebrow mb-3">GETTING STARTED</div>
              <ol className="space-y-2.5 font-mono-tech text-xs md:text-[13px] text-[#14112e] pl-4 m-0">
                {TASK_01_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 border border-[#1e1b4b] bg-[#f5f3ff] p-5 md:p-6 flex flex-col justify-between">
              <div>
                <div className="eyebrow mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> WHAT CAN YOU BUILD?
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {TASK_01_IDEAS.map((idea) => (
                    <span
                      key={idea}
                      className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 border border-[#1e1b4b] bg-[#ffffff] text-[#14112e]"
                    >
                      {idea}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-[#ddd6fe] pt-3 font-mono-tech text-xs text-[#3f3a6b]">
                <strong className="text-[#14112e] uppercase">Expected Outcome: </strong>A
                functional local AI agent that solves a specific problem, uses tools, maintains
                relevant context and operates within defined safety boundaries.
              </div>
            </div>
          </div>

          {/* Copyable Build Prompt */}
          <div className="border-[1.5px] border-[#1e1b4b] bg-[#14112e] text-[#f5f3ff] mb-8">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#312e81] bg-[#1e1b4b]">
              <span className="font-mono-tech text-xs font-bold uppercase text-[#fde68a] flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" /> Prompt — Build Your Own Agent
              </span>
              <button
                type="button"
                onClick={() => handleCopy('t1', TASK_01_BUILD_PROMPT)}
                className="font-mono-tech text-[11px] font-bold uppercase px-3 py-1 border border-[#a78bfa] text-[#ffffff] hover:bg-[#5b21b6] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedPrompt === 't1' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPrompt === 't1' ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            <pre className="p-4 sm:p-5 font-mono-tech text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto m-0 text-[#ede9fe]">
              {TASK_01_BUILD_PROMPT}
            </pre>
          </div>

          {/* Task 01 Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/downloads/cbe-agent-core.zip"
              download="cbe-agent-core.zip"
              className="button-dark"
            >
              <Download className="w-4 h-4" />
              Download Agent Core (.zip)
            </a>
            <button
              type="button"
              onClick={() => handleCopy('t1', TASK_01_BUILD_PROMPT)}
              className="button-light"
            >
              {copiedPrompt === 't1' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedPrompt === 't1' ? 'Prompt Copied' : 'Copy Build Prompt'}
            </button>
            <a
              href="https://antigravity.google/"
              target="_blank"
              rel="noopener noreferrer"
              className="button-light"
            >
              Open Google Antigravity
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </article>

        {/* TASK 02 */}
        <article className="border-2 border-[#1e1b4b] bg-[#ffffff] p-6 sm:p-8 md:p-10 shadow-[6px_6px_0_#1e1b4b]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ddd6fe] pb-5 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs font-bold uppercase px-3 py-1 bg-[#1e1b4b] text-[#fde68a]">
                TASK 02
              </span>
              <span className="stamp">Intermediate</span>
            </div>
            <a
              href="https://github.com/Jayaragul/cbe-devs-new"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-[#5b21b6] font-bold hover:underline inline-flex items-center gap-1"
            >
              github.com/Jayaragul/cbe-devs-new <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-[#14112e] mb-3">
            From Local Agent to Live Deployment
          </h2>
          <p className="font-mono-tech text-sm md:text-base text-[#3f3a6b] leading-relaxed mb-8 max-w-4xl">
            <strong className="text-[#14112e]">Objective:</strong> Understand how an existing
            AI-powered project works, run it locally and deploy your own version using GitHub Pages
            and GitHub Actions.
          </p>

          {/* Getting Started & Additional Challenge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <div className="lg:col-span-7 border border-[#1e1b4b] bg-[#f7f5ff] p-5 md:p-6">
              <div className="eyebrow mb-3">GETTING STARTED</div>
              <ol className="space-y-2.5 font-mono-tech text-xs md:text-[13px] text-[#14112e] pl-4 m-0 mb-4">
                {TASK_02_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="border border-[#1e1b4b] bg-[#14112e] text-[#fde68a] p-3 font-mono-tech text-xs">
                <div>gh auth login</div>
                <div>gh auth status</div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="border border-[#1e1b4b] bg-[#ffffff] p-5 md:p-6">
                <div className="eyebrow mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> ADDITIONAL CHALLENGE — AUTOMATE YOUR AGENT
                </div>
                <ul className="space-y-2 font-mono-tech text-xs text-[#3f3a6b] list-none p-0 m-0">
                  <li>
                    → Refresh generated content every 6 hours using cron:{' '}
                    <code className="bg-[#ede9fe] text-[#5b21b6] px-1.5 py-0.5 font-bold">
                      0 */6 * * *
                    </code>
                  </li>
                  <li>→ Support manual runs via <code>workflow_dispatch</code>.</li>
                  <li>→ Use GitHub Actions secrets — never commit local tokens.</li>
                  <li>→ Preserve the last successful site if a build fails.</li>
                  <li>
                    → Explain the difference between GitHub Actions executing the agent and GitHub
                    Pages hosting the generated output.
                  </li>
                </ul>
              </div>

              <div className="border border-[#1e1b4b] bg-[#f5f3ff] p-5">
                <div className="eyebrow mb-2">EXPECTED OUTCOME</div>
                <ul className="space-y-1.5 font-mono-tech text-xs text-[#14112e] list-none p-0 m-0">
                  <li>✓ A locally running application</li>
                  <li>✓ Your own forked GitHub repository</li>
                  <li>✓ A publicly accessible GitHub Pages website</li>
                  <li>✓ Automated GitHub Actions workflow (6-hour cron)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copyable Deploy Prompt */}
          <div className="border-[1.5px] border-[#1e1b4b] bg-[#14112e] text-[#f5f3ff] mb-8">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#312e81] bg-[#1e1b4b]">
              <span className="font-mono-tech text-xs font-bold uppercase text-[#fde68a] flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" /> Prompt — Deploy Your AI Application
              </span>
              <button
                type="button"
                onClick={() => handleCopy('t2', TASK_02_DEPLOY_PROMPT)}
                className="font-mono-tech text-[11px] font-bold uppercase px-3 py-1 border border-[#a78bfa] text-[#ffffff] hover:bg-[#5b21b6] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedPrompt === 't2' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPrompt === 't2' ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            <pre className="p-4 sm:p-5 font-mono-tech text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto m-0 text-[#ede9fe]">
              {TASK_02_DEPLOY_PROMPT}
            </pre>
          </div>

          {/* Task 02 Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Jayaragul/cbe-devs-new"
              target="_blank"
              rel="noopener noreferrer"
              className="button-dark"
            >
              View Source Repository
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/Jayaragul/cbe-devs-new/fork"
              target="_blank"
              rel="noopener noreferrer"
              className="button-light"
            >
              <GitFork className="w-4 h-4" />
              Fork Repository
            </a>
            <button
              type="button"
              onClick={() => handleCopy('t2', TASK_02_DEPLOY_PROMPT)}
              className="button-light"
            >
              {copiedPrompt === 't2' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedPrompt === 't2' ? 'Prompt Copied' : 'Copy Deployment Prompt'}
            </button>
            <a
              href="https://docs.github.com/en/pages"
              target="_blank"
              rel="noopener noreferrer"
              className="button-light"
            >
              GitHub Pages Documentation
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://docs.github.com/en/actions"
              target="_blank"
              rel="noopener noreferrer"
              className="button-light"
            >
              GitHub Actions
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
