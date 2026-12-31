---
title: "My rules for a script that touches live data"
date: 2026-11
topic: Engineering judgement
rank: 6
from: []
art: database
summary: "I have written a few scripts that repair real records. Each one was stricter than the one before."
---

The first one only counted the records before and after. These are the rules I have now.

**It writes nothing by default.** You start it, and it tells you what it would do. Writing needs an extra word on the command line.

**It says who and how many first.** Which company, which values, how many records. One second of reading can save you when you are connected to the wrong database.

**It refuses when it is not sure.** A blank value or a name it does not know is an error with a plain message, and nothing is written. If a record is unclear, it goes on a list for a person.

**The second run changes nothing.** If the first run changed 39 records, the second one must say 0. If it does not, I do not understand my own script.

**"I do not know" is not "nothing".** One of my scripts asked another system for a missing value. When that system did not know the customer, I saved "no value". The next run then skipped that record for ever, even when the answer was there. Now it saves nothing and asks again next time.

**It must not count its own work.** A script that looks for existing records can find the ones it has just made. So it may only count records from before the run. A dry run does not show this, because a dry run creates nothing.

**It leaves a report.** One file per run, never overwritten, with a reason for each record it did not touch.

## After the run

I open a few records in the real app. One time a colleague ran my script, and the log said "matched 21, modified 21". I opened nine of them on the screen, and they still had the old value. A log proves what the script did to the database it was connected to. It does not prove that your users look at the same one.

I reported both, the log and the screen, and did not write "done".
