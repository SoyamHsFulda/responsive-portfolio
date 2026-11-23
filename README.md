# Responsive Portfolio Website

A one-page, responsive and accessible portfolio built with plain **HTML, CSS and JavaScript** (no frameworks).

**Live demo:** https://SoyamHsFulda.github.io/responsive-portfolio/ *(replace after enabling GitHub Pages)*

## Features

- Mobile-first responsive layout (CSS Grid and Flexbox), tested from phone to desktop widths
- Mobile navigation menu with `aria-expanded` and keyboard support (Escape closes it)
- Light and dark theme: follows the system setting, can be switched manually, and is remembered
- Contact form with client-side validation, inline error messages and focus on the first invalid field
- Accessibility: semantic HTML, skip link, visible focus styles, labelled form fields, reduced-motion support

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

1. Push this folder to a GitHub repository named `responsive-portfolio`.
2. Open **Settings > Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://SoyamHsFulda.github.io/responsive-portfolio/`.

## Before you publish

- Replace every `SoyamHsFulda` in `index.html` and this README with your GitHub user name.
- Check that the text about you is accurate; edit the skills list to match what you really know.

## What I would test (QA checklist)

- Layout at 360 px, 768 px and 1280 px wide; no horizontal scrolling
- Keyboard-only use: Tab order, skip link, menu toggle, form submit
- Form: empty fields, invalid email, short message, valid submit
- Theme toggle and saved theme after reload

## Tech

HTML5 · CSS3 (custom properties, Grid, Flexbox, media queries) · Vanilla JavaScript (ES5-compatible)
