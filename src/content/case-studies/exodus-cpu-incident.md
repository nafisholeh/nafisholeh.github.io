---
title: "A memory cache that suddenly needed 30 CPUs"
period: 2022-08
org: Exodus
tags: [Incident response, node, caching, cdn, debugging]
visual: {"type": "bars", "title": "Server CPUs in use", "unit": "", "items": [{"label": "Normal", "value": 1, "display": "under 1"}, {"label": "Spike", "value": 30, "display": "about 30"}, {"label": "After the fix", "value": 1, "display": "about 1"}]}
art: server-spike
impact: 8
summary: "A news service I built for a crypto wallet jumped from under one CPU to about 30 CPUs and 38 GB of memory, with no rise in traffic. I traced it to an image cache held in server memory, moved that work to the CDN, and brought usage back to normal."
---

## Context

The wallet app shows crypto news from many sources, with a thumbnail for each story. I had designed and built the server behind it.

## Problem

Usage jumped from under one CPU to about 30 CPUs and 38 GB of memory. Traffic had not changed. At the same time, the logs filled with "thumbnail not found" errors.

## What I did

- Compared cache hits and misses on every polling cycle, in development and in production.
- Checked whether each server copy kept its own cache, so that the same images were stored many times over.
- Searched the logs around the spike, and tried a different in-memory cache to see whether the library was the problem.
- Found the real issue: the server kept image thumbnails in its own memory, so memory and CPU grew with the number of images, not with the number of users.
- Moved thumbnail caching to the content delivery network (CDN) that already sat in front of another internal service, so the news server no longer stored images at all.

## Result

- Usage went back to about one CPU and under 1 GB of memory.
- I wrote the lesson down for the team: do not keep anything heavy in a server's own memory.

## What I would do differently

I would set an alert on memory per server copy from the first release. The spike was easy to explain once we looked. It was only expensive because nobody was told about it sooner.
