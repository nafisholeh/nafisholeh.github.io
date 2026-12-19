---
title: "Bringing a payment flow inside the app, and fixing the crash it caused"
period: 2022-09
org: Exodus
tags: [Mobile, ios, android, react-native, debugging]
visual: {"type": "flow", "title": "Buying without leaving the app", "steps": ["Tap buy", "App checks the browser version", "Pay inside the app", "Return to the wallet, crash fixed"]}
art: phone-app
impact: 4
summary: "Buying crypto sent users out to an external browser and back. I moved the flow into the app, wrote native code to check browser versions on both platforms, and fixed an iOS crash on the way back."
---

## Problem

The payment partner's flow opened in the phone's external browser. Every switch between apps is a chance for the user to give up. Moving the flow inside the app needed native work on both platforms, and the work had stalled on a problem in an external library.

## What I did

- Wrote a small iOS native module to read the in-app browser version, and parsed the browser details on Android, so the app only uses the in-app flow where it is supported.
- Debugged a crash when the user returned to the app after paying. In Xcode I found the missing handler for incoming links and added it, which fixed the crash on every iOS version from 9 up.
- Finished the in-app browser work after it had been blocked by the external library.

## Result

- Users could complete a purchase without leaving the wallet.
- The return-to-app crash was fixed on every supported iOS version.

## What I would do differently

I would agree on the conversion metric with the product team before the release, so the result could be shown with the team's own numbers.
