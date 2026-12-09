# Senses Yoga School — Website Change Log & Developer Handoff

**Website:** https://sensesyoga.org  
**Repository:** `SensesYogaSchool/SensesYogaSchool-senses-yoga-school-v3.1`  
**Primary GitHub account for this work:** luan@sensesyoga.org (`SensesYogaSchool`)  
**Working branch:** `website-updates-dec-2026`  
**Started:** 2026-12-08  
**Status:** Active; changes on the working branch are not yet published to the live website.

## Purpose

This record documents every website change so current and future administrators can preserve institutional knowledge, explain why updates were made, and give developers clear implementation instructions.

## Preservation rules

1. Inventory and preserve existing page content, URLs, images, credits, documents, and links before changing them.
2. Do not delete historical information merely to simplify navigation.
3. Keep original URLs whenever possible. If a URL changes, provide a redirect or a clearly linked replacement.
4. Link to authoritative source documents rather than creating unmanaged duplicate copies.
5. Distinguish confirmed activities from proposed, developing, or pending arrangements.
6. Keep private administrative and personal information out of public documents.
7. Work on a branch; do not edit the production branch directly.
8. Record every changed file, commit, review, test, and publication decision.

## Standard update procedure

1. **Request:** Record requester, date, purpose, affected programs, and supporting sources.
2. **Inspect:** Locate the current page and source file; review existing copy, links, media, and dependencies.
3. **Preserve:** Save or verify the original content and note any historical material that must remain accessible.
4. **Prepare:** Approve final copy, destination page, page hierarchy, links, images, and accessibility requirements.
5. **Branch:** Create a named development branch from the current production branch.
6. **Implement:** Make the smallest coherent code change; avoid unrelated refactoring.
7. **Review:** Compare before/after content and inspect the changed-file list.
8. **Test:** Check desktop and mobile layouts, internal/external links, forms, embeds, document permissions, accessibility basics, and content accuracy.
9. **Approve:** Obtain school approval before merging or publishing.
10. **Publish:** Merge/deploy through the established GitHub Pages process and verify the live URL.
11. **Log:** Record implementation and publication dates, files, commit/PR references, test results, and remaining work.

## Website content taxonomy

- **Schools of Practice:** The school's four academic areas.
- **Programs:** Specific educational offerings within a school.
- **Public practice:** Community-facing classes and events.
- **Learning pathways:** Longer study, apprenticeship, and supervised development.
- **Community documentation:** Public meeting notes, reports, field guides, and supporting records.
- **Support and partnerships:** Hosting, sponsorship, collaboration, and contributions.

## Approved academic structure

### School of Wellness
- Yoga For Life
- Heroic Breathwork

### School of Ecology / Prakṛti
- YAGI
- Ecological stewardship and related learning

### School of Creative Arts
- MOGA
- Nāda
- Creative and visual storytelling pathways

### School of Specialized Studies
- Yoga Foundations for Dream Healing
- Dream Connections
- Dream Master
- Conscious Story Development

**Cross-school teacher-development pathway:** Heroic Yogi.

The former title *Hatha Foundations in Dream Therapy* is retained in historical records as the predecessor name for *Yoga Foundations for Dream Healing*.

## Change register

| ID | Change | Files / location | Status |
|---|---|---|---|
| WEB-001 | Clarify Yoga For Life as a core School of Wellness program | practice.html, wellness.html | Implemented on branch; review pending |
| WEB-002 | Add 2026 indoor host history | practice.html | Implemented on branch; review pending |
| WEB-003 | Add Yoga For Life: Park Edition for Spring 2027 with three planned locations | practice.html | Implemented on branch; review pending |
| WEB-004 | Add 2027 host-site and sponsor invitation | practice.html | Implemented on branch; review pending |
| WEB-005 | Add Yoga Foundations for Dream Healing and preserve predecessor title | specialized-studies.html | Implemented on branch; review pending |
| WEB-006 | Reconcile Schools of Practice summaries with the program structure | schools.html | Implemented on branch; review pending |
| WEB-007 | Establish a public Community Documentation index | Library / Serve | Planned; document inventory needed |
| WEB-008 | Reconcile site-wide navigation to visitor pathways; keep Support as a distinct action; preserve active-page states | site-navigation.js and shared-script references | Implemented on branch; browser QA pending |

## Change record template

For each future change, complete:

- **Change ID:**
- **Date requested / approved / implemented / published:**
- **Requested by / implemented by / approved by:**
- **Purpose and reason:**
- **Original website state:**
- **New website state:**
- **Pages and URLs affected:**
- **Repository files changed:**
- **Source documents and links consulted:**
- **Preservation actions:**
- **Branch / commit / pull request:**
- **Tests completed:** desktop, mobile, internal links, external links, document access, forms/embeds, images/credits, content accuracy, live verification.
- **Outcome:**
- **Outstanding tasks:**

## Developer handoff requirements

Administration supplies:
1. Change ID and purpose.
2. Target page and intended placement.
3. Approved copy.
4. Verified links and source documents.
5. Images and media credits.
6. Preservation requirements.
7. Expected desktop/mobile behavior.
8. Test and approval requirements.

Developer returns:
1. Files changed and concise code summary.
2. Commit and pull request references.
3. Any dependencies or technical decisions.
4. Test results and known limitations.
5. Deployment status and live URL verification.

## Community documentation library

The future Library index should organize approved public resources such as:
- Public meeting notes.
- Annual and impact reports.
- YAGI field guides and ecological records.
- Program and volunteer guides.
- Partnership resources.
- Public institutional development records.

Each listing should include a title, date/reporting period, short description, responsible program where useful, document status, and verified public link. Check permissions and redact private information before publication.

## Initial repository review

- Repository default branch: `main`.
- Initial files reviewed: `index.html`, `practice.html`, `wellness.html`, `schools.html`, `specialized-studies.html`, and `site-navigation.js`.
- The shared navigation script currently replaces page-level navigation with its own set of links. A separate navigation audit is required before changing the global menu.
- The current homepage and program pages contain useful existing material; preserve and reconcile rather than rebuild.

## Navigation audit — December 8, 2026

The shared navigation script previously replaced page-level menus with Home, About, Living Truth, Schools, Calendar, Impact, and Support. This did not match the school's established visitor pathways. The shared menu now presents **Practice, Learn, Serve, Schools, Library, and Calendar**, with **Support** as the separate action link. Active-page indication is retained for primary sections and mapped from key subpages (Wellness, Ecology, Creative Arts, Specialized Studies, apprenticeship/catalog pages, volunteer, and field notes) to their parent section. The script preserves the existing responsive menu behavior, Escape-key close behavior, and outside-click close behavior.

Updated pages to load the revised shared script cache version: homepage, Practice, Wellness, Schools, Specialized Studies, Creative Arts, Learn, Serve, Library, Calendar, Volunteer, Academic Catalog, and Field Notes. Impact, Support, Partnerships, About, and Community in Practice should also be checked for cache-version consistency during final review; no content restructuring was made to those pages as part of this navigation pass.

The site already has distinct pages for Practice, Learn, Serve, Schools, Library, Calendar, and Support. About, Impact, and the full Community in Practice timeline remain accessible through page content and footer links rather than crowding the primary menu. A dedicated Community Documentation index remains planned; its document inventory and public permissions must be reviewed before publication.

## Publication status

All December 8, 2026 changes listed above are being prepared on `website-updates-dec-2026`. They have **not** been merged into `main` or confirmed live. Review and test the branch before publication.
