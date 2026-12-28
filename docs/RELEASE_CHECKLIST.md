# Portfolio release checklist

## Current local release candidate

- Repository: `Keshav-Jora/portfolio`
- Branch: `release/portfolio-final-cleanup`
- `main` base at last local comparison: `719df192392a9ec8ed370b8034df9900b4fc7a66`
- Last successfully pushed release commit at the start of this follow-up: `cf8cee8`
- Follow-up documentation/screenshot commit pushed: `af322b7`
- Remote origin: `https://github.com/Keshav-Jora/portfolio.git`
- The release branch exists on `origin` and tracks `origin/release/portfolio-final-cleanup`.
- The worktree already contained modifications, deletions and untracked assets/reports before this audit. `assets/keshav-photo.zip` remains present and untouched. Nothing is staged.
- The release branch push succeeded. No merge, Pages setting change or deployment was performed.

## Remaining release checks

- [x] Inspect `git status --short --branch`, latest commit, and untracked file inventory; pre-existing untracked files remain preserved.
- [ ] Confirm the existing `assets/keshav-photo.zip` and other pre-existing user files remain intact.
- [ ] Review every README and audit claim against its repository source; current cross-repository review remains incomplete.
- [ ] Run `node --check script.js` and `git diff --check`.
- [ ] Run fresh browser checks. Headless Chrome and Edge currently exit when their GPU processes fail before capture. Existing desktop and mobile hero screenshots are available but are not fresh full-site QA.
- [ ] Check the contact form's fields, invalid input, duplicate-submit state and failure handling. A successful provider response is not proof of inbox delivery.
- [ ] Confirm the Formspree recipient in the account dashboard and confirm one test message arrives before claiming end-to-end delivery.
- [ ] Search the final diff for credentials, private environment files and accidental generated outputs.
- [ ] Confirm all modified paths are intended and no unrelated repository is part of this change.
- [ ] Inspect the full final diff and keep the changes on `release/portfolio-final-cleanup`.

## GitHub Pages release steps (only after explicit release approval)

1. Resolve the `index.html` write lock, update preview metadata to the existing current hero screenshot, and run available checks.
2. Commit and push only the preview metadata correction on `release/portfolio-final-cleanup`.
3. Inspect repository Settings > Pages. The setting is currently unknown; no `.github/workflows` directory exists and the settings/API pages were inaccessible from this workspace.
4. Prepare a pull request from `release/portfolio-final-cleanup` to `main`; do not merge automatically. A PR creation link is available, but no PR has been created.
5. After explicit approval and verified publishing configuration, merge/deploy and verify the live URL.

## Rollback

- Before a merge, revert the release branch commit or restore the target files from the reviewed base commit; preserve the existing uncommitted asset/report work.
- After an approved merge, create a reviewed revert commit on a new branch and submit it through the normal pull-request process. Never reset or force-push the production branch.
- If GitHub Pages serves a broken release, first identify the deployed commit and publishing source. Restore the previous reviewed deployment through a normal revert; do not make unreviewed direct changes to `main`.

## Current blockers

- Cross-repository and profile source audit could not be completed from this workspace. See `GITHUB_REPOSITORY_AUDIT.md`.
- Fresh browser screenshots, console inspection and interactive tests are blocked: installed headless Chrome and Edge both exited when their GPU process failed. No standalone HTML validator is installed. Live link availability is not verified.
- Formspree recipient settings and inbox delivery are not visible without access to the owner's Formspree account.
- Production Pages settings were not inspectable: GitHub settings/API pages were inaccessible and no authenticated GitHub CLI is installed. The branch has not been deployed.
- The current `index.html` could not be written because Windows reported `ERROR_USER_MAPPED_FILE` (“user-mapped section open”). Its Open Graph and Twitter image references still point to the older `assets/portfolio-cover.jpg` until the file lock is released.
