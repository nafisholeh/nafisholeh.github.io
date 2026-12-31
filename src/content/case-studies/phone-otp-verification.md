---
title: "Sales staff called wrong numbers, so customers now confirm theirs with a code"
period: 2025-05
tags: [Lead quality, react, node, otp, ux]
visual: {"type": "flow", "title": "Phone check before a lead is saved", "steps": ["Customer types a phone number", "Code sent by SMS", "Customer enters the code", "Lead saved with a verified number"]}
art: phone-code
impact: 8
summary: "I added a one-time code check on customer phone numbers in lead forms. On these forms the customer now confirms the number with a code before the lead is saved."
---

## Context

Customers fill in web forms to ask for a test drive or a quote. Sales staff then call them back.

## Problem

Many submitted phone numbers were wrong: typos, fake numbers, or numbers that belonged to someone else. Sales staff wasted calls, and real customers were never reached.

## Constraints

- Customers fill in these forms without an account, so the check could not require a login.
- It had to stay easy on a phone, where most people fill in the form.
- Some forms need the check and some do not, so it had to be a setting per form.

## What I did

- Built the full flow, front end and back end: send a code by SMS, enter it, see "Verified".
- Planned the awkward paths before writing code, and tested each one:
  - a wrong code, and a limit on wrong tries;
  - a countdown before "resend" is allowed;
  - the customer changes the number after verifying, so everything resets;
  - the customer closes the window halfway, so the form remembers and lets them finish later.
- Made the check a per-form setting, kept in step with the module-level setting.

## Result

- On these forms, every saved lead has a phone number that the customer confirmed.
- By my estimate, valid leads turned into sales about 10% more often. I have no exact count from before and after.

## What I would do differently

I would measure how many customers abandon the form at the code step from day one. A check that blocks fake numbers can also block impatient real customers.
