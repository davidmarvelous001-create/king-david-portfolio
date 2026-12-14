# KING DAVID. Portfolio Vol. 02

A portfolio for **David Olufemi**, a design lead and graphic designer in Port Harcourt, Nigeria.
Editorial display type, a black / grey / white monochrome system and generous whitespace,
built with plain HTML, CSS and JavaScript, with no framework and no build step.

Design references: [fatfish.ca](https://fatfish.ca/en/) for the typography and home/projects
frames, [Ameer Bamigbayan](https://ameerbamigbayan.com/) for the monochrome fluency and the
about/contact frames. Content reference: [designerhq.app](https://designerhq.app/) for
problem first, plain language copy.

## Pages

| File | Layout |
| --- | --- |
| `index.html` | Home. Full height portrait hero with ghost name, floating cards and a moving Flicko client marquee; then the rotating discipline words (Branding / Campaigns / Packaging) with ghost echoes, selected work, dark stats block and monochrome CTA |
| `projects.html` | Projects. Split hero with a bleed image and hand written note, a Selected case studies row above the filters, sticky text filters with counts, a two column uniform grid of 38 projects where every image box is 4:5, See More paging and a See the full archive link |
| `about.html` | About. Full height dark hero, portrait and short bio, a grey skills accordion, two experience rows and a moving tool logo banner |
| `contact.html` | Contact. Full height dark hero, contact details including WhatsApp, and a mailto form |
| `case-cadenza.html` | Case study. Cadenza billboard for Velox Real Estate: problem, constraint, idea, work and result, with a 2×2 proof gallery and a next case link |
| `case-delight.html` | Case study. Delight Hibiscus: the same template applied to packaging, from the previous sticker and label anatomy to the print ready flat artwork |
| `case-velox-vest.html` | Case study. Velox Vest launch: the 35% return campaign told through a triptych hero, a five beat sequence, a four tile proof gallery and a wall of the seven remaining assets |

## Run it

Open `index.html` directly, or serve the folder:

```bash
npx serve .
# or
python -m http.server 5173
```

## Deploy on Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New Project** and import the repo.
3. Set **Framework Preset** to **Other**, leave the build command empty and set the output
   directory to the repository root.
4. Deploy. Every push to `main` redeploys automatically.

## Content

The bio, project list, case-study details and metrics come from the supplied portfolio PDFs:

- Design lead at Velox Real Estate, with select freelance work across drinks, food and Web3.
- 6 years of practice, 100+ projects, 64% returning clients.
- 4.2 day average turnaround from approved brief to first round.
- 8% rise in property enquiries in three weeks after the Cadenza billboard.
- Delight Hibiscus label delivered print ready in 24 hours.
- 12 Velox Vest launch assets built as one system, from teaser to close.

Availability is written as **Available for new projects** across the site. The Home testimonial
section shows two real quotes in the standard grid: Adegbenro Love (Owner, Lovely Love Treats)
and Asaolu Olayinka (Client, Delight Natural Drinks). The `testimonials__grid--single` modifier is
kept for when the section has only one quote; remove it once two or more cards are present.

The latest project images were refreshed from the shared Drive folder. The branding set now
includes Lovely Love Treats (chocolate cake, meatpie and chinchin), Velox Vest merch and the
Delight lifestyle campaign, alongside the existing Delight packaging and bottle range work.
The Advertising & Marketing set adds the Black Friday price list, two more LUXE sheets and
eight The Retreat flyers. The Web3 set now carries all nine sites from the shared Drive
folder: fwog, KAERU, The Boys, Wally the Alligator, $BUDZBURN, Degen Figures, Munchy,
Obvious Rugpull and Squidward. The Projects hero uses the Velox Vest hoodie mockup. The
Cadenza Brochure card was removed because no clean brochure image was available.

The Projects page opens with three **Selected case studies**: Cadenza, Delight and Velox
Vest. Those three cards are the only route to the case pages from the grid; the 38 project
cards below them stay in the lightbox. The Home work grid adds a fifth card, Black Friday
Sales, which opens the same lightbox entry as the Projects card. The first six `All` cards
deliberately cover every category (advertising, Web3, digital and branding) before See More
extends the list.

Real contact details: `david4ayomipo@gmail.com`, `+234 814 788 2426`, Port Harcourt, Nigeria.
WhatsApp opens a chat at `wa.me/2348147882426` and is linked from the mobile menu, the footer
contact column on every page, the Contact detail cards, the Contact social row, the Home CTA
and the WhatsApp icon beside “See the work” on the rotating Home hero.

## The 60 second edit

- **Name / brand** `KING DAVID` and `King David` in the headers, preloaders, menu and footers.
- **Email and phone** `david4ayomipo@gmail.com` and `+234 814 788 2426` on all four pages.
- **Social links** Instagram (`instagram.com/king_david_olufemi`), Behance
  (`behance.net/davidolufemi1`) and LinkedIn (`linkedin.com/in/king-david-olufemi`) are
  wired in the footers and on the Contact page as icon buttons, opening in a new tab.
- **WhatsApp** `wa.me/2348147882426` in the menu, footers, Contact cards, Home CTA and the icon beside “See the work”.
- **Copy** hero lines, stats, project titles and the short about bio.
- **Meta** titles and descriptions in each page's `<head>`.

## Design tokens

Dark is the default theme. `styles.css` opens with the dark palette on `:root`, and the
light palette lives under `html[data-theme="light"]`:

```css
:root {
  --paper: #0c0c0b;
  --paper-2: #151514;
  --panel: #111110;      /* feature bands: hero, statement, CTA, footer, page heroes */
  --panel-2: #191917;
  --panel-fg: #f4f4f1;
  --ink: #f4f4f1;
  --ink-2: #cfcfc8;
  --ink-soft: rgba(244, 244, 241, 0.58);
  --grey: #8b8b84;
  --pad: clamp(20px, 4.4vw, 72px);
}
```

`--paper` is the page surface and `--ink` is the text on it, so both flip together. Feature
bands use the `--panel` / `--panel-fg` pair, which flips to a white surface with dark text
under `html[data-theme="light"]`, so no section is left dark in light mode.

Light mode is pure white: `--paper` and `--panel` are `#ffffff`, with `--paper-2: #f7f7f7`
and `--panel-2: #f5f5f5` for cards, form fields and stat cells, and a white `--glass` for
the sticky header and filter bar. Glow alphas are lowered so the page still reads white.

Text and borders inside those bands read from the matching panel ramp instead of hardcoded
white-alpha values, so they invert with the surface:

| Token | Role |
| --- | --- |
| `--panel-strong` / `--panel-muted` | body copy, ledes |
| `--panel-soft` / `--panel-faint` | kickers, meta rows, captions |
| `--panel-dim` | col headings, footer baseline |
| `--panel-line` / `--panel-line-strong` | hairlines and rules |
| `--panel-stroke` | outlined display type |

Two surfaces stay intentionally dark in both themes: `.lightbox` and `.reel__frame` (the
video frame and its overlay/controls). They re-declare the dark panel tokens locally so media
and controls keep their light on dark treatment.

Glow layers read from `--glow`, `--glow-soft` and `--glow-strong`; sticky chrome reads from
`--glass`.

The original accent variables (`--red`, `--lime`, `--cobalt`, `--tangerine`, `--plum`,
`--pink`) are kept so existing rules still work, but they now resolve to greys, paper or ink.

### Theme switch

Each page has an inline script in `<head>` that applies `data-theme="light"` before first
paint (no flash), then `script.js` handles the header toggle:

- Button: `.theme-toggle` with sun/moon SVGs, marked `data-theme-toggle`, placed after
  "Let's chat" in `.header-right`.
- Persistence: `localStorage` key `kd-theme` (`dark` or `light`).
- Transition: a `startViewTransition` radial wipe from the button centre, with a class-based
  colour fade fallback where the API is unavailable.
- `meta[name="theme-color"]` is updated to match the active surface.

Type is two families. **Flicko** handles all display work (H1s, section heads, nav, filters,
project titles, stat figures; Regular for primary lines, Italic for accent words).
**Gilroy** does everything else, self-hosted as WOFF2 in five weights: Light (300), Regular
(400), Medium (500/600), Bold (700) and Heavy (800). The `--heavy` token points at a
single-weight "Gilroy Heavy" alias and `--hand` at "Gilroy Light", so the small uppercase
labels and the annotation notes keep their own voice without a second family. No Google Fonts
request, and Flicko + Gilroy Regular are preloaded for a clean first paint.

## Adding work

Projects live in two places:

1. **`projects.html`** one `<button class="project" data-work="key" data-cat="category">`
   per card. `data-cat` is a space-separated list used by the filters
   (`branding`, `advertising`, `digital`, `web3`).
2. **`script.js`** the `PROJECTS` object holds the lightbox title, category, year,
   image, alt text and description for each `data-work` key.

The home page has five cards in `index.html`: Cadenza and Delight link to their case
studies, while fwog, Velox Vest and Black Friday reuse the same `data-work` keys and open the
lightbox. To add a new project, copy a card in both files and add a matching entry to
`PROJECTS`. Update the numbers inside the filter buttons (`.filter__count`) if the category
totals change.

A card that has a case study is an anchor rather than a button: `<a class="work-card"
href="case-….html">` on Home, and `<a class="case-card">` inside `.case-index` on Projects.
Leave `data-work` off either one — the lightbox collects `[data-work]` only, so the card
navigates and the lightbox's previous / next order skips it. The 38 remaining grid cards are
`<button class="project" data-work="key">` and open the lightbox.

The Projects grid shows **6 at a time** out of 38. The See More button reveals another 6 and
reports how many are left; hidden cards are excluded from the lightbox. Changing a filter
resets the grid to 6. The first six cards are ordered so the `All` view opens with every
category represented. The filter keys stay `branding`, `advertising`, `digital` and `web3`;
`advertising` is displayed as **Advertising & Marketing**.

## Case studies

`case-cadenza.html`, `case-delight.html` and `case-velox-vest.html` share one template. Each
page runs in the same order, so the argument is the structure:

1. **Hero** — kicker, display title, one paragraph lede, a client / role / year / scope
   definition list and a full bleed image with a caption rail.
2. **Results** — three figures on a panel band (`.case-results`), real numbers only.
3. **Problem, constraint, idea** — numbered sections with a sticky rail
   (`.case-section`, `.case-rail`), body copy, `.case-points` and a pull quote
   (`.case-quote`, used for working notes, not fake testimonials). Delight adds a
   **previous look** section between the constraint and the idea: the tall sticker sits
   beside the copy in `.case-legacy`, uncropped, while the section explains what changed.
4. **Statement band** — the campaign line at display scale (`.case-band`).
5. **Work** — the 2×2 gallery described below.
6. **Result** — what changed, then the next-case link (`.case-next`).

### The 2×2 gallery

Cadenza and Delight use four tiles. Velox Vest keeps the same four tile gallery and adds a
second wall of the remaining assets below it. The base gallery is two columns on desktop and
one on phones:

```css
.case-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.case-figure > img,
.case-spec,
.case-proof { aspect-ratio: 4 / 5; }
```

All four boxes are the same size at every breakpoint (381×477 at 1440, 354×443 at 390), images
use `object-fit: cover`, and the two panel tiles fill the same ratio:

- `.case-spec` — a text panel that explains the layout: reading order, label anatomy, and so on.
- `.case-proof` — a light panel that contains a full artwork or document with `object-fit: contain`,
  so nothing is cropped.

Velox Vest's spec panel carries five sequence rows plus a note, which is taller than a 4:5 tile
at the old rhythm. The `case-spec--dense` modifier tightens the row padding and note so the
panel resolves to exactly 476.6px at 1440 and 442.5px at 390, matching the image tiles. Its
hero is a 2400×1035 triptych on desktop; below 760px a `<picture>` swaps in the single 4:5
offer poster, because cropping three posters into a phone banner cuts each one mid-word.

Below that gallery, the Velox Vest work section continues into `.case-wall`: a two column wall
of the seven posters not used in the main gallery plus a `12` count tile. It reuses
`.case-figure`, so the tiles and captions stay identical and the wall reads as the rest of the
set. The seven exports are `work-vest-teaser-drape`, `work-vest-intro`,
`work-vest-mechanism`, `work-vest-ladder`, `work-vest-returns`, `work-vest-creative` and
`work-vest-creative-2`.

The gallery takes the same top margin as the other blocks (`clamp(30px, 4vw, 48px)`), captions
sit 12px under each tile, and the tile gap is `clamp(18px, 2.4vw, 30px)`.

Tall artwork that would be destroyed by a 4:5 crop does not go in the gallery. Delight's previous
sticker uses `.case-legacy` instead: a two-column copy-and-image row that keeps the 1:2 ratio
intact, stacks below 1100px, and caps the image at 320px on tablets and 300px on phones.

The three case pages are linked from the Selected case studies row on Projects; Cadenza and
Delight also have cards on Home. Those cards are `<a class="work-card">` / `<a class="case-card">`
elements without `data-work`, so they navigate instead of opening the lightbox; every project
grid card stays a `<button data-work>` and still opens it. Keep that split when adding or
removing a case study. The next-case chain runs Cadenza → Delight → Velox Vest → Cadenza.

The client quote at the end of each page is commented out until a real testimonial, name and
role are supplied. No invented attribution ships in the meantime.

## Assets

```
assets/favicon.svg                asterisk mark
assets/tool-icons.svg             SVG sprite for Photoshop, Illustrator, InDesign, Figma, Webflow and Canva
assets/fonts/Flicko-Regular.woff  display face
assets/fonts/Flicko-Italic.woff   display italic, used for accent words
assets/img/portrait-hero.webp     background-free hero portrait
assets/img/portrait-1.jpg         portrait, royal blue suit (source)
assets/img/portrait-2.jpg         second portrait
assets/img/work-*.jpg             optimised project images
assets/img/work-cadenza-*.jpg     Cadenza billboard, street install and detail crops
assets/img/work-delight-*.jpg     Delight packaging, campaign and flat label
assets/img/work-vest-*.jpg        Velox Vest triptych, proofs and the rest of the set
assets/img/work-retreat-*.jpg     The Retreat pre launch, unit and offer flyers
assets/img/work-luxe-*.jpg        LUXE Residence price ladder and payment plan flyers
assets/img/work-black-friday.jpg  Black Friday estate price list flyer
assets/img/work-fwog.jpg          fwog on sol hero crop
assets/img/work-kaeru.jpg         KAERU hero crop
assets/img/work-boys.jpg          The Boys hero crop
assets/img/work-wally.jpg         Wally the Alligator hero crop
assets/img/work-budzburn.jpg      $BUDZBURN hero crop
assets/img/work-degen-figures.jpg Degen Figures hero crop
assets/img/work-munchy.jpg        Munchy hero crop
assets/img/work-obvious-rugpull.jpg Obvious Rugpull hero crop
assets/img/work-squidward.jpg     Squidward hero crop
```

Case-study heroes are 2400px wide. The Delight hero uses
`work-delight-range-wide.jpg`, a horizontally extended version of the studio shot whose side
panels repeat each row's edge pixel, so the backdrop continues without a seam on wide screens.
The Velox Vest hero is `work-vest-hero.jpg`, a 2400×1035 triptych of the paper teaser, the land
pie and the 35% offer, with hairline dividers drawn between the panels. All twelve posters are
exported at 1800×2250: three in the main gallery, seven in the rest of the set wall, and the
pie and offer in the hero (the offer doubles as the phone hero).

Images are pre-resized and compressed from the original design exports, never re-saved from an
already compressed copy. Project cards sit at 1800px on the long edge (JPEG quality 84, under
about 650KB) so headline type stays sharp in the lightbox on 2× screens; a 1600px file is fine
for anything that is mostly photography. Anything under 1400px will look soft when the lightbox
scales it up.
The Web3 sources are full page screenshots between 2880 and 5760px wide and up to 32,768px
tall, so each card uses the top 4:5 crop of the page, resized to 1800×2250. Cropping from the
full page keeps the header and hero in one card without stretching the layout.

Every project card is a 4:5 box with `object-fit: cover`, so artwork that is not 4:5 gets its
edges cut. Do not let that happen to a logo: pad the export to a 4:5 canvas first.
`work-bridge.jpg` is the Bridge Layout flyer (1800×1852) drawn bottom aligned on a 1800×2250
white canvas, which keeps the whole poster inside the card. The frame also rests at `scale: 1.04`
so the pointer parallax never exposes an edge; that costs 2% of each side, which is why no
important element should sit within about 60px of an edge in the source artwork.

The Retreat Enclave source PNG is unfinished: its bottom 26% is transparent, so a straight
4:5 export left a large white band. `work-retreat-enclave.jpg` crops to the artwork and centres
it on a white 1800×2250 sheet with a hairline border and a soft shadow, so the card reads as a
mounted print. Swap it if a complete export turns up.

## Interactions

- Intro preloader with a percentage counter (skipped within a session).
- Word by word text reveals on display headings, with a blur / lift stagger.
- Ambient radial glow on the feature bands, a slow drifting light on the statement, CTA and page heroes, a pointer-follow spotlight in the home hero and soft hover glows on cards and buttons.
- Flicko italic accents inside the display H1s (preloaders, home name, projects, about, contact, statement, CTA and footer).
- Clip-path media reveals on cards, the projects feature image and the about portrait.
- Page to page curtain transition plus a soft page entrance after load.
- Scroll progress line, animated section rules, image parallax and counter animations.
- Flicko header with a sliding highlight that follows hover, rolling nav labels, a pulsing "Let's chat" button with a shine sweep, a live scroll progress line and a permanently sticky bar.
- Light / dark toggle in the header with a radial wipe transition, saved in `localStorage` and applied before first paint.
- Footer with sitemap, contact and social columns above a full width `KING DAVID.` baseline wordmark, a single bottom meta row, and a `KING / DAVID.` stack on phones.
- Mouse drift on the intro hero portrait and ghost name, drift on the rotating hero words, cursor-following card image drift and magnetic links.
- Every page's main headings lean toward the pointer, with a faint counter-drift on outlined and italic words. Off on touch and reduced-motion.
- Client testimonial cards on Home with a subtle hover lift; two real quotes displayed, with one more slot available in the grid.
- Cursor that grows into a labelled bubble ("View", "Email", "Call") over key targets.
- Rotating home hero words with generated ghost tracks and hover dimming of siblings.
- Infinite client marquee in Flicko with an edge fade, hover pause and drag-to-scrub with spring back, including Lovely Love Treats.
- Skills accordion on About: Flicko titles, one open at a time, short explanations and `aria-expanded` state.
- About reel that autoplays muted when it enters view, pauses when it leaves, and shows overlaid pause and sound controls with a live state line.
- Tool logo banner on About: 36 icon tiles in a seamless marquee with an edge fade, hover pause, hover lift and reduced-motion fallback.
- Floating Photoshop, Illustrator, InDesign, Figma, Webflow and Canva discs around the About portrait.
- Sticky project filters with URL sync (`?filter=web3`), animated active underline and an empty state.
- See More paging on Projects, 6 cards per click, with a live remaining count.
- Project lightbox with keyboard navigation, Esc, focus return and body scroll lock.
- Fullscreen mobile menu with scroll lock and underline hover treatments.
- Contact form that composes a `mailto:` message in the visitor's email client.
- `prefers-reduced-motion` support, a skip link and visible focus styles.

## Files

```
index.html      home structure and copy
projects.html   hero, selected case studies, filters, 38 project cards, See More and lightbox
about.html      hero, bio, skills accordion, experience and tool marquee
contact.html    contact details and form
case-cadenza.html  Cadenza case study, full template
case-delight.html  Delight Hibiscus case study, full template
case-velox-vest.html  Velox Vest launch case study, full template
styles.css      design system, monochrome tokens, layouts, motion and responsive rules
script.js       preloader, menu, split text, reveals, parallax, cursor, lightbox, filters,
                See More, accordion, counters, rotator, page transitions and mailto form
assets/         favicon, tool icon sprite, fonts and optimised images
```

## Notes

- Pages work without JavaScript: the preloader and reveals are hidden by `<noscript>` rules,
  and all content remains in the HTML.
- No external JavaScript or font requests; everything is served from `assets/`.
- The form does not send anything to a server. It opens the visitor's email app.
