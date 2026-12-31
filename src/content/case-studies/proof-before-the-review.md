---
title: "The app review that wanted to see an app that was not allowed to work yet"
period: 2026-07
tags: [Integrations, webhooks, communication, judgement]
visual: {"type": "flow", "title": "Out of the circle", "steps": ["Review wants to see it working", "It only works after the review", "Build a small honest stand-in", "Say openly that it is one"]}
art: report
impact: 6
summary: "A big advertising platform wanted a video of our integration before it would switch it on. The real messages only arrive after it is switched on. I built a small stand-in and told the reviewer that it is one."
---

## Context

People can leave their contact details directly in an advert. We wanted these to arrive in our sales platform by themselves. The advertising platform has to approve every app that receives them.

## Problem

The reviewer asks for the complete flow on video. But real messages are sent only to approved apps. In my question to the platform's own staff I called it "a circular dependency that we are unsure how to resolve".

## What I did

- **Tried the official way first.** I tested eight kinds of messages. None arrived on the first day. Three arrived the next morning, and none of them was the kind we needed.
- **Built a small stand-in.** A signed script that does the same handshake and sends the same message, with the id of a real test record. From there on, everything in the video is our real system.
- **Said so.** The text for the reviewer explains that this script plays the part of the platform, and why.
- **Asked exact questions.** Each one came with the sentence from the documentation that had caused it.
- **Made a guide for the business side,** drafted by AI from my notes. Nine things to prepare, each with "why it matters" and "how to check".
- **Answered the uncomfortable question.** I was asked what this permission can read. I answered with what it allows, and with what our code really uses.

## Result

- First submission in April 2026. By the end of July we could read a real customer record.
- When real records still did not arrive for one account, the most likely cause was access again. It took me several steps to look there.

## What I would do differently

I would start the review together with the first line of code. Waiting for somebody else's approval took longer than building it.
