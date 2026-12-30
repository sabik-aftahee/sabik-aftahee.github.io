# sabik-website

Personal academic site for Sabik Aftahee. Next.js 16 (App Router, fully static), Tailwind 4, no other runtime dependencies.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the site to out/
npm run lint
```

## Editing content

All text lives in `src/content/`. Components only lay it out.

| File              | What's in it                                                                                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile.ts`      | Your intro line and links, the research question, the four short steps (Measure, Explain, Ground, Apply), experience, and the short honors list                                                                                                                                                                              |
| `publications.ts` | Every paper. The counts on the page ("9 published", "1 under review") are computed from this list, and the research steps link to a paper with `#pub-<id>`.                                                                                                                                                                  |
| `tour.ts`         | What the tour says at each stop, and which element it scrolls to (`target` is an element `id`).                                                                                                                                                                                                                              |
| `imaging.ts`      | The medical imaging cards in the research section: figure, one-line finding, fold-out problem, approach and result, and links. The old address `/medical-imaging` forwards there (`public/medical-imaging.html`). Papers take their title, authors and venue from `publications.ts`; pictures live in `src/assets/imaging/`. |
| `more.ts`         | The secondary pages: `/projects` (cards with a picture from `src/assets/projects/`), `/activities` (leadership, teaching, volunteering, training, competitive programming, certifications) and `/honors` (the full archive). The tour doesn't visit these.                                                                   |

A paper that was given at a conference but isn't in the proceedings yet has the status `presented`.

Moving a paper from "under review" to "published" means changing its `status` (and adding `href`, `pages`, `venue`). The publication groups and counts update on their own.

Visual rules (one accent, square corners, no monospace) are in [DESIGN.md](DESIGN.md).

## Files to add to `public/`

- `Sabik_Aftahee_CV.pdf`: the "CV (PDF)" links only appear once this file exists.
- `photo.jpg` (optional, square, ≥ 200 px): shown beside your name at the top.

Both are checked at build time, so a missing file never becomes a broken link.

## The tour

`src/components/tour/Tour.tsx` runs it. The guide is a line drawing of Sabik with a pose for each stop. He closes his eyes and opens them in the new pose, and a line draws itself once around the part of the page the text is about.

- First visit: a panel _offers_ the tour after 1.4 s ("Show me" or "Not now"). It never blocks the page.
- After that (stored in `localStorage`), a small "Tour" button waits at the bottom left.
- Keys: → / Enter next, ← back, Esc close. With `prefers-reduced-motion`, the pose and the page change at once.

The text and the stops are in `src/content/tour.ts`. Keep it to five stops, each short enough to read in one go.

The drawings in `src/assets/tour/` come from [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley (CC0, so free to use and change without a credit): three bodies (`shirt`, `laptop`, `coffee`) and two heads (`smile`, `calm`) on the same canvas, so any two fit together. Hair is "Pomp", beard is "Full".

## Deploying

Every push to `main` publishes the site at https://sabik-aftahee.github.io through `.github/workflows/deploy.yml`. To publish by hand, run the workflow from the **Actions** tab.

`npm run build` writes the whole site as plain files to `out/`, so any other static host works too. For another address, change `NEXT_PUBLIC_SITE_URL` in the workflow. Images are served as they are, so save them as WebP at the size they are shown.

The "Updated <month year>" line in the footer is the build date, so every deploy refreshes it.
