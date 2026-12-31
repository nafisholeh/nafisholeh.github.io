---
title: "Leads from social ads never arrived, and nobody knew why"
period: 2026-07
tags: [Investigation, webhooks, integrations, debugging]
visual: {"type": "flow", "title": "Checking one layer at a time", "steps": ["Our endpoint: working", "Our access: working", "Test button: not a real end-to-end test", "Lead access screen: request pending"]}
art: debug
impact: 4
summary: "Leads from one account's social-media ads were not reaching our system, and nobody knew why. I worked through it one layer at a time and found the most likely cause in a permission screen nobody had checked."
---

## Context

Customers fill in a form inside a social-media ad. The ad platform should then notify our system, which fetches the lead. For one account, nothing arrived at all.

## Problem

There was a list of five possible causes and no way to tell them apart. The people who own the ad account are busy, so I wanted to find the cause without taking their time.

## What I did

- **Learned the system first.** Getting notified and fetching the data are two separate steps, with two separate permission checks.
- **Ruled out our own side.** I tested our endpoint directly, confirmed the app's subscription, and proved our access by fetching one real lead.
- **Caught my own false proof.** The platform's "send test" button worked, and I first took that as proof the pipeline worked. It is not: the button only shows that our endpoint can read a message. It never goes through the real path.
- **Stopped chasing dead ends.** I dropped a whole branch about ad-account ownership once it was clear our system never reads that data.
- **Found the gap.** A separate access request on the ad platform was still waiting for approval. Full admin rights elsewhere do not grant it.
- **Kept guesses and facts apart.** Before writing to the owners, I checked the platform's own documentation. It did not say which tab controls automatic delivery, so I asked them to check both tabs instead of stating a guess as fact.

## Result

- The owners received one clear action to take, instead of five theories.
- I wrote the lessons down for the next person, starting with this one: a passing test button is not an end-to-end test.

## What I would do differently

I would write down "what does our system actually read?" before testing anything. It would have cut the ad-account detour from hours to minutes.
