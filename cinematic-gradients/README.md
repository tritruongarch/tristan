# Cinematic Gradients — Light in a Line

10 cinematic film-grade dynamic gradients, recreated frame by frame from a
reference color study and packaged as a one-click web background component.
By **TristanArchDigitalAI** (Architect Trương Minh Trí).


## Palettes

| # | Name | Colors |
|---|------|--------|
| 01 | Parisian Dawn | `#F8F2EC` `#D6A4A8` `#5E758E` `#171C24` |
| 02 | Nordic Winter | `#EFF4F6` `#9CB8C6` `#335B5E` `#0D171C` |
| 03 | Tokyo Midnight | `#F4E6D2` `#E59654` `#1F6E6A` `#0A1114` |
| 04 | California Haze | `#FCE3C4` `#E08266` `#6A587B` `#181722` |
| 05 | Hong Kong 1962 | `#F7DFC2` `#B23532` `#265952` `#120A0A` |
| 06 | Arrakis Gold | `#FAF0DC` `#E2AF6F` `#9E5B34` `#1A130F` |
| 07 | Ocean Solitude | `#EAF3F5` `#78B0BE` `#244A73` `#07111F` |
| 08 | Silver Gelatin | `#F4F3EE` `#BAB8B1` `#545558` `#0D0E10` |
| 09 | Roman Afternoon | `#FAF1E1` `#D97B54` `#5E6B47` `#1C1612` |
| 10 | Seoul Afterglow | `#F2EDF6` `#D47B9E` `#3A589C` `#0C1020` |

## Motion design

Each palette plays for ~2.3 s, matching the reference film:

- a light wave sweeps left to right inside a rounded glass card;
- a percent counter rolls 10% to 100%, synced to the sweep;
- drifting color blobs (film light leaks), thin contour lines in the dark
  zone, vignette and animated film grain;
- the ambient page background crossfades to the active palette;
- title crossfade, 01–10 index and dot indicators.

## Use it

Open `index.html` — fully self-contained, no build step.
Click the card, the dots or the arrows, or press ← / → / Space.
Click any hex chip to copy the color.

### As a component

```html
<canvas id="bg" style="position:fixed;inset:0;width:100%;height:100%"></canvas>
<script src="gradient-background.js"></script>
<script>
  const cg = new CinematicGradients(document.getElementById('bg'), {
    duration: 2300,          // ms per palette
    autoplay: true,
    onChange: (palette, i) => console.log(i, palette.name, palette.colors)
  });
  cg.next(); cg.prev(); cg.goTo(4);   // Hong Kong 1962
</script>
```

No dependencies. Google Fonts is optional in the demo page with system
fallbacks. Free to use with attribution to TristanArchDigitalAI.
