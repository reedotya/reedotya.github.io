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
import os.path as _p
from PIL import Image
ROOT = sys.argv[1]
GROUPS = [
  ("ls", "Legislative School", "DPM FISIP · Universitas Lampung", "dpm-2025", [
    ("legislative-school-group", "Legislative School · speakers, committee and participants", "Speakers, including DPD RI member Bustami Zainudin, holding plaques of appreciation with the committee and participants of the Legislative School at FISIP Universitas Lampung", ""),
    ("legislative-school-plaque", "Legislative School · presenting a plaque to a speaker", "Raditya, in the red DPM FISIP shirt, presenting a plaque of appreciation to a speaker; DPD RI member Bustami Zainudin, in a light shirt, stands directly behind him", ""),
    ("legislative-school-podium", "Legislative School · opening session", "A student council member in a red DPM shirt speaking at the podium, with the speakers seated at the panel table", ""),
    ("legislative-school-handover", "Legislative School · handing over a goodie bag", "Raditya, in the red DPM shirt, handing a goodie bag to a participant in front of the Legislative School screen", ""),
    ("commission-4-team", "Commission 4 · DPM FISIP", "Raditya with members of Commission 4 in front of the FISIP Universitas Lampung sign", ""),
  ]),
  ("hias", "HIAS RASA &amp; IR League", "2024–2025 · HMJ HI", "erbd-2025", [
    ("hias-rasa-2025-trophy", "HIAS RASA 2025 · handing over the first-place trophy", "Raditya, in the white shirt, handing the first-place trophy to the winner under the HIAS RASA tent at night", ""),
    ("hias-rasa-2025-committee", "HIAS RASA 2025 · committee", "HIAS RASA committee group photo under a blue tent at night", ""),
    ("hias-rasa-2025-group", "HIAS RASA 2025", "Committee group photo at night at HIAS RASA", ""),
    ("hias-rasa-2025-poster", "HIAS RASA 2025 · poster, series incl. IR League", "HIAS RASA bazaar and exhibition poster, 4 to 7 December 2025 at Taman Budaya", "poster"),
    ("hias-rasa-2025-id-cards", "HIAS RASA 2025 · committee passes", "Committee members holding their HIAS RASA passes together in a circle", ""),
    ("hias-rasa-2025-selfie", "HIAS RASA 2025 · committee", "Group selfie of the HIAS RASA committee holding their passes under the tent", ""),
    ("hias-rasa-2025-stage", "HIAS RASA 2025", "Cosplay performers on stage at HIAS RASA", ""),
    ("hias-rasa-2025-booth", "HIAS RASA 2025", "Visitors gathered at a tenant booth during HIAS RASA", ""),
    ("hias-rasa-2025-tenants", "HIAS RASA 2025", "Visitors seated under tenant tents at HIAS RASA", ""),
    ("hias-rasa-2025-exhibition", "HIAS RASA 2025", "Visitors viewing an exhibition wall at HIAS RASA", ""),
    ("../ir-league-2024/ir-league-2024-banner", "IR League 2024 · GOR UIN Raden Intan, 2 June 2024", "IR League 2024 banner at GOR UIN Raden Intan, dated 2 June 2024, with a student in the HMJ HI uniform standing below", ""),
  ]),
  ("kppi", "Internship", "KPPI · Ministry of Trade · 2024", "kppi-2024", [
    ("kppi-ministry-of-trade", "KPPI · Ministry of Trade", "A meeting at the Ministry of Trade, with officials seated in front of the ministry backdrop", ""),
    ("kppi-meeting-room", "KPPI · meeting room", "Officials working on laptops around a long meeting table", ""),
  ]),
  ("erbd25", "External Relations &amp; Business Development", "2025 term · HMJ HI", "erbd-2025", [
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
    ("ir-kareem-2025-group", "IR Kareem 2025", "Large group photo of students and lecturers at the IR Kareem Ramadan gathering", ""),
    ("ir-kareem-2025-awards", "IR Kareem 2025", "Five students holding gift boxes in front of the IR Kareem Ramadan banner", ""),
    ("ir-kareem-2025-venue", "IR Kareem 2025", "Students seated at tables in an open-air hall at night during IR Kareem", ""),
  ]),
  ("erbd24", "External Relations &amp; Business Development", "2023–24 term · HMJ HI", "erbd-2023-2024", [
    ("ir-bazaar-2024-committee", "IR Bazaar 2024 · committee at the entrance, Ciplaz Lampung", "The IR Bazaar committee celebrating between the two welcome banners at the bazaar entrance at night, with sponsor tents behind", ""),
    ("ir-bazaar-2024-poster", "IR Bazaar 2024 · poster", "IR Bazaar Feastival poster: 29 May to 2 June at Ciplaz Lampung (Ramayana Rajabasa), open 15.00 to 20.00", "poster"),
    ("ir-bazaar-2024-media-post", "IR Bazaar 2024 · media partner post, 28 May 2024", "Screenshot of an Instagram post by a verified Lampung media account announcing the IR Bazaar, dated 28 May 2024", "poster"),
    ("ir-bazaar-2024-partners", "IR Bazaar 2024 · sponsors &amp; media partners", "IR Bazaar 2024 sponsor, media partner and supporter logos", "strip"),
    ("ir-beauty-2024-group", "IR Beauty x Silkygirl 2024 · participants", "Participants of the IR Beauty x Silkygirl beauty class posing with the makeup artist in front of the Silkygirl backdrop", ""),
    ("ir-beauty-2024-session", "IR Beauty x Silkygirl 2024 · makeup demo", "A makeup artist demonstrating on a model while participants in pink capes follow along", ""),
    ("ir-beauty-2024-goodie-bags", "IR Beauty x Silkygirl 2024 · goodie bags", "Participants receiving Silkygirl goodie bags from the makeup artist", ""),
    ("pdh-members", "Official uniform (PDH) · as worn", "Four students on campus; three wear the black HMJ HI official uniform (PDH) with blue panels", ""),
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
        src = _p.normpath(f"assets/img/{folder}/{name}.jpg")
        w, h = Image.open(f"{ROOT}/{src}").size
        ar = round(w / h, 3)
        cls = "gallery-item" + (" gallery-item--doc" if kind in ("poster", "strip") else "")
        out.append(f'{I}    <li class="{cls} reveal" style="--ar:{ar}; --i:{i % 6}">')
        out.append(f'{I}      <a class="gallery-link" href="{src}" data-caption="{cap}">')
        thumb = _p.normpath(f"assets/img/{folder}/{_p.dirname(name)}/thumbs/{_p.basename(name)}.jpg")
        tw = Image.open(f"{ROOT}/{thumb}").size[0]
        out.append(f'{I}        <span class="gallery-frame"><img src="{thumb}" srcset="{thumb} {tw}w, {src} {w}w" sizes="(min-width: 1200px) 34vw, (min-width: 640px) 45vw, 70vw" alt="{alt}" loading="lazy" decoding="async" width="{w}" height="{h}"></span>')
        out.append(f'{I}        <span class="gallery-cap">{cap}</span>')
        out.append(f'{I}      </a>')
        out.append(f'{I}    </li>')
    out.append(f'{I}  </ul>')
    out.append(f'{I}</figure>')
print("\n".join(out))
