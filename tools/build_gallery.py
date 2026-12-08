"""Gallery markup generator.

Edit GROUPS below, then run from the repo root:
    python3 tools/build_gallery.py . > /tmp/gallery.html
and paste the output into index.html, replacing everything between the
gallery section's <header> and its closing </div></section>.
Needs Pillow (pip install pillow) to read each photo's real size.
Each photo also needs a 720px copy in its folder's thumbs/ (see README).
Kinds: "" = photo, "poster" / "strip" = document on a white backing.
"""
import sys, html
from PIL import Image
ROOT = sys.argv[1]
GROUPS = [
  ("hias", "External Relations &amp; Business Development", "2025 term · HMJ HI", "erbd-2025", [
    ("hias-rasa-2025-group", "HIAS RASA 2025", "Committee group photo at night at HIAS RASA", "feature"),
    ("hias-rasa-2025-poster", "HIAS RASA 2025 · poster, series incl. IR League", "HIAS RASA bazaar and exhibition poster, 4 to 7 December 2025 at Taman Budaya", "poster"),
    ("hias-rasa-2025-stage", "HIAS RASA 2025", "Cosplay performers on stage at HIAS RASA", ""),
    ("hias-rasa-2025-booth", "HIAS RASA 2025", "Visitors gathered at a tenant booth during HIAS RASA", ""),
    ("hias-rasa-2025-tenants", "HIAS RASA 2025", "Visitors seated under tenant tents at HIAS RASA", ""),
    ("hias-rasa-2025-exhibition", "HIAS RASA 2025", "Visitors viewing an exhibition wall at HIAS RASA", ""),
    ("company-visit-2025-group", "IR Company Visit", "Students and hosts posing together in front of the presentation screen during IR Company Visit", ""),
    ("company-visit-2025-session", "IR Company Visit", "Students seated in a government meeting hall, listening to a session during IR Company Visit", ""),
    ("company-visit-2025-handover", "IR Company Visit", "Two officials exchanging a souvenir plaque during IR Company Visit", ""),
    ("ir-visit-fisip-2025-group", "IR Visit FISIP", "Students in batik posing in front of the FISIP Universitas Lampung sign during IR Visit FISIP", ""),
    ("ir-preneur-2025-group", "IR-Preneur", "Group photo of IR-Preneur participants in a classroom", ""),
    ("ir-preneur-2025-poster", "IR-Preneur · poster", "IR-Preneur program poster with two clasped hands on an orange background", "poster"),
    ("beauty-class-2025-group", "Beauty Class · IR Collaboration", "Participants holding goodie bags in front of the FISIP Universitas Lampung sign after the Beauty Class", ""),
    ("beauty-class-2025-session", "Beauty Class · IR Collaboration", "A participant trying a makeup product during the Beauty Class", ""),
    ("ir-merch-2025-poster", "IR-Merch 2025 · poster", "IR-Merch 2025 pre-order poster showing a jacket, a shirt and keychains", "poster"),
    ("ir-merch-2025-packages", "IR-Merch 2025", "Packed IR-Merch orders ready for distribution", ""),
  ]),
  ("sar", "Sport, Art &amp; Recreation", "2025 · HMJ HI", "sar-2025", [
    ("ir-kareem-2025-group", "IR Kareem 2025", "Large group photo of students and lecturers at the IR Kareem Ramadan gathering", "feature"),
    ("ir-kareem-2025-awards", "IR Kareem 2025", "Five students holding gift boxes in front of the IR Kareem Ramadan banner", ""),
    ("ir-kareem-2025-venue", "IR Kareem 2025", "Students seated at tables in an open-air hall at night during IR Kareem", ""),
  ]),
  ("erbd24", "External Relations &amp; Business Development", "2023–24 term · HMJ HI", "erbd-2023-2024", [
    ("ir-bazaar-2024-partners", "IR Bazaar 2024 · sponsors &amp; media partners", "IR Bazaar 2024 sponsor, media partner and supporter logos", "strip"),
    ("pdh-design-mockup", "Official uniform (PDH) · design", "Front and back design of the black HMJ HI official uniform (PDH) with light-blue panels", "poster"),
    ("hi-merch-2024-bundle", "HI-Merch 2024 · bundle", "HI-Merch 2024 bundle promo showing a tote bag, keychains, notebooks and a sticker pack", "poster"),
  ]),
]
out = []
I = "        "
for gid, title, meta, folder, items in GROUPS:
    out.append(f'{I}<figure class="gallery-group" aria-labelledby="g-{gid}">')
    out.append(f'{I}  <figcaption class="gallery-head reveal"><h3 id="g-{gid}" class="gallery-title">{title}</h3><p class="gallery-meta">{meta} · {len(items)} photos</p></figcaption>')
    out.append(f'{I}  <ul class="gallery-grid" role="list">')
    for i, (name, cap, alt, kind) in enumerate(items):
        src = f"assets/img/{folder}/{name}.jpg"
        w, h = Image.open(f"{ROOT}/{src}").size
        ar = round(w / h, 3)
        cls = "gallery-item" + (" gallery-item--doc" if kind in ("poster", "strip") else "")
        out.append(f'{I}    <li class="{cls} reveal" style="--ar:{ar}; --i:{i % 6}">')
        out.append(f'{I}      <a class="gallery-link" href="{src}" data-caption="{cap}">')
        thumb = f"assets/img/{folder}/thumbs/{name}.jpg"
        tw = Image.open(f"{ROOT}/{thumb}").size[0]
        out.append(f'{I}        <span class="gallery-frame"><img src="{thumb}" srcset="{thumb} {tw}w, {src} {w}w" sizes="(min-width: 1200px) 34vw, (min-width: 640px) 45vw, 70vw" alt="{alt}" loading="lazy" decoding="async" width="{w}" height="{h}"></span>')
        out.append(f'{I}        <span class="gallery-cap">{cap}</span>')
        out.append(f'{I}      </a>')
        out.append(f'{I}    </li>')
    out.append(f'{I}  </ul>')
    out.append(f'{I}</figure>')
print("\n".join(out))
