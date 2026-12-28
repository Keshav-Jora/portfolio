# Portfolio release checklist

## Current local release candidate

- Repository: `Keshav-Jora/portfolio`
- Branch: `release/portfolio-final-cleanup`
- Base/current HEAD: `719df192392a9ec8ed370b8034df9900b4fc7a66`
- Remote origin: `https://github.com/Keshav-Jora/portfolio.git`
- `origin/main` and `origin/redesign/electric-editorial` were both at the same base commit at inspection time. No remote `release/portfolio-final-cleanup` ref was present.
- The worktree already contained modifications, deletions and untracked assets/reports before this audit. `assets/keshav-photo.zip` remains present and untouched. Nothing is staged.
- No commit, push, merge, Pages setting change or deployment was performed.

## Before commit

- [ ] Inspect `git status --short --branch`, all staged/unstaged diffs, and untracked file inventory.
- [ ] Confirm the existing `assets/keshav-photo.zip` and other pre-existing user files remain intact.
- [ ] Review every README and audit claim against its repository source; current cross-repository review remains incomplete.
- [ ] Run `node --check script.js` and `git diff --check`.
- [ ] Run an HTML validator and browser checks when tools are available. Do not treat old screenshots/reports as fresh results.
- [ ] Check the contact form's fields, invalid input, duplicate-submit state and failure handling. A successful provider response is not proof of inbox delivery.
- [ ] Confirm the Formspree recipient in the account dashboard and confirm one test message arrives before claiming end-to-end delivery.
- [ ] Search the final diff for credentials, private environment files and accidental generated outputs.
- [ ] Confirm all modified paths are intended and no unrelated repository is part of this change.
- [ ] Inspect the full final diff and keep the changes on `release/portfolio-final-cleanup`.

## GitHub Pages release steps (only after explicit release approval)

1. Review and commit the local changes on the release branch using a clear conventional commit message.
2. Push only the reviewed release branch after explicit approval.
3. Open repository Settings → Pages and inspect the current publishing source. Do not change the source without approval.
4. Prepare a reviewed pull request from `release/portfolio-final-cleanup` to `main`; do not merge it automatically.
5. After an approved merge/deployment, open <https://keshav-jora.github.io/portfolio/> and verify the page, local assets, external links, responsive layouts, console, and contact behavior.
6. Record the deployed commit and verification evidence. Avoid repeated email tests; one controlled delivery check is sufficient.

## Rollback

- Before a merge, revert the release branch commit or restore the target files from the reviewed base commit; preserve the existing uncommitted asset/report work.
- After an approved merge, create a reviewed revert commit on a new branch and submit it through the normal pull-request process. Never reset or force-push the production branch.
- If GitHub Pages serves a broken release, first identify the deployed commit and publishing source. Restore the previous reviewed deployment through a normal revert; do not make unreviewed direct changes to `main`.

## Current blockers

- Cross-repository and profile source audit could not be completed from this workspace. See `GITHUB_REPOSITORY_AUDIT.md`.
- Fresh browser screenshots and console inspection were blocked: installed headless Chrome and Edge both exited when their GPU process failed. No standalone HTML validator is installed. Live link availability is not verified.
- Formspree recipient settings and inbox delivery are not visible without access to the owner's Formspree account.
- Production Pages settings were not inspected through repository settings, and this branch has not been deployed.
