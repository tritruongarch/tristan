# NEON — An 8-Minute Architectural Film

> **Format:** 8 minutes · 24 segments × 20 seconds · 16:9 · cinematic architectural short film  
> **Language:** Architectural English (voice-over, captions and generation prompts)  
> **Source conversation:** https://gemini.google.com/app/860857c5cf7aac39  
> **Status:** Production script and AI-video workflow. This document is a shooting / generation plan, not a claim that any segment has already been rendered or approved.

## 1. Logline and design thesis

A young architect crosses a rain-lit coastal city, a luminous bridge and a monumental stone-hand bridge to recover a brass key and a rolled drawing. The journey turns neon, glass, steel, stone and water into one continuous architectural section: **threshold → circulation → structure → light → memory → release**.

**Visual thesis:** neon is not decoration. It is a wayfinding line drawn through the city — first as signage and reflection, then as a structural edge, finally as a single point of warm light.

**Narrative arc:**

1. **Act I — The City Threshold (SG01–SG06):** arrival, rain, signage, the cafe clue and the first key image.
2. **Act II — The Bridge as Structure (SG07–SG16):** deck, cable stays, pylon, stone hands, ascent and the drawing tube.
3. **Act III — Light and Return (SG17–SG24):** fog, sunrise, the opened drawing, descent, the quiet city and the final wide shot.

## 2. Continuity anchors

### Lead character — Neon

- Young East Asian architect in her late twenties; long dark hair; calm, observant expression.
- **Wardrobe lock:** oversized black leather jacket, white top, black trousers, dark boots; small dark shoulder bag.
- **Face lock:** use one approved reference portrait for every generation. Do not rely on text alone for identity. Reject any frame in which the face, hairstyle or wardrobe drifts.
- Performance: restrained and architectural — looking, measuring with the eyes, touching materials, walking with intent. No exaggerated acting.

### Locations

- **L1 — Neon station / underpass:** wet concrete, tiled wall, pink and cyan signage, shallow puddles.
- **L2 — Rain cafe:** warm timber interior, large glazing, condensation, a brass key on the table.
- **L3 — Golden Bridge:** curved pedestrian deck held by two monumental weathered stone hands; sea of cloud below.
- **L4 — Cable-stayed bridge:** white pylon, fan of stay cables, wet deck, river and city lights.
- **L5 — Rooftop / studio threshold:** parapet, drawing table, dawn skyline.

### Recurring props

- **P1:** brass key with a round bow.
- **P2:** rolled architectural drawing in a matte black tube.
- **P3:** transparent umbrella.
- **P4:** sketchbook with a bridge section drawn in ink.

## 3. Global image and sound rules

- Photorealistic cinematic image; 35 mm anamorphic character; shallow depth of field only where the architecture remains legible.
- Palette: deep blue-black night, magenta-pink and cyan neon, warm amber practicals, pale stone, white steel; dawn shifts to pearl grey and soft gold.
- Rain is a material, not an effect: wet stone, reflective deck, droplets on glass, mist at the parapet.
- Camera movement must reveal space: slow push-in, lateral tracking along a facade, crane over a parapet, or a measured pan across a structural bay. No random orbiting.
- Every segment ends on a stable frame that can match-cut to the next segment (same screen direction, light colour or prop).
- Sound: location ambience first (rain, footsteps, cable hum, distant traffic), then a sparse piano / synth score. Voice-over stays dry, close and quiet.
- Captions: short architectural statements, sentence case, lower third, never covering the subject's face or the key structure.

**Master negative prompt (append to every generation):**

```text
no identity change, no wardrobe change, no extra fingers, no deformed hands,
no warped architecture, no bent columns, no duplicated cables, no illegible signage
as the focal point, no cartoon, no illustration, no oversaturated HDR, no lens flare
covering the face, no watermark, no text artefacts
```


## 4. Quality gates G0–G6

No segment advances to the next gate until the current gate passes. A failed gate returns the segment to generation; it is never fixed by editing around the defect.

| Gate | Check | Pass condition | If it fails |
|---|---|---|---|
| **G0 — Brief lock** | Segment purpose, location, prop and caption are fixed before generation | One clear architectural idea per segment | Rewrite the segment brief; do not generate |
| **G1 — Identity lock** | Face, hair and wardrobe match the approved reference | Neon is recognisable in first, middle and last frames | Regenerate with the reference image; tighten the prompt |
| **G2 — Architecture lock** | Structure is buildable and legible: columns vertical, cables continuous, deck and parapet coherent | No warped geometry, no duplicated or floating elements | Regenerate; simplify the camera move |
| **G3 — Light and material** | Neon colour, wet reflections, stone / steel / glass read as real materials | Palette matches the act; no plastic or HDR look | Adjust lighting words and negative prompt |
| **G4 — Motion and continuity** | Camera path, screen direction and end frame match the neighbouring segments | Clean match-cut in and out; no morphing hands or props | Trim to the stable portion or regenerate |
| **G5 — Sound and caption** | Voice-over, ambience, music and on-screen text agree with the image | Caption legible, VO intelligible, no clipping | Re-mix; shorten the caption |
| **G6 — Final QC** | Full 8-minute timeline reviewed at 100% with sound | 24 × 20 s, consistent grade, no artefacts, correct export settings | Fix the named segment only, then re-run G4–G6 |

## 5. Production workflow

1. **Lock references (G0–G1):** approve one portrait of Neon, one frame per location (L1–L5) and one frame per prop (P1–P4). Store them with the segment number they serve.
2. **Storyboard stills:** generate one key still per segment first. Approve composition, structure and palette before any video generation.
3. **Generate in act order:** SG01–SG06, then SG07–SG16, then SG17–SG24. Keep the same seed family, aspect ratio and negative prompt within an act.
4. **Review gates per segment:** run G1–G4 on every take; keep only takes that pass all four. Log the take ID, prompt version and gate result.
5. **Assemble:** cut on match frames (prop, light colour or screen direction). Add ambience, then music, then voice-over, then captions (G5).
6. **Grade once, globally:** one night grade for Act I–II, one dawn grade for Act III; do not grade segment by segment.
7. **Final QC and export (G6):** watch the full film without pausing, then check each join. Export 16:9 master plus a captioned version; archive prompts, references and gate log with the master.

**File naming:** `NEON_SG01_take03_G4-pass.mp4`, `NEON_SG01_prompt-v2.txt`, `NEON_gate-log.csv`.

## 6. Segment script — Act I: The City Threshold

### SG01 · 00:00–00:20 · Arrival under neon

- **Visual / camera:** Wide shot of the wet station forecourt; Neon enters frame left under a transparent umbrella. Slow push-in as pink and cyan signs reflect in the puddles.
- **Voice-over:** "Every city has a threshold. Mine was lit in neon."
- **On-screen:** NEON — an architectural film in eight minutes
- **Audio:** Rain, distant traffic, a single piano note.
- **Generation prompt:** `cinematic wide shot, young East Asian architect in black leather jacket with transparent umbrella entering a rain-soaked neon station forecourt at night, pink and cyan signage reflected in wet concrete, slow push-in, photorealistic, 16:9`
- **Reject if:** signage becomes the subject, umbrella spokes deform, or the face is unreadable.

### SG02 · 00:20–00:40 · The tiled wall

- **Visual / camera:** Lateral tracking shot along a glazed-tile underpass wall; Neon walks right to left, reading the wall like a drawing.
- **Voice-over:** "I read walls the way other people read letters."
- **On-screen:** Threshold · material · light
- **Audio:** Footsteps on wet tile, muffled train passing above.
- **Generation prompt:** `lateral tracking shot, architect walking beside a wet glazed-tile underpass wall washed in cyan neon, reflections sliding across the tiles, photorealistic cinematic night scene`
- **Reject if:** tile grid warps or walking direction reverses mid-take.

### SG03 · 00:40–01:00 · Cafe window

- **Visual / camera:** Through rain-streaked cafe glazing, Neon sits at a timber table; warm interior against the blue street. Slow arc to reveal the brass key.
- **Voice-over:** "Someone had left me a key, and no address."
- **On-screen:** The clue is a detail
- **Audio:** Cafe murmur, cup on saucer, rain on glass.
- **Generation prompt:** `view through rain-streaked cafe glass, young architect at a warm timber table, brass key beside a cup, amber interior light against blue neon street, slow camera arc, photorealistic`
- **Reject if:** the key is not legible or glass reflections cover the face.

### SG04 · 01:00–01:20 · The key, measured

- **Visual / camera:** Macro shot: fingers turn the brass key; beside it, the sketchbook shows a bridge section in ink. Rack focus from key to drawing.
- **Voice-over:** "A key is a section through a promise."
- **On-screen:** Detail 1:20 — brass, ink, paper
- **Audio:** Metal on timber, page turning, score enters quietly.
- **Generation prompt:** `macro shot of a brass key turning in a woman's fingers beside an ink bridge section in a sketchbook, warm practical light, rack focus, photorealistic`
- **Reject if:** fingers or key teeth deform.

### SG05 · 01:20–01:40 · Street of signs

- **Visual / camera:** Neon crosses a narrow street of layered signs; camera cranes up to show the street as a vertical section of light.
- **Voice-over:** "The city drew its own elevation, sign by sign."
- **On-screen:** Elevation — the street as facade
- **Audio:** Scooters, rain, neon hum.
- **Generation prompt:** `crane-up shot following an architect crossing a narrow neon street at night, layered signage, wet asphalt reflections, cinematic photorealism`
- **Reject if:** signs turn into gibberish close-ups or the crane move stutters.

### SG06 · 01:40–02:00 · First sight of the bridge

- **Visual / camera:** At the river parapet, Neon stops; across the water, the lit bridge spans the frame. Static wide shot, her silhouette in the foreground.
- **Voice-over:** "Then the city gave me a line to follow."
- **On-screen:** Act II — the bridge as structure
- **Audio:** River, wind, score opens up.
- **Generation prompt:** `static wide shot, silhouetted architect at a river parapet looking across dark water to a luminous cable-stayed bridge at night, photorealistic, cinematic composition`
- **Reject if:** the bridge geometry is incoherent or the silhouette merges with the parapet.


## 7. Segment script — Act II: The Bridge as Structure

### SG07 · 02:00–02:20 · Onto the deck

- **Visual / camera:** Low tracking shot at deck level; Neon's boots cross wet steel plate, stay cables rising out of frame.
- **Voice-over:** "A bridge is a decision you can walk on."
- **On-screen:** Deck — load path begins
- **Audio:** Footsteps on steel, cable hum.
- **Generation prompt:** `low tracking shot of boots crossing a wet steel bridge deck at night, stay cables rising into darkness, neon reflections, photorealistic`
- **Reject if:** deck plate pattern repeats unnaturally or cables intersect the body.

### SG08 · 02:20–02:40 · Fan of cables

- **Visual / camera:** Tilt up along the fan of stay cables to the white pylon; Neon small at the base, giving scale.
- **Voice-over:** "Every cable is a sentence in tension."
- **On-screen:** Tension — stay cables
- **Audio:** Wind through cables, distant traffic below.
- **Generation prompt:** `tilt-up shot along a fan of white stay cables to a tall bridge pylon at night, lone architect at the base for scale, photorealistic architectural cinematography`
- **Reject if:** cables duplicate, bend or detach from the pylon.

### SG09 · 02:40–03:00 · Mid-span

- **Visual / camera:** Neon leans on the parapet at mid-span; city lights double in the river. Slow dolly-in to a medium close-up.
- **Voice-over:** "At mid-span, the city finally held still."
- **On-screen:** Mid-span — the longest silence
- **Audio:** River below, score thins to one line.
- **Generation prompt:** `medium shot of an architect leaning on a bridge parapet at mid-span at night, city lights reflected in the river, slow dolly-in, photorealistic`
- **Reject if:** parapet height changes or reflections shimmer unnaturally.

### SG10 · 03:00–03:20 · The drawing tube

- **Visual / camera:** At the far anchorage, a matte black drawing tube rests against the concrete plinth. Neon picks it up; the brass key fits its cap lock.
- **Voice-over:** "The key had never been for a door."
- **On-screen:** Prop lock — key and drawing tube
- **Audio:** Cap clicking open, paper shifting inside.
- **Generation prompt:** `architect picking up a matte black drawing tube at a concrete bridge anchorage and fitting a brass key into its cap, night, photorealistic close shot`
- **Reject if:** tube or key changes size between frames.

### SG11 · 03:20–03:40 · Into the cloud

- **Visual / camera:** Match-cut to the Golden Bridge: Neon steps onto the curved deck as cloud pours beneath the parapet.
- **Voice-over:** "Some bridges are held up by hands."
- **On-screen:** Golden Bridge — stone and cloud
- **Audio:** Wind, soft chimes, footsteps on deck boards.
- **Generation prompt:** `architect stepping onto a curved golden pedestrian bridge above a sea of cloud at dawn, monumental stone hands emerging from mist, photorealistic`
- **Reject if:** cloud clips through the deck or hands lose their stone texture.

### SG12 · 03:40–04:00 · The stone hands

- **Visual / camera:** Wide shot revealing both weathered stone hands cradling the deck; Neon walks the curve between them.
- **Voice-over:** "Structure can be tender. It only has to be honest."
- **On-screen:** Structure — support made visible
- **Audio:** Wind, score widens.
- **Generation prompt:** `wide shot of a curved bridge deck cradled by two monumental weathered stone hands above clouds, lone architect walking the curve, soft dawn light, photorealistic`
- **Reject if:** fingers merge into the deck or the curve kinks.

### SG13 · 04:00–04:20 · Touching stone

- **Visual / camera:** Close-up: Neon's palm rests on moss-flecked stone; camera pulls back to show hand, stone and deck in one section.
- **Voice-over:** "I trust what I can touch."
- **On-screen:** Material — stone, moss, skin
- **Audio:** Palm on stone, breath, wind drops.
- **Generation prompt:** `close-up of a woman's palm on weathered moss-flecked stone, camera pulling back to reveal a bridge deck above clouds, photorealistic`
- **Reject if:** hand anatomy deforms or stone turns to plastic.

### SG14 · 04:20–04:40 · The ascent

- **Visual / camera:** Tracking shot climbing the deck's curve; the horizon tilts gently as Neon rises above the cloud layer.
- **Voice-over:** "Every ascent is a section cut through fear."
- **On-screen:** Section — rising through cloud
- **Audio:** Footsteps, wind rising, score pulse.
- **Generation prompt:** `tracking shot climbing a curved bridge deck above clouds at dawn, architect rising into clear light, photorealistic cinematic movement`
- **Reject if:** horizon rolls unnaturally or walking gait breaks.

### SG15 · 04:40–05:00 · Summit pause

- **Visual / camera:** At the highest point Neon stops, tube on her shoulder, looking along the deck's vanishing curve. Long lens compression.
- **Voice-over:** "From here, the drawing and the world agree."
- **On-screen:** Datum — the high point
- **Audio:** Near silence, one chime.
- **Generation prompt:** `long-lens shot of an architect with a drawing tube standing at the summit of a curved bridge above clouds, deck curve compressed into the distance, photorealistic`
- **Reject if:** background curve contradicts the deck geometry.

### SG16 · 05:00–05:20 · Opening the drawing

- **Visual / camera:** On a parapet ledge, Neon unrolls the drawing; wind lifts its corner. The ink bridge section aligns with the real deck behind it.
- **Voice-over:** "It was my own drawing. I had only forgotten the way back."
- **On-screen:** Drawing — line meets structure
- **Audio:** Paper in wind, score returns warm.
- **Generation prompt:** `architect unrolling a large architectural drawing on a bridge parapet above clouds, ink bridge section aligning with the real deck behind, dawn light, photorealistic`
- **Reject if:** drawing lines crawl or paper behaves like cloth.


## 8. Segment script — Act III: Light and Return

### SG17 · 05:20–05:40 · Fog and first light

- **Visual / camera:** Fog thins over the deck; a warm rim of sunrise finds Neon's shoulder and the stone fingers.
- **Voice-over:** "Light is the last material. It arrives without weight."
- **On-screen:** Light — dawn grade begins
- **Audio:** Wind softening, distant birds.
- **Generation prompt:** `fog thinning over a curved bridge deck at sunrise, warm rim light on an architect and monumental stone fingers, photorealistic`
- **Reject if:** fog banding or blown highlights erase the structure.

### SG18 · 05:40–06:00 · The annotated drawing

- **Visual / camera:** Over-shoulder shot: Neon pencils a new line on the drawing — a small figure crossing the section.
- **Voice-over:** "So I drew myself back into the section."
- **On-screen:** Revision — the architect returns
- **Audio:** Pencil on paper, paper edge in breeze.
- **Generation prompt:** `over-shoulder shot of an architect pencilling a small figure onto a bridge section drawing at dawn, photorealistic, shallow depth of field`
- **Reject if:** pencil or fingers deform, or drawn lines move on their own.

### SG19 · 06:00–06:20 · Descent

- **Visual / camera:** Tracking shot descending the deck curve; cloud below turns gold, city reappears in the distance.
- **Voice-over:** "Going down is also a design decision."
- **On-screen:** Circulation — the return path
- **Audio:** Footsteps, score in a warmer key.
- **Generation prompt:** `tracking shot of an architect descending a curved bridge deck above golden cloud at sunrise, distant city emerging, photorealistic`
- **Reject if:** gait breaks or the deck slope changes mid-take.

### SG20 · 06:20–06:40 · Back across the river

- **Visual / camera:** On the cable-stayed bridge in early light, Neon walks toward camera; neon signs are off, steel is pale.
- **Voice-over:** "The bridge looked honest without its neon."
- **On-screen:** Structure in daylight
- **Audio:** Morning traffic, river, gulls.
- **Generation prompt:** `architect walking toward camera on a cable-stayed bridge in pale early light, white pylon and stay cables, photorealistic`
- **Reject if:** cables flicker or the face drifts from the reference.

### SG21 · 06:40–07:00 · The quiet street

- **Visual / camera:** The sign street from SG05, now washed and quiet; Neon passes shuttered facades, umbrella closed.
- **Voice-over:** "Every facade keeps a night it does not show."
- **On-screen:** Facade — the morning elevation
- **Audio:** Shutters opening, a broom on wet pavement.
- **Generation prompt:** `quiet neon street in early morning light, signs switched off, architect walking past shuttered facades with a closed umbrella, wet pavement, photorealistic`
- **Reject if:** signs relight or street layout contradicts SG05.

### SG22 · 07:00–07:20 · Cafe, again

- **Visual / camera:** Through the cafe glass, Neon leaves the brass key on the timber table for the next traveller; she smiles, barely.
- **Voice-over:** "A key is only useful if you pass it on."
- **On-screen:** Detail — the key returned
- **Audio:** Cafe murmur, key set down on timber.
- **Generation prompt:** `view through cafe glass, architect placing a brass key on a timber table in morning light, subtle smile, photorealistic`
- **Reject if:** key duplicates or expression turns theatrical.

### SG23 · 07:20–07:40 · Studio threshold

- **Visual / camera:** Rooftop parapet at sunrise; Neon pins the drawing to a board, skyline behind it, and steps back to look.
- **Voice-over:** "Now the drawing could become a building."
- **On-screen:** From section to city
- **Audio:** Pins into board, city waking below.
- **Generation prompt:** `architect pinning a large bridge drawing to a board on a rooftop at sunrise, skyline behind, photorealistic wide shot`
- **Reject if:** drawing flaps unnaturally or skyline geometry warps.

### SG24 · 07:40–08:00 · Final wide shot

- **Visual / camera:** Slow crane-out: rooftop, river, both bridges and the waking city in one frame; a single warm window light answers the last neon sign switching off. Hold, then fade.
- **Voice-over:** "Neon fades. The line remains."
- **On-screen:** NEON — end
- **Audio:** Score resolves; city ambience carries the fade.
- **Generation prompt:** `slow crane-out aerial of a coastal city at sunrise with a cable-stayed bridge and a stone-hand bridge, one warm window light, last neon sign switching off, photorealistic cinematic finale`
- **Reject if:** either bridge loses its structural identity at distance.

## 9. Final QC checklist (G6)

- [ ] 24 segments, each 20 seconds; total runtime 08:00.
- [ ] Identity, wardrobe and props locked across all segments (G1).
- [ ] Every structure buildable and legible; no warped geometry (G2).
- [ ] Night grade (Act I–II) and dawn grade (Act III) consistent (G3).
- [ ] Every join match-cuts cleanly; screen direction preserved (G4).
- [ ] Voice-over, ambience, music and captions balanced and legible (G5).
- [ ] Master export, captioned version, prompts, references and gate log archived together.

---

*Prepared for the `tritruongarch/tristan` repository from the Neon source conversation linked at the top of this file. Architectural terms follow the project convention: threshold, circulation, section, elevation, facade, deck, parapet, anchorage, stay cable, pylon, load path, datum and material honesty.*
