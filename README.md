# Software Testing & Quality Assurance — presentation deck

**DEPI / GIZ5 / SWD6 · Team (A)** — graduation project: testing a Hospital Management System (manual + UI automation) and the Automation Exercise REST API.

## ▶ See it live: [hms-depi.web.app](https://hms-depi.web.app)

[![Cover slide: Software Testing & Quality Assurance](docs/screenshots/01-cover.jpg)](https://hms-depi.web.app)

A 31-slide animated presentation that runs in the browser like PowerPoint.
Click or tap **anywhere** (or press `→`) for the next step, `←` to go back, `F` for fullscreen.

## Screenshots

<p>
  <img src="docs/screenshots/06-roadmap.jpg" width="49%" alt="Project roadmap: four sprints on a timeline, with a hand-drawn 'we're here' note">
  <img src="docs/screenshots/11-manual-coverage.jpg" width="49%" alt="Manual test coverage: 370 test cases by functional area">
</p>
<p>
  <img src="docs/screenshots/14-defects.jpg" width="49%" alt="Defect analysis: severity counts, defects by module and key findings">
  <img src="docs/screenshots/22-architecture.jpg" width="49%" alt="Automation framework architecture in five layers">
</p>
<p>
  <img src="docs/screenshots/26-automation-results.jpg" width="49%" alt="Automation execution results: 100% pass rate">
  <img src="docs/screenshots/31-qa.jpg" width="49%" alt="Closing Q&A slide with the team circle">
</p>

The stills miss the best part — every slide animates in: drifting background glows, bars that grow, numbers that count up, and notes that write themselves by hand. [Open the live deck](https://hms-depi.web.app) to see it move.

## What the deck covers

- Project overview, objectives, roadmap and sprint planning
- **Manual testing** of the HMS — 370 test cases, 87 reported defects
- **API testing** of Automation Exercise with Postman — 184 test cases, 88.6% pass rate
- **UI automation** with Selenium WebDriver, Java, TestNG and a Page Object Model framework — 24 of 24 tests passing
- Tools, team responsibilities, lessons learned and recommendations

The project being presented lives in the team repository: [DEPI_GIZ5_SWD6_Final-Project_Team1 — Hospital Management System](https://github.com/Alaa2391/DEPI_GIZ5_SWD6_Final-Project_Team1_-Hospital-Mangement-System-).

## How it is built

Plain HTML + CSS + JavaScript: no framework, no build step, no dependencies, no analytics; fonts and images are self-hosted. Every slide is laid out on a fixed 1920 × 1080 stage that scales to the window, and all motion is CSS `transform` / `opacity`, so it stays smooth on a laptop or tablet.

The rest of this page is for anyone working on the deck.

## Run it on your machine

Double-click **`public/index.html`** — that is all. No server, no internet, no build.
Edit any file under `public/` and refresh the browser to see the change.

Optional: `./preview.sh` serves the same folder at `http://localhost:5080` the way Firebase Hosting will (only useful for checking the hosted behaviour before a deploy).

## Controls

| Action | How |
|---|---|
| Next step | click / tap **anywhere**, `→`, `↓`, `Space`, `Enter`, `PageDown`, swipe left |
| Back | the **‹** button, `←`, `↑`, `Backspace`, `PageUp`, swipe right |
| First / last slide | `Home` / `End` |
| Fullscreen | `F` (or the ⛶ button) |
| Speaker notes | `N` (or the notes button) |
| Jump to a slide | put it in the address bar: `…/#/14` |

A "step" reveals the next click-to-reveal item (slides 14, 19, 29) and then moves to the next slide.
The controls and the mouse cursor hide after a few seconds without mouse movement.

## Publish to Firebase

```bash
./deploy.sh           # → https://hms-depi.web.app
```

This uploads `public/` to the Hosting site `hms-depi` of Firebase project `hms-93fe6` (the short name `hms` is reserved by another Firebase project, so `hms.web.app` is not available).
To publish somewhere else, change `"site"` in `firebase.json` and `SITE` in `deploy.sh`.

HTML, CSS, JS and images are served with `Cache-Control: no-cache`, so a new deploy shows up on the next refresh.

## Link preview (WhatsApp card)

Sharing the link shows a card with a title, description and picture. The picture is `public/assets/og-cover.jpg` (1200 × 630) and the text is in the `og:` meta tags at the top of `public/index.html`. Those tags hold the full site address, so update them if the address changes. Apps cache previews: after changing the card, share the link as `https://hms-depi.web.app/?2` to force a fresh one.

## Files to drop in

| File | Slide | What happens |
|---|---|---|
| `public/assets/demo.mp4` | 05 | replaces the "Demo video goes here" placeholder with a real player |
| `public/assets/jira-board.png` | 27 | replaces the dashed screenshot placeholder |

## Project layout

```
public/
  index.html            page shell + the ordered list of slide files
  css/
    base.css            design system: colours, type scale, cards, pills, bars
    motion.css          ALL animation: glow, rise, pop, grow, handwriting, pen, fragments
    slides.css          layout that belongs to one slide
    deck.css            window chrome: stage, progress bar, controls, notes
    fonts.css           Poppins / Inter / Caveat (self-hosted)
  js/
    components.js       Slide, Glow, CountUp, Handwrite, PenPath, GrowBar, Fragment …
    deck.js             the engine: navigation, scaling, fullscreen, notes
    slides/NN-name.js   one file per slide — text lives here
  fonts/  assets/
docs/screenshots/       pictures used in this README (not part of the site)
```

Every slide is designed on a fixed **1920 × 1080** stage that is scaled to the window, so all sizes are plain pixels.

## Editing

**Change text** — open the slide's file in `public/js/slides/` and edit the text or the data array at the top.

**Add a slide** — copy a slide file, change it, and add a `<script src="js/slides/…">` line to `index.html` where it should appear. Footer numbers, the counter and the progress bar update themselves.

**Reorder / remove** — move or delete the `<script>` line in `index.html`.

## Animating

Slides are rebuilt each time they are entered, so every animation replays automatically.

Entrance classes (add to any element):

| Class | Effect |
|---|---|
| `rise` | slide up 24px + fade in |
| `fade` | fade in |
| `pop` | scale in with a small bounce |
| `grow` | grow from the left (bars) |
| `grow-y` | grow downwards (thin lines) |

Timing: `d1` … `d18` delay in 50ms steps, or `style="--d:320ms"`. `style="--t:1.2s"` changes the duration.

```html
<h3 class="h3 rise d4">Appears 200ms after the slide opens</h3>
<div class="card pop" style="--d:600ms; --t:.8s">…</div>
```

Helpers from `components.js`, used inside a slide's template string:

```js
${Glow('tr', 'teal')}                                              // drifting background light
${Handwrite('live from Excel!', { x: 1300, y: 760, size: 56, at: 1.0, dur: 0.8 })}
${PenPath({ x: 450, y: 276, w: 110, h: 84,
            strokes: [{ d: 'M100 10C70 6 30 18 20 52', at: 1.6, dur: 0.5 }] })}
${CountUp('370')}            // or add data-count to any element: <div data-count>100%</div>
${BarChart([{ label: 'Patients', value: 50, color: 'lav' }])}
${Fragment('<div class="card">shown on the next click</div>')}   // or class="frag"
```

Colours: `sky`, `lav`, `mint`, `crim`, `pink`, `grey` — as `c-sky` etc. on an element or its parent.

**A brand-new effect** — add a `@keyframes` block and a class at the bottom of `css/motion.css`, then use the class:

```css
@keyframes swing-in {
  from { opacity: 0; transform: rotate(-8deg) translateX(-40px); }
  to   { opacity: 1; transform: none; }
}
.swing-in { --d: 0ms; animation: swing-in var(--t, .6s) var(--ease-out) var(--d) both; }
```

Keep animations to `transform` and `opacity` — those run on the GPU and stay smooth. Animating `width`, `height`, `top`, `left`, `box-shadow` or `filter` makes the browser redo layout and paint every frame.

`prefers-reduced-motion` is respected: if the operating system's "Reduce motion" setting is on, slides appear in their finished state with no movement.
