---
title: "Moving live data safely by finding bad records first"
period: 2026-09
tags: [Data safety, mongodb, data-migration, judgement, simplicity]
visual: {"type": "flow", "title": "Moving live data safely", "steps": ["List the bad records first", "The business decides each fix", "Move everything in one pass", "No half-moved state"]}
art: database
impact: 5
summary: "I threw away my own over-complicated plan. One simple script now lists the bad records first, and the business decides how to fix each one."
---

## Problem

Applications pointed to a lead record that could change version. They needed to point to the stable parent record instead. Existing production data had to move without losing any links.

## Options I weighed

- **An earlier design:** a one-off script for half the work, a migration for the rest, and integration tests around both to prove data integrity. It was correct, but it had two moving parts and was hard to reason about.
- **Final design:** one script that fills in the new reference in a single pass, and reports every record it cannot map cleanly.

## What I did

- Ran the script in report mode first, so dirty data showed up before anything changed.
- Took each finding to the product owner and analyst. Bad data is a business decision, not a coding one.
- Added the index the new reference needed, and gave each test fixture its own parent record so tests matched reality.

## Result

- One pass, one place to look, and no half-migrated state in between.
- The business made every data-fix decision, instead of a developer guessing in code.

## What I would do differently

I would start with the dirty-data report. It would have shown me sooner that the integration-test safety net was solving the wrong problem.
