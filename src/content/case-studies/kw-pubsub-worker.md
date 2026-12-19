---
title: "Retry or drop: clear failure rules for a message-queue worker"
period: 2020-10
org: Keller Williams
tags: [Backend, gcp, pubsub, nestjs, reliability]
visual: {"type": "flow", "title": "One rule for every failure", "steps": ["A vendor message arrives", "Our service is down: wait and retry", "The request is bad: log it and drop it", "The agent's timeline is updated"], "highlight": 3}
art: batch
impact: 5
summary: "Activity from outside vendors had to reach each agent's contact timeline in near real time. I built the worker that moves it, and wrote down exactly which failures are retried and which are dropped."
---

## Problem

Partner vendors send activity about an agent's contacts. It has to land on the right contact's timeline within moments, for an agent base of about 200,000. A message queue is only reliable if every failure has a clear rule: retrying a message that can never succeed blocks the queue, and dropping one that could succeed loses data.

## What I did

- Built the vendor-updates worker on a cloud message queue, together with the senior architect.
- Defined the rules per failure type. If our own downstream service is down, the message waits and is retried. If the vendor sends a bad request that will never succeed, it is acknowledged and logged, not retried forever.
- Cached the access tokens the worker needs before each call, so it did not ask for a new token on every message.
- Added structured logs and request tracing, so one message could be followed from start to finish.

## Result

- The worker ran in production for the company's agents.
- Failures became predictable: each one either retries or is logged, never stuck in between.

## What I would do differently

I would add a "dead letter" queue from the start, so messages that keep failing are parked for a person to inspect instead of only appearing in logs.
