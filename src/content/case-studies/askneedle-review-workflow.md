---
title: "Making code review cheap for a fast-moving startup"
period: 2024-09
org: AskNeedle
tags: [Process, ci, code-review, initiative]
visual: {"type": "flow", "title": "Checks moved into the pipeline", "steps": ["Pull request", "Screen recording", "Coverage must not drop", "Preview environment", "Merge"]}
art: pipeline
impact: 3
summary: "At an AI e-commerce startup that shipped fast, in my first weeks I wrote a workflow proposal that put the checks into the pipeline instead of into reviewers' heads."
---

## Problem

The team shipped fast and reviewed by hand. Reviewers had to re-check the same things on every pull request, and nothing stopped a hotfix from being forgotten before it was merged back into the main branch.

## What I proposed

- **A screen recording on every pull request**, even small fixes, so a reviewer sees the change working before reading the code.
- **Coverage as a gate.** Merging is blocked if test coverage goes down.
- **A preview environment per pull request**, so product people can try a change without a developer's laptop.
- **Feature flags and release branches**, so unfinished work can be merged without being switched on.
- **Branch protection, a pull request template and two approvals** for risky changes.
- **An automatic alert** when a hotfix has not been merged back.

## Result

The proposal gave the team a shared list of what "ready to merge" means, written down for the first time.

## What I would do differently

I would pilot two of the changes on one repository and measure review time before and after, instead of proposing all of them at once.
