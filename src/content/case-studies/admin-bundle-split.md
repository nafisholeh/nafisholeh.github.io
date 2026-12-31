---
title: "Our admin app sent about 80 sections to users who may see four"
period: 2025-12
tags: [Speed, performance, react, code-splitting, web-vitals]
visual: {"type": "bars", "title": "Admin app download size (before = 100)", "unit": "", "items": [{"label": "Before", "value": 100}, {"label": "After", "value": 48}]}
art: speed
impact: 9
summary: "The admin app no longer sends every screen to every user. The download is about half the size. For the heaviest role the main page appears about 60% sooner, for the others it stayed about the same."
---

## Context

The admin area of a large B2B platform has around 80 permission-gated sections. A sales consultant may see four of them, and a super admin sees all of them.

## Problem

Every user downloaded every section. For the heaviest role the largest content took more than 13 seconds to appear, and the main thread was blocked for about 7 seconds.

## Constraints

- No change to what each role can see or do.
- No slower navigation for users with many permissions.

## Options I weighed

- Lazy-load every route. This is simple, but users with many routes would wait on each click.
- Preload everything. This is what we had, and it was the problem.
- **Group routes by permission and preload only the most-used groups (chosen).** A threshold sets when preloading stops.

The trade-off decided the threshold. If it is too low, mid-tier users get slightly slower navigation, which is a minor cost. If it is too high, every user wastes bandwidth and memory, which is a major cost. The risk is asymmetric, so I chose the conservative side.

## What I did

- Grouped about 50 routes into 18 permission groups and lazy-loaded each group.
- Found one group that was still several megabytes and split it again, down to tens of kilobytes.
- Rebuilt my first structure after the review, which also found pages that I had lost on the way.
- Measured four real roles, from 4 to 83 permissions, before and after three config variants, then picked the best variant.

## Result

- Bundle about 52% smaller for every role.
- Heaviest role: largest content shown about 60% sooner, layout shift down about 65%, blocking time down about 98%. The Lighthouse score roughly doubled.
- Small regressions that I reported openly: first paint and speed index got slightly slower.

## What I would do differently

I would add a bundle-size budget to CI in the same change, so the gain cannot slowly erode.
