# Interaction specification

## Navigation and hero

- Anchors move to named sections with native smooth scrolling unless reduced motion is enabled.
- Active navigation follows section visibility. The mobile menu is a button-controlled disclosure and can be operated by keyboard or touch.
- The portrait and engineering sculpture remain in separate layout lanes. Fine-pointer motion shifts the art slightly; touch and reduced-motion users get a stable composition.
- LinkedIn and GitHub links show hover and keyboard-focus feedback.

## Skills and technology marks

- Skills are grouped into semantic lists, with local SVG marks for selected technologies.
- The marks are decorative (`alt=""`); the adjacent text names each technology.
- The skill groups wrap at narrow widths. There is no logo link, duplicate list, marquee, or autoplay.

## Projects and architecture

- Seven project entries retain a shared hierarchy and real/source-labelled imagery.
- Filters update the project set. The horizontal rail supports touch/trackpad scrolling and keyboard-operated previous/next controls.
- CareerOS uses a CSS architecture illustration in the project rail; no screenshot gallery controls are present.
- Architecture tabs and component buttons are semantic controls. Selection updates status, summary, input/output, technology, decision, and limitations.
- Project copy distinguishes repository screenshots from illustrations and keeps known limitations available without hover.

## SentinelScan explanation

- SentinelScan remains in Selected Work and the project architecture explorer. The standalone bench panel was removed because no project photo, verified assembly model, or footage was supplied.
- Selecting a component updates its detail note and approximate marker. Scrolling through the section advances the explanation; manual selection holds until the next scroll event.
- The panel makes no CAD-accuracy or physical-wiring claim. It is not an interactive rotating 3D model.
- The surrounding architecture description keeps the Arduino telemetry path separate from the independent webcam/ONNX path.

## Contact

- LinkedIn, email, GitHub, and resume are separate destinations with accessible names and distinct local marks.
- The form validates name, email and message, then sends a POST request to the configured Formspree endpoint. The page reports provider acceptance, not confirmed inbox delivery. Direct email and copy-email actions remain available.
- Email copy reports success or failure in a live status region.

## Test evidence

Historical screenshots and interaction notes remain in [`qa-report.md`](qa-report.md), but they predate the current Formspree implementation. Fresh browser checks were blocked in the release audit because headless Chrome and Edge exited when their GPU processes failed. No current screen-reader or physical mobile-device test is claimed; see [`GITHUB_REPOSITORY_AUDIT.md`](GITHUB_REPOSITORY_AUDIT.md).
