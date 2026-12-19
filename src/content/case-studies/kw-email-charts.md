---
title: "Bar charts in email, with no images, that work even in Outlook"
period: 2020-06
org: Keller Williams
tags: [Email, html, frontend, documentation]
visual: {"type": "stat", "value": "200,000", "label": "personal chart emails a week, built without a single image"}
art: email-chart
impact: 7
summary: "A weekly report to about 200,000 real estate agents needed a personal bar chart in every email. I built the charts in pure HTML instead of images, solved about 28 email-client quirks, and turned the lessons into a guide other engineers used."
---

## Problem

Each agent's weekly activity email needed a bar chart of their own numbers. Making 200,000 chart images on the server every week would have cost too much in cloud computing.

## Options I weighed

- **Images rendered on the server.** Easy to make look right everywhere, but expensive at this volume.
- **Charts built from HTML tables (chosen).** Almost free to send, but every email client renders HTML differently, and some badly.

## What I did

- Built each bar from table cells, with formulas that turn each value into a bar length.
- Fixed about 28 client-specific problems: Outlook ignoring sizes in pixels and enforcing a minimum height, display scaling on Windows, the Windows 10 Mail app cutting content off, the Gmail app removing styles, dark mode, and bars breaking on Android.
- Wrote "an HTML cheat sheet guaranteed to work across email clients", with each rule and the client it protects against.

## Result

- It was the company's first responsive, data-driven email.
- Two other engineers used my guide for their own email work.

## What I would do differently

I would set up automated screenshots across email clients from the start, instead of finding each quirk by hand.
