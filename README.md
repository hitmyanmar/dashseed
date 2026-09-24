# AdminKit - Tailwind CSS + daisyUI Starter

A beginner-friendly admin template made with plain HTML, **Tailwind CSS 4**,
and **daisyUI 5**. Everything loads from CDN: no npm install, CLI, or build step.

## Get started

1. Open `index.html` in a modern browser while connected to the internet.
2. Edit any HTML file in your editor.
3. Save and refresh the browser to see your changes.

Tailwind, daisyUI, and the Inter font load from external CDNs. You can also use
your editor's local preview server if you prefer.

## Project structure

```text
adminkit/
├── index.html           Dashboard
├── table.html           Data table
├── form.html            Create/edit form
├── profile.html         Edit profile page
├── blank.html           Starter page for new screens
├── assets/
│   └── js/
│       ├── app.js       Shared sidebar and account dropdown behavior
│       └── profile.js   Profile photo preview and removal
└── README.md            Setup and customization guide
```

Keep the `assets` directory beside the HTML files. All pages use
`assets/js/app.js`, while only `profile.html` uses `assets/js/profile.js`.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Dashboard with summary cards, recent records, and quick actions |
| `table.html` | Sample table with search, filter, checkboxes, and pagination controls |
| `form.html` | General create/edit form |
| `profile.html` | Edit profile with a photo preview, personal information, and password form |
| `blank.html` | Starter page to copy when adding a screen |

All five pages have a desktop sidebar, mobile sidebar, sticky topbar, and account
footer. Icons are inline SVG, so no icon library is needed.

## JavaScript files

| File | Used by | Purpose |
| --- | --- | --- |
| `assets/js/app.js` | Every HTML page | Mobile sidebar, scroll locking, and account dropdown dismissal |
| `assets/js/profile.js` | `profile.html` only | Local photo preview and removal |

Scripts load at the bottom of the page, after the HTML they interact with:

```html
<script src="assets/js/app.js"></script>
<!-- Include this second script only on the profile page. -->
<script src="assets/js/profile.js"></script>
```

Edit `app.js` once to update shared behavior across all pages. Keep the sidebar
element IDs and `data-account-menu` attributes when customizing the markup.
Copying `blank.html` keeps the shared script reference for a new page.

These are ordinary scripts: no modules, bundler, or local server are required.
Keep the `assets` folder alongside the HTML files when copying the template.

## How the styling works

Use **daisyUI for components** and **Tailwind for layout**:

```html
<!-- daisyUI styles the input; Tailwind makes it full width. -->
<input class="input w-full" placeholder="Your name" />

<!-- Tailwind controls the responsive layout. -->
<div class="grid gap-5 sm:grid-cols-2">
  <!-- Put your fields or cards here. -->
</div>
```

Common component classes used in this project:

| Component | Classes |
| --- | --- |
| Main action | `btn btn-neutral` |
| Secondary action | `btn btn-outline` |
| Icon button | `btn btn-ghost btn-square` |
| Text input | `input w-full` |
| Select | `select w-full` |
| Textarea | `textarea w-full` |
| Checkbox / radio | `checkbox checkbox-sm` / `radio radio-sm` |
| Success badge | `badge badge-soft badge-success badge-sm` |
| Warning badge | `badge badge-soft badge-warning badge-sm` |
| Table | `table` |
| Navigation list | `menu w-full` |
| Current navigation link | `menu-active` |
| Account dropdown above its trigger | `dropdown dropdown-top` |
| Card | `card card-border bg-base-100` |
| Card content / actions | `card-body` / `card-actions` |

Example card:

```html
<section class="card card-border bg-base-100">
  <div class="card-body">
    <h2 class="card-title">My card</h2>
    <p>Put your content here.</p>
    <div class="card-actions justify-end">
      <a href="form.html" class="btn btn-neutral">Create</a>
    </div>
  </div>
</section>
```

## Active menu links

Navigation uses ordinary links between HTML files. The active item is marked
manually in each page; daisyUI does not detect the URL for you.

```html
<ul class="menu w-full">
  <li><a href="index.html">Dashboard</a></li>
  <li><a href="form.html" class="menu-active" aria-current="page">Forms</a></li>
</ul>
```

Each page has **two navigation copies**: desktop and mobile. Update both when
changing menu links or the active item. `aria-current="page"` also identifies
the current link to assistive technology.

## Account dropdown

Click **Admin User** at the bottom of either sidebar to open **Edit profile** and
**Log out**. The dropdown opens upward so it stays inside the screen.

It uses native `<details>` and `<summary>` with daisyUI's `dropdown` and `menu`
classes. Click the name again, click outside, select an action, or press Escape
to close it. On mobile, Escape closes the account dropdown first; another Escape
closes the sidebar.

**Edit profile** opens `profile.html`. **Log out** remains a UI placeholder;
connect it to your authentication logic when adding a backend. Update both
sidebar copies on every page when wiring it up.

## Edit profile page

Open `profile.html` directly or choose **Edit profile** from the account dropdown.
Its active link appears in the account dropdown instead of the main navigation.

- Personal information includes name, email, phone, job title, company, city,
  country, and a short bio. Name and email fields use native browser validation.
- Select a PNG, JPG, or WebP photo to preview it in the page. **Remove photo**
  restores the initials. `assets/js/profile.js` only handles this local preview;
  it does not upload the file.
- The separate password form uses native HTML validation for required fields and
  a minimum of 8 characters. Matching passwords and verifying the current
  password belong in your PHP or Laravel validation.
- **Save changes** and **Update password** are normal submit buttons ready for
  backend form actions. **Cancel** returns to the dashboard.

## Add a page

1. Copy `blank.html` and give it a new filename.
2. Change its `<title>`, topbar heading, and content inside `<main>`.
3. Add its link to both navigation lists in every HTML file.
4. In the new page, move `menu-active` and `aria-current="page"` from Blank Page
   to the new link in both lists. Keep one active link per list.

The shared layout is copied into each file intentionally, so each page can be
opened and edited on its own. A common sidebar or topbar change needs to be made
in all five HTML files.

## Theme and font

Each page starts with `<html lang="en" data-theme="light">` to keep its appearance
consistent regardless of the device's color preference. The standard daisyUI
CDN includes light and dark themes; change `light` to `dark` on every page to
try the dark theme.

Colors such as `bg-base-100`, `bg-base-200`, `text-base-content`, and
`border-base-300` follow the theme. `btn-neutral` supplies the main button style.

The Inter font is loaded from Google Fonts and configured using Tailwind 4's
CSS-based theme syntax in each page:

```html
<style type="text/tailwindcss">
  @theme {
    --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  }
</style>
```

## What works and what is a placeholder

- Page navigation and the mobile menu work. Open it with the menu button; close
  it with the close button, backdrop, or Escape key. `assets/js/app.js` handles
  this and locks background scrolling.
- Inputs, selects, radio buttons, and individual checkboxes use native browser
  behavior.
- Records and statistics are sample content. Search, status filtering, select
  all, pagination, notifications, and export are UI placeholders.
- The general form (`form.html`) has no save handler or backend. Submitting it
  uses the browser's default form submission; it does not save a record. Edit
  links open the same empty form and do not load record data.

## CDN setup and documentation

Each page uses this pair in its `<head>`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/daisyui@5" />
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
```

`@5` and `@4` track their respective major versions, rather than one fixed release.
CDN setup keeps learning simple. Tailwind's browser CDN is intended for development;
when deploying a production application, generate CSS ahead of time with a build tool.

- [daisyUI components](https://daisyui.com/components/)
- [daisyUI CDN setup](https://daisyui.com/docs/cdn/)
- [Tailwind browser CDN and CSS-based configuration](https://tailwindcss.com/docs/installation/play-cdn/)
