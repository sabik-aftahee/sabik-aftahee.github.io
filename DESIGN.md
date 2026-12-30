# Design

## Thesis

The research section is one short argument: the question and the path that answers it (Measure → Explain → Ground →
Apply), a sentence or two per step, joined by one line down the left edge. The details live in the publication list and
in the fold-out details of the medical imaging cards, so nothing is told twice. Everything else (publications, experience, honors, the secondary pages) is a plain academic record.

It avoids both category defaults: the photo-plus-news-list template, and the stylized portfolio with a big-number hero.

## Rules

- **Color:** white paper, one warm-neutral grey family, one accent (`--accent`). The accent means "next" or "you are
  here": the next step of the path, the current page in the header, and the tour's
  highlight. Don't use it for decoration, badges or emphasis.
- **Type:** Newsreader (serif) for the argument: the question, step names and questions, page and
  section titles. IBM Plex Sans for everything else. No monospace. Numbers use tabular figures.
- **Shape:** rectangles are square. Circles exist only as the path's nodes (and in the guide's drawing). No shadows, no gradients, no pills.
- **Motion:** something moves only when the reader does something, and then it stops. Two movements exist, both in the
  tour: the guide blinks into his next pose, and a line draws itself once around the current element. No bounce, no idle
  loops, no typing effect, no fade-in on scroll.
- **Pictures:** real scans, figures and results from the projects. The one character is the tour's guide, drawn by an
  illustrator in black ink. Never draw a face in code, and never put a scan in place of the person.
- **Labels:** one label per intent. The CV is always "CV (PDF)"; repeated link types share a name ("Video", "Code",
  "Live demo", "PDF").
- **Numbering** only where there is a real sequence: the four steps, and the bibliography.
- **Contrast:** the lightest text color (`--ink-3`) is the floor for small text at 4.5:1; don't add a lighter one.

## Checks before shipping a change

Render the home page at 1440 px and at a 390 px phone width (device emulation, not a narrow window), in light and dark,
and click through the tour. Count: accent hues (1), corner radii (only the path's circles), emoji in UI (0),
gradients (0), monospace (0).
