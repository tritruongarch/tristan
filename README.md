<div align="center">

# Arch Tristan

### Technical Drawing AI · Neufert-Based Architectural Workflow

**Human-led. AI-assisted. Dimension-checked.**

A flagship workflow by architect **Truong Minh Tri** for producing clear, coordinated and reviewable architectural technical drawings.

[**Read the full workflow →**](docs/technical-drawing-ai-neufert-workflow.md)

</div>

---

## About the project

**Arch Tristan** brings together architectural judgement, Neufert-based dimensional thinking and carefully controlled AI assistance. The workflow is designed to help architects move from brief and spatial intent to a coordinated drawing package without losing sight of the details that determine whether a building works in real life: clearances, circulation, accessibility, structure, services, maintenance and buildability.

AI is used as a structured assistant for option studies, checklists, annotation drafts, consistency reviews and documentation. It does not replace the architect, local regulations, engineering input or project-specific verification.

> **AI proposes. The architect disposes.**

## Why this workflow

- **Dimension-first design** — test rooms, routes, furniture and fixtures against human use before presentation polish.
- **Neufert-informed reviews** — use established ergonomic references to challenge weak layouts early.
- **Coordinated packages** — review plans, sections, elevations, details and schedules as one system.
- **Repeatable quality gates** — check the brief, dimensions, coordination, compliance and issue status in sequence.
- **Traceable decisions** — record assumptions, open questions, revisions and unresolved items.
- **Faster production with professional control** — automate repetitive analysis, never professional responsibility.

## Workflow at a glance

| Stage | Focus | Key output |
| --- | --- | --- |
| 1. Brief | Purpose, site, constraints, codes and deliverables | Drawing brief and open-questions list |
| 2. Dimensional framework | Grid, heights, circulation and critical clearances | Dimensioned spatial skeleton |
| 3. AI-assisted studies | Options, checklists and risk identification | Reviewed options and decisions log |
| 4. CAD/BIM drafting | Standards, layers, symbols and references | Coordinated draft package |
| 5. Neufert review | Ergonomics, access and usability | Marked-up drawings and issues list |
| 6. Coordination | Architecture, structure and services interfaces | Pre-issue package |
| 7. QA and issue | Revision, status, register and release control | Issued drawing set |

The complete method—including room-by-room checks, quality gates, file discipline and a structured AI prompt framework—is documented in:

### [Technical Drawing AI — Neufert-Based Architectural Workflow](docs/technical-drawing-ai-neufert-workflow.md)

## Core principles

1. **Architect in command** — final technical decisions remain with qualified professionals.
2. **Dimensions before decoration** — spatial performance is resolved before visual refinement.
3. **Neufert as a reference, not a substitute** — local codes, project requirements and manufacturer data prevail.
4. **One source of truth** — the current CAD/BIM model and drawing register control the package.
5. **Check the interfaces** — doors, stairs, wet areas, ceilings, structure and services receive special attention.
6. **Record every assumption** — unknowns are assigned and closed, not hidden in the drawings.

## Interactive companion: Earth-Vortex

This repository also contains **Earth-Vortex**, an interactive visual prototype exploring atmosphere, motion and spatial perception. It complements the technical-drawing workflow from the experiential side of architecture: one project explores how space is perceived; the other defines how space is documented, coordinated and built.

Earth-Vortex currently includes:

- a particle-based Earth rendered with Three.js;
- atmospheric glow and post-processing effects;
- drag-to-rotate and scroll-to-zoom interaction;
- a cinematic GSAP introduction;
- procedurally generated ambient audio;
- keyboard shortcuts and a full-screen interface.

## Technology

- **Three.js** — real-time 3D rendering
- **GSAP** — animation and interface motion
- **Vite** — local development and production builds
- **JavaScript, HTML and CSS** — application and interface layer
- **GitHub Actions** — repository automation and GitHub Pages deployment workflow

## Run locally

```bash
git clone https://github.com/tritruongarch/tristan.git
cd tristan
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Repository guide

```text
.
├── docs/
│   └── technical-drawing-ai-neufert-workflow.md  # Full workflow and QA method
├── src/                                          # Earth-Vortex source code
├── index.html                                    # Interactive prototype entry point
├── package.json                                  # Scripts and dependencies
└── vite.config.js                                # Vite configuration
```

## Roadmap

- [ ] Add reusable room-data and drawing-review checklists
- [ ] Publish prompt packs for plans, sections, details and schedules
- [ ] Add anonymised before/after drawing-review examples
- [ ] Develop a lightweight dimensional-check assistant for common room types
- [ ] Connect the workflow to CAD/BIM templates and sheet-register automation

## Author

**Truong Minh Tri**  
Architect · Architectural Visualiser · Interior Designer  
Rach Gia, Vietnam

GitHub: [@tritruongarch](https://github.com/tritruongarch)

YouTube: [@AicreatorAiconcept](https://www.youtube.com/@AicreatorAiconcept)

## Professional note

Neufert is a respected architectural reference and AI can be a powerful assistant. Neither replaces local building regulations, site verification, engineering design, manufacturer instructions or the judgement of qualified professionals. Verify all dimensions and technical decisions for the specific project before construction.

---

<div align="center">

**Arch Tristan — clear drawings, checked dimensions, coordinated decisions.**

</div>

## AI workspaces and rules

- [Meta AI Space — Prompt Relay Board](docs/meta-ai-prompt-relay-board.md)
- [Claude Optimization and Rules](docs/claude-optimization-and-rules.md)


- [Multi-View Drawing and Neufert Section Perspective](docs/multi-view-and-neufert-section-perspective.md)


## Language

All content in this repository is written in English: documentation, user interface text, code comments, and commit messages. Proper names are written without diacritics (for example, Truong Minh Tri) so the whole repository stays in plain English text.

