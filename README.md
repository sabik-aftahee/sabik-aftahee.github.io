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
| `profile.ts`      | Your intro line and links, the research question, the four short steps (Measure, Explain, Ground, Learn), experience, and the short honors list                                                                                                                                                                              |
| `publications.ts` | Every paper. The counts on the page ("9 published", "1 under review") are computed from this list, and the research steps link to a paper with `#pub-<id>`.                                                                                                                                                                  |
| `tour.ts`         | What the avatar says at each stop, and which element it scrolls to (`target` is an element `id`).                                                                                                                                                                                                                            |
| `imaging.ts`      | The medical imaging cards in the research section: figure, one-line finding, fold-out problem, approach and result, and links. The old address `/medical-imaging` forwards there (`public/medical-imaging.html`). Papers take their title, authors and venue from `publications.ts`; pictures live in `src/assets/imaging/`. |
| `more.ts`         | The secondary pages: `/projects` (cards with a picture from `src/assets/projects/`), `/activities` (leadership, teaching, volunteering, training, competitive programming, certifications) and `/honors` (the full archive). The tour doesn't visit these.                                                                   |

A paper that was given at a conference but isn't in the proceedings yet has the status `presented`.

Moving a paper from "under review" to "published" means changing its `status` (and adding `href`, `pages`, `venue`). The publication groups and counts update on their own.

Visual rules (one accent, square corners, no monospace) are in [DESIGN.md](DESIGN.md).

## Files to add to `public/`

- `Sabik_Aftahee_CV.pdf`: the "CV (PDF)" links only appear once this file exists.
- `photo.jpg` (optional, square, ≥ 200 px): shown beside your name at the top.

Both are checked at build time, so a missing file never becomes a broken link.

## The avatar tour

`src/components/tour/Tour.tsx` runs it, and `src/components/tour/Avatar.tsx` draws Sabik as a cartoon SVG character (facing the viewer) with four expressions (neutral, think, proud, wave), blinking and a talking mouth. Its colors are fixed so it looks the same in both themes; only the hair outline (`--avatar-rim`) lightens in dark mode.

- First visit: the avatar pops up after 1.4 s and _offers_ the tour ("Show me" or "I'll browse"). It never blocks the page.
- After that (stored in `localStorage`), it waits quietly at the bottom left. Clicking it reopens the tour.
- Keys: → / Enter next, ← back, Esc close. With `prefers-reduced-motion`, there is no bouncing, typing or smooth scrolling.

To adjust the likeness, edit the shapes and the color table `C` at the top of `Avatar.tsx`. The `talking` prop is true while the bubble types.

### Using drawn images instead (e.g. Picrew)

Put five PNGs in `public/avatar/` and the tour uses them instead of the SVG, with no code changes:

| File          | Frame                                                                         |
| ------------- | ----------------------------------------------------------------------------- |
| `neutral.png` | Resting face, mouth closed                                                    |
| `talk.png`    | Mouth open. It alternates with the current expression while the bubble types. |
| `wave.png`    | Smiling, hand raised (greeting and last stop)                                 |
| `think.png`   | Thinking or looking up                                                        |
| `proud.png`   | Smug or pleased                                                               |

Export all five from the same character so they line up, ideally square with a transparent background and the bust at the bottom. All five must exist; with any missing, the SVG is used. Check the image maker's terms of use (many Picrew makers allow personal, non-commercial use only, or ask for credit).

## Deploying

Every push to `main` publishes the site at https://sabik-aftahee.github.io through `.github/workflows/deploy.yml`. To publish by hand, run the workflow from the **Actions** tab.

`npm run build` writes the whole site as plain files to `out/`, so any other static host works too. For another address, change `NEXT_PUBLIC_SITE_URL` in the workflow. Images are served as they are, so save them as WebP at the size they are shown.

The "Updated <month year>" line in the footer is the build date, so every deploy refreshes it.
