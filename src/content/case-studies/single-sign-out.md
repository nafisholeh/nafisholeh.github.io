---
title: "Sign in once, sign out everywhere, across two products"
period: 2026-08
tags: [Security, oidc, sso, session-management, architecture]
visual: {"type": "flow", "title": "Sign out once, everywhere", "steps": ["User signs out of product A", "A tells B directly, server to server", "B ends its session too"]}
art: shield
impact: 7
summary: "Users moved between two of our products with separate logins. I mapped why, gave the business clear options, and built sign-out that ends the session in both products at once."
---

## Context

Staff use a main platform and a separate CRM. The main platform can already act as the sign-in provider for the CRM, using the OpenID Connect standard.

## Problem

- Users were asked to log in again when they opened the CRM from the main platform.
- Signing out of one product did not sign you out of the other. On a shared computer, that leaves a session open.

## What I did

- **Traced the cause in both codebases.** The second login was not a missing feature. It came from how the two products were connected, so the lightest fix was a setting.
- **Wrote an options report for the business analyst.** It covered five options for the login and four for the credentials, each with pros, cons and the exact code behind the finding. The lightest option was configuration only, with no new code.
- **Built single sign-out.** My first design was not the standard way. A senior colleague pointed that out, and I rebuilt it with "back-channel logout": when somebody signs out of one product, the other product is told directly, server to server, and ends its session too. I built both sides, with integration tests for delivery.
- **Hardened the CRM side.** A rejected credential no longer fails the whole request.

## Result

- Signing out of either product now signs you out of both.
- The business analyst had every option, its cost and the code behind it in one document.

## What I would do differently

I would write the options report before the first ticket is estimated. It turned a vague "make login seamless" request into a decision the business could make in one reading.
