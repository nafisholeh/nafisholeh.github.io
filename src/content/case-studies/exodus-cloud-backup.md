---
title: "Wallet recovery without a paper backup phrase"
period: 2023-01
org: Exodus
tags: [Security, react-native, node, mobile, encryption]
visual: {"type": "flow", "title": "Restoring a wallet without the paper phrase", "steps": ["Wallet encrypted on the phone", "Stored in the user's own cloud", "Confirmed by email or SMS", "Time delay before restore", "Wallet restored"]}
art: cloud-lock
impact: 7
summary: "People who lose their 12-word recovery phrase lose their crypto for good. I researched and built an encrypted cloud backup on the phone and the server, so users could restore a wallet without the paper phrase."
---

## Problem

A self-custody wallet cannot reset your password: only the recovery phrase can restore the funds. People lose that phrase, and with it their money.

## Constraints

- The backup must stay encrypted end to end.
- Each phone platform's cloud storage has different limits and conflict rules.

## What I did

- Compared the storage options each phone platform offers. I chose by size limits, versioning and how each handles two devices writing at once. One option capped data at 1 MB, which would have limited how many wallets a user could back up.
- Built the mobile side in React Native and the server side in Node.js. That covered email or SMS confirmation, more than one backup per user, and a time delay before a restore completes, so a stolen login cannot drain a wallet at once.
- Hardened the Android release for production, and later moved the logic into a shared software kit so other apps could reuse it.

## Result

- Seedless backup and restore shipped in the mobile app.

## What I would do differently

I would write the threat model as a one-page document before the first line of code, and have it reviewed by security. It is easier to agree on what you are defending against than to argue about each design detail.
