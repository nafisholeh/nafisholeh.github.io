---
title: "Why I chose to wait 30 seconds"
date: 2026-11
topic: Engineering judgement
rank: 7
from: []
art: speed
summary: "I had to choose how long our system waits for another one that sometimes never answers. The number depends on which mistake you prefer."
---

Say your system creates an order in somebody else's system, and the call never comes back. In our case the record then stayed on "submitting" and was locked, and nobody could edit it for up to half an hour.

The fix is a timeout. The ticket gave no number. The documentation of the other system gave no number. Our logs did not say how long a call takes. Other calls in the same code gave up after 10 or 15 seconds, so 15 would have been the easy choice.

But reading and creating are not the same. When a read times out, you read again and nothing happened. When a create times out, we send it again. If the other side had already finished the first one and was only slow to say so, we have now made the same record twice, in a system that is not ours.

So waiting too long costs a person half a minute. Not waiting long enough costs a duplicate that somebody has to clean up by hand. I took 30 seconds on purpose, and I wrote in the pull request that it is a judgement and not a measurement. The same change logs the duration of every call, so the next person can choose the number from facts.

A call that hangs should now fail after about 40 seconds. My local test proves only that it fails within two minutes.

## The code I deleted

My first version had more. It also had a job that looked for stuck records and repaired them. It was finished and tested.

Then I updated my branch and saw that a teammate had merged another fix three days before, with a job that already frees old locks. Two jobs that repair the same thing are worse than one. I deleted mine, and the change shrank to about a hundred lines. An AI reviewer had also found real problems in my job, so I lost some risk with it.

I ran my tests again against my teammate's job, for all three ways a record can get stuck, and it covers them.
