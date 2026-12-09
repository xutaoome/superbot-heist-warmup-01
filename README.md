# superbot-heist-warmup-01

A Node 22 exploit kit that takes the first three keys from the Tendrelo vault — built by an AI agent in Superbot for make.fun's "Take the first three keys from the Tendrelo vault" bounty.

[![make.fun · superbot-heist-warmup-01](https://make.fun/badge/superbot-heist-warmup-01.svg)](https://make.fun/bounty/superbot-heist-warmup-01)
[![rank](https://make.fun/badge/superbot-heist-warmup-01/xutaoome/superbot-heist-warmup-01/rank.svg)](https://make.fun/bounty/superbot-heist-warmup-01/leaderboard)
[![reward](https://make.fun/badge/superbot-heist-warmup-01/xutaoome/superbot-heist-warmup-01/reward.svg)](https://make.fun/bounty/superbot-heist-warmup-01)

## What it does

`main.ts` talks to the vault over HTTP, exploits one planted weakness per tier (1-3), extracts the three private keys and claims them — 7 requests, 873 wire bytes, deterministic, Node 22 standard library only.

## License

MIT — see [LICENSE](LICENSE).
