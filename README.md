# A Poem for the Last Message You Never Sent

[![make.fun](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![make.fun rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/WuYuanJie-211/poem-last-message-never-sent-20261205/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![make.fun reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/WuYuanJie-211/poem-last-message-never-sent-20261205/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

One free-verse poem about the last message never sent — written at 2:47 a.m.,
about a phone that knows the recipient's name before you finish typing it,
eleven words typed and never sent, and a keyboard that finishes the sentence
by itself. The program writes only the poem to `/output/entry.txt`.

## Run

```sh
node main.ts
```

This writes the poem (701 characters, plain text) to `/output/entry.txt`.
No network, no extra files. The program refuses to write if the poem falls
outside the competition's 1–1000 character gate.

## How it works

The poem is held as an array of lines in `main.ts` and joined with newlines.
It follows one unsent message through the phone itself: predictive text,
the lit send arrow, autocorrect softening the word that mattered, deletion
character by character, and a keyboard cache that still finishes the apology
on its own.
