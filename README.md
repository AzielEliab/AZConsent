# AZConsent

Evaluate an exact-purpose time-bounded grant against local revocation status.

Starter, not deployed. Node 20+, offline, no packages to install. Run `npm test` and `npm run preview -- fixtures/example.json`. All times are fixture-supplied Unix seconds; they are not trusted timestamps. Positive results are advisory only. No production credentials, network, writes, or receipts. See [GROK_HANDOFF.md](GROK_HANDOFF.md).

`workers/download-tracker` is the counted-download Worker source (`azconsent-download-tracker`). It is not deployed. The checked-in KV namespace ID `265251cdf7d6431d9ae9b707b45df3bf` is live. Forks that self-host should create their own KV namespace. See [workers/download-tracker/README.md](workers/download-tracker/README.md).
