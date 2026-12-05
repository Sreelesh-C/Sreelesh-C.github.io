# Sreelesh C — Portfolio

A one-page, liquid-glass portfolio built with Next.js and hosted on GitHub Pages.

## Editing content
Everything you see on the site is in **`src/data/profile.ts`**: text, links, projects, skills.
Change it, save, and the site updates.

- **Photo:** put a headshot at `public/photo.jpg`, then set `photo: "/photo.jpg"` in `profile.ts`.
- **Resume:** replace `public/resume.pdf` with your newest CV (keep the same name).
- **Contact form:** make a free form at formspree.io and paste its ID into `formspreeId`.
  Until then the form opens the visitor's email app.
- **Look & feel:** colours, blur and spacing are at the top of `src/app/globals.css`.

## Run it on your computer
```bash
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

## Publish
Push to the `main` branch of the `Sreelesh-C.github.io` repository. The workflow in
`.github/workflows/deploy.yml` builds the site and publishes it to https://sreelesh-c.github.io
(one-time setup: repo **Settings → Pages → Source: GitHub Actions**).
