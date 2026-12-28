# Portfolio release checklist

## Current local release candidate

- Repository: `Keshav-Jora/portfolio`
- Branch: `release/portfolio-final-cleanup`
- `main` base at last local comparison: `719df192392a9ec8ed370b8034df9900b4fc7a66`
- Preview metadata correction pushed: `adeb742dc6877b648471e2fbd1a8c28123e669e3`
- Pull request: #1, targeting `main` (open; not merged)
- GitHub Pages source: verified as `main` / repository root
- Remote origin: `https://github.com/Keshav-Jora/portfolio.git`
- The release branch exists on `origin` and tracks `origin/release/portfolio-final-cleanup`.
- The worktree already contained modifications, deletions and untracked assets/reports before this audit. `assets/keshav-photo.zip` remains present and untouched. Nothing is staged.
- The release branch is current with `origin` after `adeb742`. No merge or deployment was performed.

## Remaining release checks

- [x] Inspect `git status --short --branch`, latest commit, and untracked file inventory; pre-existing untracked files remain preserved.
- [x] Confirm the existing `assets/keshav-photo.zip` and other pre-existing user files remain preserved; no unrelated files were staged.
- [ ] Review every README and audit claim against its repository source; current cross-repository review remains incomplete.
- [x] `node --check script.js` passed in prior release checks. Run `git diff --check` for this documentation follow-up.
- [ ] Run fresh desktop and mobile browser checks. Headless Chrome and Edge previously exited when their GPU processes failed before capture. Existing screenshots are not fresh full-site QA.
- [ ] Check the contact form's fields, invalid input, duplicate-submit state and failure handling. A successful provider response is not proof of inbox delivery.
- [ ] Confirm the Formspree recipient in the account dashboard and confirm one test message arrives before claiming end-to-end delivery.
- [ ] Search the final diff for credentials, private environment files and accidental generated outputs.
- [ ] Confirm all modified paths are intended and no unrelated repository is part of this change.
- [ ] Inspect the full final diff and keep the changes on `release/portfolio-final-cleanup`.

## GitHub Pages release steps (only after explicit release approval)

1. Preview metadata correction is complete in `adeb742`: Open Graph and Twitter reference `docs/qa-screenshots/hero-orbital-desktop.png` with PNG type and 1440 by 900 dimensions.
2. PR #1 from `release/portfolio-final-cleanup` to `main` exists and is awaiting review; do not merge automatically.
3. GitHub Pages source is verified as `main` / repository root. No `.github/workflows` directory exists.
4. Complete fresh desktop and mobile browser QA, including navigation, project links, contact form states, responsive layouts, image loading, browser console, and accessibility.
5. Confirm Formspree inbox delivery from the account before claiming end-to-end form delivery.
6. Merge PR #1 and verify the live site only after the owner approves. No merge or deployment has been performed.

## Rollback

- Before a merge, revert the release branch commit or restore the target files from the reviewed base commit; preserve the existing uncommitted asset/report work.
- After an approved merge, create a reviewed revert commit on a new branch and submit it through the normal pull-request process. Never reset or force-push the production branch.
- If GitHub Pages serves a broken release, first identify the deployed commit and publishing source. Restore the previous reviewed deployment through a normal revert; do not make unreviewed direct changes to `main`.

## Current blockers

- Fresh desktop and mobile browser QA remains pending. Previous headless Chrome and Edge attempts exited when their GPU processes failed before capture, so no fresh console or interaction results are available.
- Formspree accepted a previous provider request, but recipient configuration and inbox delivery remain unconfirmed. Do not report end-to-end delivery as verified.
- PR #1 targets `main` and is unmerged. GitHub Pages source is verified as `main` / repository root. No merge or deployment has occurred.
- The prior Windows `ERROR_USER_MAPPED_FILE` issue is resolved: `adeb742` updated Open Graph and Twitter preview references to the current hero screenshot.
