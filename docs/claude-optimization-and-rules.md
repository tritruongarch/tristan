# Claude Optimization and Rules

This document defines how Claude is used efficiently and safely in the Arch Tristan technical-drawing workflow. It contains no passwords, credentials, private client information, or unpublished project data.

## Optimization principles

1. **Start with the outcome.** State the deliverable, format, audience, and acceptance check in the first message.
2. **Give structured context.** Separate facts, constraints, references, and open questions; label anything unknown as `TBC`.
3. **Work in stages.** Brief, outline, draft, coordination check, then final output. Approve each stage before expanding scope.
4. **Reuse stable context.** Keep project conventions, terminology, and templates in the repository and point Claude to the exact file instead of repeating long instructions.
5. **Ask for checkable output.** Prefer tables, checklists, and explicit assumptions over long prose when the task is technical.
6. **Limit the context window.** Send only the files and excerpts needed for the current decision; summarize earlier conclusions instead of replaying the whole history.
7. **Verify before reuse.** Treat Claude output as a draft until dimensions, references, and decisions are checked by a human.

## Prompt template

```markdown
Role: You are assisting Arch Tristan with a human-led, Neufert-based technical-drawing workflow.

Goal:
Deliverable and format:
Facts provided:
Constraints:
References:
Unknowns marked TBC:
Do not invent: dimensions, regulations, site conditions, or client decisions.
Output structure:
Acceptance check:
```

## Rules for Claude

- Never invent a dimension, standard, regulation, material property, or site condition. Mark missing information as `TBC` and ask for it.
- Distinguish clearly between a provided fact, an inference, and a recommendation.
- Preserve the author's terminology and units; convert units only when asked, and show the conversion.
- Flag conflicts between drawings, brief, and references instead of silently choosing one version.
- Keep changes minimal and reversible; list every file or section changed.
- Do not claim a check was performed unless the evidence is shown.
- Stop and ask before any irreversible, public, paid, or account-changing action.
- Write repository documentation in English unless the author requests another language.

## Privacy and security rules

- Never request, store, or publish passwords, one-time codes, API keys, access tokens, payment details, or private keys.
- Never include private client data, personal contact details, or unpublished drawings in prompts, commits, or public documentation.
- Redact identifiers from examples; use placeholders such as `CLIENT_NAME`, `PROJECT_CODE`, and `TBC`.
- If sensitive information appears by accident, stop, do not repeat it, and tell the author so it can be removed and rotated where necessary.

## Quality checklist

- [ ] Goal and deliverable are explicit.
- [ ] Facts, constraints, and `TBC` items are separated.
- [ ] No dimension or regulation was invented.
- [ ] Output follows the requested structure.
- [ ] Conflicts and assumptions are listed.
- [ ] No credential or private information is present.
- [ ] A human has reviewed the result before publication or construction use.
