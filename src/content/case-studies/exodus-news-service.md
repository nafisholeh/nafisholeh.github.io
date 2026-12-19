---
title: "Designing an in-app news service for a crypto wallet"
period: 2022-05
org: Exodus
tags: [System design, node, rss, security, documentation]
visual: {"type": "flow", "title": "From many feeds to one in-app list", "steps": ["Many feed formats", "One common shape", "Duplicates removed", "Unsafe HTML stripped", "News in the app"]}
art: docs
impact: 6
summary: "I researched, designed, documented and built the server that brings crypto news into a wallet app, and worked with security, DevOps and legal on each decision."
---

## Problem

The product team wanted in-app news from many providers, with the feed controlled from the server so it could change without an app release.

## Options I weighed

- **Push (publish/subscribe) or pull (polling).** Publish/subscribe could work, but most providers only offer feeds you have to poll, and news did not need to arrive the same second. I chose polling as the most practical option.
- **Database.** I wrote the requirements down first, turned them into criteria, and chose a document database because it met them. It was not a matter of taste.

## What I did

- Wrote the research and the technical design document.
- Normalised every common feed format (several RSS versions, Atom and JSON Feed) into one shape. That included adding JSON Feed support to an open-source parser.
- Removed duplicates by the feed's own ID first, then by title and link.
- Stripped unsafe HTML from articles, so a feed cannot inject script into the app.
- Built both the server and the app screen, and served thumbnails through serverless storage and a CDN.
- Afterwards, wrote an internal guide on how to build and ship a new server in that environment.

## Result

- The news feed shipped in the wallet app.
- The next engineer to build a server had a written path to follow.

## What I would do differently

I would define the success measure (opens, time in the feed) before building. I can show the design. I cannot show the impact, because we did not measure it.
