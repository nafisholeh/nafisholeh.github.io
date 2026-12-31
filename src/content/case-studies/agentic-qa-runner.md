---
title: "I built an AI that tests our app the way a person does"
period: 2026-09
tags: [Agentic QA harness, ai-agents, mcp, playwright, testing, developer-experience]
visual: {"type": "flow", "title": "How a ticket gets verified", "steps": ["Ticket is ready", "AI uses the app like a person", "Screenshots, video and record links", "Report a reviewer can trust"]}
art: ai-tester
impact: 10
summary: "It clicks through the app like a real user, checks that each change works, and saves screenshots and video as proof. It found bugs people were unlikely to find."
---

## Context

I work on a large, multi-tenant automotive retail platform. Every screen depends on configuration, permissions and tenant settings. Developers and product people check each ticket by hand on a test system.

## Problem

Manual verification did not scale. The same long flows were clicked through again for every ticket and every re-test. Some bugs only show with a rare mix of settings and data, so a normal check does not meet them.

## Constraints

- No new paid tools or extra API keys.
- Staging is shared, so the agent must not damage shared data.
- Non-developers must be able to use it in plain language.
- Secrets must never appear in an AI chat.

## Options I weighed

I compared four browser-automation approaches on autonomy, cost, how they find elements (accessibility tree or vision) and how they fail. I chose an MCP server that drives Playwright, because it runs inside the AI client people already use and needs no extra keys.

## What I did

- **Journeys, not tickets.** I wrote tests as reusable user journeys rather than one script per ticket. Each run makes the shared journeys sharper for the next person.
- **Proof over claims.** Every run returns screenshots, video and exact record links. Early on the agent "proved" a fix on the wrong record. After that, the rule was proof on real data, checked by a human.
- **Guard rails.** The agent uses least-privilege test users. Admin actions need an explicit yes with the steps listed, and destructive actions on core data are blocked. Evidence is deleted after 48 hours, while journey knowledge is kept.
- **Parallel runs.** A ticket's test cases can now run in several browsers at once. The app allows one live session per account, so each browser signs in as its own pooled test account, and a lease stops two runs from ever sharing one. Test suites opt in one by one, after a check that their cases do not depend on each other.
- **Delete to simplify.** I removed a finished merge gate and health checks again. I kept two principles: the agent stays able to navigate the app however the screens change, and the user directs it.

## Who did what

An AI coding agent wrote almost all of the code. I set the goals and the limits, corrected wrong turns, and decided what ships. Two teammates have added to it since.

## Result

- Verification that took a person a long session now runs on request and comes back with evidence. I have not measured how much time it saves per ticket.
- Running a suite in three browsers at once makes the long suites 2.6 to 2.8 times faster. Two browsers gave about 1.9 times. Short suites gain less, because each browser has to sign in once.
- My first try with two browsers was only 5% faster. A control run showed why: the second test account was not set up like the first.
- I measured before I claimed it. I changed only the number of browsers and repeated the runs: 4 suites, 12 parallel runs, and every case gave the same result as with one browser. The test accounts had limited rights, so some cases failed the same way on both sides. The numbers compare equal work. They are not a promise about total time.
- It found a bug that needed more than 600 records to show: one unresolvable record made a whole page of results fail.
- Another developer used it on their own change. 25 of 26 cases passed, and the one that failed was a real bug.
- It turned an "is this a bug?" argument into a 10-row truth table that the product owner signed off.

## What I would do differently

I would trigger the agent automatically when a ticket moves to review, instead of asking people to start it. A good tool still needs a zero-effort entry point before a busy team will use it.
