# Viburency Progress

## Current progress
- Version bumped to 1.1.1 in `manifest.json`.
- Crypto conversion support (CoinGecko latest and historical prices) committed and pushed to `main` as `4289f65`.
- Background rate tests fixed (`importScripts` stub); 15/15 passing.
- Tag `v1.1.1` pushed and GitHub release created with `Viburency-1.1.1-extension.zip` and `Viburency-1.1.1-source.zip`.
- `CHROMEWEBSTORE.md` updated for 1.1.1 (version, permissions, network disclosure, version history). The v1.2.0 history entry was removed; the v1.1.0 entry now says "Renamed to Viburency". Pinned-window features in the store description were kept.

## Modified files (uncommitted)
- `CHROMEWEBSTORE.md`
- `PROGRESS.md` (new)

## Next step
- Review and commit/push `CHROMEWEBSTORE.md` (and `PROGRESS.md` if it should be tracked) to `main`.
- Optionally load the 1.1.1 extension in a browser and verify the crypto conversions manually.
