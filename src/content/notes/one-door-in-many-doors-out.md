---
title: "One door in, many doors out"
date: 2025-03
topic: Engineering judgement
rank: 5
from: []
art: key-form
summary: "Clean up when a page opens, not when the user leaves. A colleague once asked me why, and I still think it is right."
---

A long sales form saved its values in the browser, so that people could go back and forth between the steps. In testing we saw a problem. Open the form for customer A, go back, open it for customer B, and the form of B is filled with the data of A.

I first put a reset inside the form. A teammate asked if it belongs higher up. While I was moving it I found a path that must keep the data: form, next step, back, next step again. So the form itself is the wrong place. It cannot know if you are coming back or starting new.

A senior colleague asked if we should clear the values right before we send the user to that page. It is a fair question, and it would have worked.

I kept the clean-up on the page where the user arrives, and I wrote down why. If every link to the page has to clear the values first, there is a contract that nobody can see. Somebody adds a new button next year, does not know about it, and the form opens with old values in it.

A page has one door in and many doors out. If a rule is important, I put it at the one door.

It was merged that way in March 2025 and it is still there.

## Where else I use it

The same idea helps me with rules for a whole system. One function that all outgoing mail goes through is a good place for a filter. But the one door has a price: everybody goes through it. When I once added a filter there for staff, a senior colleague asked what happens to the customers. I had forgotten that their mail uses the same door.
