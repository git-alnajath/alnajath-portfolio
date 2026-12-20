# Al Najath J — Portfolio

Personal portfolio built with React 19, TypeScript, Vite, and Tailwind CSS v4.
Deployed to GitHub Pages at `/alnajath-portfolio/`.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run deploy   # publish dist/ to GitHub Pages (gh-pages)
```

## Folder structure

```
src/
├── components/
│   ├── layout/        # page shell: Navbar, Footer, Cursor
│   ├── sections/      # page sections: Hero, About, Experience, Projects, Skills, Contact
│   ├── studio/        # hidden owner-only Experience Studio
│   └── ui/            # reusable pieces: Section, Reveal, Icons, cards, palette, visuals
├── data/
│   ├── content.ts     # portfolio content: nav, roles, stats, projects, skills, links
│   └── experience.json # work history (editable from the Studio, no rebuild needed)
├── hooks/             # useClock, useCounter, useReveal, useScrollTo, useExperiences
├── lib/               # experience helpers, GitHub publishing, spotlight effect
├── styles/
│   └── index.css      # Tailwind import, design tokens, component styles
├── App.tsx            # page composition
└── main.tsx           # React entry point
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

- Base path is configured in `vite.config.ts` (`/alnajath-portfolio/`).
- Old prototype files moved to `legacy/` are excluded from type-checking and the
  production build.
