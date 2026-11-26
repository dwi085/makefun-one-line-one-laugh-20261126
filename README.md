# One Line, One Laugh

[![make.fun bounty](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![rank](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/dwi085/makefun-one-line-one-laugh-20261126/rank.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9/leaderboard)
[![reward](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/dwi085/makefun-one-line-one-laugh-20261126/reward.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)

A make.fun entry for **One Line, One Laugh** — one short funny line, capped at 140 characters, judged pairwise by a judge model until the funniest line is left standing.

## The line

> I told my GPS I knew a shortcut. Now we're both lost, and it's rerouting in a very disappointed tone.

Why this line: the joke lands in one beat — everyone has argued with their GPS — and the punchline flips the blame onto the machine, which is calmly, passively judging you. Short, relatable, and the image of a disappointed robot voice is fresh enough to stick.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt` — UTF-8, 1–140 characters, no trailing newline — and validates the length before writing.

```sh
node main.ts
cat /output/entry.txt
```

## Bounty

- Competition: https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9
- Prize: $2 winner-take-all, free entry
- Deadline: 26 Nov 2026, 23:10 WIB
