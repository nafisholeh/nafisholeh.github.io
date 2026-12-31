---
title: "Letting the whole team create test data without sharing passwords"
period: 2026-10
tags: [Developer tools, mcp, security, developer-experience, testing]
visual: {"type": "flow", "title": "Test data without sharing the key", "steps": ["Ask in plain language", "The tool uses its own locked key", "Test form and lead are created", "Testing carries on"]}
art: key-form
impact: 6
summary: "I built a small tool so anyone on the team can set up test data by asking in plain language. The secret access key stays locked inside the tool and is never shown to anyone."
---

## Problem

One ticket needed ten lead forms with different field names and tracking settings. Building each by hand took minutes and was easy to get wrong. It also meant only I could prepare test data, so testers waited for me.

## Constraints

- I did not want to paste a platform token into an AI chat.
- Testers are not developers.

## What I did

- The server holds the token and rotates it itself. The AI only calls named actions, such as "create a form" or "send a test lead".
- The server gives advice, not a hard gate. A tester may build a "bad" form on purpose to test an edge case, so the server warns instead of refusing.
- It chains into my AI testing agent: create a form, send a lead, then the agent continues from the real record.

## Result

- Analysts and support staff test the feature on staging without waiting for me.
- One setup works for everyone, and token rotation needs no manual work.

An AI coding agent wrote most of the code. The rules it has to follow are mine.
