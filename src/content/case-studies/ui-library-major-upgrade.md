---
title: "The migration guide left things out, so I read the library's source code"
period: 2025-10
tags: [Front end, react, ant-design, refactoring, frontend]
visual: {"type": "stat", "value": "About 1 month", "label": "to upgrade the component library under almost every screen"}
art: blocks
impact: 5
summary: "I led the upgrade of the shared component library that almost every screen of a large web app is built on. It was about a month of work, spread over seven weeks."
---

## Problem

The old major version was falling behind, but the upgrade touched nearly every screen. Several components changed behaviour in ways the migration guide did not mention, and those changes showed up as UX bugs far from the code that changed.

## What I did

- Mapped which screens used which components before I changed anything, so I could predict where a behaviour change would land.
- Fixed one area at a time and checked its neighbours, so a fix in one place did not break another.
- Worked through about 100 type errors. The last ones were the hard ones, and where the documentation ended I read the source code of the library.

## Result

- Shipped as one large pull request in October 2025.
- The app moved to the supported major version without a long freeze on feature work.

## What I would do differently

I would capture visual snapshots of the key screens before the upgrade starts. Undocumented changes are easiest to catch as image diffs.
