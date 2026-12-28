# Keshav Jora | Software Engineering Portfolio

A responsive portfolio for Keshav Jora, a Computer Science and Engineering student at ICFAI University Jaipur. It presents practical work across web development, applied AI, embedded systems and interactive media.

**Live site:** [keshav-jora.github.io/portfolio](https://keshav-jora.github.io/portfolio/) · **GitHub:** [Keshav-Jora](https://github.com/Keshav-Jora) · **LinkedIn:** [keshav-j-ab6bb1375](https://www.linkedin.com/in/keshav-j-ab6bb1375/) · **Email:** [kesujora01@gmail.com](mailto:kesujora01@gmail.com)

![Current desktop hero screenshot](docs/qa-screenshots/hero-orbital-desktop.png)

This is a genuine 1440 by 900 desktop capture of the current hero composition. It is a viewport screenshot, not a full-page capture.

## Experience

- A light editorial foundation with restrained teal accents and selected dark technical panels.
- Fine-pointer hero depth on the existing sculpture and genuine portrait, with touch and reduced-motion fallbacks.
- Skill groups with local SVG technology marks and project-linked evidence.
- Seven project entries with expandable implementation, decisions, challenges and limitations.
- A source-aware architecture explorer with project-specific diagrams and workflows. The page does not run the separate `scene.js` file; that file currently has no reference from the HTML.
- A CSS architecture sketch for CareerOS Lite; project artwork elsewhere is labelled as illustration or concept.
- Responsive project filters and a horizontal rail with touch scrolling, mouse dragging, keyboard arrows and previous/next controls.
- Theme toggle, active navigation, scroll progress, back-to-top, visible focus, reduced-motion support and a short skippable intro.
- Contact form validates name, email and message, then sends a POST request to the configured Formspree endpoint. Provider acceptance is shown to the visitor; mailbox delivery has not been independently confirmed. A direct email link and copy-email button are also available.

## Local preview

From this repository root, run:

```powershell
python -m http.server 8000
```

Then open <http://127.0.0.1:8000/>. Stop the server with `Ctrl+C`.

## Structure

```text
index.html                Semantic page content
style.css                 Tokens, responsive layout, visuals and motion
refinements.css           Later responsive and interaction refinements
script.js                 Project data and page interactions
.gitignore                Local credentials, generated output and private photo archive exclusions
assets/                   Original and optimized images, favicon and project media
docs/                     Audit, design system, motion, interaction and QA records
```

The page uses native HTML, CSS and JavaScript with no package manifest or build step. It does not depend on React, Three.js or a runtime 3D engine. Some project artwork is explicitly labelled as illustrative. Formspree is an external service configured by the public form endpoint in `index.html`; do not add account credentials to this repository.

## Validation

```powershell
node --check script.js
git diff --check
```

The project has no automated test runner or HTML validator configured. Browser-based checks should be run against a local static server and recorded with the tested browser, viewport and interactions.

## GitHub Pages

The site is a static root-level project. To publish a reviewed release, use the repository's existing GitHub Pages configuration (Settings → Pages) and verify the publishing source before changing it. Confirm all root-relative assets and the contact form in the published site. This README does not change Pages settings or publish a release.

## License

No `LICENSE` file is present in this repository, so no open-source license is declared here.

See [the repository audit](docs/GITHUB_REPOSITORY_AUDIT.md) and [release checklist](docs/RELEASE_CHECKLIST.md) for the current local audit scope and release checks.
