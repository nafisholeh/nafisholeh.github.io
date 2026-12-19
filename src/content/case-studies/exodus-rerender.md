---
title: "Finding the real cause of a slow trading screen"
period: 2022-10
org: Exodus
tags: [Speed, react, react-native, profiling]
visual: {"type": "bars", "title": "Time per avoided redraw vs the check that avoids it", "unit": "", "items": [{"label": "One redraw", "value": 140, "display": "about 140 ms"}, {"label": "The check", "value": 0, "display": "about 0 ms"}]}
art: speed
impact: 6
summary: "A crypto exchange screen redrew itself far too often. I found that a value comparison reported changes that had not happened, fixed it, and measured each fix instead of guessing."
---

## Problem

The exchange screen in the wallet app redrew many times when nothing visible had changed, which made it feel slow.

## What I did

- Improved our "why did this redraw?" checker so it ignored function props, which were drowning out the real signals.
- Isolated each data selector on an empty component, to see which ones fired on their own.
- Found the main cause. One amount was an object, and the code compared it by reference, so it looked "changed" every time, even when the number was the same. Comparing by value fixed it.
- Split large components and memoised them, but only after measuring. One avoided redraw saved about 140 ms on average, while the value comparison itself took about 0 ms.
- Rolled back one memoisation that made a text input stop responding. A faster screen that ignores typing is not faster.

## Result

- Redraw counts dropped sharply on every part of the exchange screen.
- The team gained a repeatable method: measure the redraw, measure the comparison, then decide.

## What I would do differently

I would add a redraw-count check for key screens to the test suite, so the problem cannot creep back unnoticed.
