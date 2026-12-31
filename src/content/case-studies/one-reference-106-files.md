---
title: "One reference changed in 106 files, and the five places the compiler could not see"
period: 2026-09
tags: [Refactoring, typescript, mongodb, testing]
visual: {"type": "flow", "title": "The order of the work", "steps": ["Honest test data", "34 tests of today's behaviour", "Change the reference", "Search for what the compiler missed"]}
art: blocks
impact: 7
summary: "Our records pointed to an old version of another record. It never failed, it only showed old data. Fixing it touched 106 files, and the type checker missed five places. In three of them somebody had silenced it with a cast."
---

## Context

On this platform every edit creates a new version of a record. Other records stored the id of one version. After the next edit that id still worked, and gave you yesterday's data.

## Problem

Nothing throws an error, so it looked like several small bugs over two years: a wrong date here, a wrong sort order there. While I was looking at another bug I listed every place that creates a new version. There were seven, and only one of them moved the linked records along.

## Options I weighed

- **Two releases, with both references side by side for some weeks.** This is the textbook way, and I proposed it first, with three good reasons. Then I asked my tech lead what the business reason was for storing the version at all. There was none any more. I dropped my own proposal 17 minutes after I had posted it.
- **One cut (chosen).** Make the new reference required in the type, and let the compiler list every place that has to change. The risk did not go away, so I asked for a separate test environment first.

## What I did

- **Fixed the test data first.** No test had ever created two versions of a record, and three test records shared one id. The old tests could not have seen this bug.
- **Wrote 34 tests of the behaviour we had,** with the known defect named in the title. After the change exactly 11 expectations changed, each with a reason. 23 passed on both sides.
- **Split it into six small pull requests,** so that people could review the one that mattered.
- **Searched for what the compiler could not see.** I found five places. Three were hidden by a type cast, two of them in builders for test data. One sat behind a loose type of the database library. And one update was right only because of the step before it, which I was about to remove.

## The fix that was almost worse

The new reference matches all versions of a record. My first join would have shown one row per version: duplicates, and a wrong total. Now it takes only the latest one, and three tests fail if somebody changes that back.

## Result

- Merged in September 2026. Two small follow-ups on the next days fixed what I had still missed.
- One count on a dashboard went up by about 14%. Those records had been there all the time, but they pointed at an old version.
- The audit trail keeps the old reference on purpose. There, the exact version is the fact.

## What I would do differently

I would search for type casts before I trust the compiler.
