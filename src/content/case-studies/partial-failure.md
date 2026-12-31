---
title: "One bad item must never break the whole batch"
period: 2026-10
tags: [Reliability, error-handling, architecture, node]
visual: {"type": "flow", "title": "How a batch is handled now", "steps": ["A batch of items arrives", "Each item is handled on its own", "Good items are saved", "The bad item is reported clearly"]}
art: batch
impact: 6
summary: "I kept finding the same bug in different places: one bad record broke everything around it. I fixed three of them and reported the fourth."
---

## The pattern

When code handles a list (uploaded rows, incoming leads, records on a page), it is easy to let one exception end the whole operation. The user then loses all the good items because of one bad one, and often gets an error that does not say which item was bad.

## Where I found it and what I did

- **File uploads.** One unreadable row in an uploaded contract file failed the whole upload. Now the good rows are saved and the bad row is reported clearly. I agreed the rules with the business analyst and product owner first: all failed, some failed, all succeeded, each with its own message and email.
- **Incoming leads.** One lead that failed checks could fail the batch it arrived in. Now each lead is saved or rejected on its own, and support is told about every rejection.
- **Sign-in.** One rejected credential could fail an entire request. Now it fails only the part that needed it.
- **A list page.** My AI testing agent found that one record with missing linked data made a whole page of 100 results fail to load. The bug only shows after more than 600 records. I reported it with the exact cause.

## Result

- Users keep the work that succeeded, and they see exactly what failed.
- Support gets a precise message instead of a generic error.

## What I would do differently

I would add "what happens if one item is bad?" to our code review checklist. It is cheaper to ask in review than to find in production.
