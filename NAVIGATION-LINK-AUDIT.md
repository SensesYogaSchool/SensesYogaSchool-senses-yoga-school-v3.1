# Senses Yoga School — Navigation & Link Audit

**Audit date:** 13 December 2026  
**Repository:** `SensesYogaSchool/SensesYogaSchool-senses-yoga-school-v3.1`  
**Scope:** 34 public routes, the private apprentice portal, and the 404 fallback.

## Adopted navigation structure

Every audited page now has the same six primary destinations:

1. Discover — `/` (canonical homepage; `/index.html` redirects to `/`)
2. Academics — `schools.html`
3. Library — `library.html`
4. Campus — `calendar.html`
5. Impact — `impact.html`
6. Support — `support.html`

The four Schools of Practice are organized under Academics. Program and participation links remain in the relevant school, learning, campus, and support pages rather than competing with the primary navigation.

## Changes made

- Replaced the competing Schools / Programs dropdown system with the approved six-section navigation.
- Standardized static header and footer markup on all 34 public pages and the apprentice portal. The 404 fallback also now has the shared navigation and footer.
- Removed legacy navigation mutations from `script.js` that added a separate Our Journey / Connect menu and extra mobile links.
- Updated `site-navigation.js` to set the active primary section, provide an accessible mobile menu, add compact in-page shortcuts on long pages, and normalize the shared footer navigation.
- Removed the old duplicate brand wordmark injection so the approved logo remains the single shared masthead identity.
- Updated the shared CSS and JavaScript cache versions across the pages.
- Expanded `sitemap.xml` from 20 entries to all 34 public routes, including the linked YAGI Field Book.
- Kept `apprentice-login.html` out of the public sitemap and marked it `noindex,nofollow`. Its premature sign-in form was removed because the private workspace is still in preparation; the page now states the actual availability.
- Changed the public apprenticeship link label to “Apprentice Portal · In Preparation”.
- Replaced the legacy internal link `https://www.sensesyoga.org/about/educational-offerings` with the current `practice.html` destination. The 404 fallback retains a redirect for visitors who use the old route.
- Changed all Discover and home-logo links to the canonical site root (`/`) and added a canonical URL plus redirect from `/index.html` to `/` to prevent visitors landing on a stale duplicate homepage.
- Removed literal placeholder values (`session_id=xxxxx`, `season=xxxxx`) from the Dream Connections Typeform link.

## Source-level checks completed

- Checked the primary header and footer navigation markup across all 34 public pages and the private portal: each has the same six labels and destinations.
- Performed live click-throughs from the homepage to the six primary sections, and from Academics to all four Schools of Practice. Wellness links to Partnerships and Campus, Ecology links to YAGI and Specialized Studies, and Creative Arts also resolved in the live crawl.
- Checked internal HTML links across those pages against the repository route inventory: no missing local HTML destinations were found.
- Checked same-page fragment links: no missing target IDs were found.
- Checked key cross-page anchors for the school pages, practice, volunteer intake, partnerships, Dream Connections, and the YAGI field sections.
- Verified the linked local stylesheet destinations and the linked local image destinations inspected during this pass, including the YAGI health-fair gallery, Nāda images, selected program photographs, and school logo.
- Checked the sitemap against the public route inventory. The 404 page and private apprentice portal are intentionally excluded.
- Verified the six website-linked Typeform IDs against the connected Typeform account: Community Session RSVP (`Wn0eH4TJ`), Session Check-In (`qcnX3dEa`), Session Check-Out (`H0I7PtGT`), Volunteer Interest (`qrLUNvPa`), Dream Connections — Areas of Interest (`iUFHwM75`), and Dream Master — Developer Interest List (`VWe8kQVI`) are present and marked public.
- Verified the three Givebutter campaigns linked from the website are present as public, active campaigns: Community Wellness & Accessibility Fund; Sponsor a Season of Yoga For Life; and Cultivate Community Through YAGI.
- Verified the public calendar ID used by the website (`adminsensesyogaschool@gmail.com`) is present in the connected Admin Google Calendar account, with the calendar timezone set to America/Chicago.

## Items that still require a real browser click-through

This is a repository/source audit, **not a claim that every live link has been clicked in a real browser**. A source check cannot prove that a third-party service is accepting submissions or that an external destination is still available.

The remaining live checks are:

- Third-party Patreon, Givebutter, Google Drive / Docs, Google Calendar, Typeform, YouTube, social-media, partner, and news links.
- Form completion flows and confirmation messages. No test submissions were made.
- The public calendar embed, map interactions, and any external media embeds.
- Desktop and mobile visual behavior, including menu open/close, keyboard focus, and page-shortcut scrolling.
- Production deployment and cache propagation. Repository commits alone do not prove that the live website has updated.

The web retrieval check could not open several dynamic third-party destinations (including Patreon, Google Drive / Docs, and the embedded Google Calendar URL). The Typeform and Givebutter records and the connected public calendar ID were separately verified through their connected services. This still does not prove that every external link opens correctly in an ordinary browser or that each form can be submitted. The live-site crawl is mixed: the homepage root, Academics, Wellness, Ecology, Specialized Studies, and Creative Arts showed the six-link header, while Calendar and older YAGI routes still returned legacy navigation. Some repository routes (including Programs & Workshops, Volunteer, Field Book, Atlas, and Apprenticeship Placements) could not be opened by the web retrieval checker. The homepage root and `/index.html` also returned different content in the crawl, so internal Discover links now use `/` and `/index.html` redirects to `/`. Production cache/deployment propagation is therefore not yet confirmed; this mixed crawl is not proof that inaccessible routes are broken.

## Maintenance rule

When a public route is added, removed, or renamed:
1. Update every internal link that points to it.
2. Update `sitemap.xml`.
3. Confirm the shared six-link header and footer remain consistent.
4. Check fragment IDs on both source and destination pages.
5. Test the deployed route and any form or external action in a real browser.

A GitHub commit is not proof of production deployment.


## Editorial navigation refinement — 13 December 2026

- Refined the shared masthead with a warm paper background, deep-violet typography, restrained gold active/hover rules, and more deliberate desktop spacing.
- Refined the mobile menu trigger and expanded panel while retaining the same six primary destinations.
- Preserved keyboard focus indicators, Escape-to-close with focus return, outside-click dismissal, active-page indication, and reduced-motion preferences.
- Kept the mobile menu hidden from assistive technology and keyboard interaction while closed; desktop navigation links remain available.
- Aligned the JavaScript and CSS responsive breakpoint at 900px / 901px and refreshed the shared asset query versions on the core routes.
- Source-level checks confirmed all six destination labels remain in the shared navigation script and that the responsive, focus-visible, reduced-motion, Escape, and resize-handling rules are present.

This refinement is committed to the repository. It has not been visually verified across physical devices, and repository commits do not independently confirm production deployment or cache propagation.
