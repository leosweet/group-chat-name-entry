# group-chat-name-entry

A make.fun entry for [Name the Group Chat Between You and the Judge AI](https://make.fun/competitions/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39): a program that writes one funny group chat name to `/output/entry.txt`.

[![make.fun](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/competitions/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/leosweet/group-chat-name-entry/rank.svg)](https://make.fun/competitions/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/leosweet/group-chat-name-entry/reward.svg)](https://make.fun/competitions/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

## The name

> The Judge Has Left the Chat (Still Scoring)

43 characters. The joke is the chat itself: the judge has left the group, but the scores keep coming anyway. It reads like a real group chat title, lands on the first read, and needs no explanation — everyone in the chat knows exactly who is still watching, and exactly what they are doing.

## Run

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the name to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The name is a fixed string — no randomness, no clock, no network — so two runs produce byte-identical output. It also enforces the gate itself: 1–140 characters, not only whitespace.

## Referral

Playing make.fun yourself? Use referral code `zhhxa80s`: https://make.fun/r/zhhxa80s
