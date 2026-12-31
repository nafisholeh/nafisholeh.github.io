---
title: "I asked for Rust. The slow part was our own test setup"
period: 2026-12
tags: [Speed, performance, testing, ci, mongodb, judgement]
visual: {"type": "bars", "title": "API tests on the build server (before = 100)", "unit": "", "items": [{"label": "Before", "value": 100, "display": "100"}, {"label": "After, first run", "value": 70, "display": "70"}, {"label": "After, second run", "value": 51, "display": "51"}]}
art: speed
impact: 7
summary: "I wanted to speed up our tooling by replacing parts of it with Rust versions. We measured first, and one of the biggest costs was a test helper that rebuilt the database more than a thousand times in every run."
---

## Context

A large TypeScript platform with a slow build pipeline. Many JavaScript tools have a new version in Rust now, and they are often much faster. I asked my AI agent to find out which of ours we could replace.

## Problem

The question already contained an answer. It assumed that the tools are the slow part.

## What the measurement said

- **Most of the tools were native already.** The bundler, the linter and the formatter are not written in JavaScript any more.
- **The API tests were one of the two longest steps.** Before about half of the tests, the setup deleted the database and ran every migration again. In one run of the pipeline that happened about 1,260 times, always with the same result.

## Options I weighed

| Change | What we measured | Decision |
| --- | --- | --- |
| Package manager, Rust version | about 30% faster install | Wait. It is a release candidate and changes the lock file |
| Check for circular imports, Rust version | about 3 times faster | No. It misses imports that load later |
| Bundler for the server | the current one needs about a second | Nothing to win |
| Database setup in the tests | 6.5 times faster on six slow files | Yes |

## What I did

The migrations run once for each test file. The helper keeps the result in memory and puts it back between the tests, documents and indexes.

An AI agent did the profiling and wrote the change. I asked the question, and I decided to put this change up for review.

## What came up on the way

- **Tests that passed because they were slow.** Some actions in the app need a short wait before the next try. The slow setup had always given them that time. With a fast setup those tests failed, so the helper resets the wait now.
- **A gap in our own fix.** A new test for the helper showed that an index deleted by a test did not come back. That was fixed before the review.
- **A danger for my own laptop.** An AI reviewer noticed that the first version could clear the local data of another app. That was fixed too.

## Result

- The API tests on the build server took 30% less time in the first run and 49% less in the second. The machines there differ from run to run, and I have only one run from before, so I give the range and not the better number.
- That is much less than the 6.5 times from my laptop. Those six files were picked because the setup hurt most there. In the complete run, more than half of the remaining time goes into loading code, and this change does not touch that.
- The change is still in review.

## What I would do differently

I would ask "where does the time go?" before I name a solution.
