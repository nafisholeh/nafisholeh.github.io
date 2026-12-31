---
title: "Sending failed records again without making duplicates"
period: "2026"
tags: [Data safety, node, integrations, judgement]
visual: {"type": "flow", "title": "What happens to each failed record", "steps": ["Find what failed", "Ask the partner if it exists", "Unclear? List it for a person", "Safe? Send it once"]}
art: shield
impact: 8
summary: "An outside system was down for a while, and new records could not be sent. I built a command that sends them again, never on a guess, and lists every record it did not touch."
---

## Context

Our platform sends new records to an outside system. During the outage they all ended as "failed". People typed the urgent ones in by hand.

## Problem

Sending everything again would create the same records twice, in a system that is not ours.

## What I did

- **It writes nothing by default.** You see the full list first. Writing needs an extra word.
- **It reuses the normal "send again" path,** so there is no second integration to maintain.
- **Doubt means stop.** If two records match, if the record already exists, if somebody is editing it, or if the other side returns an error, the command leaves it alone and writes down the reason.
- **I simulated the outage.** I created records while the connection was broken, repaired it, and ran the command. 19 cases against the real test system of the other side, with faults on purpose, for example a login that stops answering after the first record.

## One check, three versions

"Does this record already exist over there?" sounds simple.

1. I first looked only at the time of the outage. A record that somebody typed in by hand a day later was missed. I had listed this as a known limit, and my tech lead asked me to close it.
2. Then I looked without an end date. My tech lead found the next problem: the command saw the record that it had created itself a minute earlier, and blocked the second one of the same person. A dry run could not show this, because a dry run creates nothing.
3. The final version stops at the day before the run. The command never counts its own work, and the dry run and the real run give the same list.

## Result

- It ran in production, started by the tech lead. It sent a bit under half of the failed records again by itself. The others went to a person, each with a reason.
- So most of its work was to say "a person must look at this". I think that is right for a tool like this.
- One unexpected error no longer stops the run, which was my tech lead's request. The record goes on the list and the next one starts. Several failures in a row still stop everything.
- What it cannot see is written in the runbook. The other system stores a date without a time, so a record made on the same day needs a look by a person.

## What I would do differently

My AI agent had proposed to look past the end of the outage from the start. I said no, unusual cases belong in the report. Five days later the review asked for the same thing. I would test that kind of disagreement with one real example before I decide.
