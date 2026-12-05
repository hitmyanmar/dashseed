# Contributing to DashSeed

Thanks for helping make DashSeed useful for beginners, students, and teachers.
Keep changes simple, readable, and easy to copy into a small project.

## Report a bug

Open an issue at https://github.com/hitmyanmar/dashseed/issues and include:

- The page and steps that reproduce the problem.
- What you expected and what actually happened.
- Your browser/version, screen size, and whether you opened the file directly
  or used a local server.
- A screenshot when it helps explain a layout problem. Use sample data.

## Suggest an improvement

Explain who the change helps and give a small example. Discuss large changes
before building them. DashSeed focuses on common admin patterns and learning;
features should preserve its small, understandable structure.

## Make a change

1. Fork the repository and create a branch for one focused change.
2. Open the relevant HTML file in your editor and browser. No installation or
   build command is required for the dashboard.
3. Use daisyUI for components and Tailwind CSS for layout and customization.
   Keep assets local, use inline SVG icons, and follow the existing formatting.
4. Use plain JavaScript only where an interaction needs it. Keep shared sidebar
   behavior in `assets/js/app.js` and page-specific behavior in its own script.
5. Update the README when behavior, pages, shared IDs, or scripts change.
6. Open a pull request explaining the problem, the change, and what you checked.

Shared markup is copied intentionally. Update desktop and mobile navigation in
all six admin pages when adding a link. Keep active navigation attributes correct.
When adding a page, copy `blank.html`, preserve the shared layout IDs, and give
new fields, dialogs, and headings unique IDs with matching labels/ARIA references.

## Check your change

- Open the page directly and check that it still works offline.
- Check a narrow mobile width, a laptop width, keyboard navigation, and zoom.
- Check sidebar opening/closing, focus return, and Escape if you touch navigation.
- Check local links, asset paths, console errors, and more than one browser when
  available. Say which browsers you actually used.
- For forms, check labels and error messages. Authentication and data storage
  require a backend; do not make the template imply that they already work.

If Node.js is available, `node --check assets/js/app.js` and
`node --check assets/js/profile.js` check script syntax. `git diff --check`
checks accidental whitespace errors. These tools are optional for using DashSeed.

The Pages packaging helpers under `.github/` are only for the hosted demo;
see [publishing the demo](docs/deployment.md) when changing them.

## License and bundled assets

Contributions are provided under DashSeed's [MIT License](LICENSE). Keep the
license and [third-party notices](THIRD_PARTY_NOTICES.md), including the original
notices inside bundled libraries. Avoid unrelated changes to vendor files.
