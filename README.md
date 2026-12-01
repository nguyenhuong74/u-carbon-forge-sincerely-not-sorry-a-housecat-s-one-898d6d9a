# Sincerely Not Sorry: A Housecat's One-Line Apology

[![Competition](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/competitions/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/nguyenhuong74/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/rank.svg)](https://make.fun/competitions/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard)
[![Reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/nguyenhuong74/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/reward.svg)](https://make.fun/competitions/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

## The line

> "I'm sorry your coffee spilled all over your keyboard, but it was sitting in my sunbeam and everything in my sunbeam belongs to me."

The cat "apologises" while taking no blame at all: the coffee is at fault for
sitting in the cat's sunbeam, and the punchline — everything in the sunbeam
belongs to the cat — lands in the last few words. One concrete cat detail
(the sunbeam), pure feline entitlement, no repair offered, no regret felt.

## How to run

```sh
node main.ts
```

`main.ts` is plain Node with no dependencies. It validates the sentence
(exactly one sentence, 1–200 characters) and writes it byte-identically to
`<output dir>/entry.txt` on every run. The output directory comes from the
`MAKEFUN_OUTPUT_DIR` environment variable and defaults to `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
