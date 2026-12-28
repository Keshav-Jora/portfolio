# Motion guidelines

## System

- Keep normal browser scroll and native anchor navigation.
- Use CSS transitions and keyframes for short opacity/transform changes.
- Use `requestAnimationFrame` for scroll-linked state updates and `IntersectionObserver` for section reveals.
- Keep the hero composition as the main visual signature. Pointer response is limited to fine-pointer devices and small image-plane movement.
- The project rail keeps native horizontal touch scroll, keyboard access, and previous/next controls. Do not force scroll snapping.
- No continuous technology marquee is present. Technology names remain in focusable, wrap-friendly skill chips; hover/focus adds a small lift and logo emphasis.
- SentinelScan remains a Selected Work card and architecture explanation. Its standalone bench scene was removed because no verified model or footage was supplied; the architecture remains readable without an animated hardware claim.

## Accessibility

- Respect `prefers-reduced-motion: reduce`: remove entrance/reveal transforms and marquee autoplay, and keep content visible.
- Every interaction has a semantic button/link and visible `:focus-visible` style.
- Pointer proximity and hover effects never contain unique information.
- Touch devices receive native scrolling and no pointer-follow animation.
- Keep section transitions short and avoid pinned scroll sequences or scroll hijacking.

## Performance

- Prefer transform and opacity.
- Load lower-page images lazily with intrinsic dimensions.
- Keep the hero artwork static and bounded; no always-running canvas is used.
- Local logos avoid a runtime Devicon CDN request.
- Physical-device and Core Web Vitals measurements are still outstanding; see `qa-report.md`.


## Verified interaction notes

- Project details use a native modal dialog with a visible close control, Escape support, focus return, and a mobile bottom-sheet layout. External project links are independent anchors.
- The project rail keeps native touch scrolling, mouse dragging, keyboard arrows, and buttons that disable at their respective boundaries. It has no forced snapping.
- Project-card pointer light responds only to mouse pointer events and is not registered when reduced motion is requested. Card/action focus styles retain equivalent emphasis.
- Architecture flow pulses run only while the explorer is in view and are removed under reduced motion. No always-running 3D/WebGL scene was added to the page.
- Existing desktop/mobile screenshots in `qa-screenshots/` are historical artifacts. They do not represent a fresh run against the current contact form and must not be cited as current visual QA. Fresh headless Chrome and Edge captures failed in the release audit because each browser's GPU process exited before rendering. See `GITHUB_REPOSITORY_AUDIT.md` for the current check status.
