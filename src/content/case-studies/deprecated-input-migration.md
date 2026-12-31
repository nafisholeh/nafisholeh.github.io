---
title: "Replacing outdated form fields, and fixing an annoyance for phone users"
period: 2026-01
tags: [User experience, frontend, design-systems, ux, refactoring]
visual: {"type": "flow", "title": "Replacing every form field safely", "steps": ["Old field", "Side-by-side comparison page", "New field, same look", "Search moved into the dropdown for phones"]}
art: blocks
impact: 4
summary: "I swapped out the old building block under every form field without changing how forms look. On the way, I convinced the product owner to remove a hidden double tap that confused phone users."
---

## Problem

The input wrapper under almost every form field was deprecated. Its replacement had a different API and thin documentation. A blind swap risked small visual and behaviour changes on hundreds of fields.

## What I did

- Built a side-by-side comparison page with an AI assistant, showing old and new versions of each input in every state, so I could check that the UX stayed the same.
- Noticed that searchable dropdowns made mobile and tablet users tap the field twice before they could type. Nothing on screen told them so.
- Made the case to the product owner, with two points: the double tap is unclear on touch devices, and one field in the app already put search inside the dropdown. The product owner agreed.

## Result

- Deprecated component removed with no reported UX regressions.
- One number field now flickers for a moment when it corrects a value. I showed that to the designer, who accepted it.
- Search moved inside the dropdown, so the hidden double tap was gone on touch devices.

## What I would do differently

I would keep the comparison page in the repo as a living reference for future design-system updates.
