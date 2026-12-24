---
title: I thought I had a good idea
description: I built a scam-message checker before I read what already existed. What changed my mind, and why I still have doubts about the idea that came next.
date: 2026-12-06
tags: [product, fintech, research]
---

I got the first version working, and I was pleased with it. You pasted in a suspicious message before sending money, and it told you how risky it looked, what kind of scam it might be and what to do. It had a rule engine, an AI layer and 70 messages I had labelled to test it.

Then I read what the largest e-wallet in Vietnam says about its own fraud work. It says it scores transactions with dozens of models and warns more than ten thousand users a day before a risky transfer.

My first reaction was to look for the difference. There was one: the wallet looks at the transfer, and mine looked at the message. For a while that felt like enough of a reason to carry on.

## The person I had in mind

What bothered me more was a simpler question. Who would actually open this?

To use my checker, you had to stop, doubt the message, remember that a checker existed, and paste the text in. Someone who does all that is already suspicious. They might have been fine without me. The person who really needs help believes the message, and is probably in a hurry because the scammer wants them to be. That person would never open my app.

The wallet doesn't have this problem. It is already there when the money is about to go, and nobody has to remember it. So it wasn't only that they had more models than I did. They could reach people at the right moment, and I couldn't.

I had spent my time on whether the checker gave the right answer. I hadn't asked whether anyone would be there to read it.

## What happens afterwards

I started reading press reports of scam cases, this time about what happens **after** the money has left.

One stayed with me. A woman who had lost 346 million ₫ asked the receiving bank to freeze it. The bank would not do that on her request, and told her to go through her own bank. I kept thinking about the time that takes, because scam money can move through several accounts within hours. In other cases, someone offered to get the money back, and scammed the victim again.

These people were different from the user I had imagined. They already knew something was wrong. They were looking for help, and they were the ones carrying the story from the bank to the police and back.

That question eventually became [Kip](/work/kip/): a way for a victim to get a complete report to their own bank fast, and to see who is acting on it.

## What I'm still not sure about

I would like to say the second idea fixed what was wrong with the first. It only fixed part of it. A person who has just lost their savings is not going to search for a new app either. I think Kip only makes sense inside something they already have, like their bank's own app, and that is not something I can decide.

I also have to be careful with "I found a gap". I found a lot written about warning people before a transfer, and much less about helping them afterwards. That may mean nobody is working on it. It may also mean the banks are, and don't write about it. I have read about these cases, but I haven't talked to a victim or to anyone who takes those calls.

## Why I kept going as long as I did

The first project was further along than the second for a while, and that made it hard to drop. Every finished part felt like a reason to finish the rest. But being nearly done only told me how much I had built. It didn't tell me whether anyone needed it.

Next time I would check what already exists before I write any code. An hour of reading would have saved me a day of building.
