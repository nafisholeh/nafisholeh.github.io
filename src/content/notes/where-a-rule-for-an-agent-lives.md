---
title: "Where to put a rule for an AI agent: prompt, skill or gate"
date: 2026-12
topic: Working with AI
rank: 7
from: []
art: shield
summary: "My agent kept forgetting my rules, so I kept writing them better. But I was putting them in the wrong place."
---

I work with an AI agent all day, and for a long time the same instruction was followed in one session and ignored in the next. At some point I just asked it: "why do you always forget?" My first answer was to explain the rule again, longer and clearer. That made it worse, because one more paragraph makes all the other paragraphs a bit weaker.

Now I first ask what it costs when the rule is broken.

If it only annoys me, it can stay in the prompt. Tone, language, how long an answer should be.

If it costs me an hour, it goes into a skill. That is a page of instructions the agent loads only when the task needs it, so it does not get lost between a hundred other things.

If it cannot be undone, or it must happen every single time, it becomes a gate. A small program checks it and refuses to go on. The agent can forget the rule, and it is still kept.

One example. I had a rule: list all combinations before you write a test. It lived in a long guide. Sessions skipped it, because the guide was loaded too late and the step was marked as optional. Since December a small script refuses to open a pull request when that list is missing. Same rule, different place.

This website works in the same way. "Never publish something I did not approve" is not a sentence in a prompt. A script copies only the texts I marked, stops when it finds a forbidden word, and has no way to push to the internet.

## Test the rule like code

I open a fresh session and ask: what will you do if I ask you for this? Explain it step by step. If my rule is not in the answer, it does not work, and it does not matter how well it is written.

Each rule also gets its birthday, the date and the thing that broke. A rule without a story can go. In one week I cut one of my instruction files from 70 KB to 20 KB.

## When I went too far

One evening in December I had an agent build me a whole app that would force every step of my workflow. It ran fine on a small practice project. The next morning I looked at it and asked: could one page of rules do the same? It could, so I parked the app.

And gates get old. One of mine already stopped a harmless command, because it only looks at words. So I keep them few, and when a gate itself breaks it must let the work go on.
