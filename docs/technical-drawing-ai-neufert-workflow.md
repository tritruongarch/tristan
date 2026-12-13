# Arch Tristan — Technical Drawing AI

## A Neufert-Based Architectural Workflow

> **Human-led. AI-assisted. Dimension-checked.**  
> A practical workflow for turning architectural intent into clear, coordinated and reviewable technical drawings.

**Created by Truong Minh Tri (Trí)** — architect, architectural visualiser and interior designer based in Rach Gia, Vietnam.  
GitHub: [@tritruongarch](https://github.com/tritruongarch) · Repository: [tritruongarch/tristan](https://github.com/tritruongarch/tristan)

---

## Overview

Arch Tristan is a flagship documented workflow for technical architectural drawing. It combines three complementary strengths:

1. **Architectural judgement** — the architect defines the brief, spatial intent, priorities and final decisions.
2. **Neufert-based dimensional thinking** — established ergonomic and spatial references help test whether rooms, circulation, furniture, fixtures and clearances work in real use.
3. **AI-assisted production** — AI supports research, option studies, drawing checklists, annotation drafts, consistency reviews and documentation, while the architect remains responsible for verification and issue.

The goal is not to automate professional responsibility. The goal is to make good drawing practice faster to apply, easier to audit and harder to overlook.

## What this workflow is designed to improve

- **Clarity:** every drawing has a defined purpose, scale, status and audience.
- **Dimensional confidence:** critical clearances are checked before drawings are issued.
- **Coordination:** plans, sections, elevations, details and schedules are reviewed as one package.
- **Consistency:** naming, layers, dimensions, notes and revisions follow repeatable rules.
- **Reviewability:** assumptions, open questions and AI-generated suggestions are recorded instead of hidden.
- **Speed with control:** AI accelerates repetitive analysis without replacing site knowledge, codes or professional sign-off.

## Core principles

| Principle | In practice |
| --- | --- |
| Architect in command | AI proposes; the architect disposes. No AI output becomes a construction instruction without review. |
| Dimensions before decoration | Spatial performance, access, structure and services are resolved before presentation polish. |
| Neufert as a reference, not a substitute | Ergonomic data informs design, but local regulations, project requirements and manufacturer data prevail. |
| One source of truth | The current CAD/BIM model and issued drawing register control the package. |
| Check the interfaces | Doors, stairs, wet areas, structure, ceilings and services receive special coordination attention. |
| Record every assumption | Unknowns are listed, assigned and closed before issue whenever possible. |

## The workflow

### 1. Define the brief and drawing purpose

Capture the information that determines every later decision:

- project type, location, stage and intended drawing use;
- site dimensions, survey information, orientation and constraints;
- client requirements, occupancy, accessibility needs and budget priorities;
- applicable local codes, planning controls and approval requirements;
- required drawings, scales, file formats and issue dates;
- known risks, missing information and decisions still required.

**Output:** a concise drawing brief, input register and open-questions list.

### 2. Build the dimensional framework

Before detailed drafting, establish the spatial skeleton:

- structural grid and primary wall zones;
- floor-to-floor heights, ceiling zones and service space;
- circulation routes, door swings and accessible clearances;
- stair, ramp, lift and sanitary-core requirements;
- furniture, equipment and fixture envelopes;
- minimum room dimensions and usable clear areas.

Neufert references are used at this stage to challenge optimistic layouts early, when changes are still inexpensive.

**Output:** a dimensioned spatial framework with critical clearances identified.

### 3. Use AI for structured option studies

AI is most useful when the question is precise. Typical tasks include:

- comparing layout options against the same brief and constraints;
- generating room-data and drawing-content checklists;
- identifying likely coordination conflicts for architect review;
- drafting notes, legends, schedules and revision summaries;
- summarising consultant comments into an action list;
- checking whether the same dimension or label is described consistently across documents.

Every AI response is treated as a draft hypothesis. Dimensions, code references and product data must be verified against authoritative project sources.

**Output:** reviewed options, decisions log and updated drawing checklist.

### 4. Draft in CAD/BIM with controlled standards

Production follows a consistent drawing system:

- agreed units, origin, levels, grids and north point;
- standard layers, line weights, text styles and dimension styles;
- reusable blocks, families, symbols and title blocks;
- clear distinction between existing, proposed, demolished and future work;
- dimensions placed to support setting out, not merely to decorate the sheet;
- references between plans, sections, elevations, details and schedules.

**Output:** a coordinated draft drawing package.

### 5. Run the Neufert and usability review

The package is checked room by room and route by route:

- [ ] Entry, corridor and doorway clear widths
- [ ] Door swings, handle clearances and furniture conflicts
- [ ] Stair width, tread, riser, landing and headroom
- [ ] Kitchen work zones, appliance clearances and storage access
- [ ] Bathroom fixture spacing, shower access and maintenance zones
- [ ] Bedroom furniture layouts and wardrobe access
- [ ] Workspace, seating and table clearances
- [ ] Accessible routes, turning spaces and reachable controls
- [ ] Parking, bicycle storage and vehicle manoeuvring where relevant
- [ ] Cleaning, maintenance and replacement access

A dimension is accepted only when it also works with structure, finishes, services, tolerances and real human movement.

**Output:** marked-up drawings and a closed or explicitly carried-forward issues list.

### 6. Coordinate the full package

Cross-check the drawings as a single system:

- plan dimensions against sections and elevations;
- openings against door, window and finish schedules;
- ceiling heights against beams, ducts, lights and access panels;
- wet-area falls, waterproofing extents and drainage points;
- structural elements against architectural clearances;
- electrical, plumbing and mechanical locations against furniture and joinery;
- sheet numbers, drawing titles, scales, revisions and references.

**Output:** a coordinated pre-issue package with conflicts resolved or assigned.

### 7. Quality-check, issue and learn

Before issue, confirm:

- [ ] Correct project, stage, date, revision and drawing status
- [ ] All dimensions are legible and traceable to the model or survey
- [ ] Notes do not contradict the drawn information
- [ ] Schedules match the plans and elevations
- [ ] Unresolved items are clearly marked and communicated
- [ ] PDF and native files are exported from the same revision
- [ ] The issue register records recipient, purpose and file set

After issue, recurring comments are converted into checklist improvements for the next project.

## Structured AI prompt framework

Use a consistent brief so AI assistance remains specific and reviewable:

```text
Role: Act as an architectural technical-drawing reviewer.
Project: [type, location, stage]
Drawing: [sheet number, title, scale, revision]
Objective: [the exact decision or check required]
Known constraints: [site, structure, codes, budget, client requirements]
Reference basis: Neufert ergonomic principles, checked against local rules.
Task: Identify dimensional, circulation, coordination and annotation risks.
Output: Table with Location | Observation | Risk | Suggested check | Priority.
Rules: Do not invent dimensions, regulations or product data.
Mark every unverified item as "VERIFY".
```

This format keeps AI output focused on evidence, risk and next actions rather than unsupported certainty.

## Drawing package checklist

Depending on project stage and scope, the package may include:

- site and context plan;
- demolition and existing-conditions drawings;
- general arrangement plans;
- reflected ceiling plans;
- roof plan and drainage strategy;
- elevations and sections;
- stair, bathroom, kitchen and joinery details;
- wall, floor, ceiling and waterproofing details;
- door, window, finishes, sanitaryware and equipment schedules;
- setting-out information;
- drawing register and revision history.

## Quality gates

| Gate | Question that must be answered |
| --- | --- |
| Brief gate | Do we know what this drawing must achieve and for whom? |
| Dimension gate | Do the critical spaces and clearances work for real users? |
| Coordination gate | Do all drawings and schedules describe the same building? |
| Compliance gate | Have local requirements and consultant inputs been checked? |
| Issue gate | Is the revision complete, traceable and safe to release for its stated purpose? |

## File and revision discipline

A simple naming pattern keeps packages understandable:

```text
PROJECT_STAGE_DISCIPLINE_SHEET-TITLE_REVISION_STATUS
Example: TRISTAN_DD_ARCH_A-101_GROUND-FLOOR-PLAN_R03_IFR
```

Recommended status labels include `WIP` (work in progress), `IFR` (issued for review), `IFC` (issued for construction) and `AS-BUILT`, adapted to the project’s contractual requirements.

## About this repository

This repository presents the workflow and hosts **Earth-Vortex**, an interactive Three.js/GSAP visual prototype exploring atmosphere, motion and spatial perception. Earth-Vortex is a creative-technology companion to the drawing workflow: one explores how space is experienced, the other how space is documented and built.

- Workflow page: `docs/technical-drawing-ai-neufert-workflow.md`
- Interactive prototype: `index.html` and `src/`
- Project overview and local setup: [`README.md`](../README.md)

## Roadmap

- Add reusable room-data and drawing-review checklists.
- Publish sample prompt packs for plans, sections, details and schedules.
- Add anonymised before/after drawing-review examples.
- Develop a lightweight dimensional-check assistant for common room types.
- Connect the workflow to CAD/BIM templates and sheet-register automation.

## Professional responsibility

Neufert is a respected architectural reference, and AI can be a powerful assistant. Neither replaces local building regulations, site verification, engineering design, manufacturer instructions or the judgement of qualified professionals. All dimensions and technical decisions must be verified for the specific project before construction.

---

**Arch Tristan** — clear drawings, checked dimensions, coordinated decisions.
