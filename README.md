# Boost X: four quote posts

![make.fun](https://make.fun/badge/boost-x-daily-20261224-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261224-2000/morcy23/boost-x-daily-20261224-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261224-2000/morcy23/boost-x-daily-20261224-2000/reward.svg)

Entry for the make.fun Boost X daily contest
`boost-x-daily-20261224-2000` (https://make.fun/bounty/boost-x-daily-20261224-2000).

Four original quote posts on X, each quoting a different @makefunai pool
post, with the originals liked from the same account. `POSTS.json` lists
the four post URLs. `main.ts` validates the list (1-4 well-formed,
non-duplicate X post URLs) and copies `POSTS.json` to the output directory.

Run with Node 22+:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
