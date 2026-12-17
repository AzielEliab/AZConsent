# AZConsent download tracker

Worker name: `azconsent-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and this pull request do not deploy it and do not create Cloudflare resources. A deploy happens only after an explicit operator step.

The public URL `https://azconsent-download-tracker.vibelock.workers.dev/` is not routed today. Nothing in this tree claims that route is up.

`GET /download` and `GET /go` return `public/azconsent-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). They do not redirect to GitHub. The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version.

The rose-star image at `GET /sigil.png` is a visual brand mark only.

## Count

KV binding `DOWNLOADS`. The checked-in id `265251cdf7d6431d9ae9b707b45df3bf` is the live `AZCONSENT_DOWNLOADS` namespace. Forks that self-host should create their own KV namespace and set that id in `wrangler.toml`. `wrangler dev` simulates the binding and does not need the live id.

Key layout: `azconsent|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /about` renders the same page and does not increment. `GET /download` counts a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`. Forks are allowed.

`GET /stats` uses the same JSON shape as the memory download tracker: `project`, `total`, `views`, `downloads`, `by_repo`, `by_branch`, `by_fork`, `breakdown`, `summed`, `github` (`stars`, `forks`, `watchers`, `release_download_count`, `fetched_at`), human/bot remainder fields, `classification`, and `note`.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run `check-purpose`.

## Page

The Worker page includes AZConsent `#hashtag` parts (`#azconsent-exact-purpose`, `#azconsent-time-bounded`, `#azconsent-local-revocation`, `#azconsent-advisory-preview`, and the other tags in `src/launch-parts.js`) and an About Aziel section. Public identity on that page is Aziel Eliab only. The library host's published label is not a label for this tracker.

## Local

```bash
cd workers/download-tracker
npm install
npx wrangler dev
```

Open the printed local URL. `GET /download` serves the archive from `public/`.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

Author: Aziel Eliab. Apache-2.0. Forks always allowed.
