---
title: "66 failing test files, and not one broken test"
period: 2026-09
tags: [Hard bugs, testing, mongodb, vitest, performance]
visual: {"type": "bars", "title": "Preparing the database for one test file", "unit": "", "items": [{"label": "Before", "value": 2891, "display": "2.9 s"}, {"label": "After", "value": 5, "display": "0.005 s"}]}
art: server-spike
impact: 6
summary: "66 test files failed on my machine, and none of them was wrong. The database had run out of memory halfway, and every file after that talked to a dead server."
---

## Context

A large TypeScript platform with about 80 test files that use a real database. I was working on something else and could not get one complete run on my laptop.

## Problem

The failures had nothing in common. That was the clue. When dozens of unrelated tests fail together, I look at the machine before the code.

## What I found

- **The same work, again and again.** Every test file built its database from zero. 654 migrations ran each time to produce the same 24 collections, in 2.5 to 2.9 seconds.
- **Memory that never comes back.** I built twelve test databases and watched the server grow from 375 to 451 MB. Then I deleted all twelve. It stayed at 454 MB. So the cost adds up until the server is killed.
- **A trap in the obvious fix.** I wanted one database per test worker. The test runner has a variable called worker id, and it goes up with every file, not with every worker. A different variable holds the stable number. I tested it with four tiny files, because I did not trust the name.

## What I did

- One database for each worker. The first file runs the migrations and saves the result. Every later file restores documents and indexes from that copy.
- Collections are emptied and not deleted, because deleting gives no memory back.

## Result

- Three complete runs in a row on my laptop, just under 4 minutes each, 952 tests passed and none failed. Memory stays flat.
- For the shared build server I expected only a small gain, about 200 seconds of a 25-minute job. That counts one rebuild for each file. Many files did it before every test, so it should be more, but I have not measured it there.
- The change is still waiting for review.

## What I would do differently

I would ask for the review earlier and in smaller pieces.
