---
title: "The right comment above the wrong code"
date: 2026-12
topic: Engineering judgement
rank: 5
from: []
art: bell
summary: "The comment said \"compares only the time\". The code compared the time and the time zone. Nobody noticed until the clocks changed."
---

I was adding booking windows to a web form. An older piece of code already checked if a requested time is one of the allowed slots. I moved it into its own function, gave it a clear name, and put a comment above it: compares only the time portion.

The code under that comment was moved as it was. It compared the time and also the offset of the time zone. One letter in a format string. The tests were green and the review passed.

Some months later the clocks changed in one country. A slot saved before that day was 16:00 with the old offset. A booking after that day was 16:00 with the new one. For the code, 16:00 was not equal to 16:00 any more, and it refused bookings that were valid.

A teammate removed the letter. Later another teammate found the second half of the problem: a slot was stored as a moment in time, on the day somebody saved it. But "Monday at 16:00" is not a moment. It is a time on a clock on the wall. Store the hours and the minutes, and nothing else.

## What I took from it

When I move old code and give it a better name, the name is a promise. That is the moment to read the code once more and check if it keeps the promise. It was my best chance to find this bug, and I used it to write a comment.

None of our tests crossed a clock change. I would add one.
