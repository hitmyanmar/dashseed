# DashSeed Public Release Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. Keep each phase reviewable before starting the next.

**Goal:** Prepare a small, polished first public release for students, teachers,
beginners, and developers learning backend integration.

**Architecture:** Preserve the standalone HTML pages, duplicated editable admin
layouts, bundled styling assets, and shared vanilla JavaScript. Polish existing
behavior first, add one reusable examples page, then prepare the public demo
and release materials.

**Tech Stack:** Plain HTML, JavaScript, local Tailwind CSS 4 and daisyUI 5.

**Spec:** The release-readiness recommendations discussed in this conversation.
Phase 1 uses the provided copyright-holder name and the proposed MIT/DS defaults;
the release number and hosting destination remain planned inputs.

## Global Constraints

- Preserve offline use, direct HTML-file opening, and no required npm/build step.
- Keep using daisyUI for components and Tailwind for layout/customization.
- Keep authentication, persistence, and backend validation outside this starter.
- Keep the README accurate about working interactions and static examples.
- Apply shared-layout changes consistently to every admin page.
- Leave work uncommitted for review unless the user requests a commit.
- Publish the demo or create a release only when the user authorizes that action.

## Decisions and Inputs

- License: MIT, Copyright (c) 2026 HiT Myanmar. Bundled dependency notices are
  preserved and their sources, versions, and licenses are documented.
- Brand: replace the placeholder `A` with `DS` using the existing logo
  styling, and use a matching local SVG favicon. Keep user initials `AD` intact.
- Proposed first release: `v0.1.0`.
- Proposed demo hosting: GitHub Pages. No origin remote is configured in this
  checkout, so obtain the repository URL before preparing hosting-specific links.
- Suggested timing: finish Phases 1 and 2 before capturing final screenshots.
  The standalone 404 page is optional and can follow the first release.

## Review Focus

- Photo input: an invalid image must not leave a stale preview or selected file.
- Shared layout: sidebar toggling and account interactions must work on every page.
- Component examples: confirmation must not delete real data or submit another form.
- Offline use: favicon, images, styling, and scripts must remain local.
- Hosted demo: project-relative links must work, including a nested missing URL
  if the optional custom 404 page is included.

## Phase 1: Polish the Existing Starter

**Files:** `LICENSE`, `THIRD_PARTY_NOTICES.md`, `README.md`, `assets/images/favicon.svg`,
`assets/js/profile.js`, and the seven existing HTML pages.

- [x] Confirm license/copyright details, add `LICENSE`, and add a short README
      license section with links to bundled dependency sources and licenses.
- [x] Remove the inactive notification bell from the five admin topbars. Keep
      the sidebar toggle at the left and preserve existing page-specific actions.
- [x] Replace only brand-logo initials with `DS`; add the local SVG favicon to
      every page. Preserve account/avatar initials and the current typography.
- [x] Enforce the advertised profile-photo limit of 2 MB (2 * 1024 * 1024 bytes)
      and accept PNG, JPEG, or WebP. Reject unsupported types, oversized files,
      and images that fail to decode. Clear invalid selections and restore the
      initials with an accessible inline error. Valid selections and Remove photo
      clear the error; release any replaced object URLs.
- [x] Verify valid photos, the exact size boundary, oversize/type/decode failures,
      replacement, removal, and reselecting the same file. Check all logo/favicon
      references offline and rerun desktop/mobile sidebar interactions.
- [x] Update the README for the completed changes.

**Completion:** Existing pages look consistent, the unused bell is gone, and the
photo input behavior matches its help text. No new required tooling.

Phase 1 verification: Edge browser checks passed for PNG/JPEG/WebP, the exact
size limit, oversized and unsupported files, corrupted images, a GIF renamed as
PNG, removal/reselection, asynchronous replacement/removal, and object URL
cleanup. Shared sidebar checks passed on all five admin pages at desktop and
mobile widths. An independent review found the renamed-GIF case; its browser
reproduction failed before the header check and passed afterward. JavaScript
syntax and diff whitespace checks passed. Other-browser checks remain in Phase 3.

## Phase 2: Add Reusable Component Examples

**Files:** New `components.html`; navigation in the six admin HTML files and
`README.md`. The agreed native dialog pattern uses inline `showModal()` and
`method="dialog"` close forms, so no separate JavaScript file is needed.

- [x] Build `components.html` from `blank.html` with commented, reusable HTML
      examples of success/warning/error alerts, an empty table, a no-results
      state, inline form errors, and loading/disabled buttons.
- [x] Add a native `<dialog>` delete-confirmation example. Its open, cancel,
      confirm, and Escape interactions work locally; confirmation dismisses the
      example without sending a request or deleting application data.
- [x] Add a Components link to desktop/mobile navigation in all admin pages,
      including the new page, with correct active-link attributes.
- [x] Verify the component page on mobile/desktop, dialog focus/keyboard behavior,
      and the existing sidebar/account controls. Keep examples usable offline.
- [x] Update the README's page list, project structure, script table, admin-page
      count, and customization instructions for the new page.

**Completion:** Beginners have one small page of useful patterns to copy, with
working dialog controls and clear static state examples.

Phase 2 verification: Edge checks passed for dialog open/cancel/confirm, Escape,
backdrop dismissal, initial focus, background focus blocking, and focus return;
390px and 320px layouts; offline navigation and active links on all six admin
pages; and desktop/mobile sidebar interactions. Independent review identified
two small reuse/keyboard issues. Their browser reproductions failed first, then
passed after nesting the dialog inside its copyable section and removing the
invisible backdrop button from the tab order. No browser JavaScript exceptions
were observed. Custom-script syntax and diff whitespace checks passed.

## Phase 3: Prepare the Public Introduction

**Files:** `README.md`, `CONTRIBUTING.md`, local README screenshot assets, and
hosting configuration only after the repository destination is known.

- [ ] Check direct-file/offline use, links and asset paths, narrow screens,
      laptop widths, keyboard navigation, and 200% zoom. Check another browser
      beyond Edge; report which browsers were actually checked.
- [ ] Capture final desktop/mobile screenshots and place them near the README's
      introduction with clear screenshot alt text.
- [ ] Prepare a GitHub Pages demo and verify navigation under the repository's
      URL prefix. Keep preview submission behavior consistent with the README's
      explanation that these are frontend forms, not working backend services.
- [ ] Add a concise contribution guide covering bug reports, page examples,
      coding conventions, and the requirement to keep the project simple.
- [ ] Add a Live demo link once a working URL exists. Prepare `v0.1.0` release
      notes describing included pages, offline use, and demo limitations.
- [ ] Review the final diff and run `node --check` for every custom script plus
      `git diff --check`. Publish only with the user's authorization.

**Completion:** A visitor can understand DashSeed, try it, download it, and learn
how to contribute. The first release accurately describes what the starter does.

## Optional Follow-Up: Standalone 404 Page

- [ ] Add a small branded `404.html` with a clear route back to the dashboard.
      Adapt its home link to the chosen hosting base URL; verify it from a nested
      missing URL as well as direct local opening.
- [ ] Document the new page and check its mobile layout and offline assets.

## Deferred Features

Dark-mode switching, interactive table search/filter/pagination, charts, settings,
and full user/product/order screens can follow user feedback after the release.
They are not prerequisites for the first public introduction.
