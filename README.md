# Viking Cup 2027 — single-page event site

A static, responsive one-page site for the Viking Cup 2027 orienteering weekend at Morin-Heights, Québec.

## Run it

No build step or dependencies are required.

- Open index.html directly in a browser, or
- From this folder, run: python -m http.server 8000
- Then visit: http://localhost:8000/

The site is designed to work from a simple static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

## Files

- index.html — all eight sections, copy, links and content
- assets/css/styles.css — visual system, layout, responsive rules and animations
- assets/js/main.js — mobile menu, scrollspy, countdown, pricing phase, contact form and small interactions
- assets/images/vikings-running.jpg — original header photograph
- assets/images/vikings-running.webp — optimized header image used first by browsers
- assets/images/favicon.svg — favicon / VC27 rune mark
- assets/images/viking-cup-2027-og.jpg — 1200×630 social-sharing card
- files/viking-cup-2027.ics — add-to-calendar file for both races
- .pages.yml — Pages CMS configuration for editing index.html and the calendar file
- GITHUB-SETUP.md — step-by-step GitHub and Pages CMS instructions
- AI promt.txt — original brief (left untouched)

## What is included

- Sticky top navigation with all eight section tabs
- Mobile hamburger menu with numbered section links
- Full-width Vikings header picture, event pass and countdown
- News/updates area, event description, terrain card and travel note
- Program with both races, start times and weekend schedule
- Three-deadline fee table with Middle, Long and combined pricing for adults and juniors
- Bulletin 1 live link and Bulletin 2 placeholder
- Start-times and results cards ready for real PDFs
- Photo gallery placeholder and share-your-photos email link
- Contact form that opens a pre-filled email draft to dge2013@gmail.com
- Add-to-calendar download, back-to-top button, copy-email button and toast messages
- 1200×630 Open Graph and Twitter social card
- Accessible labels, visible focus states, skip link and reduced-motion support

## Publishing and editing

See [GITHUB-SETUP.md](GITHUB-SETUP.md) for putting the site on GitHub and editing it with Pages CMS. The included Pages CMS setup opens the page in a code editor; it is not a form-based CMS.

## Important placeholders

The Bulletin 1 Google Doc opens normally from its published link. The event-specific facts below are still draft values and should be checked against the bulletin before publishing.

| Item | Current value / behaviour | Where to update |
|---|---|---|
| Dates | 11–12 September 2027 | index.html (hero, program, calendar, JSON-LD), files/viking-cup-2027.ics, social card |
| Start times | Middle 11:00; Long 10:00 | index.html program/start-times; main.js countdown |
| Venue | Viking Ski Club, Morin-Heights, QC | index.html (hero, contact, footer) |
| Fees | Per race — Adult $30 / $35 / $40, Junior $25 / $30 / $35. Middle + Long — Adult $55 / $65 / $70, Junior $45 / $50 / $60. Deadline order: 1 July, 20 August, 1 September | index.html pricing table; main.js pricing phase |
| Entry deadlines | Until 1 July 2027; 2 July–20 August 2027; 21 August–1 September 2027; start lists publish 10 September 2027 | index.html pricing/start-times; main.js pricing phase |
| Registration link | https://2mev.com/ (platform root) | index.html registration CTA |
| Bulletin 1 | Live Google Docs link | index.html (several places) |
| Bulletin 2 | Button placeholder with toast | index.html + data-soon copy |
| Start lists | Button placeholders | Replace with a link to the real PDF |
| Results | Button placeholders | Replace with real results/splits/Livelox URLs |
| Photo gallery | Button placeholder | Replace with the official gallery URL |
| Contact recipient | dge2013@gmail.com | index.html form action + email links + main.js mailto |
| Social-card URL | Relative path to assets/images/viking-cup-2027-og.jpg | Replace with an absolute URL once the live domain is known |
| Social-card artwork | Generated 1200×630 image with the current dates | Regenerate assets/images/viking-cup-2027-og.jpg if the dates change |

To find every placeholder in the markup, search for:

- data-soon — elements that currently show a "coming soon" toast
- 2mev.com — registration platform link
- dge2013@gmail.com — contact address

When a real file or URL is available, replace the placeholder button with a normal link and remove data-soon. Example:

    <a class="btn btn--outline btn--block" href="files/middle-start-list.pdf" download>Start list (PDF)</a>

## Contact form note

The form is intentionally front-end only. It validates the fields and opens the visitor's email app with a pre-filled message to dge2013@gmail.com; nothing is sent or stored by the page.

If you want messages delivered without opening a mail app, connect the form to a service such as Formspree, Netlify Forms or a small server endpoint, then replace the submit handler in assets/js/main.js. A commented integration point can be added on request.

## Suggested next enhancements

1. Live results integration — connect to SportIdent/MeOS or Livelox and show a "results are live" banner automatically.
2. Start-list search — add a small name/club search box when the start lists are published, instead of only PDFs.
3. French/English toggle — the event is in Québec; a translated version would widen reach. The layout already has short labels and room for a language switch.
4. Online entry countdown + reminder — email capture for the 4 January opening (requires a mailing-list service).
5. Real photo gallery — replace the mosaic placeholder with a lazy-loaded album and lightbox.
6. Venue map and directions — embed an OpenStreetMap/Google Map plus parking, washroom and event-centre notes.
7. Volunteer sign-up — a second form for course marshals, finish crew and clubhouse helpers.
8. Sponsor strip — add partner logos below the programme or above the footer.
9. Weather and race-day notice bar — a dismissible banner for last-minute changes.

## Accessibility and performance

- Semantic sections, heading order, landmarks and skip link
- Keyboard-accessible menu and buttons
- Visible focus rings and prefers-reduced-motion handling
- Form labels, inline errors and aria-live status messages
- Responsive images with WebP first and JPEG fallback
- No JavaScript libraries, trackers or build tooling
- Google Fonts is the only external visual dependency; the CSS includes robust system fallbacks
