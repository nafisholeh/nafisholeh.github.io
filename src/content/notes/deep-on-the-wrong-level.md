---
title: "I went deep on the wrong level"
date: 2026-08
topic: People and product
rank: 7
from: []
art: idea
summary: "I worked for days on a design. A senior colleague needed two sentences to show me that I had started one level too low."
---

We had two products that share a login. When somebody signs out of one, the other one should sign them out too. I went straight into the mechanism. Which product tells the other? How? What if the message gets lost? I worked hard on it for a few days, and then I presented it.

A senior colleague said two things. This is not how the standard for single sign-on does it. And I had missed the people who never click "sign out", who just stop working until one product signs them out by itself.

Both were right. And when I counted later, there was one way in and there were eight ways out, and my first design did not cover them all.

Afterwards I wrote: "Once we go deep, we cannot see the other options, and we walk past the standard practice. Going alone, we have many blind spots." The mistake was not the design. I had decided on the wrong level of abstraction. About two weeks later the version that follows the standard was merged.

## For the next time

What I wrote down for the next time: go up one level, find the gaps, agree with the team, and then decide which part needs to go deep.

## Were the days wasted?

I do not think so. The presentation showed what I had in mind, so two sentences were enough.

The day after that I wrote down what is really behind it: "I tend to see a system as something that has to be perfect in one go. That is the one thing that prevents me from getting there." So now I try to start small, understand it part by part, and connect the dots later.
