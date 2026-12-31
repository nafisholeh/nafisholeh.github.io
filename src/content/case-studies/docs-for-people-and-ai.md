---
title: "Documentation that new hires and AI assistants can both trust"
period: 2026-10
tags: [Developer tools, documentation, ai-assisted-development, knowledge-sharing]
visual: {"type": "flow", "title": "How each page is written", "steps": ["Read the code", "Write the page and list its source files", "Check every claim against the code", "People and AI assistants rely on it"]}
art: docs
impact: 4
summary: "I wrote the domain documentation for two products, checked every claim against the code, and turned the tasks I repeat into reusable instructions for AI assistants."
---

## Problem

Knowledge about how the products behave lived in people's heads and in old chat threads. New team members asked the same questions. AI coding assistants guessed, and their guesses sounded confident.

## What I did

- **Domain pages written from the source.** For each area (organisations, leads, users and groups, integrations, configuration) I wrote a page that lists the exact files it was written from. Every claim can be checked against the code, and the code wins when they disagree.
- **Checked against the code.** AI wrote the drafts, and a second AI agent checked each statement against the code. I went through what it found.
- **Reusable instructions for AI assistants.** I packaged the workflows I repeat (planning a ticket, writing a technical document, verifying a change, preparing a demo) as instruction sets my AI assistant follows the same way every time. I shared one of them, for managing stacked pull requests, with the team.
- **Guard rails from real feedback.** Comments that kept coming back in code review became lint rules I run on my own changes, so I do not get the same comment twice.

## Result

- Two products now have domain documentation that people and AI assistants can check against the code.
- Comments that kept coming back in review are now lint rules that run on my own changes.

## What I would do differently

I would add a check that warns when a documented file changes, so a page cannot drift silently.
