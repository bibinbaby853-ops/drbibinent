# Weekly blog — Dr. Bibin Baby ENT

A running archive of the weekly WhatsApp blog posts. Each post is published as a
private, shareable Claude Artifact (link sent to Dr. Bibin each week) and a copy
is committed here so there's a durable, version-controlled record — ready to hand
to whoever maintains drbibinent.com if/when a `/blog/` section is built there.

**Schedule:** a draft is prepared every **Sunday, ~5:42pm IST**. Dr. Bibin names
the week's topic in chat; Claude researches it (citing real, authoritative
sources only), writes it, publishes it as an Artifact link, and commits the
HTML here.

**Template:** `_template.html` has the full design system (fonts, colors, dark
mode, share/copy buttons, JSON-LD shape) extracted from the first post. Copy it
to `<YYYY-MM-DD>-<slug>.html` and fill in the marked sections — don't rebuild
the CSS/JS from scratch each week.

**Live-deploy design (`cloudflare-deploy/blog/`):** the Health Articles section
has its own editorial identity, distinct from the rest of drbibinent.com's
clinical/service pages — a warm paper masthead (`--paper`), serif headlines
(`Lora` for English, `Noto Serif Malayalam` for Malayalam titles), a teal
accent (`--teal`) in place of the site-wide gold, and a colour-coded category
chip per topic (`.cat-ear` teal, `.cat-winter` amber — add a new `.cat-*`
colour for each new topic area rather than reusing one). Base each new
live-deploy post off `winter-ent-care/index.html` or `earwax-cotton-buds/index.html`
(whichever is closer in language) to keep this consistent, not off an older
pre-redesign post.

**NMC compliance note:** per the National Medical Commission's *Guidelines on
Ethical Advertising and Public Communication* (06 Oct 2026, No.
R-13014/01/2024-Ethics), genuine health information is exempt from the
"advertisement" definition only if it carries no promotional intent
(Explanation I) — and §8.3.ii warns that "the form, medium or frequency of
communication shall not convert otherwise factual information into
solicitation." For that reason these post pages carry **no appointment-booking
CTA anywhere** — not in the body (removed earlier) and not in the footer
(removed 3 Dec 2026: the WhatsApp/"Call for appointment"/Directions row). They
keep only what the Guidelines require or allow as non-promotional: the
doctor's name/qualifications/KSMC registration number (Explanation III/IV),
social "Follow" links, and Privacy/Terms/Disclaimer. Appointment CTAs stay
appropriate on the homepage itself (an institution may list factual contact
details per §8.3.i) — this restriction is specific to the health-information
article pages.

**Manorama Online press mention:** Dr. Bibin was a quoted source in a
Manorama Online article on PPPD. Per Dr. Bibin's direction, this belongs
*inside* the Health Articles list itself (trust and health education are the
point, not a separate "in the media" callout) — it's the last card on
`/blog/` (`cat-vertigo`, new violet chip colour), clearly labelled "External
article · Manorama Online" so it isn't mistaken for one of Dr. Bibin's own
written posts. It is not referenced anywhere on the homepage.

**No personal photo or consultation locations on share/footer (3 Dec 2026):**
per Dr. Bibin's direction, the share-preview image (`og:image`/`twitter:image`,
previously his photo, `dr-bibin-og.jpg`) is removed from all three post pages
— link previews now show title/description only, no image. The footer's
clinic-location line ("Pala, Kottayam · Sunrise Hospital, Erattupetta") is
also removed, leaving just the qualifications — these pages are health
education only, not a pointer to where to consult him.

**No "Related information" cross-links (3 Dec 2026):** both post pages had a
"Related information" section linking to paid service pages (e.g.
`/ear-surgery-eardrum/`, `/vertigo-balance/`, `/sinus-surgery-fess/`,
`/pediatric-ent/`). Per Dr. Bibin's direction, this is removed entirely —
these articles stand alone as health education, not a funnel into service
pages. The `References` citation section on `winter-ent-care` (NHS sources
for the medical claims) is kept; that's sourcing, not cross-promotion.
Note the Journal's own `.j-related` sections (added later, see below) link
only to *other Journal articles* and the Journal index, never to a paid
service page — that distinction is what the restriction is actually about,
not cross-links in general.

**NMC compliance audit (3 Dec 2026)** — first pass checked against
secondary reporting; **re-verified the same day against the actual signed
PDF** (Dr. Bibin supplied `R-13014/01/2024-Ethics`, dated 06/10/2026,
"Guidelines on Ethical Advertising and Public Communication by
Hospitals/Medical Institutions and Registered Medical Practitioners," all
13 pages read in full), now that the Journal has grown
(`earwax-cotton-buds`, `winter-ent-care`, `vestibular-migraine`, 3 category
pages, author page) and the main site (`cloudflare-deploy/site/`) was
reframed to lead with conditions rather than surgery:
- ✅ No patient testimonials, endorsements or reviews (Explanation V,
  §8.1.ii/xi); no "guaranteed cures/best doctors/No.1 specialist/100%
  success/miracle/exclusive cure" or comparative-superiority language
  (§8.1.iii, §8.1.ix); no discounts, coupons, cashback or limited-period
  offers (§8.1.x); no fear-based/urgency marketing copy (§8.1.i) — checked
  by grep across the Journal and the main site. (The "Seek urgent care
  if…" safety-netting lines on `vertigo-balance`, `pediatric-ent` and
  `sinus-surgery-fess` are clinical red-flag advice, not marketing urgency,
  so they don't implicate §8.1.i.)
- ✅ §8.1.v (no publishing cases/surgical results/before-and-after photos
  for promotion): the one "before-and-after comparison" phrase on
  `sinus-surgery-fess/index.html` refers to a validated symptom
  questionnaire (SNOT-22) score, not a patient photograph, so it isn't the
  practice this clause targets.
- ✅ §9.2 / Reg 6.1.1 (photograph/image of an RMP not permitted where it
  constitutes self-advertisement, solicitation or promotional publicity) —
  the one "highly successful" phrase on `voice-swallowing/index.html`
  describes general early-laryngeal-cancer treatment outcomes (a factual
  clinical point), not Dr. Bibin's personal results, so it doesn't read as
  boasting under Reg 6.1.1.
- ✅ Explanation III/IV (RMP/institution must disclose name, qualifications,
  registration status and SMR/NMR number on electronic media posts) —
  present on every Journal page and every main-site page's footer, plus in
  structured data (registration number 66908, KSMC).
- ✅ §8.3.i/iii and §9.1 (institutions may disseminate factual contact
  details; a doctor-directory page serving a patient-information function
  is "materially distinct from a paid or promotional advertisement") —
  appointment CTAs (WhatsApp/call/directions) are plain factual contact
  links with no urgency or inducement wording, and appear only on the
  homepage and the 8 service/procedure pages, never on a Journal article,
  consistent with §8.3.ii's bar on converting factual information into
  solicitation via the form/medium/frequency of communication.
- ✅ **Fixed (3 Dec 2026):** the main site's `og:image`/`twitter:image`
  (homepage and all 8 procedure pages) previously pointed to Dr. Bibin's
  personal photo (`images/dr-bibin-og.jpg`) — the exact use §9.2 flags as
  needing care (an RMP's photo used in promotional material). Fixed on Dr.
  Bibin's confirmation ("Yes, remove it"): all 9 pages now use new branded
  navy/gold share cards (`images/og/<slug>.jpg`, no photo), matching the
  Journal's existing convention, at the correct 1200×630
  `summary_large_image` size (previously 520×650 `summary`). Deployed and
  verified live.
- Not addressed by this audit (no occurrence found, so nothing to fix):
  AI-generated promotional content requiring a source mark (§7.2), paid
  platform rankings (§9.4), patient referral commissions (§8.1.vii),
  manipulated followers/reviews/rankings (§8.1.xii) — none of these apply
  to a static, self-hosted site with no third-party directory listing
  involved. The original PDF is saved at
  `blog/reference/nmc-ethics-guidelines-2026-10-06.pdf` for future
  reference.

## Review checklist (every post, before it's shared)

- [ ] Medical claims checked against a cited, authoritative source (NHS, AAO-HNS/entnet.org, Cochrane, StatPearls, ICMR/IMA, etc.) — never invented
- [ ] Malayalam summary reviewed by Dr. Bibin for accuracy (flagged on-page until confirmed)
- [ ] No placeholder text (registration numbers, etc.) — omit rather than invent
- [ ] Internal links point to real, live drbibinent.com pages
- [ ] "Updated" date is correct
- [ ] Artifact published and link sent to Dr. Bibin
- [ ] HTML copied into this folder and pushed

## Topic log

Keep this table updated each week so topics aren't repeated and the content-gap
list from the Nov 2026 SEO audit (`../seo-reports/2026-11-website-seo-audit.md`)
gets worked through over time.

| Date | Topic | Shareable file | Live-deploy file | Notes |
|---|---|---|---|---|
| 2026-12-03 | Why Do I Feel Dizzy? Common Causes of Vertigo | `blog/2026-12-03-why-do-i-feel-dizzy.html` | *(not deployed)* | **Do not deploy as-is** — this duplicates content already on the live `/vertigo-balance/` page in depth. WhatsApp-shared only. |
| 2026-12-03 | Stop Using Cotton Buds — Ear Wax: Myths, When to Leave It, When to Remove It | `blog/2026-12-03-earwax-cotton-buds.html` | `cloudflare-deploy/blog/earwax-cotton-buds/index.html` | **Live** at drbibinent.com/blog/earwax-cotton-buds/ (deployed via the Cloudflare Workers API, not Pages — see note below). |
| 2026-12-03 | Winter ENT Care — Ear, Nose &amp; Throat Health in Cold Weather (written fully in Malayalam, Onmanorama-style) | `blog/2026-12-03-shaithyakalam-ent-care.html` (Artifact: https://claude.ai/artifact/6Z4mfhccK4BwgJ4eooZWDB) | `cloudflare-deploy/blog/winter-ent-care/index.html` | **Live** at drbibinent.com/blog/winter-ent-care/. Approved and deployed by Dr. Bibin. |
| 2026-12-03 | Vestibular Migraine — The Migraine Behind Dizziness (written fully in Malayalam) | Supplied by Dr. Bibin as a prepared Word document (`vestibular_migraine.docx`), not drafted via the usual weekly chat process | `cloudflare-deploy/blog/vestibular-migraine/index.html` | **Live** at drbibinent.com/blog/vestibular-migraine/. Content integrated verbatim into the Journal template (header/byline/TOC/takeaways/related), with a new `Vertigo and Balance` category page created (`cloudflare-deploy/blog/category/vertigo-balance/`) listing this article alongside the existing Manorama PPPD external link. References added: Lempert et al. (Bárány Society/IHS vestibular migraine diagnostic criteria) and ICHD-3 §A1.6.6 — both verified real sources, not present in the original doc, added to meet the Journal's citation standard. |
| 2026-12-07 | Blocked Nose, Mouth Breathing and Snoring in Children: Allergy or Adenoids? | Supplied by Dr. Bibin as a prepared Word document (`Blocked_Nose__Mouth_Breathing_and_Snoring_in_Children_Allergy_or_Adenoids.docx`), not drafted via the usual weekly chat process. Artifact: https://claude.ai/artifact/2a7UQHY1NUgzLMkoHk2HjH | `cloudflare-deploy/blog/blocked-nose-snoring-children/index.html` | **Live** at drbibinent.com/blog/blocked-nose-snoring-children/ (deployed via the Cloudflare Workers API). Content integrated verbatim into the Journal template. New `Pediatric ENT` category created (`cloudflare-deploy/blog/category/pediatric-ent/`, `.cat-pediatric` colour added to `journal.css`). A short Malayalam summary box was added (not in the original doc) matching the Journal's convention for English posts — flagged for Dr. Bibin to review before wide sharing. References added: NHS Adenoidectomy, GOSH Inflamed adenoids, Kingston & Richmond NHS Trust Allergic rhinitis in children — all verified real sources, not present in the original doc, added to meet the Journal's citation standard. |
| 2026-12-13 | Hearing Loss & When to Get a Hearing Test | `blog/2026-12-13-hearing-loss-when-to-test.html` (Artifact: https://claude.ai/artifact/2Lu187vBpEcan7qhmuGf54) | `cloudflare-deploy/blog/hearing-loss-when-to-test/index.html` | Topic chosen by Dr. Bibin from this README's suggested-topics list. Added under the existing `Otology` category (`.cat-otology`), with a conductive-vs-sensorineural comparison table (reusing the `.j-table-wrap`/`.j-cmp` pattern). New branded og-image generated matching the Journal's existing maroon/cream share-card style (`cloudflare-deploy/blog/assets/og/hearing-loss-when-to-test.jpg`). References: NHS Hearing loss, WHO Deafness and hearing loss fact sheet, AAO-HNS Clinical Practice Guideline: Sudden Hearing Loss (Update), StatPearls Hearing Loss — all verified real sources via WebSearch. Malayalam summary flagged for Dr. Bibin to review before wide sharing. Deployed live via the Cloudflare Workers API; `/blog/` and `/blog/category/otology/` updated with the new post card, and `cloudflare-deploy/site/sitemap.xml` updated. |
| 2026-12-20 | Hoarseness That Doesn't Go Away: Causes and When to Get It Checked | `blog/2026-12-20-hoarseness-when-to-worry.html` (Artifact: https://claude.ai/artifact/VirrdjVW41LB14cMRWKt4X) | `cloudflare-deploy/blog/hoarseness-when-to-worry/index.html` | Topic chosen by Dr. Bibin from this README's suggested-topics list. New `Laryngology` category created (`cloudflare-deploy/blog/category/laryngology/`, `.cat-laryngology` + `--indigo-deep`/`--indigo-soft` tokens added to `journal.css`) since this is the first Journal post on voice/throat topics. The "when it's more than a cold" ~3-week checkup threshold was deliberately matched to the wording already live in the `/voice-swallowing/` service page's own FAQ (checked via a quick script extracting its JSON-LD) so the two pages don't contradict each other, while noting guidelines vary 2–4 weeks. New branded og-image generated matching the Journal's maroon/cream share-card style (`cloudflare-deploy/blog/assets/og/hoarseness-when-to-worry.jpg`). References: NHS Laryngitis, AAO-HNS Clinical Practice Guideline: Hoarseness (Dysphonia) Update, StatPearls Dysphonia — all verified real sources via WebSearch. Malayalam summary flagged for Dr. Bibin to review before wide sharing. Deployed live via the Cloudflare Workers API; `/blog/`, new `/blog/category/laryngology/`, and `cloudflare-deploy/site/sitemap.xml` updated. Note: the `/blog/category/laryngology/` sitemap entry was missed that week and added retroactively on 28 Dec 2026. |
| 2026-12-28 | Ear Infections in Children: Causes, Treatment and When They Need More Than Antibiotics | `blog/2026-12-28-ear-infections-children.html` (Artifact: https://claude.ai/artifact/QzFcVkiB2gVPewut61kBwJ) | `cloudflare-deploy/blog/ear-infections-children/index.html` | Topic chosen by Dr. Bibin from this README's suggested-topics list, relayed via another Claude session after the in-chat question was interrupted. Added under the existing `Pediatric ENT` category (no new category needed — fits alongside `blocked-nose-snoring-children`); the pediatric-ent service page only had one brief paragraph on recurrent ear infections among many other topics, so this isn't a duplicate. Covers acute otitis media (watchful waiting vs. antibiotics), red flags, glue ear (otitis media with effusion) and when grommets are considered. New branded og-image generated matching the Journal's maroon/cream share-card style (`cloudflare-deploy/blog/assets/og/ear-infections-children.jpg`). References: NHS Middle ear infection, AAP Clinical Practice Guideline: Diagnosis and Management of Acute Otitis Media, AAO-HNS Clinical Practice Guideline: Otitis Media with Effusion (Update), AAO-HNS Clinical Practice Guideline: Tympanostomy Tubes in Children — all verified real sources via WebSearch. Malayalam summary flagged for Dr. Bibin to review before wide sharing. Deployed live via the Cloudflare Workers API; `/blog/`, `/blog/category/pediatric-ent/`, and `cloudflare-deploy/site/sitemap.xml` updated. |

### Suggested topics not yet covered (from the SEO audit's content-gap list)

These are candidates if Dr. Bibin wants a suggestion on a given week — not a
requirement, since topics are chosen weekly in chat:

- Tinnitus (ringing in the ears)
- Sinusitis vs. a common cold — telling them apart
- Nasal allergy / allergic rhinitis
- BPPV / the Epley manoeuvre, in more depth
- PPPD (persistent postural-perceptual dizziness) — a full in-house article, beyond the existing Manorama external link
