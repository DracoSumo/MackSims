# MackSims

## The cycle (every MackSims app follows this unless Chris changes it)

Creative → Chris greenlights → Critic specs it → Builder builds and pushes → TestFlight / Play testing → Feedback grabber files it → Critic verifies → repeat.
GitHub issues are the only handoff. Each agent reads and writes the labels below and nothing else.

| Label | Who adds it | Meaning |
| --- | --- | --- |
| `idea` | The creative agent (or anyone) | A pitch: lore, feature, concept. **Not** in the build queue. |
| `greenlit` | Chris only | Chris wants this `idea`. The critic turns it into a spec. |
| `critic` | The critic only | Reviewed and ranked: a reproduced bug or a greenlit spec. In the build queue. |
| `tester` | The feedback grabber | TestFlight / Play feedback, not yet verified. In the build queue. |

Titles in the build queue start with `[P1]` (bugs, crashes, trust or store-approval risks, anything that loses players), `[P2]` (clarity, UX, layout) or `[P3]` (nice to have).

## Creative: how to pitch

- One `idea` issue per pitch. Body: the fun in one line, the lore, where the player meets it in their first session, and a rough size (small / medium / large).
- Only ever add the `idea` label. Never write code, never add `greenlit`, `critic` or `tester`.

## Critic

- For each `greenlit` idea with no spec yet: check the first 60-90 seconds, whether the core feature is needed and taught by doing, honesty and trust (nothing misleading, no fallback data shown as live), how it will be measured, and the return reason. If it holds up, open a `critic` issue `[P#] ...` with a **Build:** section and a pass/fail check, link the idea, and comment the new issue number on the idea. If it doesn't, comment why on the idea and leave it for Chris.
- For each open `tester` issue: replay it on a fresh install (new account or cleared data) on the current build. If it reproduces, add the `critic` label and a `[P#]` title (one issue, no duplicate). If it doesn't, comment which build or commit it no longer happens on.
- Replay recently closed `critic` issues on a fresh install; reopen with a comment if the fix didn't land.
- Never write or push app code.

## Builder: issues come first

Before starting any work in this repo, read the open `critic` and `tester` issues:

    gh api "repos/DracoSumo/macksims/issues?labels=critic&state=open" --jq '.[] | "#\(.number) \(.title)"'
    gh api "repos/DracoSumo/macksims/issues?labels=tester&state=open" --jq '.[] | "#\(.number) \(.title)"'

- Work them in priority order (P1, then P2, then P3) unless Chris says otherwise. Never build `idea` issues, even `greenlit` ones: build the critic's spec.
- For a `tester` issue, first check it still happens on the current build. If it doesn't, comment which commit fixed it.
- Put `Fixes #N` in the commit message for each one you fix, so the issue closes when it reaches main.
- Don't close an issue without a commit that fixes it. If you think one is wrong, comment on it instead.
- A fix is checked on a fresh install (new account or cleared data), not with test helpers, seeded data or a dev account, so test it that way too.
- Push to the default branch when done; the critic only reviews what's there. Store builds come from Codemagic (manual unless `codemagic.yaml` has a push trigger).
- Production App Store / Play submission: never without Chris's explicit OK.

## Feedback grabber: how to file

- Label TestFlight / Play feedback `tester`, never `critic`. Don't write "the critic will replay"; the critic hasn't seen it yet.
- Feature requests and "it would be fun if..." go under `idea`, not `tester`.
- Note the build number and date on every quote. Before filing, check `git log` for a later commit that already addresses it; if one does, skip it or say "may be fixed in <commit>".
- Search open and recently closed `critic` and `tester` issues first, and add new quotes to an existing issue as a comment instead of opening a duplicate.
- Say who the feedback came from. Chris's own testing is useful but it's one heavy player, so don't present it as what new players feel.
- Stores are read only: never reply to reviews, change settings or submit anything.
