---
title: "It worked for me, because my AI had more hands"
date: 2026-11
topic: Working with AI
rank: 7
from: []
art: team
summary: "I built a tool for my team's AI assistants. The same request worked well for me and badly for them."
---

I had built a tool that an AI assistant can use to test our app. When I asked for something, I got a good answer. When a colleague typed the same request, the answer was limited, and sometimes the assistant gave up.

They did nothing wrong. My assistant runs on my laptop, and there it can open the source code and run commands. So when my tool was missing a function, my assistant silently found another way. Theirs had only the tool. I had been testing a product that nobody else had.

So I had my agent write a small script that runs one request twice, without me. Once with only the tool, the way a colleague has it. Once with everything, the way I have it. It writes down every step, the final answer, the number of turns and the cost.

In two days it showed me six things I could not see before. Creating a test user worked for one company only. There was no way at all to set up a new company. A browser that should be fresh was still signed in from the last run.

The clearest one was that new company. With only the tool, the assistant needed 49 turns and $2.11, about 15 minutes of trying. After I added one missing function it needed 19 turns and $0.61. That is one run each, so take it as an example and not as an average.

## What I took from it

"It works on my machine" is an old joke. With AI tools it is worse, because nothing fails. Your own assistant just works around the hole and does not tell you.

I also like the number of turns now, as a way to see how easy a tool is to use. When an assistant needs 49 turns, it is searching for a door that is not there.

It is now a written rule of the project: run the request both ways before a change goes in.
