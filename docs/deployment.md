# Deployment

## Hosting model

The repository is deployed by GitHub Pages from static files. `CNAME` identifies `catnamed.dog`, `.nojekyll` prevents Jekyll processing, and source files are the deployed artifacts.

The repository includes no deployment script, server configuration, DNS command, or hosting credential.

## Release gate

Before a maintainer deploys:

1. Confirm the exact target commit and branch.
2. Run `npm test` and `npm run check`.
3. Review `git diff --stat` and the complete diff.
4. Verify `paw` and Math protected hashes.
5. Complete the manual checks in [Testing](testing.md) and [Accessibility](accessibility.md).
6. Confirm the CNAME, canonical URLs, artwork, and external source links are unchanged unless explicitly approved.
7. Confirm GitHub Pages, DNS, repository visibility, and domain settings are outside the code change unless separately authorized.

## Deployment action

Publishing the accepted commit is a maintainer operation. Do not push, merge, change Pages settings, edit DNS, or alter repository visibility from an implementation task unless the user explicitly authorizes that external effect.

If publication is authorized, preserve the reviewed commit and verify the public English and localized 404 routes after the platform reports success.
