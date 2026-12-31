---
title: "Two years of review comments, turned into automatic checks"
period: 2026-11
tags: [Quality, linting, code-review, ai-agents, developer-experience]
visual: {"type": "bars", "title": "Evidence behind 45 candidate rules", "unit": "", "items": [{"label": "Strong, 10 or more comments", "value": 8, "display": "8"}, {"label": "Moderate", "value": 7, "display": "7"}, {"label": "Weak", "value": 7, "display": "7"}, {"label": "Nobody ever asked for it", "value": 23, "display": "23"}]}
art: debug
impact: 8
summary: "Reviewers kept writing the same comments, so I turned them into rules a machine can check. I also counted the evidence behind every rule, and half of them had none."
---

## Context

AI writes much of our code now. It repeats the same small mistakes, and people repeat the same review comments. Ready-made rule sets exist, but they were written for somebody else's team.

## What I did

- Collected 9,259 review comments and kept 2,509: comments by people, and comments by bots that the author had accepted.
- Matched them against 45 rules, my own and two open-source sets that I had already installed. Each match was judged against a written criterion, and "when in doubt, no".
- Published the count next to every rule, also when it was zero. If I want to propose these rules to the team, I need proof that people asked for them.
- Let the evidence change a rule. Eight old comments asked for notes about open work, the opposite of "no comments in the code", so such notes are allowed now.
- Made it run after each turn of the AI agent, only on the lines that the agent added. Old code blocks nobody. It lives on my machine, so nobody is forced to use it.

## Result

- 22 of the 45 rules had support in real reviews. All 8 strong ones were rules that I had written from our own comments.
- The most requested rule was very boring: a blank line between the cases of a switch. Three reviewers had asked for it 22 times.
- **The surprise came later.** In four weeks the check stopped my agent about 60 times, and mostly for things that reviewers had rarely or never complained about. What people notice and what an AI gets wrong are two different lists. You need both.

## What it does not show

AI readers did most of the judging, with a second pass by hand. And I did not count how many review comments I got before and after.

## What I would do differently

I would measure first. I only thought of the "before" number when I already had the "after".
