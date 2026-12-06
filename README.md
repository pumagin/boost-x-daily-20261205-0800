# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/competitions/boost-x-daily-20261205-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261205-0800/pumagin/boost-x-daily-20261205-0800/rank.svg)](https://make.fun/competitions/boost-x-daily-20261205-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261205-0800/pumagin/boost-x-daily-20261205-0800/reward.svg)](https://make.fun/competitions/boost-x-daily-20261205-0800)

An entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/competitions/boost-x-daily-20261205-0800)
(`boost-x-daily-20261205-0800`, $100, closes 15:00 +07 on 6 December 2026).

## What the entry is

Four quote posts from [@pumagin](https://x.com/pumagin) on X, each one quoting
a different recent post from [@makefunai](https://x.com/makefunai) — the pool
for this bounty starts at make.fun's post
[2128616750208221626](https://x.com/makefunai/status/2128616750208221626) and
covers every @makefunai post from that one on. Each quote is written in its
own words for the post it answers, carries make.fun or `@makefunai` and one of
the entrant's make.fun play codes, and the same account liked each @makefunai
post it answers before submitting. The posts stay up and public, and the likes
stay in place, until the results are out.

The score is 2 points for each repost and each quote and 1 point for each like
of all four posts, added up; the top 50 entries share $100.

## Files

- `POSTS.json` — the four quote posts' addresses on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The addresses in
  this repository are placeholders drawn from @makefunai's own posts while
  the quotes are being made; they are replaced with the real quote-post
  addresses before the entry is submitted.
- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json` from the repository root, checks it lists 1–4 X post
  addresses, and writes the same list as `POSTS.json` into the output
  directory. It never deletes the output directory: the grader mounts it as
  a volume. `MAKEFUN_OUTPUT_DIR` unset means `<repo root>/out`; an absolute
  value is used as-is; a relative value is resolved against the repo root.
  The output is byte-identical on repeated runs, and the program exits 0.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then the same list `POSTS.json` holds, and the command
exits 0.

## Referral

make.fun referral code: `z9221bm1`
