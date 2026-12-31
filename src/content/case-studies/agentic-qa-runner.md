---
title: "I built an AI that tests our app the way a person does"
period: 2026-09
tags: [Agentic QA harness, ai-agents, mcp, playwright, testing, developer-experience]
visual: {"type": "flow", "title": "How a ticket gets verified", "steps": ["Ticket is ready", "AI uses the app like a person", "Screenshots, video and record links", "Report a reviewer can trust"]}
art: ai-tester
impact: 10
summary: "Another developer ran it on their own change. 25 of 26 checks passed, and the one that failed was a real bug. By my estimate the agent cut our testing time by about 80%."
---

I built an AI agent that clicks through our app like a real user. Early on it told me that a fix worked, and it had looked at the wrong record. Since then the rule is proof on real data, checked by a person. Every run comes back with screenshots, a video and a link to the exact record.

## Why I built it

I work on a large sales platform for cars that many companies share. What you see on a screen depends on your role, your company and its settings. So developers and product people checked every ticket by hand on a test system, and clicked through the same long flows again for every ticket and every re-test. Some bugs only show with a rare mix of settings and data, and a normal check does not meet them.

## What I chose

I compared four ways to let an AI drive a browser: how much it can do alone, what it costs, how it finds things on a page, and how it fails. I took an MCP server that drives Playwright. It runs inside the AI app that people already use, so there was nothing new to pay for and no extra key. People who are not developers can use it too, because they ask for a test in plain words.

## How it works

- The tests are user journeys that the whole team shares. Each run makes them a little better for the next person.
- The agent signs in with test users that have only the rights they need. An admin step needs a yes from a person, who sees the steps first. Deleting core data is blocked, and secrets never appear in the chat.
- Screenshots and videos are deleted after 48 hours. What the agent learned about the app stays.
- The cases of one ticket can run in several browsers at once. The app allows one session per account, so every browser has its own test account.

How it finds its way around the app is [a story of its own](/work/agent-navigation/).

## What went wrong

My first try with two browsers was only 5% faster. A control run showed why: the second test account was not set up like the first.

So I measured it again and changed only the number of browsers: 4 suites, 12 parallel runs. Every case gave the same result as with one browser. Three browsers make the long suites 2.6 to 2.8 times faster. Short ones gain less, because each browser has to sign in once. Some cases failed on both sides, because the test accounts had limited rights, so this number compares equal work. It is no promise about total time.

I also finished a gate that had to pass before every merge, and some health checks. I removed both again to keep the tool simple.

## What it brought

- A check that took a person a long session now runs on request. My estimate is about 80% less testing time. It comes from my own work with it. I have not measured it.
- An argument about "is this a bug?" ended as a table with ten rows, and the product owner signed it off.
- It found a bug that needs more than 600 records to show. One broken record made a whole page of results fail.

## Who did what

An AI coding agent wrote almost all of the code. I set the goals and the limits, corrected wrong turns, and decided what ships. Two teammates have added to it since.

## What is still missing

A person has to start it, and a busy team does not use a tool that needs one more step. I would let it start by itself when a ticket moves to review.
