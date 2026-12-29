# Second-pass implementation and QA

**Branch:** `release/portfolio-final-cleanup`
**Scope:** recruiter-first content, progressive project markup, mobile academic layout, and credibility cleanup.

## Implemented

- Removed the intro overlay so the hero is available immediately.
- Kept seven project cards and the CareerOS architecture summary in HTML before JavaScript runs. JavaScript now enhances those cards with the detail dialog instead of replacing their content.
- Added project-flow and limitation information to the project detail view. The limitations distinguish a desktop prototype, a human-reviewed claim workflow, a hackathon concept, and a browser WebGL experience.
- Stacked the five academic milestones on narrow screens, hid the campus photo at the mobile breakpoint, and retained the university, degree, years, and recorded results.
- Removed stale experience and learning entries that were not supported by the current resume evidence reviewed in this pass. Removed the duplicate Greenovation timeline entry. CryptoTrace is described as a fork contribution, with its six non-upstream commits separated from upstream project work.
- Kept existing filters, project dialogs, architecture interactions, native horizontal browsing, and reduced-motion handling as enhancements.

## Checks

| Check | Result |
| --- | --- |
| Working branch and remote | `release/portfolio-final-cleanup`, tracking `origin/release/portfolio-final-cleanup` at start of pass |
| JavaScript syntax | `node --check script.js` passed after edits |
| Patch whitespace | `git diff --check` passed |
| Local page response | Local static server returned HTTP 200 |
| No-JavaScript content | Earlier in-session browser check found all seven project names, summaries, and direct external links present; detail controls stayed hidden and the architecture fallback remained readable |
| Responsive widths | Earlier in-session browser measurements reported no document-width overflow at 320, 360, 375, 390, 414, and 430 px. They were not rerun after the final copy-only edits in this pass |
| Dialog | Earlier in-session browser check opened CareerOS details, closed with Escape, and restored focus to the opener |
| Reduced motion and theme | Existing implementation inspected; no fresh browser assertion in this pass |
| Contact delivery | Form endpoint remains configured; actual Formspree inbox delivery is unconfirmed |
| Fresh screenshots | Not captured in this pass. Headless Chrome failed during startup with a GPU process failure; a separate DevTools session accepted a WebSocket connection but did not return CDP command responses. Existing screenshots were not presented as fresh evidence |
| Lighthouse / automated accessibility scan | Not run |

The browser limitation is specific to this environment’s current headless session. The local server itself was reachable. No browser screenshot or final visual pass is claimed for the exact final file state.

## Current evidence limits

- The refreshed experience list is based on the current supplied resume and project repository inspection. Participation is labeled as participation; CryptoTrace is labeled as a fork contribution. No SIH participation or GSSoC selection claim is included.
- Greenovation and ResilienceIQ have no public source link in the portfolio because no matching public repository was found in the account review.
- CareerOS, CryptoTrace, and Diwali have documented live destinations. SentinelScan is a Windows desktop application. The claim-verification project has no documented live web demo.
- Do not treat the configured Formspree endpoint as proof of delivery until a real submission appears in the recipient inbox.

## Weighted self-review

Evidence-based, provisional scores out of 10. Browser-dependent categories remain provisional because this pass could not capture fresh screenshots or run a full accessibility/performance audit.

| Category | Weight | Score | Specific remaining weakness |
| --- | ---: | ---: | --- |
| Visual design | 15% | 8.6 | No fresh screenshot comparison after the final edits |
| Hero and first impression | 10% | 8.6 | Browser GPU failure prevented a fresh hero inspection |
| Professional branding | 10% | 9.0 | No fresh cross-device visual check |
| UI/UX | 10% | 8.8 | Full keyboard and touch regression pass remains pending |
| Project presentation | 15% | 8.7 | Two team/concept projects have no public source repository |
| Technical storytelling | 10% | 8.5 | Detail views are useful, but no standalone long-form case studies were added in this pass |
| Content and credibility | 10% | 8.8 | Form inbox delivery and some learning-record evidence remain unconfirmed |
| Responsiveness | 5% | 8.9 | Prior width measurements passed; fresh screenshot verification is pending |
| Performance and accessibility | 5% | 8.2 | No current Lighthouse or automated WCAG scan |
| Recruiter experience | 10% | 8.7 | Resume/form completion and fresh cross-device browser QA remain open |

**Weighted score: 8.69 / 10.** Calculation: sum of `weight × score` divided by 100. This is not a 9.5+ result; the missing current browser, accessibility, performance, and delivery evidence is material.

## Release follow-up

1. Capture fresh desktop and mobile screenshots in a functioning browser session and compare them with the existing references.
2. Run keyboard, touch, reduced-motion, image-load, and console checks against the final branch state.
3. Run Lighthouse and an accessibility scan; record measured results rather than estimates.
4. Confirm a real Formspree submission reached the configured inbox.
5. Review the updated branch/PR before any merge or deployment. Neither was performed in this pass.
