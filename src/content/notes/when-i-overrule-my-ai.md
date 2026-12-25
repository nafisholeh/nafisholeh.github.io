---
title: "Nine times I said no to my AI"
date: 2026-12
topic: Working with AI
rank: 8
from: []
art: ai-tester
summary: "My AI agent asks me before it decides, and marks the answer it would pick. I looked at how often I said no, and what those cases have in common."
---

I use an AI agent for most of my coding. When it is unsure it gives me a question with a few options, and one of them is marked as recommended. I had an agent go through the sessions I still have, mostly November and December. It counted 75 of these questions. I took the recommendation 46 times. Eighteen times I answered in my own words. Two had no recommendation. And nine times I picked something else.

Here are the nine, without the project details.

1. Broken records during a data migration. It wanted to skip them and report. I wanted it to stop. If it skips quietly, the only evidence is gone.
2. Recording a test that deletes data. It wanted to go ahead. I wanted a snapshot first.
3. Proof for two bugs. It said a transcript is enough. I asked for something the reviewer can run again.
4. Where a repair command should run. It said inside the app's container. I said from a laptop, like the command we already have.
5. Proof for a product question. It wanted to put the value in by hand. I wanted the real thing.
6. A long example. It wanted it in the message and on the page. I kept it on the page only.
7. An experiment. It wanted it in the shared repository. I opened a new one.
8. Test data for a bug. It wanted to write it into the database. I wanted it created in the app, the way a user does it.
9. Removing an old concept from the code. It wanted to keep one field. I removed it completely.

When I look at the list, it is always the same few things. I prefer the real thing over a simulated one. I want a failure to be loud, and I want a way back. I do not like half-removed ideas. The agent knew every one of these options.

## I was wrong too

Number five did not work. The outside service could not be reached from that environment, and in the end we needed a stand-in anyway.

Another time I checked two IDs by hand to confirm a cause. An agent pointed out that I had copied the wrong kind of ID, so my check proved nothing.

I also once asked the agent if it was hallucinating a number. It had read a different field on the same page, correctly.

## What I changed

Three of my answers were some version of "I do not understand your question". So now every question must stand alone: what it is about, why it matters, and what the agent recommends.
