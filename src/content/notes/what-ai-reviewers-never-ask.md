---
title: "What AI reviewers catch, and the question they never ask me"
date: 2026-12
topic: Working with AI
rank: 8
from: []
art: report
summary: "AI reviewers found real bugs that I had missed. They also helped me to polish code that should not exist."
---

On every pull request an AI comments first, before any colleague reads a line. I have more than a year of examples now, and they go both ways.

## When the bot is right

It warned me once that a form could save itself in a loop. I did not argue and I did not patch it blindly. I measured it: 250 saves in five seconds, with nobody touching the page. The cause was one missing letter in a field name.

The other one is on me, because I said no. A bot warned me that a rule without any condition would tick a box for everybody. I answered that the same check is used everywhere in the product, and that a special case would make it inconsistent. That was true. Ten days later two test cases failed for exactly that reason. Everywhere else, an empty rule only shows one box too many. Here it ticked the box. Testing caught it before a release, but I had been told.

What I do now when a bot warns me: measure the warning, remove the cause, and keep the measurement as a test.

## The question it never asks

I wanted the same check on three pages. One of the pages was missing a value for it, so I wrote a small endpoint to look it up. The bot left ten comments. Limit the requests, cache the answer, guard the input. I built most of it and got a row of green ticks.

Then a senior colleague wrote one sentence: why not return it as a field on the object that the page already loads? The endpoint, the cache and the limiter were all gone after that. The bot had helped me to make something very safe that nobody needed.

The second time, a function took two parameters that always held the same value. The bot misread them twice and warned me about a bug. I told it that its assumption was wrong, and that was true. The same day a teammate simply asked what the difference between the two was. There was none. An AI assistant had put one of them back after I removed it.

If a reviewer misreads my code, even when it is a bot, there is probably something wrong with the code.

## So who asks "do we need this"?

A person. That is the part of review I try to keep for myself and my colleagues.
