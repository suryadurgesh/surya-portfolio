# Surya Durgesh — SAP Integration Developer Portfolio

A customized, responsive portfolio built on the MIT-licensed React/Vite portfolio foundation by Charan Munur. The original copyright and MIT licence are retained in `LICENSE`.

## What is included
- Responsive portfolio with mobile navigation and light/dark theme toggle
- SAP Integration-focused profile, capability map and integration lifecycle illustration
- Expandable case studies for two independent POCs and enterprise delivery contributions
- Professional experience, education, contact links and technical writing roadmap
- Static-first deployment: no database, visitor fingerprinting, paid API, analytics account or backend required

## Run locally (Windows)
Requirements: Node.js 20.19+ (or 22.12+) and npm. Install Node.js LTS from https://nodejs.org/ if it is not already installed.

1. Extract the ZIP.
2. Double-click `START-PORTFOLIO.bat`.
3. On first launch it installs dependencies, then opens the local portfolio in your browser.

You can also run `npm install` followed by `npm run dev` in a terminal.

## Production build
Double-click `BUILD-PORTFOLIO.bat`, or run:
```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy for free
The site can be deployed as a static site on GitHub Pages, Cloudflare Pages or Netlify free tiers. Build command: `npm run build`; output directory: `dist`. No environment variables are required.

## Personal details to verify before publishing
- Confirm the displayed email and LinkedIn/GitHub URLs.
- Add a current PDF resume to `public/` and link it from the navigation when ready.
- Replace planned article cards with published Hashnode/Medium article URLs once available.
- Review every project description for confidentiality before public release.

## Content accuracy
POC cards are labelled as independent proofs of concept. The enterprise experience section describes contribution and support work without naming clients or exposing confidential implementation details. No production metrics or outcomes have been invented.

## Original template attribution
This project is derived from `CharanMunur/Portfolio` (MIT License). See `LICENSE` for the original copyright and licence terms.
