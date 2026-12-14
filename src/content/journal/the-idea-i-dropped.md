---
title: The idea I dropped, and why the second one was better
description: I started building a scam-message checker for e-wallets. A day of research showed the market leader already does it at scale, and pointed me to a gap nobody was working on.
date: 2026-12-06
tags: [product, fintech, research]
---

My first portfolio idea for fintech was a scam checker: paste a suspicious message before you send money, and get a risk level, the likely scam and what to do. I built it. It worked. It had a rule engine, an AI layer and a test set of 70 labelled messages.

Then I read what the largest e-wallet in Vietnam says about its own fraud work. It already scores transactions with dozens of models and warns more than ten thousand users a day before a risky transfer. My checker was a smaller version of something that already existed.

## Where nobody was looking

So I asked a different question: what happens **after** the money has left?

The answer, from the reports I read, was uncomfortable. A victim calls a hotline, is told to go to the police, waits for a document, and only then does the bank-to-bank request start. Meanwhile the money moves through several accounts within hours. Nobody tells the victim where their case stands, and that silence is exactly where "recovery" scammers step in.

That question eventually became [Kịp](/work/kip/): a way for a victim to get a complete report to their own bank fast, and to see who is acting on it.

## What I'm taking from it

- **Check the market before you fall for your own idea.** An hour of reading would have saved me a day of building.
- **A working prototype is not the same as a good bet.** The first project was more finished than the second for a while. It still was not worth finishing.
- **The interesting problems are often at the handoffs** between people and institutions, not inside a single screen.
