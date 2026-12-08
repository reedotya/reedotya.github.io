# Raditya Naufal Pratama: Portfolio

A single-page portfolio for Business Development and Management Trainee roles in Jakarta.
Live at **https://reedotya.github.io/**.

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step: GitHub Pages serves the files as they are.

```
index.html             ← ALL text content lives here
assets/css/style.css   ← design (colors, fonts, layout)
assets/js/main.js      ← interaction only (theme, menu, filters, copy email)
assets/cv/             ← public CV PDF (no phone number)
assets/img/            ← event photos, one folder per division and term (used by the Gallery)
.nojekyll              ← tells GitHub Pages to serve files as-is
```

## How to edit content

All text is in `index.html`, in clearly commented blocks (`01 · HERO + ABOUT`, `02 · EXPERIENCE & PROJECTS`, `03 · GALLERY`, `04 · SKILLS`, `05 · CONTACT`).
You can edit text directly on GitHub: open the file → pencil icon → edit → **Commit changes**. The live site updates within a few minutes.

**Cards.** Each card is one `<article class="card">`. The order in the file is the order on the page.
- `data-type="experience"` or `data-type="project"` controls the filter and the colored left bar.
- Filter counts update automatically.
- The "Read the story" part is the `<details>` block (Context, My role, What I did, Result, What I learned).

**Placeholders** are wrapped in `<span class="ph">…</span>`. To fill one, replace the whole span with plain text. Search the file for `class="ph"` to find them all.

## How to add a photo to a project card

1. Upload the image to `assets/img/` (e.g. `ir-league-2025.jpg`).
2. In `index.html`, find that card's `<div class="card-media …">` block and replace it with:

```html
<div class="card-media card-media--photo">
  <img src="assets/img/ir-league-2025.jpg" alt="IR League 2025 teams on competition day" loading="lazy" width="800" height="450">
</div>
```

3. Add this once at the end of `assets/css/style.css`:

```css
.card-media--photo { padding: 0; height: 160px; }
.card-media--photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
```

Write a real `alt` text that describes what is in the photo.

## How to add a photo to the Gallery

1. Upload the image to the right folder, e.g. `assets/img/erbd-2025/` (JPG, max ~1600px, under ~250 KB).
2. In `index.html`, inside `03 · GALLERY`, copy one `<li class="gallery-item">` block and change `src`, `href`, `alt`, `width`, `height` and the caption.
3. For posters and mockups, use `class="gallery-item gallery-item--contain"` so they are not cropped.

Captions name the program only (e.g. "HIAS RASA"). Do not write that you led a program unless you did. Never upload photos that show phone numbers, chat screenshots, or brand logos you are not allowed to use.

## Truth rules (keep these when editing)

- Every number must be one you can defend in an interview. Keep `~` where a number is approximate.
- The bazaar figure is **net profit of IDR 12,379,000** (confirmed by Raditya, Dec 2026). Round it as IDR 12.4M or 12.38 million, never higher.
- Bustami Zainudin is a **DPD RI member**, not a "Senator".
- KPPI work stays at summary level: no case names, products, companies, or findings.
- Never add a phone number anywhere on the site, the code, or the CV PDF.
