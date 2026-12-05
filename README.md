# 🌱 DashSeed

**A simple, beginner-friendly admin dashboard starter built with Tailwind CSS 4 and daisyUI 5.**

DashSeed is designed for students, beginners, teachers, and small projects that
need a clean admin dashboard without complicated setup. Download the project,
open `index.html`, and start editing.

**No npm. No build step. No internet required.**

[Source on GitHub](https://github.com/hitmyanmar/dashseed) ·
[Report an issue](https://github.com/hitmyanmar/dashseed/issues)

## 👀 Preview

Desktop dashboard (1366 × 800):

![DashSeed desktop dashboard with sidebar navigation, summary cards, recent records, and quick actions](assets/images/dashboard-desktop.png)

Mobile dashboard (390 × 844):

<img src="assets/images/dashboard-mobile.png" width="320" alt="DashSeed mobile dashboard with a sidebar toggle and vertically stacked summary cards" />

## ✨ Why DashSeed?

Modern frontend projects often require package managers, CLI tools, build
systems, and many dependencies before beginners can start coding. DashSeed
keeps the setup small and the source code easy to inspect.

It works well for classroom exercises, student projects, PHP and Laravel
practice, prototypes, and small applications that need a clean admin interface.

DashSeed is:

- 🌱 Beginner friendly
- ⚡ Simple to understand
- 📦 Free from npm installation
- 🛠️ Free from build commands
- 🌐 Available offline
- 📱 Responsive
- 🎨 Built with Tailwind CSS 4 and daisyUI 5
- 🧩 Easy to customize
- 📄 Written in plain HTML, CSS, and JavaScript
- 🚀 Ready to connect to PHP, Laravel, or another backend

## 🚀 Get started

No installation is required.

1. Download or clone DashSeed.
2. Open `index.html` in a modern browser.
3. Open the project in your code editor.
4. Edit an HTML file.
5. Save the file and refresh your browser.

You can open the files directly or use your editor's local preview server.

## 📄 Included pages

| Page | Description |
| --- | --- |
| `index.html` | Dashboard with summary cards, recent records, and quick actions |
| `table.html` | Data table with search, filters, checkboxes, and pagination UI |
| `form.html` | Create/edit form with common fields, image upload, checkboxes, and radio buttons |
| `profile.html` | User profile, local photo preview, and password update interface |
| `components.html` | Reusable alerts, button states, form feedback, empty states, and a confirmation dialog |
| `blank.html` | Starter page for creating an admin screen |
| `login.html` | Login form with email, password, and remember-me fields |
| `register.html` | Registration form with name, email, password, and confirmation fields |

The six admin pages have a desktop sidebar, mobile sidebar, sticky topbar, and
account footer. The topbar contains a sidebar toggle button;
page headings and actions belong in the main content. The login and registration
pages use a focused card layout without admin navigation. Icons are inline SVG,
so no icon library is required.

More useful pages and components can be added gradually without changing the
simple structure of the project.

## 📁 Project structure

```text
dashseed/
|-- index.html
|-- table.html
|-- form.html
|-- profile.html
|-- components.html
|-- blank.html
|-- login.html
|-- register.html
|-- assets/
|   |-- css/
|   |   `-- daisyui-5.css
|   |-- images/
|   |   |-- favicon.svg
|   |   |-- dashboard-desktop.png
|   |   `-- dashboard-mobile.png
|   `-- js/
|       |-- tailwindcss-4.js
|       |-- app.js
|       `-- profile.js
|-- README.md
|-- CONTRIBUTING.md
|-- LICENSE
`-- THIRD_PARTY_NOTICES.md
```

Keep the complete `assets` directory beside the HTML files. Every page uses the
local styling files. The six admin pages use `assets/js/app.js`, and only
`profile.html` also uses `assets/js/profile.js`.

## 🎨 Tailwind CSS and daisyUI

DashSeed follows one styling rule:

> **Use daisyUI for components and Tailwind CSS for layout and customization.**

For example:

```html
<input type="text" class="input w-full" placeholder="Your name" />
```

Here, `input` comes from daisyUI and `w-full` comes from Tailwind CSS.

Use Tailwind utilities for responsive layouts:

```html
<div class="grid gap-5 sm:grid-cols-2">
  <!-- Your content -->
</div>
```

Common component classes used in the project:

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

## 🧭 Navigation and active links

The admin pages use ordinary links between HTML files. The active sidebar item
is marked manually because daisyUI does not detect the current URL.

```html
<ul class="menu w-full">
  <li><a href="index.html">Dashboard</a></li>
  <li><a href="form.html" class="menu-active" aria-current="page">Forms</a></li>
</ul>
```

Each admin page has two navigation lists: one for desktop and one for mobile.
Update both when adding a link or changing the active item. Keep only one
`menu-active` link in each navigation list.

### Sidebar toggle

The menu button at the left of the topbar works at every screen size:

- On laptop and desktop screens (`lg`, 64rem and above), it hides or shows the
  desktop sidebar. The content expands when the sidebar is hidden.
- Below `lg`, it opens the mobile sidebar with a backdrop and locks page
  scrolling. Use the close button, click the backdrop, or press Escape to close
  it. If an account dropdown is open, Escape closes that dropdown first.
- Keyboard focus stays inside the open mobile sidebar and returns to the toggle
  when the sidebar closes. Hidden sidebars cannot receive keyboard focus.
- Resizing across `lg` closes the mobile sidebar and clears the backdrop and
  scroll lock. The desktop sidebar keeps its visibility choice within the page.
- Reloading or opening another page starts with the desktop sidebar visible and
  the mobile sidebar closed. The choice is not saved between pages.

The shared logic lives in `assets/js/app.js`. The `desktopSidebar` and
`pageWrapper` IDs let it toggle the desktop sidebar and its content spacing.
The `openSidebar` ID is retained for the topbar button, which now acts as a
toggle. Its `aria-controls` and `aria-expanded` attributes follow the active
sidebar and its visibility.

### Account dropdown

Click **Admin User** at the bottom of either sidebar to open **Edit profile** and
**Log out**. The dropdown uses native `<details>` and `<summary>` elements with
daisyUI's `dropdown` and `menu` classes.

- **Edit profile** opens `profile.html`.
- The static **Log out** example opens `login.html`.
- Click the account name again, click outside, select an action, or press Escape
  to close the dropdown.

In a real application, logout should submit a protected backend request, end
the authenticated session, and then redirect to the login page.

## 🔐 Authentication pages

The login and registration pages link to each other:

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
Connect the form to your login route, validate the credentials on the server,
create the authenticated session, and redirect a successful login to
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
form to your registration route, validate and create the user on the server,
and redirect to the appropriate page for your application.

## 👤 Profile page

Open `profile.html` directly or choose **Edit profile** from the account
dropdown. Its active link appears in the dropdown instead of the main sidebar.

- Personal information includes name, email, phone, job title, company, city,
  country, and a short bio.
- Select a PNG, JPG, or WebP photo up to 2 MB (2,097,152 bytes) to preview it.
- Unsupported formats, oversized files, and images that cannot be opened show an
  inline error. Invalid selections are cleared and the initials are restored.
- **Remove photo** clears the local preview or error and restores the initials.
- `assets/js/profile.js` handles photo checks, preview, and removal; it does not
  upload the image. The backend must validate uploaded files again.
- Password fields use native required and minimum-length validation.
- Password matching and current-password verification belong in backend
  validation.

The **Save changes** and **Update password** buttons are ready to connect to
backend routes. **Cancel** returns to the dashboard.

## 📝 General form page

`form.html` provides examples of:

- Text and email inputs
- Select menus
- Image file upload
- Textareas
- Independent checkboxes
- Radio buttons
- Primary and secondary actions

The table's **Add New** button and **Edit** links open this form. Use
**Back to table** above the form heading to return to `table.html`. The
**Cancel** button at the bottom also returns to the table.

The form uses `method="post"` and `enctype="multipart/form-data"`, which are
required when sending its image file to a backend. The checkboxes use separate
names—`email_notifications`, `is_public`, and `is_featured`—so beginners can
read each value clearly on the server.

## 🧩 Reusable components

Open `components.html` from either sidebar to explore:

- Success, warning, and error alerts
- Loading and disabled buttons
- A static inline form-error example
- Empty-table and no-results states
- A working delete-confirmation dialog

The examples use daisyUI for components and Tailwind CSS for layout. Copy the
commented HTML sections into your own pages and adjust the content. The form
feedback field is read-only to demonstrate an error state; remove `readonly`
and connect your own validation when reusing it in a form.

When reusing an example more than once, give each copy unique IDs and update its
labels, ARIA references, and dialog-opening target to match.

The confirmation example uses a native `<dialog>` with daisyUI's `modal`,
`modal-box`, `modal-action`, and `modal-backdrop` classes. Its open button calls
`showModal()` inline. Cancel, Delete, and the backdrop use `method="dialog"`
forms to close it; Escape also closes it. The example does not delete records,
submit to a backend, or store data. It needs no extra JavaScript file.

Other component states are static examples. The empty table's **Add first
record** link opens `form.html`.

## ➕ Create a new admin page

The easiest way to add an admin page is to copy `blank.html`.

1. Copy `blank.html`.
2. Rename it, for example `users.html`, `products.html`, or `settings.html`.
3. Change its `<title>` and main page heading.
4. Add your content inside `<main>`.
5. Add the page link to the desktop and mobile navigation lists in every admin
   HTML file.
6. Move `menu-active` and `aria-current="page"` to the new link on the new page.

The shared layout is copied into each admin file intentionally so every page can
be opened and edited independently. A sidebar or topbar change must be repeated
in all six admin HTML files.

## 🔌 Backend integration

DashSeed is a frontend starter. Its forms do not authenticate users, upload
files, or save data by themselves.

You can connect the template to:

- PHP
- Laravel
- Node.js and Express
- Django
- ASP.NET
- Another server-side framework

The forms use familiar field names such as:

```text
email
password
password_confirmation
remember
```

Native browser validation improves the interface, but the backend must always
validate submitted values, authorize actions, protect against CSRF, and safely
store uploaded files and user data.

## 📜 JavaScript files

| File | Used by | Purpose |
| --- | --- | --- |
| `assets/js/tailwindcss-4.js` | Every page | Generates Tailwind utilities in the browser |
| `assets/js/app.js` | Six admin pages | Desktop/mobile sidebar toggle, focus handling, scroll locking, and account dropdown dismissal |
| `assets/js/profile.js` | `profile.html` only | Local photo checks, preview, and removal |

Page-specific scripts load at the bottom of the document:

```html
<script src="assets/js/app.js"></script>
<!-- Include this second script only on the profile page. -->
<script src="assets/js/profile.js"></script>
```

Keep `desktopSidebar`, `pageWrapper`, `mobileSidebar`, `sidebarBackdrop`,
`openSidebar`, `closeSidebar`, and the `data-account-menu` attributes when
changing the shared layout. The scripts use plain JavaScript without modules
or a bundler.

## 🌐 Offline first

The required daisyUI stylesheet and Tailwind browser runtime are stored inside
the project:

```html
<link rel="stylesheet" href="assets/css/daisyui-5.css" />
<script src="assets/js/tailwindcss-4.js"></script>
```

The project uses the device's system sans-serif font, so Google Fonts is not
required. The DS brand mark and local SVG favicon also work offline. You can
work with the following simple loop while offline:

```text
Download → Open → Edit → Refresh
```

This is useful for students, programming classes, offline classrooms,
university projects, PHP assignments, Laravel practice, and small internal
applications.

## ⚠️ Learning and development usage

DashSeed uses Tailwind CSS's browser runtime to keep setup simple. The runtime
scans each page and generates Tailwind utilities when the page opens.

This approach is convenient for learning, prototypes, student projects, and
classroom exercises. Tailwind's browser version is intended for development.
For larger production applications, use a proper Tailwind build process and
generate optimized CSS before deployment.

## 🌓 Theme

Every page starts with:

```html
<html lang="en" data-theme="light">
```

Change `light` to `dark` on every page to try the included dark theme. Colors
such as `bg-base-100`, `bg-base-200`, `text-base-content`, and
`border-base-300` automatically follow the selected daisyUI theme.

## ✅ What works and what is a placeholder

The following features work without a backend:

- Navigation between pages
- Responsive desktop and mobile sidebars with a toggle at every screen size
- Account dropdown dismissal
- Login and registration page links
- Native form controls and browser validation
- Local profile photo validation, preview, and removal
- Components-page confirmation dialog controls

The following features are examples or placeholders:

- Form submission and data storage
- Authentication and session management
- Actual logout processing
- Search, status filtering, select-all, and pagination logic
- Forgot-password and terms pages
- Records, statistics, and dashboard data

## 🗺️ Roadmap

DashSeed will remain small and beginner friendly. Possible future additions
include:

- User management
- Product management
- Orders
- Settings
- Notifications
- Charts
- Tabs
- Breadcrumbs
- Advanced tables
- 404 page
- Forgot-password page
- More form examples

The goal is to provide enough reusable pieces for common student projects and
small applications without turning DashSeed into a complicated admin framework.

## 🎯 Who is DashSeed for?

**Students** learning HTML, Tailwind CSS, PHP, Laravel, or web development.

**Beginners** who want to understand an admin dashboard without complicated
frontend tooling.

**Teachers** who need a simple starter template for classroom projects.

**Developers** who need a quick admin interface for prototypes or small
projects.

## 💡 Project philosophy

> **Start simple. Learn by building. Grow when you need more. 🌱**

DashSeed provides a small foundation that beginners can understand and extend
themselves instead of hiding the project behind hundreds of components and
complicated configuration.

## 📚 Documentation

- [Tailwind CSS](https://tailwindcss.com/)
- [Tailwind browser version](https://tailwindcss.com/docs/installation/play-cdn/)
- [daisyUI](https://daisyui.com/)
- [daisyUI components](https://daisyui.com/components/)
- [daisyUI CDN files](https://daisyui.com/docs/cdn/)
- [Contribution guide](CONTRIBUTING.md)
- [Publishing the hosted demo](docs/deployment.md)
- [Release verification](docs/release-checks.md)
- [Prepared v0.1.0 release notes](docs/releases/v0.1.0.md)

## 📜 License

DashSeed is licensed under the [MIT License](LICENSE).
Copyright (c) 2026 HiT Myanmar.

The bundled libraries retain their own copyright notices and MIT licenses:

- [Tailwind CSS browser runtime 4.3.3](https://github.com/tailwindlabs/tailwindcss)
- [daisyUI 5.7.44](https://github.com/saadeghi/daisyui)

See [third-party notices](THIRD_PARTY_NOTICES.md) for their source links,
copyright notices, and license text.

## 🤝 Contributions

Suggestions, improvements, and contributions are welcome. If you find a bug or
have an idea for a useful beginner-friendly page or component, open an issue or
submit a pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow,
coding conventions, and checks to include with a change.

Please keep contributions aligned with the project's main goal:

> **Simple, beginner-friendly, and easy to understand.**

## ⭐ Support DashSeed

If DashSeed helps with your learning or project, consider giving the repository
a ⭐ on GitHub. It helps more students and beginner developers discover the
project.

---

**DashSeed 🌱**

*Start simple. Build something.*
