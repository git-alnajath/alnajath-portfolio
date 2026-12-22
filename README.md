# Al Najath J — Portfolio

Personal portfolio built with **Next.js (App Router, static export), React 19, TypeScript, and Tailwind CSS v4**.
Deployed to GitHub Pages at `/alnajath-portfolio/`.

## Commands

```bash
npm run dev      # local dev server (http://localhost:3000/alnajath-portfolio/)
npm run build    # production build + static export into out/
npm run deploy   # publish out/ to GitHub Pages (gh-pages branch)
```

## Folder structure

```
src/
├── app/
│   ├── layout.tsx     # root layout: fonts (Syne, Manrope, Instrument Serif, JetBrains Mono), metadata
│   ├── page.tsx       # renders the site
│   ├── globals.css    # Tailwind v4 import, design tokens, shared component styles
│   └── icon.svg       # favicon
├── components/
│   ├── hero/          # Hero + WebGL scene (raw WebGL shader, no 3D library)
│   ├── layout/        # Site composition, Navbar, Footer, Cursor
│   ├── sections/      # About, Experience, Projects, Skills, Contact
│   ├── studio/        # hidden owner-only Experience Studio
│   └── ui/            # reusable pieces: Section, Reveal, Icons, cards, palette, visuals
├── data/
│   ├── content.ts     # portfolio content: nav, roles, stats, projects, skills, links
│   └── experience.json # work history (editable from the Studio, no rebuild needed)
├── hooks/             # useClock, useCounter, useReveal, useScrollTo, useExperiences
└── lib/               # experience helpers, GitHub publishing, spotlight effect
legacy/                # old prototype files, not part of the build
```

## Editing content

- General content lives in `src/data/content.ts`.
- Work history lives in `src/data/experience.json` and is rendered with
  auto-calculated dates/durations.
- The live site fetches `experience.json` from the `main` branch at runtime,
  so changes published from the Studio appear without a rebuild or redeploy.

## Hidden Experience Studio

The Studio is not linked anywhere in the UI.

- **Open it:** type the secret keyword anywhere on the page (outside an input),
  or append `#<keyword>` to the URL (default: `#studio`).
- **Change the keyword:** edit `STUDIO_KEYWORD` at the top of
  `src/components/studio/Studio.tsx`; the URL hash follows it automatically.
- **First-time setup:** create a GitHub fine-grained personal access token with
  repository access to this repo and **Contents: Read and write**, then paste it
  into the Studio. The token is stored only in that browser's `localStorage`.
- **Publishing:** the Studio commits `src/data/experience.json` to `main` via the
  GitHub Contents API. Visitors can see the commit and the public JSON, but
  cannot edit anything without the owner's token.

## Notes

- `next.config.ts` sets `output: "export"` and `basePath: "/alnajath-portfolio"`.
- `public/.nojekyll` is copied into `out/` so GitHub Pages serves the `_next` folder.
- Old prototype files moved to `legacy/` are excluded from type-checking and the
  production build.
