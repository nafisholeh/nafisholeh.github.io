---
title: "My allow-list for names lasted three days"
date: 2025-06
topic: Engineering judgement
rank: 7
from: []
art: key-form
summary: "My validation accepted José as a name and refused São Paulo as a city. I removed it after three days, and kept the one line that solved the real problem."
---

The bug was small. People could submit a form with only spaces in the name field. The request also suggested a list of allowed characters for each kind of field, and I followed it.

So I built one central validator. Names, cities, companies, addresses, each with its own pattern. For the names I even added other alphabets. It came with almost 400 lines of documentation and 400 lines of unit tests. More than a thousand lines in total.

On the first day it needed a clearer error message. Then longer limits, because mine were too short for real names and addresses. On the third day a critical ticket came from acceptance testing. The form was used in many countries, and my patterns refused every address that is not written with A to Z.

I replaced all the patterns with the old "required" check. It took me 40 minutes.

What stayed is one rule: a field with only spaces is empty. That was the bug, and that was all it needed.

## What I took from it

Refuse what you know is wrong. Do not refuse something only because you do not recognise it.

The tests could not have helped me. They contain their own copy of the patterns, so they only prove that the copy works.

And when a ticket brings a solution with it, I ask why. The bug needed one rule and I shipped six.
