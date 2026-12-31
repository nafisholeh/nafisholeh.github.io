---
title: "One search over many branches, through an API that cannot say \"or\""
period: 2026-03
tags: [Integrations, graphql, performance, investigation]
visual: {"type": "bars", "title": "Waiting time until the list of branches appears", "unit": "", "items": [{"label": "First version", "value": 20, "display": "about 20 s"}, {"label": "Count only", "value": 2, "display": "1 to 3 s"}]}
art: map
impact: 6
summary: "People had to search for a customer branch by branch, because a partner's API answers for one branch at a time. I tested what the API really does. My first version needed about 20 seconds to show the list of branches, the final one 1 to 3."
---

## Context

Staff of a group with several branches had to pick a branch, search for a customer, then switch the branch and search again. The search runs on a partner's API that we cannot change.

## What I tested first

I gave myself one day, wrote down the exact filter and the exact result, and changed one thing at a time.

- "A or B" without brackets. The filter did not do what I asked.
- "(A or B)" with brackets. No error, 18 results, and it looked right. Then I swapped A and B and got one result. The API reads only the first branch.
- "in [A, B]". Syntax error.

The second one is the dangerous one, because it gives a normal answer. Only swapping the order shows that something is missing.

## What I did

- **One call per branch, and only when somebody picks that branch.** The requirement asked for the number of matches next to each branch, so people know where to look.
- **A separate, very small call only for the numbers.** I wanted to reuse the full search for this. The list then took about 20 seconds to appear. Asking for one field brought it to 1 to 3 seconds.
- **The same clean-up for the number and for the list.** The menu said 55 and the list said 53, because only the list removed bad rows.
- **Old answers are ignored.** A slow answer for the last branch could arrive late and overwrite the new list.
- A branch that fails shows its own error and a refresh link. The others keep working.

## Result

- One search window for all branches of a group, live since March 2026.
- The waiting times are my own observation while testing, not a benchmark.

## What I would do differently

I would test the number and the list against each other on the first day. Two ways to count the same thing will differ sooner or later.
