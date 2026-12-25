---
title: "The hanging badge on this site: three patches that failed, and the one-line idea that worked"
period: 2026-12
org: This website
tags: [3D on the web, three.js, physics, performance, ai-agents, accessibility]
art: debug
impact: 6
summary: "The ID badge on the home page swings, stretches and flips like a real one. Getting it to feel right taught me to fix the model, not the picture."
---

## Context

I wanted the first thing on this site to be something you can touch: my ID badge on a lanyard. You can pull it, let it swing back, and tap it to see a QR code on the other side.

I built it with an AI coding agent. The agent wrote most of the code. My part was to say what "real" means, try it by hand, and refuse what felt wrong. That part took most of the work.

## Constraints

- It must not block the page. Every link under the badge still has to work.
- It must run on a phone without stutter.
- Visitors who switch off animations, or whose browser has no 3D, must still get a proper card.

## The physics, without a physics engine

One strap and one card do not need a physics engine. The strap is 20 points. 240 times a second each point moves by its own speed and gravity. Then the distance between neighbours is corrected 24 times, which is what makes it behave like fabric and not like elastic. The card hangs from the last point.

One detail makes it feel like a real badge: the strap works like a reel. It pays out when you pull, and winds back slowly when you let go.

## What went wrong

**The card flew off the screen at the first touch.** The browser sometimes hands you a frame time that is slightly older than the moment you started. That made the time step negative, so the physics ran backwards for one frame and threw the card away. The fix was a clock of our own and a limit on the size of a step.

**The strap looked glued on.** The first fix bent the strap towards the clip at every angle. It closed the gap and looked wrong, because fabric does not do that. A real badge has a ring, and the ring turns freely. Once the ring was in the model, the gap was gone.

**On a phone, the card only moved sideways.** A rule kept the card inside the screen, and on a small screen that left no room to move. I removed the rule. It is fine if you drag it out of view.

**The shadow of the strap was cut off.** This one took four attempts:

1. The strap ended just above the screen, so its shadow started a little below the top. We added a hidden piece of strap above the screen. At rest it was perfect. When the badge moved, that piece did not.
2. We made the hidden piece follow the strap. Then, with the badge in a corner, the piece itself came into view.
3. We forced it to always point upwards. Now the shadow had a sharp corner that no real strap has.
4. We deleted the piece and moved the hanging point of the whole strap above the page.

The fourth version removed 30 lines and added 16, and every earlier problem disappeared. The first three only moved the shadow. The fourth moved the point where the strap hangs.

**It swung differently on a faster screen.** The physics ran once for every drawn frame. A 60 Hz screen needed 5.7 seconds until the card hung still, a 120 Hz screen only 3.2. It was tuned by eye, so nobody noticed. Now the physics has its own clock of 240 small steps per second, and the screen only decides how often it is drawn.

## Making it light enough for a phone

- Phones get a painted soft shadow instead of a calculated one, simpler materials and a lower resolution.
- The drawing scrolls with the page, so scrolling never redraws anything in 3D.
- When the badge is at rest, nothing is drawn at all.

In my test, a drag on a phone-sized screen held about 60 frames per second.

## Result

- A home page with one thing people want to touch, and links that still work underneath it.
- A still card for visitors without 3D or with animations switched off.

## What I would do differently

I would describe the real object before writing any code: what hangs from what, what turns freely, what is stiff. Two of the five big problems were simply parts of a real badge that I had not mentioned.
