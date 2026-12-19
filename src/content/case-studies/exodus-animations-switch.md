---
title: "One switch to turn off every animation in a large mobile app"
period: 2022-07
org: Exodus
tags: [Accessibility, react-native, open-source, architecture]
visual: {"type": "stat", "value": "7 → 1", "label": "separate animation sources, now controlled by one switch"}
art: phone-app
impact: 5
summary: "Nobody had tried to turn off every animation in the wallet app, because they came from seven different sources. I mapped them all and added an off switch to the shared animation library, in public open-source code."
---

## Problem

Users on low-end phones, and users who are sensitive to motion, had no way to turn animations off. The animations came from many places: an in-house library, two React Native animation APIs, an animation engine, bottom sheets, charts and scrolling.

## What I did

- Mapped every source of animation in the app before changing anything.
- Added an on/off option to the company's shared, open-source animation library, so every app that uses it gets the switch.
- Fixed the side effects I found along the way: elements stuck half-faded when motion froze, and a black screen from an overlay that never finished its transition.
- Split the remaining app-wide rollout into tickets that other engineers could pick up.

## Result

- The library change was merged publicly, and the tech lead endorsed the approach.
- Accessibility became one setting, not a hunt across seven systems.

## What I would do differently

I would start from the operating system's own "reduce motion" setting. Users who already asked their phone for less motion would then get it automatically.
