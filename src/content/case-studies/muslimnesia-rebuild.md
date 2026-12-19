---
title: "Rescuing a stalled app: rebuilt in two months, 50,000+ downloads"
period: 2018-11
org: Muslimnesia
tags: [Mobile, react-native, android, performance]
visual: {"type": "bars", "title": "App start-up time", "unit": "", "items": [{"label": "Before", "value": 5, "display": "about 5 s"}, {"label": "After", "value": 0.5, "display": "about 0.5 s"}]}
art: phone-app
impact: 8
summary: "After four slow months under a previous developer, I rebuilt a lifestyle app for Muslim users from scratch in two months. It reached more than 50,000 downloads and became a top-10 trending app."
---

## Problem

The app needed prayer-time alarms five times a day, every day; a map of mosques with photo catalogues; and a marketplace. Four months in, progress had stalled.

## What I did

- **Rebuilt the app alone, in React Native.**
- **Made the alarms last forever without breaking.** Scheduling a full year of alarms at once hit the notification service's limits and leaked memory. I scheduled one week ahead instead, from a local yearly timetable, and topped it up with a background task every 15 minutes.
- **Made the map smooth.** I used down-sampled image loading and server-made thumbnails, stopped markers from redrawing when nothing changed, and dropped off-screen items from memory.
- **Built the polish the platform lacked.** That meant a custom shadow component, because Android had none that matched the design, and an instant-feeling cart that updates before the server answers.

## Result

- More than 50,000 downloads, and number 10 on the trending list in November 2018.
- Start-up time fell from about 5 seconds to about half a second.

## What I would do differently

I would write down how I measured start-up time, so that number could be checked later, not just remembered.
