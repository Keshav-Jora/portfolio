# GitHub repository audit

**Audit date:** 2026-12-28
**Portfolio repository:** `Keshav-Jora/portfolio`
**Work branch:** `release/portfolio-final-cleanup`
**Base:** `719df192392a9ec8ed370b8034df9900b4fc7a66`
**Current release branch tip before this documentation follow-up:** `adeb742dc6877b648471e2fbd1a8c28123e669e3` (`origin/release/portfolio-final-cleanup`)
**Pull request:** #1, from `release/portfolio-final-cleanup` to `main` (open; not merged)
**GitHub Pages source:** verified as deploying from `main` at the repository root

## Scope and evidence limits

The portfolio working tree was inspected locally, including its changed root files, HTML project data, form implementation, stylesheets, assets, local documentation, Git state, and static paths. Existing uncommitted changes were already present and were preserved, including `assets/keshav-photo.zip` and the tracked deletion of `keshav-jora-resume.png`.

This environment has no authenticated GitHub CLI or connected GitHub repository browser. The browser could expose the CareerOS Lite repository README/root listing and the AI Damage Claim repository README/root listing through indexed repository views; it did not provide reliable access to the other requested repositories. A read-only multi-repository Git query timed out. The similarly named CryptoTrace search results included repositories owned by other people, so those were not treated as evidence about `Keshav-Jora/CRYPTO-TRACE-`.

Accordingly, this is a complete local portfolio audit and a partial public-documentation review, not a source-complete audit of every GitHub repository. No repository outside `portfolio` was modified. No recruiter ratings are assigned where implementation evidence is missing.

## Repository review matrix

| Repository | Evidence inspected | Finding / next step |
|---|---|---|
| `Keshav-Jora/portfolio` | Local `README.md`, `index.html`, `script.js`, `style.css`, `refinements.css`, `scene.js`, assets, reports, Git state and static references | Full local review performed. README and Formspree setup notes corrected. See findings below. |
| `Keshav-Jora/Keshav-Jora` | No reliable source or README view | Profile README, workflow, links, profile stats and pinned repositories remain unaudited. |
| `Keshav-Jora/SentinelScan-AI` | Not inspected from its repository; the active local SentinelScan workspace is not used as a substitute | Source, README, secrets, setup and educational-prototype limitations require inspection in the exact GitHub repository. |
| `Keshav-Jora/CareerOS-Lite` | Public README and root listing surfaced by GitHub search/index | README advertises React, TypeScript, Vite, Firebase/Firestore and AI providers; root includes package/config files, `src/`, screenshots, rules, and documentation. Claims about server-side AI-key proxying need source verification before reuse. |
| `Keshav-Jora/AI-Damage-Claim-Verification-System` | Public README and root listing surfaced by GitHub search/index | Python/Gemini Vision/Pillow/Pandas and rule-based outcomes are documented. The README's `.env.example` reference did not match the visible root listing and should be checked in the actual checkout. The project must be framed as experimental decision support. |
| `Keshav-Jora/CRYPTO-TRACE-` | Exact owner's source could not be reliably opened | No technical or quality claim is made from search results for similarly named repositories owned by others. |
| `Keshav-Jora/diwali-3d-celebration` | Exact repository page and source could not be opened | README, actual controls, dependencies, screenshots and deployment remain unverified. |
| `Keshav-Jora/medbridge-b2b-inventory` | Exact repository page and source could not be opened | Do not document or feature functionality until its actual implementation is inspected. |
| `Keshav-Jora/skills-introduction-to-github` | Exact repository page could not be opened | Treat as a learning exercise; avoid inflating it into a flagship project. |
| `Keshav-Jora.github.io` | Exact repository page could not be opened | Existence, purpose and relationship to the portfolio remain unverified. |

## Portfolio implementation findings

- The app is a static HTML/CSS/JavaScript site. There is no `package.json`, build pipeline, or `LICENSE` file in the local root.
- The page loads `style.css`, `refinements.css`, and `script.js`. `scene.js` is present but is not referenced by `index.html`; its expected `.hardware-lab` section is absent, so it is not an active page feature. It has been preserved as existing user work.
- Project details and architecture content are rendered from `DATA` in `script.js`. The reviewed entries include seven projects; some entries are team work, concepts, or explicitly labelled illustrations rather than independently deployed applications.
- The contact form posts `name`, `email`, and `message` to `https://formspree.io/f/xrpkjevp`, validates fields, has a honeypot, pending/success/error states and duplicate-submit protection. A previous local provider request received HTTP 200, which establishes Formspree acceptance only; recipient configuration and inbox delivery cannot be confirmed without the account.
- The README and `docs/FORM_SETUP.md` describe the Formspree POST implementation and distinguish provider acceptance from confirmed inbox delivery. Older untracked QA reports still contain historical mailto-only claims or cite `redesign/electric-editorial`; treat them as dated evidence, not current implementation truth.
- The release branch is pushed and tracks `origin/release/portfolio-final-cleanup`. Preview metadata was corrected in `adeb742` (`adeb742dc6877b648471e2fbd1a8c28123e669e3`): Open Graph and Twitter now use `https://keshav-jora.github.io/portfolio/docs/qa-screenshots/hero-orbital-desktop.png` with PNG type and 1440 × 900 dimensions. PR #1 targets `main` and remains unmerged. GitHub Pages is configured to publish from `main` / repository root. No merge or deployment has occurred.
- An existing 1440 × 900 desktop screenshot at `docs/qa-screenshots/hero-orbital-desktop.png` matches the current hero portrait and artwork. These captures are not fresh browser tests of the full site.
- The outdated Open Graph and Twitter preview references were corrected in `adeb742`. The preview points to the current hero screenshot and the metadata now declares PNG and 1440 × 900.
- GitHub Pages publishing source is verified as `main` / repository root. The repository has no `.github/workflows` directory.

## Local checks performed

- `node --check script.js`: passed.
- `node --check scene.js`: passed; this only checks syntax, not runtime use.
- `git diff --check`: passed with Git line-ending notices only.
- Static `index.html` local path and fragment scan: 31 local references and 16 fragment links checked; no missing path or target was reported.
- Fresh headless Chrome and Edge runs were attempted; both GPU processes crashed before page capture. Fresh desktop/mobile browser QA, browser console/network inspection, and interaction automation remain pending. No standalone HTML validator is installed. Live URL checks and actual mailbox delivery were not verified. Existing screenshots are not evidence of fresh full-site testing.

## Documentation changes

- Root README now describes the current static stack, links, contact behavior, setup, validation commands, Pages guidance and absent license file without claiming an active WebGL scene.
- `docs/FORM_SETUP.md` now records the supplied endpoint and separates provider acceptance from confirmed inbox delivery.
- `script.js` contains a corrected endpoint comment; no runtime behavior was changed.

## GitHub profile and recommendations

The profile README, contribution-snake workflow, profile settings, and pins were not accessible for source-level verification. Do not add generated-asset links to the profile until a workflow has run and the output branch exists. A final six-pin recommendation and five professional ratings are withheld until the exact repositories and profile README can be inspected; assigning scores from indexed descriptions alone would be misleading.

## Remaining work

1. Open the exact GitHub repositories in an authenticated connected workspace or provide local clones, each on a separate working branch.
2. Inspect source, configs, dependencies, environment examples, licenses, screenshots, links, and secret exposure before changing any README.
3. Verify CareerOS's advertised server-side AI routing and the claim repository's setup file against source.
4. Inspect the profile README and existing workflows before preparing contribution-snake changes.
5. Run fresh desktop and mobile browser QA, including navigation, project links, contact form, responsive behavior, images, console errors, and accessibility.
6. Confirm Formspree recipient settings and inbox delivery from the owner account. Provider acceptance alone does not establish delivery.
7. Review and merge PR #1 only after the pending QA is complete and the owner approves. GitHub Pages publishes from `main` / root; do not merge or deploy without approval.
