# Mobile, architecture, and visual fixes

**Branch:** `fix/mobile-projects-architecture`
**Base:** `origin/main` at `11ff628`; it already contains second-pass commit `f3ecd605` through the merged release PR.

## Root causes and changes

- The project rail remained a horizontally overflowing flex row on phones. Below 621 px it now becomes a one-column grid, cards use the full content width, carousel arrows are hidden, and touch uses ordinary vertical page scrolling. The card selector explicitly honors `hidden`, so filtered cards stay out of layout despite the card’s `display:flex` rule. A persistent `07 PROJECTS` count remains visible.
- The timeline was empty HTML and all entries depended on JavaScript. The six current entries are now static HTML. JavaScript attaches the three project-detail buttons and reveals the timeline filters without generating duplicates. `All` remains the selected initial filter.
- `.architecture-fallback` declared `display:grid`, which can defeat the browser’s hidden presentation. Explicit `[hidden]` rules now handle architecture fallbacks, project cards, and the timeline toolbar.
- Architecture nodes were absolutely positioned; the active-node transform replaced the centering transform and could move the selected node beyond the diagram. On phones, nodes use a two-column grid, then one column at 390 px and below. Active transforms are reset. The SVG flow animation and active-node loop stop on coarse pointers.
- The real ICFAI campus photo was hidden on mobile. It now appears in a 145 px banner above the existing stacked milestones, with brighter natural color and a short dark fade under the banner edge.
- The CareerOS card used an abstract diagram and its details view omitted the visual. Both now use the requested Opportunity Ledger screenshot inside a restrained browser-window treatment.

## CareerOS screenshot

The page uses a local optimized WebP made from the requested [CareerOS Lite repository screenshot](https://raw.githubusercontent.com/Keshav-Jora/CareerOS-Lite/main/assets/screenshots/Dashboard.png). The source is the Opportunity Ledger dashboard. The local file is `assets/careeros-opportunity-ledger.webp` (1918 × 948, 73,092 bytes). It was opened and verified with Pillow, encoded as WebP at quality 88, and reopened successfully. The page does not hotlink the screenshot.

## Architecture models retained

| Project | Components represented |
| --- | --- |
| CareerOS | React client, career modules, Nova AI services, Firebase, browser fallback |
| SentinelScan | Arduino and sensors, USB serial workers, Python dashboard, separate webcam/ONNX path, local event records |
| AI Damage Claim Verification | Claim input, parsing, Gemini image analysis, rule comparison, structured results |
| Grand Diwali | Procedural Three.js courtyard, camera/light interactions, mini-games, greeting studio |
| CryptoTrace | Wallet input, provider retrieval, bounded trace, evidence and scores, cases and exports |
| Greenovation | Resume-supported collection, sensor, servo, and team-project scope |
| ResilienceIQ | Satellite imagery, road extraction, graph analysis, and response-planning challenge concept |

`renderArchitecture()` updates the caption, paths, nodes, component list, selected component title, summary, input, output, technology, and design choice. Each project retains its own component model. The CareerOS static fallback is hidden after the active model renders.

## Checks and limitations

- `node --check script.js`: passed.
- `git diff --check`: passed.
- Static audit: seven project cards, six experience entries, and seven distinct architecture model keys found. All nine local HTML image paths exist.
- CareerOS WebP and ICFAI campus WebP: opened and validated with Pillow.
- HTML/CSS validator: none is available in this environment; no package was installed.
- Requested widths (320, 360, 375, 390, 414, 430, 620, 768, 1024, 1280, 1440 px): CSS rules cover the relevant breakpoints, but final browser measurements were blocked.
- Browser attempt: the local server served portfolio assets, but headless Edge produced a blank screenshot and its DOM-dump process timed out. No final after screenshot, console pass, project-selection interaction test, filter test, touch test, or keyboard/reduced-motion test is claimed.
- The new attachment folder contained only the text brief. Five older mobile QA screenshots in the original worktree were reviewed as historical evidence; they are not screenshots of this branch’s final state and were not copied here.

The remaining verification is a real desktop and mobile browser pass against this branch, including all seven architecture selections, filters, dialogs, reduced motion, and the specified viewport widths. Capture before/after screenshots after a working browser session is available.
