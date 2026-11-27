import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';
import PDFDocument from 'pdfkit';

const outDir = path.resolve('public/presentations');
fs.mkdirSync(outDir, { recursive: true });

// Remove old presentation files so only the requested deck remains
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith('.pptx') || file.endsWith('.pdf')) {
    fs.unlinkSync(path.join(outDir, file));
  }
}

const deck = {
  id: 'ai-agents-from-architecture-to-deployment',
  number: '01',
  title: 'AI Agents: From Architecture to Deployment',
  topic: 'GDG Pre-DevFest × CBE Devs',
  description:
    'Complete 21-slide community tech series deck covering Software 1.0 → 4.0, the Agent Harness, Tools & Research (MRKL, ReAct, Toolformer, Gorilla, ToolLLM), Memory, Control Plane, the 3C Rule, Use Cases, and Deployment.',
  slides: [
    {
      heading: 'AI AGENTS: FROM ARCHITECTURE TO DEPLOYMENT',
      subheading: 'CBE DEVS × GDG PRE-DEVFEST // SLIDE 01',
      bullets: [
        'Community Tech Series: Understanding how modern AI agents move from architecture to production.',
        'Covering the Agent Harness, Tool Calling, Memory, Control Plane, and the 3C Deployment Rule.',
        'Presented by CBE DEVS × Google Developer Groups (GDG).',
      ],
    },
    {
      heading: 'THE EVOLUTION: SOFTWARE 1.0 → 4.0',
      subheading: 'CBE DEVS // COMMUNITY TECH SERIES',
      bullets: [
        'Software 1.0 (If-Else): Rule-based logic with explicit conditions — predictable, deterministic, and brittle.',
        'Software 2.0 (Machine Learning) & 3.0 (Deep Learning): Statistical, adaptive models & multi-layer representation learning.',
        'Generative AI → Software 4.0 (AI Agents / Physical AI): Goal-driven agents that plan, act, and orchestrate tools.',
      ],
    },
    {
      heading: "TODAY'S WALKTHROUGH",
      subheading: 'AGENDA // 01 — 03',
      bullets: [
        '01 · The harness — Loop, tools, memory and control: what makes an LLM an agent.',
        '02 · Real-world agents — Research, coding and ops agents you can build yourself.',
        '03 · Deployment — From a local prototype to something safe to run for real.',
      ],
    },
    {
      heading: 'THE HARNESS IS THE DIFFERENCE',
      subheading: 'A BARE LLM VS AN AGENT = LLM + HARNESS',
      bullets: [
        'A bare LLM directly processes User prompt + Chat history + System instructions to generate a single response.',
        'An Agent wraps the LLM in THE HARNESS: Prompting strategy, Guardrails, Memory, and Tools.',
        'The harness turns the LLM into a capable system that can plan, act, and remember.',
      ],
    },
    {
      heading: 'AI AGENT ARCHITECTURE: KEY COMPONENTS',
      subheading: 'HOW A HARNESS TURNS AN LLM INTO A RELIABLE AGENT SYSTEM',
      bullets: [
        'Context & Memory: State, environment data, and working/persistent storage for reusable facts.',
        'Tool Calling & Guardrails: Connections to Search, Code, Browser, APIs, and Storage constrained by policy.',
        'Agent Traces: Observability logs in a continuous Think → Act → Observe → Repeat loop.',
      ],
    },
    {
      heading: 'THE FOUR PIECES',
      subheading: 'CORE AGENT PRIMITIVES',
      bullets: [
        '1 · Loop: Think, act, observe, repeated — gives the agent course-correction on feedback.',
        '2 · Tools: Structured calls the harness executes — gives the agent hands to act in the world.',
        '3 · Memory: Lean working context plus external store — focus now, recall later.',
        '4 · Control: Sandboxes, gates, observability, routing — safety first.',
      ],
    },
    {
      heading: 'THE LOOP: THINK, ACT, OBSERVE',
      subheading: 'ITERATIVE REASONING',
      bullets: [
        'THINK: Plan the next step → ACT: Call a tool → OBSERVE: Read the result.',
        'Repeat until the goal is met.',
        'A one-shot model commits to a whole plan blind. In the loop, it sees a failed command or wrong turn and adjusts.',
      ],
    },
    {
      heading: "TOOLS: THE AGENT'S HANDS",
      subheading: 'THE MODEL PROPOSES; THE HARNESS DISPOSES',
      bullets: [
        'Model asks (emits a structured tool call) → Harness runs (executes inside a sandbox) → Tool works → Result returns.',
        'Example: search("flights to Tokyo") fed back as a fresh observation.',
        'Because the harness executes, it can sandbox tools, refuse dangerous ones, and pause for a human.',
      ],
    },
    {
      heading: 'TOOLS: ONE ABSTRACTION. MANY TOOLS.',
      subheading: 'TOOL CALL { NAME, ARGS } → RESULT',
      bullets: [
        'Local Function: get_weather("Coimbatore") | Database: SELECT * FROM users WHERE id=101;',
        'REST API: GET /api/weather?city=Coimbatore | Shell: python analyze.py',
        'Python/Code, File System, Browser, Another AI Model, Workflow, Remote Server — all look the same to the model.',
      ],
    },
    {
      heading: 'TOOLS: THE RESEARCH BEHIND THE PATTERN',
      subheading: 'FIVE FOUNDATIONAL TOOL-CALLING PAPERS',
      bullets: [
        'MRKL (AI21 Labs, 2022 · arXiv:2205.00445) & ReAct (Yao et al., ICLR 2023 · arXiv:2210.03629).',
        'Toolformer (Meta AI, NeurIPS 2023 · arXiv:2302.04761) & Gorilla (UC Berkeley, 2023 · arXiv:2305.15334).',
        'ToolLLM (Qin et al., ICLR 2024 · arXiv:2307.16789): Scaling tool use to 16,000+ real-world APIs.',
      ],
    },
    {
      heading: 'MEMORY & THE WAR ON CONTEXT ROT',
      subheading: 'KEEPING THE CONTEXT WINDOW LEAN',
      bullets: [
        'The problem: every turn piles on tool output, and a stuffed window degrades focus.',
        'Short-term memory (working context): Summarise older turns, prune stale tool output, keep the window sharp.',
        'Long-term memory (filing cabinet): todo.md running plan, notes and a memory store, re-read on demand.',
      ],
    },
    {
      heading: 'THE CONTROL PLANE',
      subheading: 'THE HARNESS = THE OS  //  THE MODEL = THE CPU',
      bullets: [
        'Sandbox: Limits the blast radius of a mistake. Approval gates: Pause for a human before anything risky.',
        'Observability: Tracing, logs and cost tracking.',
        'Model routing: Cheap model for easy steps, frontier model for hard steps.',
      ],
    },
    {
      heading: 'WHY AGENTS ARE HARD',
      subheading: 'ENGINEERING CHALLENGES',
      bullets: [
        'Compounding errors (a small slip at step 2 derails step 9) & Context rot (long runs bury what matters).',
        'Tool misuse (wrong tool or bad args) & Cost & latency (every loop turn is another model call).',
        'Non-determinism (same task, different path) & Hard to evaluate (success is the whole trajectory).',
      ],
    },
    {
      heading: 'THE 3C RULE BEFORE DEPLOYMENT',
      subheading: 'PRODUCTION READINESS',
      bullets: [
        '1. Correctness — Is the output accurate?',
        '2. Consistency — Does it behave reliably every time?',
        '3. Control — Can we monitor and secure it? If all three hold, the system is ready for production.',
      ],
    },
    {
      heading: '1. CORRECTNESS (THE FIRST C)',
      subheading: 'IS THE OUTPUT ACCURATE?',
      bullets: [
        'Grounding (RAG): Retrieve information from verified, up-to-date sources to reduce hallucinations.',
        'High-Quality Data: Clean, curated, and representative data is the biggest lever for accuracy.',
        'Context & Metadata: Use rich context (user intent, domain metadata, history) to improve precision.',
      ],
    },
    {
      heading: '2. CONSISTENCY (THE SECOND C)',
      subheading: 'DOES IT BEHAVE RELIABLY EVERY TIME?',
      bullets: [
        'Temperature & Parameter Tuning: Use the right sampling parameters to reduce variance.',
        'Prompt Engineering: Well-structured, tested prompts guide the model toward consistent responses.',
        'Fine-Tuning: Adapt the model on domain-specific data to lock in desired tone, format, and behavior.',
      ],
    },
    {
      heading: '3. CONTROL (THE THIRD C)',
      subheading: 'CAN WE MONITOR AND SECURE IT?',
      bullets: [
        'Logging & Monitoring: Log every input and output; monitor for anomalies, drift, and misuse early.',
        'Input / Output Validation: Catch malformed inputs, prompt injections, and out-of-scope outputs.',
        'Security & Access Control: Role-based access, API authentication, and data isolation.',
      ],
    },
    {
      heading: 'WHERE THE AGENT LIVES ?',
      subheading: 'FROM PROTOTYPES TO REAL APPLICATIONS',
      bullets: [
        'Transitioning from core agent architecture to the environments and products where agents operate.',
        'Exploring practical agent archetypes you can build and deploy today.',
      ],
    },
    {
      heading: 'WHAT CAN WE DO WITH THEM?',
      subheading: 'KINDS OF AGENTS PEOPLE CAN BUILD',
      bullets: [
        'Beginner: Study Planner Agent & Email Assistant Agent.',
        'Intermediate: Research Agent, Data Analysis Agent, Coding Agent, and GitHub Agent.',
        'Advanced: Multi-Agent Workflow — specialized research, analysis, and report-writing agents collaborating.',
      ],
    },
    {
      heading: 'WHERE CAN THEY DEPLOY AI AGENTS?',
      subheading: 'PROTOTYPE TO SELF-HOSTED',
      bullets: [
        'Prototype / Static / Scheduled: Local Laptop, GitHub Pages, GitHub Actions.',
        'Demo App / Web Service / Full Stack: Hugging Face Spaces, Render, Railway.',
        'Live API / Self-Hosted: Google Cloud Run & VPS / Own Server.',
      ],
    },
    {
      heading: 'WHAT IS CBE DEVS?',
      subheading: 'GDG PRE-DEVFEST × CBE DEVS — THANK YOU!',
      bullets: [
        '"A community to learn, build, share, and grow together."',
        'Tech Updates & Opinions · Paper Reading & Sharing · Community Projects · Events & Sessions.',
        'Interested in joining or collaborating? Connect with CBE DEVS × GDG Coimbatore.',
      ],
    },
  ],
};

async function generatePptx() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'CBE DEVS × GDG';
  pptx.company = 'CBE DEVS × Google Developer Groups';
  pptx.title = deck.title;
  pptx.subject = deck.topic;

  deck.slides.forEach((slideData, idx) => {
    const slide = pptx.addSlide();
    const isCover = idx === 0;
    slide.background = { color: isCover ? '1E1B4B' : 'F6F4FF' };

    slide.addText(`${slideData.subheading}  //  SLIDE ${String(idx + 1).padStart(2, '0')}`, {
      x: 0.7,
      y: 0.55,
      w: 11.9,
      h: 0.35,
      fontFace: 'Courier New',
      fontSize: 11,
      bold: true,
      color: isCover ? 'C4B5FD' : '5B21B6',
    });

    slide.addText(slideData.heading, {
      x: 0.7,
      y: 1.05,
      w: 11.9,
      h: 0.95,
      fontFace: 'Arial',
      fontSize: isCover ? 38 : 30,
      bold: true,
      color: isCover ? 'FFFFFF' : '14112E',
    });

    slide.addShape(pptx.ShapeType.line, {
      x: 0.7,
      y: 2.1,
      w: 11.9,
      h: 0,
      line: { color: isCover ? 'A78BFA' : '1E1B4B', width: 1.5 },
    });

    const bulletItems = slideData.bullets.map((b) => ({
      text: b,
      options: {
        bullet: { code: '25A0' },
        breakLine: true,
        paraSpaceAfter: 16,
      },
    }));

    slide.addText(bulletItems, {
      x: 0.8,
      y: 2.45,
      w: 11.6,
      h: 4.0,
      fontFace: 'Courier New',
      fontSize: 16,
      color: isCover ? 'EDE9FE' : '1E1B4B',
      valign: 'top',
    });

    slide.addText(`CBE DEVS × GDG PRE-DEVFEST — ${deck.title}`, {
      x: 0.7,
      y: 6.75,
      w: 11.9,
      h: 0.3,
      fontFace: 'Courier New',
      fontSize: 10,
      color: isCover ? 'A78BFA' : '6D28D9',
    });
  });

  await pptx.writeFile({ fileName: path.join(outDir, `${deck.id}.pptx`) });
}

function generatePdf() {
  return new Promise((resolve, reject) => {
    const filePath = path.join(outDir, `${deck.id}.pdf`);
    const doc = new PDFDocument({
      size: [960, 540],
      margin: 48,
      info: {
        Title: deck.title,
        Author: 'CBE DEVS × GDG',
        Subject: deck.topic,
      },
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    deck.slides.forEach((slide, idx) => {
      if (idx > 0) doc.addPage({ size: [960, 540], margin: 48 });
      const isCover = idx === 0;
      doc.rect(0, 0, 960, 540).fill(isCover ? '#1E1B4B' : '#F6F4FF');

      doc
        .fillColor(isCover ? '#C4B5FD' : '#5B21B6')
        .font('Courier-Bold')
        .fontSize(11)
        .text(`${slide.subheading}  //  SLIDE ${String(idx + 1).padStart(2, '0')}`, 56, 48);

      doc
        .fillColor(isCover ? '#FFFFFF' : '#14112E')
        .font('Helvetica-Bold')
        .fontSize(isCover ? 34 : 28)
        .text(slide.heading, 56, 84, { width: 848 });

      doc
        .moveTo(56, 148)
        .lineTo(904, 148)
        .strokeColor(isCover ? '#A78BFA' : '#1E1B4B')
        .lineWidth(1.5)
        .stroke();

      let y = 182;
      slide.bullets.forEach((bullet) => {
        doc.rect(58, y + 6, 7, 7).fill(isCover ? '#C4B5FD' : '#5B21B6');
        doc
          .fillColor(isCover ? '#EDE9FE' : '#1E1B4B')
          .font('Courier')
          .fontSize(15)
          .text(bullet, 82, y, { width: 810, lineGap: 5 });
        y += 88;
      });

      doc
        .fillColor(isCover ? '#A78BFA' : '#6D28D9')
        .font('Courier')
        .fontSize(10)
        .text(`CBE DEVS × GDG PRE-DEVFEST — ${deck.title}`, 56, 492);
    });

    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

async function main() {
  await generatePptx();
  await generatePdf();
  console.log(`Generated ${deck.id}.pptx and ${deck.id}.pdf (${deck.slides.length} slides)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
