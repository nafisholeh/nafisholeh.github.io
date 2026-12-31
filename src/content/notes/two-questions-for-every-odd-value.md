---
title: "Two questions for every odd value"
date: 2026-12
topic: Engineering judgement
rank: 5
from: []
art: leads-alert
summary: "When something is broken, everything in the log looks guilty. Two questions clear most of it."
---

In an earlier job one user saw a wrong balance in the app. All I had was one diagnostic report, and it was full of strange values. Network errors, missing prices, settings I had never seen. Every one of them could be the cause.

I wrote each strange value down as a question. Then I opened reports from people who did not have the problem, and looked for the same value there. If a healthy report had it too, I crossed it out. Of twelve questions I could close ten this way or with other evidence. Two went to customer support.

My notes end there, so I cannot claim the fix. But support started with two questions, and not with twelve.

Since then I ask the same two things about every odd value.

Do healthy systems have it too?

Do other sick systems not have it?

If one answer is yes, it is not the cause, however guilty it looks.

A missing value next to a failure is only a coincidence, until I find a case where the value is missing and it works, or where it is there and it still fails. So before I explain anything to anybody, I look for one healthy case that has the same strange value.
