---
title: "A bug that only appeared in the production build"
period: 2024-09
org: Freelance
tags: [Debugging, react, vite, monorepo]
visual: {"type": "flow", "title": "Hypotheses, tested in order", "steps": ["Two copies of React installed?", "Router versions?", "Library build mode?", "Module resolution?", "Two Reacts in the build: dedupe fixed it"]}
art: debug
impact: 3
summary: "In a client's monorepo, a shared React package worked in development but broke in production. I ruled out the usual causes one at a time and found that the build bundled React twice."
---

## Problem

A component from a shared package lost its React context, but only in the production build. In development everything worked, so normal debugging showed nothing.

## What I did

I wrote down each hypothesis and tested it in order, crossing it off before moving on:

1. Two copies of React installed: checked, and not the cause on its own.
2. Mismatched router versions between the app and the package: ruled out.
3. How the package was built in library mode: ruled out.
4. How Node resolved the modules: ruled out.
5. The final build still contained two React instances. Forcing the bundler to dedupe React fixed it.

## Result

- Production matched development again, with a one-line config change.
- The written list of hypotheses meant the next "works locally, breaks in production" bug started from step 5, not step 1.

## What I would do differently

I would add a build check that fails if more than one copy of React ends up in the bundle.
