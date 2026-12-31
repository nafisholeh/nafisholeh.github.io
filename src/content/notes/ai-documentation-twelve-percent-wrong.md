---
title: "AI-written documentation reads well. About one statement in eight of mine was wrong"
date: 2026-10
topic: Working with AI
rank: 7
from: []
art: docs
summary: "I had 897 statements in AI-written documentation checked against the code. 107 did not match. Then I had the corrections checked, and some of those were wrong too."
---

I used AI to write documentation from source code. The pages were clear, well organised and confident. That is the problem with them. A wrong sentence looks exactly like a right one.

So I had every page cut into single statements. Each statement needed a quote from the code, word for word, with the file and the line. No quote, no pass. A second agent that had not written the page did the checking, and I went through each finding before anything was changed, because the checker is wrong sometimes as well.

| | Statements checked | Did not match the code |
| --- | --- | --- |
| First round of pages | 412 | 56 |
| Second round of pages | 485 | 51 |
| Together | 897 | 107, about 12% |

The part that surprised me came after. We had rewritten 54 statements, and I asked for those to be checked again. Six of them were still wrong. That is about the same error rate as the first draft. A correction is new text that nobody has checked yet.

## Where the mistakes hide

After two rounds I know which sentences to distrust.

"Only", "never", "every". Each of these claims something about code you have not looked at. Before I keep the word, somebody has to look for the second path.

"Nothing records this." Very often something does, one layer up.

What the screen shows and what the server returns are two different facts, and the AI likes to use one as proof for the other.

A test that only checks for a success message does not prove what the page says it proves.

## Is 12% bad?

I do not know how many mistakes I would make in 897 statements. Probably not zero. The difference is that when I am unsure, my sentence sounds unsure. The AI writes the wrong 12% in the same calm voice as the rest, so the reader has no chance to notice.

That is why I would not publish AI-written documentation without this step, and why I treat a caption under a screenshot as a claim too.

## Limits

These are two rounds on two systems I know, with AI doing most of the checking. Your number will be different. Count it before you trust it.
