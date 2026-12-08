# Raditya Naufal Pratama: Portfolio

A single-page portfolio for Business Development and Management Trainee roles in Jakarta.
Live at **https://reedotya.github.io/**.

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step: GitHub Pages serves the files as they are.

```
index.html                ← ALL text content lives here
assets/css/style.css      ← design: tokens (colors, type, motion) at the top, then one block per section
assets/js/main.js         ← interaction only (theme, menu, reveals, figures, photo viewer, copy email)
assets/fonts/             ← self-hosted fonts (Newsreader, Instrument Sans, IBM Plex Mono; OFL)
assets/cv/                ← public CV PDF (no phone number)
assets/img/               ← photos by folder (dpm-2025, kppi-2024, ir-league-2024, erbd-2025, sar-2025, erbd-2023-2024), each with a thumbs/ copy; og-card.jpg = link preview image
tools/build_gallery.py    ← regenerates the Gallery markup from one list (optional helper)
robots.txt, sitemap.xml   ← search engine basics
.nojekyll                 ← tells GitHub Pages to serve files as-is
```

## Design in one paragraph

"Warm editorial": ivory paper (`#F4F1EA`), deep ink text (`#20262B`), one deep teal for actions (`#245B57`) and one muted terracotta for numbers and dates (`#9B4E38`). Newsreader (serif) carries the voice: names, headings, figures. Instrument Sans is for reading. IBM Plex Mono is the "ledger" layer: dates, labels, figures. Every text/background pair passes WCAG AA; the contrast ratios are noted next to the tokens in `style.css`. A dark "ink" theme uses the same roles.

## How to edit content

All text is in `index.html`, in clearly commented blocks: `HERO`, `01 · ABOUT`, `02 · SELECTED WORK`, `03 · EXPERIENCE`, `04 · GALLERY`, `05 · SKILLS + EDUCATION`, `06 · CONTACT`.
You can edit text directly on GitHub: open the file → pencil icon → edit → **Commit changes**. The live site updates within a few minutes.

**Hero figures (ledger).** Exactly five `<li class="ledger-item">`. The number inside `data-count-to` counts up on screen; the text inside the tag is what shows without animation, so keep both the same.

**Case studies.** The three strongest projects, each one `<article class="case">` (Context, My role, What I did, Result, then key numbers). Add `case--flip` to put the image on the right. For logos and mockups, add `case-media--contain` to the image box so nothing is cropped.

**More projects.** One `<li>` with a `<details class="row">` per project: the summary line (year, name, role, one figure) and the story that opens below it.

**Experience.** One `<li class="tl-item">` per role, newest first. The date goes in `.tl-date`.

## How to add a photo to the Gallery

1. Upload the image to the right folder, e.g. `assets/img/erbd-2025/` (JPG, max ~1600px, under ~250 KB).
   Also save a 720px-wide copy with the same name in that folder's `thumbs/` (the grid loads the small one; the viewer loads the full one).
2. Either add it to the list in `tools/build_gallery.py` and run `python3 tools/build_gallery.py . > /tmp/gallery.html`, then paste the output over the gallery blocks in `index.html`;
   or copy one `<li class="gallery-item">` block by hand and change `href`, `src`/`srcset`, `alt`, `width`, `height`, the caption, and `--ar` (width ÷ height).
3. For posters, mockups, and logo strips, use `class="gallery-item gallery-item--doc"` (white backing).

Rows are justified from each photo's real shape, so nothing gets cropped. With JavaScript, a photo opens in the built-in viewer (arrow keys, swipe, Esc); without it, the link opens the image file.

Captions name the program only (e.g. "HIAS RASA"). Do not write that you led a program unless you did. Never upload photos that show phone numbers, chat screenshots, or brand logos you are not allowed to use.

## Motion and accessibility

- Motion runs only when JavaScript is on and the visitor has not asked for reduced motion (`.motion-ok` on `<html>`). Otherwise everything is simply visible. If `main.js` fails to load, a fail-safe in `<head>` turns motion off so nothing stays hidden.
- Animations use `transform`, `opacity` and one-time `clip-path` reveals only. The reading-progress line uses CSS scroll timelines where the browser supports them.
- Keyboard: skip link, visible focus rings, Esc closes the menu and the photo viewer, arrow keys move between photos.

## Truth rules (keep these when editing)

- Every number must be one you can defend in an interview. Keep `~` where a number is approximate.
- The bazaar figure is **net profit of IDR 12,379,000** (confirmed by Raditya, Dec 2026). Round it as IDR 12.4M or 12.38 million, never higher.
- Bustami Zainudin is a **DPD RI member**, not a "Senator".
- KPPI work stays at summary level: no case names, products, companies, or findings.
- Phone number: only inside the WhatsApp link in `06 · CONTACT` (added at Raditya's request, Dec 2026). Do not show it as text anywhere else, and keep it out of the public CV PDF.
- Excel level is **intermediate** (confirmed by Raditya, Dec 2026).
