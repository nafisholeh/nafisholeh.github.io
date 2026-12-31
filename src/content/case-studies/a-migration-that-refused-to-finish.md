---
title: "The data migration that refused to finish when the numbers did not add up"
period: 2025-02
tags: [Data safety, mongodb, data-migration, testing]
visual: {"type": "flow", "title": "A migration that checks itself", "steps": ["Write down the expected count", "Change the records", "Count again", "Different? Stop with an error"]}
art: database
impact: 7
summary: "We split one kind of record into two, with no way back. My migrations counted what they expected, ran, counted again, and stopped when the numbers were different. That caught two real problems and gave one false alarm."
---

## Context

On a large automotive retail platform, a person's interest and their formal request were one record. The business needed two. Every existing request had to get a new parent, together with its status, its permissions and its history. Several people wrote migrations for the same change, over about six weeks.

## Problem

There was no automatic way back, and old data does not always follow the rules of today.

## What I did

- **Agreed on the result first.** Three old fields became one new status. I listed every combination with the status I expected, and a senior colleague confirmed the table before I wrote code.
- **Made the check part of the migration.** The two most important ones predict every count, make the change, count again, and throw an error when something is different.
- **Checked the AI's advice against the data.** For records that contradicted themselves, an AI suggested keeping the old status. I opened real examples in the old database and did the opposite.

## What the check caught

1. On the first run over about 1,400 records, 23 landed in the wrong status. They contradicted themselves, so the order of two overlapping updates decided the result.
2. On the day of the merge it stopped a deployment. That time the data was fine and my expectation was too strict. The correction was merged a few minutes later.
3. In the permission migration, 12 roles had missing rights. That was my own bug. I had kept one update per role, and a role can need several.

## What it did not catch

After the release, some older history was missing on the new records, and a teammate wrote a follow-up migration. My checks only knew the kinds of history that I had thought of.

## What I would do differently

I would let somebody else write the list of what must still be true at the end.
