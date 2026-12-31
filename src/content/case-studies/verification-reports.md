---
title: "Proof a reviewer can check: how I write verification reports"
period: 2026-10
tags: [Quality, testing, documentation, communication]
visual: {"type": "stat", "value": "40+", "label": "verification reports in two months, each showing before and after on the same data"}
art: report
impact: 5
summary: "My AI testing agent runs the checks and drafts the reports, and I review them: more than 40 in two months. Each one shows the bug and then the fix on the same data, so a reviewer does not have to redo the work."
---

## Context

Before a change ships, someone checks that it does what the ticket asked. On a small team that person is often busy, and "works on my machine" is not proof.

## Problem

Short notes like "tested, works" left reviewers two choices: trust them blindly, or test everything again themselves. Neither scales, and tickets bounced back when someone read the requirement differently.

## What I did

I set myself a standard and kept to it:

- **One row per requirement.** Every acceptance criterion gets a test case. In November I had missed three of seven on one ticket, so now I fill in this table before I open a pull request.
- **Before and after, on the same data.** I run the same steps on the code without the fix, where the bug shows, and then with the fix, where it is gone.
- **Exact environment.** Each report names the build version, so nobody wonders which code was tested.
- **Evidence a person can open.** Screen recordings, screenshots and, for API changes, the network response itself.
- **Written for the next person.** Somebody else should be able to pick up the ticket from the report alone.

## Result

- More than 40 reports in two months, for my own changes and for bugs I reproduced.
- The bug and the fix sit next to each other, so a question about the result has an answer that people can open.

## What I would do differently

I would turn the report into a template from day one. Mine evolved over several weeks, and earlier reports are less consistent than later ones.
