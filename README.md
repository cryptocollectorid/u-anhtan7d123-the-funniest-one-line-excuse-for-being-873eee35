# The Funniest One-Line Excuse for Being Late to Work

[![make.fun](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35)
[![rank](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/cryptocollectorid/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/cryptocollectorid/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35)

Entry for the [make.fun bounty](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35): a program that produces exactly one punchy, original one-line excuse for being late to work.

## The line

> Sorry I'm late — security detained me because my badge photo looks far too awake, so they assumed I was impersonating myself.

125 characters, one sentence, speakable to a boss in one breath. The joke lives entirely in the workplace: the badge photo — taken on a good day, rested and smiling — is so unlike the person who actually shows up that security reads the real employee as an impostor.

## Run

Node 22+, no dependencies:

```sh
node main.ts
# or
npm start
```

`main.ts` validates the entry (single line, single sentence, 1–140 characters, no double spaces or tabs), writes it plus a newline to `/output/entry.txt` (falling back to `./output/entry.txt` when `/output` is not writable), reads it back, and verifies it matches. Diagnostics go to stderr only.

## License

MIT — see [LICENSE](LICENSE).
