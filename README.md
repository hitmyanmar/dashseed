# AdminKit - Tailwind CSS + daisyUI Starter

A beginner-friendly admin template made with plain HTML, **Tailwind CSS 4**,
and **daisyUI 5**. The required CSS and JavaScript files are stored locally, so
there is no npm install, CLI, build step, or internet connection required.

## Get started

1. Open `index.html` in a modern browser.
2. Edit any HTML file in your editor.
3. Save and refresh the browser to see your changes.

You can open the files directly or use your editor's local preview server.

## Project structure

```text
adminkit/
|-- index.html                    Dashboard
|-- table.html                    Data table
|-- form.html                     Create/edit form
|-- profile.html                  Edit profile page
|-- blank.html                    Starter page for new admin screens
|-- login.html                    Login page
|-- register.html                 Registration page
|-- assets/
|   |-- css/
|   |   `-- daisyui-5.css         Local daisyUI component styles
|   `-- js/
|       |-- tailwindcss-4.js       Local Tailwind browser runtime
|       |-- app.js                 Shared admin layout interactions
|       `-- profile.js             Profile photo preview and removal
`-- README.md                      Setup and customization guide
```

Keep the complete `assets` directory beside the HTML files. Every page needs
the local styling files. The five admin pages use `assets/js/app.js`, while
only `profile.html` also uses `assets/js/profile.js`.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Dashboard with summary cards, recent records, and quick actions |
| `table.html` | Sample table with search, filter, checkboxes, and pagination controls |
| `form.html` | General create/edit form with image upload, checkboxes, radio buttons, and common fields |
| `profile.html` | Edit profile with a photo preview, personal information, and password form |
| `blank.html` | Starter page to copy when adding an admin screen |
| `login.html` | Login form with email, password, and remember-me fields |
| `register.html` | Registration form with name, email, password, and confirmation fields |

The five admin pages have a desktop sidebar, mobile sidebar, sticky topbar, and
account footer. The authentication pages use a focused centered-card layout
without admin navigation. Icons are inline SVG, so no icon library is needed.

## Authentication pages

Open `login.html` or choose **Log out** from the account dropdown. The login and
registration pages link to each other:

```text
register.html <--> login.html --> index.html
                              ^
                              |
                     Log out from admin
```

### Login page

Open `login.html` directly or choose **Log out** from an admin page. Its form
contains:

- `email` — required email address
- `password` — required current password
- `remember` — optional remember-me checkbox

**Forgot password?** is a placeholder link. **Register** opens `register.html`.
Connect the form to your PHP or Laravel login route, validate the credentials on
the server, create the authenticated session, and redirect a successful login to
`index.html`.

### Register page

Open `register.html` directly or choose **Register** from the login page. Its
form contains:

- `name` — required full name
- `email` — required email address
- `password` — required password with a minimum of eight characters
- `password_confirmation` — required password confirmation
- `terms` — required terms checkbox

**Log in** returns to `login.html`. The terms link is a placeholder. Connect the
form to your PHP or Laravel registration route, validate and create the user on
the server, and then redirect to the appropriate page for your application.

The forms use familiar backend field names such as `email`, `password`,
`password_confirmation`, and `remember`. They use native browser validation but
do not authenticate or save an account by themselves. Connect their `method`
and `action` attributes to your PHP or Laravel routes.

The **Forgot password?** and **terms and conditions** links are placeholders.
Replace `href="#"` when you add those pages. In a real application, logout
should normally submit a protected backend request before redirecting to the
login page; this static template links directly to `login.html` for demonstration.

## JavaScript files

| File | Used by | Purpose |
| --- | --- | --- |
| `assets/js/tailwindcss-4.js` | Every page | Generates Tailwind utilities in the browser |
| `assets/js/app.js` | Five admin pages | Mobile sidebar, scroll locking, and account dropdown dismissal |
| `assets/js/profile.js` | `profile.html` only | Local photo preview and removal |

The page-specific scripts load at the bottom of the document:

```html
<script src="assets/js/app.js"></script>
<!-- Include this second script only on the profile page. -->
<script src="assets/js/profile.js"></script>
```

Edit `app.js` once to update shared behavior across all admin pages. Keep the
sidebar element IDs and `data-account-menu` attributes when customizing the
markup. These are ordinary scripts: no modules, bundler, or local server are
required.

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
| File input | `file-input w-full` |
| Checkbox / radio | `checkbox checkbox-sm` / `radio radio-sm` |
| Success badge | `badge badge-soft badge-success badge-sm` |
| Warning badge | `badge badge-soft badge-warning badge-sm` |
| Table | `table` |
| Navigation list | `menu w-full` |
| Current navigation link | `menu-active` |
| Account dropdown | `dropdown dropdown-top` |
| Card | `card card-border bg-base-100` |
| Card content / actions | `card-body` / `card-actions` |

## Active menu links

Navigation uses ordinary links between HTML files. The active item is marked
manually in each admin page; daisyUI does not detect the URL for you.

```html
<ul class="menu w-full">
  <li><a href="index.html">Dashboard</a></li>
  <li><a href="form.html" class="menu-active" aria-current="page">Forms</a></li>
</ul>
```

Each admin page has two navigation copies: desktop and mobile. Update both when
changing menu links or the active item. `aria-current="page"` also identifies
the current link to assistive technology.

## Account dropdown

Click **Admin User** at the bottom of either sidebar to open **Edit profile** and
**Log out**. The dropdown opens upward so it stays inside the screen.

It uses native `<details>` and `<summary>` elements with daisyUI's `dropdown`
and `menu` classes. Click the name again, click outside, select an action, or
press Escape to close it. **Edit profile** opens `profile.html`, and the static
**Log out** example opens `login.html`.

## Edit profile page

Open `profile.html` directly or choose **Edit profile** from the account dropdown.
Its active link appears in the account dropdown instead of the main navigation.

- Personal information includes name, email, phone, job title, company, city,
  country, and a short bio.
- Select a PNG, JPG, or WebP photo to preview it. `assets/js/profile.js` handles
  only the local preview; it does not upload the file.
- Password fields use native required and minimum-length validation. Matching
  passwords and verifying the current password belong in backend validation.
- **Save changes** and **Update password** are normal submit buttons ready for
  backend form actions. **Cancel** returns to the dashboard.

## Add an admin page

1. Copy `blank.html` and give it a new filename.
2. Change its `<title>`, topbar heading, and content inside `<main>`.
3. Add its link to both navigation lists in every admin HTML file.
4. Move `menu-active` and `aria-current="page"` to the new link in both lists.

The shared admin layout is copied into each file intentionally, so every page
can be opened and edited on its own. A sidebar or topbar change must be made in
all five admin HTML files.

## Theme, font, and local assets

Each page starts with `<html lang="en" data-theme="light">`. Change `light` to
`dark` on every page to try the included dark theme. The template uses the
device's system sans-serif font, so no Google Fonts connection is required.

Every page loads these local files in its `<head>`:

```html
<link rel="stylesheet" href="assets/css/daisyui-5.css" />
<script src="assets/js/tailwindcss-4.js"></script>
```

The local Tailwind browser runtime scans the page and generates utilities when
the page opens. This keeps classroom setup simple and works offline. Tailwind's
browser version is intended for development and learning; production projects
should generate their CSS ahead of time with a build tool.

## What works and what is a placeholder

- Page navigation, authentication-page links, account dropdowns, and the mobile
  menu work without a backend.
- Inputs, selects, checkboxes, radio buttons, and required fields use native
  browser behavior.
- Login, registration, profile, password, and general forms need backend routes
  to process and save their submitted values.
- Records and statistics are sample content. Search, filtering, pagination,
  notifications, export, forgot-password, and terms pages are UI placeholders.

## Documentation

- [daisyUI components](https://daisyui.com/components/)
- [daisyUI CDN files](https://daisyui.com/docs/cdn/)
- [Tailwind browser version](https://tailwindcss.com/docs/installation/play-cdn/)
