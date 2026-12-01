# Sidebar Toggle Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan.

**Goal:** Let the topbar menu button show or hide the sidebar at every screen size.

**Architecture:** Keep the existing separate desktop and mobile sidebars. Use the
shared `assets/js/app.js` script to select behavior at Tailwind's default `lg`
breakpoint (64rem). Desktop hiding releases the wrapper's left padding; mobile
keeps the backdrop and scroll lock. Desktop visibility resets on page load.

**Tech Stack:** Plain HTML, JavaScript, local Tailwind CSS 4 and daisyUI 5.

**Spec:** The sidebar-toggle proposal approved in this conversation.

## Global Constraints

- Keep the starter offline, dependency free, and usable without a build step.
- Apply shared markup updates to all five admin pages.
- Keep authentication pages, profile preview, and page content unchanged.
- Keep focus out of hidden sidebars and synchronize toggle accessibility state.

## Review Focus

- Resize from an open mobile drawer to desktop: release backdrop and scroll lock.
- Resize after hiding the desktop sidebar: retain desktop state within the page.
- Hidden sidebar links must not receive keyboard focus.
- Escape dismisses an account menu before closing an open mobile drawer.
- Reload or navigate to another admin page: desktop sidebar starts visible again.

## Task 1: Shared sidebar toggle

**Files:** Modify `index.html`, `table.html`, `form.html`, `profile.html`,
`blank.html`, `assets/js/app.js`, and `README.md`.

**Interfaces:** Add `desktopSidebar` and `pageWrapper` IDs. Keep `openSidebar`,
`mobileSidebar`, `closeSidebar`, `sidebarBackdrop`, and `data-account-menu`.

- [x] Check the current desktop menu button and record the missing behavior in a real browser.
- [x] Make the menu button visible at every width and add initial accessibility attributes.
- [x] Implement desktop toggling, mobile open/close, responsive cleanup, and focus handling in `app.js`.
- [x] Document the behavior and new shared element IDs in the README.
- [x] Check real browser behavior on all pages at desktop and mobile widths, including keyboard, resizing, and reload.
- [x] Review the final diff and run `node --check assets/js/app.js` and `git diff --check`.

Implementation proceeds in the current checkout as requested. Leave changes
uncommitted for user review. Browser verification uses temporary files outside
the project and adds no runtime or package-manager dependencies.

## Verification result

Edge checks passed on all five admin pages at 1366px and 390px, including
1023/1024px breakpoint transitions, pointer and keyboard controls, desktop
spacing, mobile dismissal, focus loops, reload, and navigation defaults.
Independent review found one minor focus issue after clicking main content;
a browser reproduction failed before the fix and passed afterward. No open
review findings remain. JavaScript syntax and diff whitespace checks passed.
