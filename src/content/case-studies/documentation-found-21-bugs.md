---
title: "Writing documentation found 21 bugs"
period: 2026-12
tags: [Quality, documentation, ai-agents, bug-triage]
visual: {"type": "stat", "value": "21 of 29", "label": "suspected bugs from documentation work, confirmed by the tech lead"}
art: docs
impact: 7
summary: "Nothing makes you read code as slowly as writing its documentation. I used that to look for bugs, and put a filter in front, so that only bugs a real user can meet reach another person."
---

## Context

I was writing documentation for a large platform from its source code, with AI agents doing much of the reading. Two colleagues had just started a shared list for suspected bugs.

## Problem

When you read code like this, you see strange things that nobody asked about. Most of the time they stay in your head. The opposite is just as bad. If an AI sends every suspicion to the team, people stop reading after the third wrong one.

## What I did

Before anything goes on the list it has to pass five questions:

1. Can a real user reach it? If yes, there must be a recording of it.
2. Did our error tracker see it in the last 90 days?
3. Is there a ticket already? Search the descriptions, not only the titles.
4. Can I write the steps, what I expected, and what happens?
5. Could it be intended? Then it is a question for the product owner and not a bug.

The agents did the reading and the recording. I designed the filter, chose what went on the list, and checked the evidence.

## Result

- 29 suspicions from five rounds of documentation. My tech lead confirmed 21, and they became tickets. The other 8 wait for a decision. None was rejected and none was a duplicate. Confirmed does not mean fixed.
- Recording a bug sometimes showed the next one. One page failed as a whole, which reading the code had not told us.

## What I would do differently

I would do the recordings on the day I find the bug.
