---
title: "How an AI agent finds its way around a complex app, and needs to be taught only once"
period: 2026-09
tags: [Agentic QA harness, ai-agents, mcp, playwright, testing, knowledge-management]
visual: {"type": "flow", "title": "The learning loop", "steps": ["Replay the known path", "A step breaks", "Probe the page", "Ask if no source answers", "Fix the shared path", "Everyone starts from it"]}
art: map
impact: 8
summary: "The AI does not steer the app click by click. It builds the road once, as shared code, and repairs it when a screen moves."
---

## Context

I built an AI agent that tests changes on a large, multi-tenant automotive retail platform. It drives the real app in a browser and returns screenshots, video and record links.

## Problem

An agent that works out every click from scratch is slow, expensive and different on every run. It also forgets what you told it yesterday.

## Constraints

- The interface uses custom web components that hide much of their state.
- Screens change often, and differ by tenant, role and configuration.
- The test environment is shared.
- Non-developers must be able to use it in plain language.

## The one key: every lesson becomes shared code

A known flow is ordinary browser-automation code, one file per user journey. The model reads it and runs it. It only has to think when something is new or broken. Whatever it learns then goes back into the same file, and is shared at once. The next person, on another machine, starts from there.

## Why it got reliable fast: learn the controls, not the screens

The app is built from two component libraries, so most screens are the same few controls in a new order. The agent did not need a lesson for each screen. It needed to know how each kind of control behaves: pick from a dropdown, tick a checkbox, choose a date, open a panel. Each lesson became one shared helper that every screen with that control can use. The standing rule from the first version was to write a lesson down the moment it was learnt, so the next pass would cost less time and fewer tokens.

## The principles behind it

1. **Keep the agent able to find its way.** The goal is not a green test run. It is that the next session can still get through the app after the screens change.
2. **A person directs, the agent does not guess.** A person's direction beats the agent's assumption. When no source answers, it asks one specific question.
3. **Run first, never explore first.** Replay the known journey. Look at the live page only when a step fails, and only at that step.
4. **Teach once.** Each lesson is written where the next session must read it, with its date and source: a person, the documentation, the source code or a failed run.
5. **Never cheat to pass.** No forced clicks, no skipped tests, no weaker checks. If behaviour really changed, ask whether that was intended.

## How it works underneath

- **A map.** 35 journey files, about 6,800 lines. Each holds the steps, the business rules, the traps and a short log of screen changes. An index points to the right one.
- **Eyes that suit the app.** The accessibility tree shows only part of what is on the page. So the agent reads component properties with small scripts, and picks controls by label, role or test id, never by screen position. A targeted read costs about a tenth of a full page snapshot.
- **A probe.** When a step breaks, the agent replays the steps it knows and records what each screen offers: a picture, the controls, their properties and any notices. It chooses from facts, not from memory.
- **Fast, plain failures.** Read-only checks run first and say what is missing, so a data problem is not mistaken for a broken step.
- **Proof on the record.** A submission counts only when the saved record shows the entered data. A thank-you page is not proof. Early on, the agent "proved" a fix on the wrong record.
- **Limits in code, not only in the prompt.** Destructive calls are blocked by the code around the AI.

## What it cannot do

It is not fully autonomous. Of 16 recorded lessons that name their source, 10 came from a person, 3 from the source code, 2 from failed runs and 1 from documentation. Business rules live in people's heads. What changed is that each one is asked for once.

A redesign still breaks steps. The loop makes the repair cheap. It does not prevent the break.

## What I would do differently

I removed the automatic gate for shared lessons to keep things simple. I would bring back a small one that runs the affected journeys before a change is shared. The rulebook has also grown to about 800 lines, and I would trim it against a test of the agent's behaviour, not by feel.
