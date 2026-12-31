---
title: "Making sure no sales lead is rejected in silence"
period: 2026-10
tags: [Integrations, integration, webhooks, product, communication]
visual: {"type": "flow", "title": "What happens to every incoming lead now", "steps": ["Lead arrives", "Checked against its form rules", "Saved, or", "Rejected with a record and a support alert"]}
art: leads-alert
impact: 8
summary: "Some enquiries could be rejected with no trace. I raised it even though it added to my own workload, and fixed it with a flow diagram the business signed off."
---

## Context

Leads from social-ad lead forms arrive through a webhook and are matched to the right form, dealer and consent rules. I built this integration and owned it.

## Problem

While I worked on a ticket, I found code paths where a lead could be rejected and nobody would be told: no record, no alert.

## Options I weighed

- Fix only the path my ticket touched. This is fast, and it leaves the rest broken.
- Fix everything quietly. This is risky, because some "rejections" might be wanted business rules.
- **Show the gap and agree the rules first (chosen).**

## What I did

- Drew every path a lead can take, including the edge cases, and brought it to the business analyst and product owner with a proposal for each path.
- After they approved, used the diagram as the specification. The AI coding agent implemented it, and my AI testing agent verified each path on staging.
- Made each lead save on its own, so one bad lead no longer fails the batch, and alerted support whenever a lead is rejected.

## Result

- Every rejected lead now leaves a trail and an alert.
- Delivered within the original sprint estimate, because implementation and staging verification were largely automated.

## What I would do differently

I would draw the diagram at the start of any integration. It is the cheapest place to find a silent failure.
