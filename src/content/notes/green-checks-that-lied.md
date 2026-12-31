---
title: "Green checks that lied to me"
date: 2026-12
topic: Engineering judgement
rank: 9
from: []
art: debug
summary: "Again and again a check passed and I was still wrong. The checks were fine. They answered a smaller question than the one I had."
---

I repaired a bug that had left some old records in a wrong state. My AI testing agent ran and everything was green. Then I looked at which record it had used. It had made a new one. New records were never broken, so of course it passed. I asked for the same check on a record that was damaged in the past, and that one was still wrong.

It was not the first time.

An outside platform has a button that sends a test message. I pressed it, our side received it, and I wrote down that the whole chain works. It did not. The button skips the form and the permission, and the real messages never arrived.

A step in a recording passed because the address in the browser had changed. The picture showed a blank page with a popup on it.

One network error stopped our test run six times in about a day, and the second try always passed. It is tempting to add a retry and forget about it. I proposed the retry together with a "flaky" label, because a retry alone only hides the problem.

I had my agent profile a slow server, and the profile was 99.5% idle. The profiler was attached to the small program in front of it.

And once I had 35 test cases, all green, and the ticket still came back. Three of its seven requirements had no test case at all. A pass rate only tells me how good my tests are at the things I thought of.

## What I ask now

When I see green I ask what it really touched: which record, which build, which path, which process. The best question is the last one: would this check fail if the bug was still there? So I run the same steps on the old version first. If the old version is green too, the check proves nothing.

For a search or a filter, I change the input in a way that must change the answer, or must not change it.

With an AI agent I ask it in plain words: is it tested, or is it your guess? And I want the answer written next to the claim. One time the agent gave me a very clean page with all the results on it. It had built that page itself. Since then I ask for a recording of the run.

In one report I added a part called "what we have not proven", for the people who had to decide.

## Do I doubt everything now?

No, that would cost too much time. I doubt a check when it is new, when it is artificial like that test button, or when it was made by the same mind that made the fix.
