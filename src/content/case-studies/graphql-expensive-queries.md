---
title: "Stopping overload attacks without blocking real users"
period: 2025-11
tags: [Security, security, graphql, node, api]
visual: {"type": "flow", "title": "Checks every request passes", "steps": ["Size check, before any parsing", "Depth and complexity check", "Time limit while running", "Real screens pass, abuse is blocked"]}
art: shield
impact: 7
summary: "Before setting any limit, I measured what our real screens ask the server for. The protection blocked abusive requests and let every real screen through."
---

## Context

A production GraphQL API serves complex, form-heavy user journeys. Some legitimate operations are very large.

## Problem

Any GraphQL API can be asked for far more than a real screen needs. Copied "best practice" limits would have blocked our own heaviest journeys.

## Options I weighed

I sorted the risk into four shapes:

- Too many fields at one level.
- Deep plus wide nesting.
- Very long query strings.
- Slow resolvers.

Each shape needs a different control. One global number would be either useless or harmful.

## What I did

- **Measured first.** I wrote scripts to compute complexity, node count and length for every real operation in the codebase. My first version was about a tenth off compared with the browser, so I rewrote it until it matched the runtime exactly.
- **Checked length before parsing.** A complexity check runs on the parsed query, so by then the memory is already spent. A cheap length check comes first.
- **Used tiered limits.** I set limits above the heaviest real operation, for each kind of check, and added a resolver timeout.

## Result

- Abusive query shapes are rejected early and cheaply.
- No real journey was blocked, because every limit was set from measured data and not guessed.
- About two months later a standard library replaced my own checker.

## What I would do differently

I would generate the measurements in CI. Then a new heavy operation shows up in review, not in production.
