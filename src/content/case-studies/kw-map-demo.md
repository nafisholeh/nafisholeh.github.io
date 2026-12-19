---
title: "Saving a launch demo: a map with 100,000 shapes that froze"
period: 2020-06
org: Keller Williams
tags: [Speed, react, redux, maps]
visual: {"type": "stat", "value": "100,000", "label": "shapes on one map, made smooth in time for a live demo"}
art: map
impact: 7
summary: "Days before a company-wide agent event, the new market-centre map froze under 100,000 shapes and a 100,000-row catalogue. I found the redraws that caused it, made the map fluid, and the demo went ahead."
---

## Context

The app showed neighbourhoods, market centres, listings and agents on a map, linked to a filterable catalogue. It was due to be demoed live to the company's agents at the yearly event.

## Problem

With real data the map and catalogue froze. The VP of Engineering was watching the issue, and the demo date could not move.

## What I did

- Traced the freezes to a tangled web of data selectors. Each small change redrew far more of the screen than it needed to.
- Cut the needless redraws, changed the format of the map icons so they rendered faster, and tuned the list so it only drew the rows on screen.
- Recorded before and after videos, so the improvement was visible to people who do not read code.

## Result

- The demo went ahead on time.
- Other map teams in the company asked for the approach and reused it.

## What I would do differently

I would test with production-sized data from the first week. The problem only appeared at real scale, which left almost no time to fix it.
