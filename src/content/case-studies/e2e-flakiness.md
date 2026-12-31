---
title: "Making our automated tests trustworthy again"
period: 2025-12
tags: [Reliability, testing, cypress, ci, reliability]
visual: {"type": "bars", "title": "Failing or flaky tests in a night run", "unit": "", "items": [{"label": "Before", "value": 31}, {"label": "After", "value": 2}]}
art: report
impact: 6
summary: "Our automated tests often failed for no real reason. 31 of them failed in every night run. After my changes two were still flaky."
---

## Problem

The end-to-end suite failed at random, so a red build did not tell us much. Flakes on CI often did not happen locally, because the hardware was different.

## What I did

- Proposed a set of reliability changes to the team and applied them across the suite.
- Traced most of the remaining failures to resource limits on the CI runners.
- Later, while I built an AI agent that tests our app, I saw the deeper pattern: most flakiness came from modals and dropdowns that were still animating. Tests that act at human pace were far more stable than tests that assume every UI is instant.

## Result

- From 31 failing tests in every night run to two flaky ones.
- One test I only made stable with a short wait. I had not found its real cause, so I marked it as a debt.
- A clear lesson for the next test tool: wait for the UI to settle, the way a person does, instead of assuming it is always fast.

## What I would do differently

I would track the flake rate as a number on a dashboard from day one. A trend makes the case for fixing tests much faster than complaints do.
