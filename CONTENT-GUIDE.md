# Updating Surya's Portfolio

This website is intentionally data-driven so routine updates do not require redesigning page layouts.

## Where to edit
- `src/App.tsx`: profile text, experience bullets, skills, enterprise systems, POC case studies, AI initiative, profile URLs and contact email.
- `src/index.css`: global design tokens, typography, spacing and responsive breakpoints.
- `public/surya-profile.webp`: profile photograph. Replace this file with a new portrait using the same filename to update it without changing code.
- `public/Surya-Durgesh-Resume.pdf`: replace this PDF with the latest approved resume, keeping the same filename.
- `public/media/`: the three POC architecture illustrations. Replace the matching SVG to update an illustration.

## Adding a POC
Add one object to the `projects` array in `src/App.tsx` with a unique `id`, title, summary, problem, approach, components, evidence and classification. Add a matching illustration at `public/media/<id>.svg`.

## Updating skills or systems
Edit `capabilityGroups` for skill categories and `enterpriseSystems` for platforms encountered. Keep labels honest about hands-on work, exposure and working knowledge.

## Updating professional links
Edit the profile URLs in the Professional Profiles and Contact sections. Test public access in a private/incognito browser before publishing.

## Local checks
Run `BUILD-PORTFOLIO.bat` before publishing. It runs the production build and writes the output to `dist/`.
