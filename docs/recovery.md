# Recovery

## Before a recovery

Do not discard unrelated work. Record the current branch, commit, status, and protected file hashes before restoring anything.

```sh
git status --short --branch
git rev-parse HEAD
npm test
```

## Recover a known file

When only an uncommitted file needs to return to the accepted revision, copy the exact file from the commit after confirming the path with a reviewer:

```sh
git show <accepted-commit>:path/to/file
```

Write the reviewed result with the repository's normal editing tools, then run `npm test`.

## Recover a release state

Create a new recovery branch or worktree before comparing historical content. Never rewrite the shared branch and never mirror repository content to another host during recovery.

Preserve these invariants:

- The public route and artwork URLs.
- The CNAME and GitHub Pages source configuration.
- The ten locale directories and their direction tags.
- The `paw/play.js` and `paw/play.css` hashes in [Shared source manifests](shared-sources.md).
- The tokenizer data and ten Math copy templates.
- Content Security Policy and privacy behavior.

## After recovery

Run `npm test`, inspect the exact diff, and complete the manual checks in [Testing](testing.md). A recovery is complete only after the resulting site, not merely the command output, has been verified.
