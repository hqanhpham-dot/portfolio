---
title: I spent a day building a scam checker, then dropped it
description: I started building a scam-message checker. Then I read what a large e-wallet already does to warn people, and it led me to a different question.
date: 2026-12-06
tags: [product, fintech, research]
---

My first portfolio idea for fintech was a scam checker: paste a suspicious message before you send money, and get a risk level, the likely scam and what to do. I got a first version working. It had a rule engine, an AI layer and a test set of 70 labelled messages.

Then I read what the largest e-wallet in Vietnam says about its own fraud work. It says it scores transactions with dozens of models and warns more than ten thousand users a day before a risky transfer.

That is not quite the same product. The wallet looks at the transfer, and mine looked at the message. But both try to stop someone before they pay, and the wallet can do it inside the app, just before the money goes. Mine only worked if someone was already suspicious enough to stop and paste the message in. I could have kept building it, but I couldn't see why many people would use it.

## A different question

So I asked what happens **after** the money has left, and read press reports of scam cases in Vietnam.

In one of them, a woman who had lost 346 million ₫ asked the receiving bank to freeze the money. It would not do that on her request, and told her to go through her own bank. Meanwhile, scam money can move through several accounts within hours. In other cases, someone offered to get the money back and scammed the victim a second time.

I found a lot about warning people before a transfer, and much less about helping them afterwards. The victim was often the one carrying information between the banks and the police. That seemed a better problem to spend my time on. I can't say more than that yet, because I have only read about these cases. I haven't interviewed victims or bank staff.

That question eventually became [Kip](/work/kip/): a way for a victim to get a complete report to their own bank fast, and to see who is acting on it.

## What I'm taking from it

For a while the first project was more finished than the second, and it still was not worth finishing. Next time I would check what already exists before I write any code. An hour of reading would have saved me a day of building.
