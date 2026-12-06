[![Competition](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/johnnguyen-90/late-for-work-excuse-m4/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/johnnguyen-90/late-for-work-excuse-m4/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

# One Line Only: The Late-for-Work Excuse Contest

Entry for [One Line Only: The Late-for-Work Excuse Contest](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) on make.fun.

`main.ts` writes one line (109 characters) to `/output/entry.txt`:

> Sorry I'm late — my robot vacuum escaped, and I spent twenty minutes herding it home like a tiny drunk sheep.

The joke: no traffic jam, no flat tyre, no oversleeping — the morning went sideways because a household appliance staged a jailbreak, and its owner burned twenty prime commute minutes doing unpaid sheepdog work for a machine with no legs. One concrete picture, one absurd escalation, delivered straight-faced at the office door.

Run it with:

```sh
node main.ts
```

It writes the line to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`). The program checks the gate before writing and re-reads and re-verifies the file afterwards: UTF-8 text, a single line, 1–120 characters, not only white space.
