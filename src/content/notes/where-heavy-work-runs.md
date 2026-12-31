---
title: "Heavy work in Node.js: give way, worker thread or child process?"
date: 2026-12
topic: Engineering judgement
rank: 6
from: []
art: server-spike
summary: "I measured the same job in four places. It takes the same time everywhere. What changes is who has to wait, and what dies when it crashes."
---

Node.js runs your code on one thread. When one request builds a big report, every other user waits. There are three common ways out, and it is easy to think that one of them is faster. So I measured it.

The job builds 300,000 rows and hashes each one, about a quarter of a second of pure computing. While it ran, something else asked for a turn every 5 milliseconds, like other users would. Three runs each on my laptop, Node 22:

| Where the job runs | Job takes | Longest wait for others | When the job crashes hard |
| --- | --- | --- | --- |
| In the request, one loop | 0.25 s | 0.25 s | the server dies |
| In the request, giving way every 1,000 rows | 0.25 s | 3 to 18 ms | the server dies |
| Worker thread | 0.27 s | 1 to 2 ms | the server dies |
| Child process | 0.28 s | 1 to 5 ms | only the child dies |

The last column is easy to forget. A worker thread feels like a separate program, but it lives in the same process. I crashed both on purpose, the way a broken native library does it. With the worker thread the whole server was gone. With the child process the server noted that the child had died, and went on.

A `try/catch` does not help there. The process is stopped from outside, so your code never gets the chance to catch anything.

## How I choose

I ask what I want to protect.

If it is the other users' waiting time, giving way every few rows is often enough, and it is three lines of code.

If the job needs a lot of binary data that is already in memory, a worker thread can share it without a copy. Normal objects are copied.

If the job uses a native library, or files from strangers, I want a child process, because then a crash is its own problem.

And if the job may take minutes, or must survive a restart, none of the three is right. Then it belongs in a queue with its own worker, away from the server that answers people.

## Before all of this

Measure where the time goes. In one slow export I worked on, building the rows took 83% of the time and the database only 5%. The database was the obvious suspect.
