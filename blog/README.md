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

**NMC compliance audit (3 Dec 2026)** — checked against the NMC's official
notice text and secondary reporting (the guideline's own PDF, Medical
Dialogues' coverage of the photograph/testimonial/paid-ranking provisions,
and Reg 6.1.1/6.1.2 of the 2002 Code of Ethics Regulations, which the
guideline incorporates by reference), now that the Journal has grown
(`earwax-cotton-buds`, `winter-ent-care`, `vestibular-migraine`, 3 category
pages, author page) and the main site (`cloudflare-deploy/site/`) was
reframed to lead with conditions rather than surgery:
- ✅ No patient testimonials, no "best/No.1/guaranteed/success rate" boast
  language, no discount or urgency ("limited slots", "book now") copy
  anywhere on the Journal or the main site — checked by grep across both.
- ✅ Reg 6.1.1's "shall not boast of cases, operations, cures" — the one
  "highly successful" phrase on `voice-swallowing/index.html` describes
  general early-laryngeal-cancer treatment outcomes (a factual clinical
  point), not Dr. Bibin's personal results, so it doesn't read as boasting.
- ✅ Doctor disclosure (name, qualifications, registration number 66908,
  KSMC) present on every Journal page and every main-site page's footer,
  plus in structured data — satisfies the "RMP must disclose identity and
  registration on electronic media" requirement.
- ✅ Appointment CTAs (WhatsApp/call/directions) only appear on the
  homepage and the 8 service/procedure pages, never on a Journal article —
  consistent with treating the homepage and service pages as the
  institution's own factual listing (permitted) and the Journal as pure
  health education (where a CTA would risk converting it into
  solicitation, per §8.3.ii).
- ⚠️ **Open item, not yet fixed:** the main site's `og:image`/`twitter:image`
  (homepage and all 8 procedure pages) still points to Dr. Bibin's personal
  photo (`images/dr-bibin-og.jpg`), so sharing any of those links still
  surfaces his photo in the preview card — the same pattern that was
  deliberately removed from the Journal's share cards on 3 Dec 2026. The
  guideline's photo restriction is conditional on the use being
  self-advertisement/solicitation rather than plain identification, so this
  isn't a clear-cut violation, but it's inconsistent with the privacy
  preference already applied to the Journal. Flagged for Dr. Bibin's
  decision rather than changed unilaterally, since fixing it means
  generating new branded share-card images for 9 pages.
- Not addressed by this audit (no occurrence found, so nothing to fix):
  AI-generated promotional content, paid platform rankings, patient
  referral commissions — none of these apply to a static, self-hosted site
  with no third-party directory listing involved.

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

### Suggested topics not yet covered (from the SEO audit's content-gap list)

These are candidates if Dr. Bibin wants a suggestion on a given week — not a
requirement, since topics are chosen weekly in chat:

- Hearing loss & when to get a hearing test
- Tinnitus (ringing in the ears)
- Sinusitis vs. a common cold — telling them apart
- Nasal allergy / allergic rhinitis
- Ear infections in children
- Is my child's snoring a problem? (mouth breathing, adenoids)
- Hoarseness that doesn't go away
- BPPV / the Epley manoeuvre, in more depth
- PPPD (persistent postural-perceptual dizziness) — a full in-house article, beyond the existing Manorama external link
