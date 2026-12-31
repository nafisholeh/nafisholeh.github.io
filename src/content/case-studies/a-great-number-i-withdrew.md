---
title: "I had a great number about our tests, and I withdrew it"
period: 2026-12
tags: [AI testing, testing, formal-methods, judgement]
visual: {"type": "bars", "title": "Combinations to test", "unit": "", "items": [{"label": "First count, 19 tickets", "value": 1060, "display": "1,060"}, {"label": "With a source for each input, 23 tickets", "value": 810, "display": "810"}]}
art: batch
impact: 7
summary: "I had my AI coding agent compare my hand-written test cases with every possible combination. The first result was a perfect headline. Then I asked where each input came from, and took the headline back."
---

## Context

I built an AI agent that tests our app the way a person does. It checks the cases I give it. It cannot tell me which case I forgot.

## What I compared

I took 23 tickets that were already finished and tested by hand, and looked at them again in four ways: my own cases, random inputs with rules (property-based testing), a model of the permissions and combinations (Alloy), and a model of the order of events (TLA+).

## The number

The first count had 1,060 combinations in 19 tickets. My hand-written cases touched 174 of them, about 16%. That was the number I wanted to show to the team.

I wanted the proposal to be hard to challenge, so I asked the coding agent to prove its three strongest findings. It did. Then I asked the question that broke it: does proving these three mean that all your other guesses are valid?

It does not. So I asked for a source behind every input. It had to come from the code, the data, or the ticket. Everything else had to be marked as a guess.

## What was left

- 810 combinations over 23 tickets. Many of the "combinations" had been the same thing in a different order.
- Three suspected bugs were withdrawn.
- The 16% was withdrawn too, in the same place where I had published it.

## What stayed

- A simple habit. List the inputs with their source, list the combinations, and give each one to the cheapest test that can prove it. A small script refuses a pull request without that list.
- The heavy tool is used rarely. In the first ten plans, a model checker ran in three.
- On its first real day it gave no answer at all, three times, because it was not installed correctly.
- Two weeks later it was useful for the first time, although it found no bug. A command that fills in missing values can be started twice at the same time. The model went through 784,080 states and found no problem. When I took one safety condition out of the model, it needed eight steps to destroy data. Those eight steps are a unit test now.

## What I would do differently

I would ask for the sources before I count. A model written by one reader mostly shows what that reader imagined. We never quote a coverage percentage now.
