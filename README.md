# FacadeLab — modular source

This version was rebuilt from the original supplied FacadeLab HTML source.
An untouched copy of that complete original is included as `original_source.html`.

## Project structure

- `index.html` loads the styles, page renderers, and central application script.
- `app.js` retains the original application logic, shared data/state, event handling,
  rendering lifecycle, 3D model code, evidence/analysis functions, import/export logic,
  and generated-report logic. Its workspace renderer delegates to the page files.
- `styles.css` contains the original two live-application style blocks. The separate
  report-print stylesheet remains inside the report HTML generator in `app.js` and
  is not applied globally to the application.
- `pages/*.js` register each of the nine workspace renderers in `window.FacadePages`.
  They use the shared functions and state from `app.js`.
- `VERIFICATION.txt` records the source comparison and checks performed.

## Run

Keep the folder structure intact and open `index.html` in a modern browser. No build
step or external package installation is required; the app is client-side.

## Source-preservation note

The page modules are a structural split of the original workspace rendering. Outside
of the original `renderWorkspace()` function, the central application script is
byte-identical to the supplied source. The original `comparisonRows()` and `brief()`
helpers are preserved. The workspace renderer now dispatches to the corresponding
page file, while all shared functionality remains in `app.js`.
