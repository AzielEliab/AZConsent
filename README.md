# AZConsent

Evaluate an exact-purpose time-bounded grant against local revocation status.

Starter, not deployed. Node 20+, offline, no packages to install. Run `npm test` and `npm run preview -- fixtures/example.json`. All times are fixture-supplied Unix seconds; they are not trusted timestamps. Positive results are advisory only. No production credentials, network, writes, or receipts. See [GROK_HANDOFF.md](GROK_HANDOFF.md).

`workers/download-tracker` is the counted-download Worker source (`azconsent-download-tracker`). It is not deployed. Create a new KV namespace and replace the placeholder id before any deploy. See [workers/download-tracker/README.md](workers/download-tracker/README.md).
