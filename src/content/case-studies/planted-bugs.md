---
title: "Eight bugs were hidden from my AI agents. They found six"
period: 2026-12
tags: [AI testing, ai-agents, testing, simulation, judgement]
visual: {"type": "stat", "value": "6 of 8", "label": "planted bugs found, with the guesses written down before the answers were opened"}
art: ai-tester
impact: 7
summary: "I had AI agents run a made-up business in a private copy of our app, to find bugs nobody was looking for. To learn what they miss, eight bugs were planted in a second copy."
---

## Context

I work on a large automotive retail platform. Each of our tests checks one thing on fresh data. Real users live with the app for months. People leave, deadlines pass, and records get old.

## Problem

Some bugs only show after weeks of normal use. A search through our tests did not find one that runs several roles, the night jobs and ageing data together over a long time.

## Constraints

- Never on a shared or live system. It runs in a private copy, and every call to the outside is answered locally or refused.
- The agents work through the screen, like people do.
- A finding is not a bug until it can be shown again.

## Options I weighed

- **One agent that knows everything, or one for each job.** I wanted one for each job. A real salesperson knows only their own work, and that is part of what I want to test.
- **A fast clock, or a clock that jumps.** A fast clock does not work: a job that runs every ten seconds would start about three million times in a year. So the clock runs normally while the agents work, and then jumps to the next morning.
- **A year in one hour, or slower.** One hour was my first guess. The measured pace is a little more than an hour for a month.

## What I did

- **Gave them a goal.** Two salespeople, a manager and an administrator run a small dealer. The manager wants profit.
- **Kept a second set of books.** The simulator writes down what the staff really did and compares it with what the app says, every day.
- **Saved every morning.** Any finding can be played again from the day it first appeared.
- **Tested the testers.** A separate agent planted eight bugs in a second copy of the app and told nobody what they were. That copy lived through the same 30 days. The guesses were written down and locked before the list of planted bugs was opened.

An AI coding agent wrote almost all of the code. I set the goal, the roles and the limits.

## Result

- Six of the eight planted bugs were found. Two more guesses were wrong, and both were mistakes of the simulator.
- The two misses had the same cause. One was a calendar file with the wrong month, the other a change history written backwards. The simulator had checked that the file and the history entry exist. It had never read them.
- There are checks for both now, and both raised the alarm in a second, shorter run. The calendar check met only missing files there, none with a wrong date, so that case is still open. The score stays six, because the checks were written with the answers on the table.
- In the normal copy, 30 simulated days gave 11 problems. Seven could be shown again from a saved day. Four are questions for the product owner.

## What it does not prove

It was one small dealer, for one month. All eight planted bugs were in the server, none in the screens. Most of the tasks, 200 of 215, were done by scripts the agents had learned before, and the AI did the rest by itself. The change is still in review.

After this I let the same dealer run for a full simulated year. It added two problems to the eleven. Then came a harder round: nine made-up companies, each with its own settings, and nine new planted bugs. My existing checks caught only three of them. New checks then caught all nine, but by then the answers were known.

## What I would do differently

I would plant some bugs in the screens too, and I would do it before the first real run, not after it.
