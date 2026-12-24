# Multi-View Drawing and Neufert Section Perspective

This sheet defines the standard multi-view drawing set for Arch Tristan and the Neufert-based section perspective that accompanies it. It is a drawing specification and checking template: project dimensions must come from the approved brief or survey, never from this document. Unknown values stay marked `TBC`.

## Sheet layout

```text
+--------------------------------+--------------------------------+
| A. PLAN                        | B. ELEVATION                   |
| grids, walls, openings,        | levels, openings, materials,   |
| furniture, circulation         | vertical dimensions            |
+--------------------------------+--------------------------------+
| C. SECTION                     | D. SECTION PERSPECTIVE         |
| cut line A-A, structure,       | cutaway view from the same     |
| headroom, stair/level changes  | section line, human scale,     |
|                                | furniture and clearances       |
+--------------------------------+--------------------------------+
| Title block: project | scale | date | revision | drawn/checked  |
+-----------------------------------------------------------------+
```

## View coordination

```mermaid
flowchart LR
    Plan["A. Plan"] --> Elevation["B. Elevation"]
    Plan --> Section["C. Section A-A"]
    Section --> Perspective["D. Section perspective"]
    Elevation --> Check["Coordination check"]
    Perspective --> Check
```

| View | Must show | Coordinated with |
| --- | --- | --- |
| A. Plan | Grid, walls, openings, door swings, furniture, circulation, north point, section line A-A | Elevation openings; section cut position |
| B. Elevation | Floor levels, opening heights, parapet/roof line, materials, vertical dimensions | Plan widths; section levels |
| C. Section | Structure, floor build-up, ceiling/headroom, stair, level changes, cut elements in heavy line | Plan cut line; elevation levels |
| D. Section perspective | The same cut as C, seen in perspective: space depth, human figures for scale, furniture, light direction | Section C geometry; plan furniture layout |

## Neufert section-perspective rules

1. **One cut, two readings.** The section perspective uses exactly the section line A-A from the plan; do not move the cut for a prettier view without issuing a new section.
2. **Human scale first.** Place standing and seated figures at the key clearances (door, stair, counter, seating) so ergonomic fit can be read at a glance, following Neufert's human-dimension approach.
3. **Clearance envelopes.** Draw the required clear space around furniture and fixtures as a light envelope; any overlap with walls, door swings, or circulation is a coordination issue to resolve, not to hide.
4. **No invented dimensions.** Every dimension on the sheet traces to the brief, survey, or an approved standard reference recorded in the table below. Missing values are `TBC`.
5. **Line-weight hierarchy.** Cut elements heaviest, visible edges medium, hidden/background elements lightest; the perspective keeps the same hierarchy as the section.
6. **Light and depth.** Show the main light source direction; keep background elements lighter so the cut space reads first.

## Dimension and clearance register

Record the source of every checked dimension before the sheet is issued.

| Item | Required value | Source (brief / survey / Neufert reference) | Shown in view | Checked |
| --- | --- | --- | --- | --- |
| Room width / depth | TBC | TBC | A, C, D | [ ] |
| Ceiling height / headroom | TBC | TBC | B, C, D | [ ] |
| Door clear opening | TBC | TBC | A, B, D | [ ] |
| Circulation width | TBC | TBC | A, D | [ ] |
| Stair tread / riser / headroom | TBC | TBC | A, C, D | [ ] |
| Furniture clearances | TBC | TBC | A, D | [ ] |
| Worktop / counter height | TBC | TBC | C, D | [ ] |

## Issue checklist

- [ ] Section line A-A is marked on the plan and matches views C and D.
- [ ] Plan, elevation, and section dimensions agree; conflicts are listed, not silently resolved.
- [ ] Human figures and clearance envelopes are shown in the section perspective.
- [ ] Every dimension has a recorded source; no value was invented.
- [ ] Title block shows project, scale, date, revision, and checker.
- [ ] A human has reviewed the sheet before publication or construction use.
