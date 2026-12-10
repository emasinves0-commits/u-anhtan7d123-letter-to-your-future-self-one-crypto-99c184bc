# Letter to Your Future Self: One Crypto Lesson — The Locked Door

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/emasinves0-commits/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/rank.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/emasinves0-commits/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/reward.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

Most crypto lessons are about price. This one is about a locked door:
an uncle's coins, visible on a screen after he died, unreachable
forever because the only person who knew the words was gone. The
letter tells that moment, what it cost, and the boring paper ritual
it created — sealed with a sister, tested once, so the door stays
findable.

## How it works

`main.ts` holds the letter as a constant, checks it against the
bounty gate (non-empty, at most 500 characters, opens as a letter to
the future self), then writes it to `entry.txt` inside the directory
named by `MAKEFUN_OUTPUT_DIR` (falling back to `/output`). That file
is what the bounty grader reads.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
