---
title: "A report download that failed above 10,000 records, and now does 175,000 in 90 seconds"
period: 2025-05
tags: [Speed, node, background-jobs, excel, performance]
visual: {"type": "bars", "title": "Time to export 175,000 records, one change at a time", "unit": "", "items": [{"label": "Small batches", "value": 3, "display": "3 min"}, {"label": "Plus a database index", "value": 1.5, "display": "1.5 min"}, {"label": "One big query (dropped)", "value": 2.4, "display": "2.4 min"}, {"label": "Final version", "value": 1.42, "display": "1.4 min"}]}
art: export
impact: 9
summary: "Above 10,000 records, downloading a lead report failed and slowed the server down for everybody. I moved the work to the background and sent the file by email. Now 175,000 records take about a minute and a half."
---

## Context

Sales teams download their leads as a spreadsheet, for reporting and when a new dealership is onboarded. Some accounts have a lot of records.

## Problem

Above about 10,000 records the download failed with a server error. Worse, building the file used so much of the server that other users' requests slowed down or failed while it ran.

## Options I weighed

- **Make the one big request faster.** This helps, but a long request still ties up the server and still times out for the biggest accounts.
- **Build the file in the background and send it when ready (chosen).** The user gets an immediate answer, and the server works through the data in small batches.

## What I did

- Timed every stage before I changed anything. With 8,000 records, building the rows took 83% of the time and the database only 5%.
- Read the records in batches instead of all at once, and added the database index the query needed.
- Changed one thing at a time and kept the numbers. Reading everything in one big query made it slower again, so I dropped that idea.
- Moved file building into a background job that emails the finished spreadsheet, or emails a clear error if something fails.
- Changed the screen to say "we will email you" instead of a spinner that never ends.
- Found every other export that could hit the same limit and applied the same fix, not only the one in the ticket.

## Result

- Before, the download failed above 10,000 records. Now 26,000 records take about 15 seconds, and 175,000 take about a minute and a half.
- The job gives way to other requests between batches, so people can keep working while a file is built.

## What I would do differently

The job still runs inside the web server process. I raised a follow-up to move it to a separate worker, so a very large export can never affect live users.
