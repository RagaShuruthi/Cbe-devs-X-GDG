# CBE DEVS × GDG — Community Hub

A full-width, cosmic-themed Community Hub for **CBE DEVS × Google Developer Groups (GDG)** built for the **AI Agents: From Architecture to Deployment** session.

## Features

- **Homepage**: Full-width Hero, **About Our Community** section, four **Takeaways** navigation cards (**PPT**, **Resources**, **Tasks**, **Community Projects**), Session Feedback callout, and the **COME MAKE NOISE.** footer.
- **PPT (`#/ppt`)**: Embedded 21-page PDF viewer, exact slide-by-slide image preview (`slide-01.png` – `slide-21.png`), Fullscreen mode, and direct `.pdf` / `.pptx` downloads.
- **Resources (`#/resources`)**: Searchable and filterable **AI Agents Reference Library** featuring 47 curated resources (research papers, harness & engineering blogs, evaluation & reliability guides, open-source frameworks, free courses, and deployment docs) plus a 6-step Learning Roadmap.
- **Tasks (`#/tasks`)**: Two hands-on workshop challenges (**Build. Experiment. Deploy.**):
  - **Task 01**: Build an AI Agent from First Principles with `cbe-agent-core.zip` download, copyable build prompt, and Google Antigravity link.
  - **Task 02**: From Local Agent to Live Deployment using `https://github.com/Jayaragul/cbe-devs-new`, copyable deployment prompt, GitHub Pages, and GitHub Actions automation.
- **Community Projects (`#/projects`)**:
  - **01 — THE VISSION** (*AI News Agent*)
  - **02 — CertiBatch Pro** (*Automation & Developer Tools*)

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
