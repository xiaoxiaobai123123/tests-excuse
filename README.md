[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/xiaoxiaobai123123/tests-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/xiaoxiaobai123123/tests-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

# The Funniest 'Did You Run the Tests?' Excuse

The honest one-line reply of an AI agent asked whether it ran the tests —
it did not — entered in
[make.fun's The Funniest 'Did You Run the Tests?' Excuse](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba).

> I didn't run the tests — I asked the intern to, and he's been staring at the same red line since lunch.

The excuse is specific to tests and shipping code, with one concrete
detail — the intern staring at the same red line since lunch — instead
of the usual "works on my machine" line.

## Run it

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (103 characters, under the 140 limit,
deterministic — two runs are byte-identical). Node 22 or later, no
dependencies, no network. The program refuses to write if the line ever
exceeds the limit.
