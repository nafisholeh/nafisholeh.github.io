---
title: "The \"Forbidden\" error that had nothing to do with permissions"
period: 2025-09
tags: [Hard bugs, race-condition, mongodb, react]
visual: {"type": "flow", "title": "Announce first, work second", "steps": ["Mark the record as merging", "Buttons wait and say why", "Merge the two records", "Done, buttons are back"]}
art: cloud-lock
impact: 7
summary: "Now and then a click failed with \"Forbidden\". It looked like a permission bug. It was two processes using the same record, and most of the fix was moving one database write from the end to the start."
---

## Context

Sales staff open a customer record, confirm a booking, and link the customer to an existing one in a partner's system. After that a background step merges the two records.

## Problem

Sometimes the next click failed with "Forbidden". It was rare and hard to reproduce, and everybody would look at the roles first.

## What was really happening

Every record has versions, and only the latest one may be changed. The merge retired the old version, but only at its very end. If somebody clicked while the merge was running, the page sent a version that was just being retired. The server was right to refuse it.

## Options I weighed

- **A better error message, or a disabled button.** Easy, and the race is still there.
- **Tell everybody at the start that a merge is running (chosen).** My tech lead first found it odd to have a status only for merging. I explained the small time window, and we kept it.

## What I did

- Moved the write that retires the old version from the end of the merge to the start.
- Added a "merging" state and one shared check for "somebody else is working on this record", and used it for every action on the page.
- Gave the blocked button an explanation, the time of the last update, and a refresh.

## Result

- The click no longer fails in that window. The page tells you to wait a moment.
- More than a year later the design is still the first step of the merge, and teammates have added two more states to the same check.
- It is not a lock. The window is much smaller, not zero. A year later a teammate had to make the same function stricter.

## What I would do differently

I would ask one question earlier for every "Forbidden": which version of the record did the page send? A permission error can simply be old data.
