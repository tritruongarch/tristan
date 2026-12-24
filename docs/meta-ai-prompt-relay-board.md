# Meta AI Space — Prompt Relay Board

This document defines the Meta AI space for Arch Tristan as a prompt relay board: a shared staging area where a prompt is prepared, checked, handed to Meta AI, and returned for human review before it is used in the technical-drawing workflow.

## Purpose

- Keep prompts traceable instead of scattered across chats.
- Separate drafting from approval: no relayed prompt is treated as approved until a human reviews it.
- Preserve the source brief, constraints, and output together so a later revision can be audited.

## Board stages

| Stage | Meaning | Exit check |
| --- | --- | --- |
| Intake | The brief, source files, and constraints are recorded. | Goal and inputs are explicit. |
| Draft prompt | The prompt for Meta AI is written in English. | No invented dimensions, standards, or site facts. |
| Human review | The author checks scope, terminology, and safety limits. | Prompt is approved for relay. |
| Relay to Meta AI | The approved prompt is sent to the Meta AI space. | Date, prompt version, and destination are logged. |
| Returned output | Meta AI output is pasted or linked back here. | Output is marked unreviewed. |
| Verified | Output is checked against the brief and the Neufert-based workflow. | Accepted, revised, or rejected with a reason. |
| Archived | The final prompt and outcome are kept for reference. | Links and version history are complete. |

## Relay entry template

Copy this block for each relay:

```markdown
### Relay YYYY-MM-DD — Short title

- Status: Intake / Draft prompt / Human review / Relayed / Returned / Verified / Archived
- Owner:
- Source brief:
- Inputs and references:
- Constraints (dimensions, standards, exclusions):
- Prompt version:

#### Prompt sent to Meta AI

> Paste the exact approved prompt here.

#### Returned output

> Paste or link the returned output here. Mark it unreviewed until checked.

#### Human verification

- Checked against brief: yes / no
- Dimension and coordination check: yes / no / not applicable
- Decision: accepted / revise / rejected
- Notes:
```

## Operating rules

1. Write relay prompts in English unless the source material requires another language.
2. Never invent a dimension, regulation, or site condition; mark missing information as `TBC`.
3. Keep the exact prompt that was sent; create a new version instead of editing history silently.
4. Treat every returned output as a draft until a human verifies it.
5. Do not paste private client data, credentials, or unpublished drawings into the board.

## Current board

| Date | Relay | Status | Owner | Notes |
| --- | --- | --- | --- | --- |
| 2026-12-24 | Meta AI prompt relay board created | Verified | Arch Tristan | Initial board added to the repository. |
