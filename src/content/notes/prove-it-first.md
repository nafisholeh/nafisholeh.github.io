---
title: "I asked my AI to prove its advice, and its own idea lost"
date: 2026-12
topic: Working with AI
rank: 8
from: []
art: idea
summary: "My AI agent told me not to build something, and offered a better idea. I asked for proof. It was right about my idea and wrong about its own."
---

I had an idea for a tool that shows which test cases we forgot. It would keep a list of everything we know about a system, and how sure we are about each fact. Before building it, I asked my agent if it is feasible and if it would have a real impact.

The answer came in a few minutes. Do not build it. There were five reasons, with numbers. It also had something smaller to offer: one extra rule for the method we already use.

I wrote back: "prove what you say first, then I believe whatever you say."

So it had to test its own advice. We took four finished pieces of work. In those, reviewers had found nine gaps that our test cases had missed. Fresh agents got the code as it was before the review, and one method each. The nine answers were locked away before the first run, and the judge did not know which list came from which method.

| Method | Gaps found, of nine |
| --- | --- |
| The one we already had | 8 |
| My idea | 6, and one half |
| The agent's extra rule | 6, and two halves |

I dropped my idea, and the agent dropped its rule.

While it prepared the test, the agent had also gone back to its own claims, and it took three of them back. One was a reason against my idea: the facts in my list would get old too fast. It had counted the files that changed. When it counted the facts, only about 6% had changed in three months. The other two had been its arguments for the extra rule.

## What was left

One of the four had already been checked with our method, and the gap was still missed. A fresh agent with the same method found it. So what I proposed in the end is one extra step: before a review, somebody new looks at it, and that somebody can be an agent that knows nothing about the work.

## Limits

Each method ran once on each piece of work, so eight against six can be luck. I only say that the new ideas showed no advantage. We also did not try a fresh agent without any method. Maybe the fresh look is all that counts.

The test took about an hour and almost two million tokens.
