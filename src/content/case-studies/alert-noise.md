---
title: "One expired login used to fill nine error reports. Now it raises one alert"
period: 2026-11
tags: [Reliability, observability, sentry, node, graphql]
visual: {"type": "bars", "title": "Error tracker issues for one expired login", "unit": "", "items": [{"label": "Before", "value": 9}, {"label": "After", "value": 1}]}
art: bell
impact: 6
summary: "When a partner's login details expired, one problem filled our error tracker with many copies spread over nine issues. Now it raises one clear alert per account per hour, and users see no difference."
---

## Context

Our platform calls a partner's API with login details that each customer account stores. When those details are revoked, every call to the partner fails until someone saves new ones.

## Problem

Each failure was reported several times: once for the request, once more from the code that calls the partner, and again on every background sync. It landed in nine separate issues. The team's error tracker is shared and has a quota, and real bugs were getting buried.

## Constraints

- The fix must not hide the problem. Someone still has to learn that the details expired.
- The app must recover by itself as soon as new details are saved.
- It must not log users out by mistake. One error code the front end reacts to does exactly that.

## What I did

- Gave this failure its own error type, so the error tracker can tell it apart from a real bug.
- Reported it at most once per account per interval, with a setting to change the interval, or to report every failure while debugging.
- Kept every request trying again, so service comes back the moment the details are fixed.
- Followed a simple rule for the whole team: the error tracker is for bugs, and the server log is for expected business events.

## Result

- One problem now raises one alert, which makes it easier to see and to act on.
- Users see no change, and the shared error quota goes to real bugs.

## What I would do differently

I would ask one question in code review: how often will this alert fire?
