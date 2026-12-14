# AeroWise — Proposal Presentation (React + Vite)

Interactive presentation for the AeroWise proposal defense (CSC 401, 13 Dec 2026).
Designed at 1280 × 800 and scaled automatically to fit a laptop or an iPad.

## Run
```bash
npm install
npm run dev            # opens a local server (http://localhost:5173)
npm run build          # production build in /dist (for Vercel)
npm run build:single   # ONE html file in /dist-single (opens without a server)
                       # double-clicking the root index.html opens that file too
```
On Vercel: import the repo — Framework "Vite", Build Command `npm run build`, Output `dist`.

## Folder structure
```
src/
  App.jsx                 deck shell: navigation, keys, theme, overview
  config.js               prototype link (Live Prototype slide)
  data/team.js            presenter names + chapters
  components/ui.jsx       icons, logo, animated numbers, titles, zoomable image
  slides/index.js         ORDER of the slides + who presents each one
  slides/opening/         Title, Outline
  slides/ch1/             Fatima (Background, Problem), Raghad (Aim), Hawraa (Motivation/Contribution)
  slides/ch2/             Jood (Selection & classification, Years, Key takeaways), Remas (Gap, Existing apps, Justification)
  slides/ch3/             Zahra K (Approach, Workflow A/B/C), Shahad T (Dataset, Preprocessing),
                          Fajer (Tools, Algorithms), Rahma (Functional, Non-functional)
  slides/ch4/             Zahra A (Architecture), Fatimah S (Sequence diagrams),
                          Shahed (Prototype), Yamna (Evaluation, Gantt, Conclusion)
  slides/closing/         References, Thank you
  styles/                 base.css (theme), components.css, slides.css
  components/ArchDiagram.jsx  Figure 4.1 rebuilt in the theme (used by both architecture slides)
public/prototype/         the real AeroWise prototype (embedded on the Live Prototype slide)
```
Each slide file starts with a comment naming its presenter. To edit a student's text, open her file.

## Presenting
- → / Space / PageDown: next · ← / PageUp: previous · swipe on iPad
- O: all slides · T: light/dark · F: full screen · #s5 at the end of the link opens slide 5
- Sequence-diagram slides: → (or the clicker) goes through the steps first, then to the next slide
- Live Prototype: click inside the phone to use it; click outside it to use the slide keys again

## Live prototype
The Live Prototype slide shows the real prototype from
github.com/shahedalswiket-sketch/AeroWise-Prototype, copied into `public/prototype/`.
It is embedded from the presentation itself, so it also works offline.
To update it, replace the files in `public/prototype/` with the latest version of the repo.
