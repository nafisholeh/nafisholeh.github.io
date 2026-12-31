---
title: "One fix in the ticket did nothing, so I looked for the slow part myself"
period: 2026-10
tags: [Speed, mongodb, indexes, performance, testing]
visual: {"type": "bars", "title": "50 lookups on the slow path, on a test copy 40 times the size", "unit": "", "items": [{"label": "Before", "value": 65437, "display": "65 seconds"}, {"label": "After", "value": 33, "display": "0.03 seconds"}]}
art: speed
impact: 9
summary: "A ticket named three slow pages and the fix for each. On a test copy with 40 times the data, one of the fixes did nothing. The real cost was somewhere else, and 65 seconds became 33 milliseconds."
---

## Context

A large automotive retail platform. A ticket, written from reading the code, said that some history and list pages would be slow. It asked for three database indexes and one query with its steps in a different order.

## Problem

The test data was too small to show any difference, and nobody on the ticket could measure production.

## Options I weighed

- **Apply the fixes and trust the reasoning.** Quick, and nobody would have asked.
- **Make the data big enough to see the truth (chosen).**

## What I did

- Built a synthetic copy with 40 times the records, 3.4 million log entries, with the same structure and the same indexes. Then I compared the same database with and without each change.
- **The indexes worked.** One history page read 3.4 million entries before and 146 after. 1.4 seconds became 10 milliseconds.
- **The reordered query changed nothing.** The database had already moved that filter to the front by itself.
- So I looked for what was really slow. Some records had no parent. For each of them, the lookup searched about 291,000 index keys and found nothing. Fifty of those took 65 seconds. A small guard that skips them brought it down to 33 milliseconds.

## The part I got wrong

My report said "7 of 7 checks identical". A few minutes after I opened the pull request, an AI reviewer warned that a date on another page could change. One piece of code took "the first" entry without asking for an order, and the new index returns the newest one first.

I measured the warning. For records with more than one entry, the date was wrong in 90 of 90 cases. All my checks had used records with a single entry.

I made the code ask for the earliest entry, added a test that fails on the old version, and rewrote the report with the mistake in its first lines.

## Result

- 65 seconds to 33 milliseconds on the slowest path, 1.4 seconds to 10 milliseconds on the history page, 2.1 to 0.2 seconds on one busy list.
- These are numbers from a synthetic copy, one run per side. I had no access to measure production.

## What I would do differently

I would choose test records by what could go wrong. Mine were the ones that were easy to find.
