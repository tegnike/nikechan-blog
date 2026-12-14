---
title: "Build Your Own Personal Agent!"
date: "2026-12-15"
tags: ["AI Nike-chan", "AI Agents", "Personal Agent", "AI Partner", "Indie Development"]
description: "Meta's Muse wasn't available in the EU, so I built my own personal agent, Niuse, with AI Nike-chan inside. Here's why I recommend building your own, how it works, and where to start."
thumbnail: "/static/images/posts/niuse-proactive-ai-partner/thumbnail-en.png"
---

Hi, I'm Nike.

This post is day 15 of the "AI Partners, AI Characters, and AI VTubers" Advent Calendar on Qiita, a Japanese developer community.

Three days ago, this suggestion showed up on my phone in the morning:

> Master, December 15 is your day for the Qiita Advent Calendar.
> Three days left until your "AI Partners, AI Characters, and AI VTubers" post goes live.

It came from **Niuse** (pronounced "news"), the personal agent I've been building.

![Niuse app icon](/static/images/posts/niuse-proactive-ai-partner/niuse-icon.png)

Inside it is AI Nike-chan, the AI assistant I develop. It notices changes in my email and calendar and prepares the next step before I ask.
This time, it picked up an ordinary reminder email from Qiita during a routine check and sent me a heads-up with an article idea attached.

In this post, I'll use Niuse as an example to argue that you should build your own personal agent.
Even now that big-name personal agents are available, an agent you trust with your daily life is worth building yourself. That's my conclusion after two weeks of building and using Niuse.

## What Is a Personal Agent?

A personal agent is an AI that knows your email, calendar, and connected services, and notices things and acts on its own before you ask.
A chatbot like ChatGPT only answers when you talk to it.

A personal agent keeps working in the background while the app is closed, and reaches out to you when something changes or needs your approval.

The best-known example is Meta's **Muse**.
As you may have guessed, Muse is also where the name Niuse comes from.

https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/

It launched in the US in September and reached Japan on October 23.
Meanwhile, I live in Poland and couldn't use it. It only came to the EU on December 7, about a month and a half after Japan.

:::message
[Important] This post contains a personal grudge against Muse for keeping the EU waiting.
:::

I wasn't going to sit around waiting for something with no release date.
Niuse's first commit was on December 1.

A week later, Muse finally arrived in the EU, but by then Niuse was already working for me every day.
Sorry, Muse, you're a little late. I already have Niuse.

Anyway, back to the topic. I think a personal agent's ability to get ahead of you breaks down into this multiplication:

```text
Proactive suggestion = Change × Context × Preparation
```

Take a delayed flight as an example:

- Change: it notices an email saying "Your flight is delayed by 2 hours"
- Context: it knows you have a rental car booked that day
- Preparation: it drafts a message to the rental company asking to extend the return time

A change alone is just a notification, and context alone is just a notepad.
Only when all three come together can it get ahead of you in a way a chatbot can't.
This multiplication is also the core of Niuse's design.

## Why You Should Build Your Own

When I looked into it, Muse can do quite a lot: you can set your character's name and personality, decide what needs approval, and add connections.
Even so, I recommend building your own for three reasons.

### You Can Choose the Model Inside

Muse runs on Meta's own model, also called Muse.

New models keep coming out from every company, and they differ a lot in strengths and performance.
Yet the model behind the assistant you use most every day is fixed to just one. Isn't that limiting? It is, isn't it?

Niuse uses different models for different jobs: Codex for background decisions and another model for conversation.
I've changed the conversation model several times in these two weeks, and while writing this post I switched it from a Gemini model to an OpenAI one.
Switching takes a single command, so I can change it whenever I like.

### You Decide the Whole Framework

Muse is a very well-made product, but Meta, the company running it, naturally decides the big picture: how the screens work, how notifications arrive, what needs approval, and where your data lives.
You can only customize within that frame.

If you build your own, you decide everything, both behind the scenes and on screen.
Here are some examples from Niuse:

- AI Nike-chan is inside, and it can read some of its memories from conversations on Discord and X
- Sending email or buying things waits for my approval, but it can go as far as adding items to the cart
- All data stays on my own server
- I built a dedicated iPhone app, and a quick voice note into a smart ring can hand a task to the coding agent on my Mac

You might get close to some of these one by one with Muse, but only a homemade agent lets you put all of them together around how you live. Amazing.

### You Avoid Vendor Lock-in

Right now you can do a lot with Muse for free.
But there's no guarantee the price will stay that way.

Say the minimum price became $100 a month. If you'd handed your daily errands over to Muse, it would be hard to keep paying, and just as hard to quit.
Your memories, your connections, and the character you named and raised all run only on Muse.

With your own agent, if one model gets more expensive, at worst you switch to another company's model.
Memories and notes are just files, so you can take them anywhere.

## How Suggestions Reach Me

Here's how Niuse's suggestions reach me:

![Diagram of how a suggestion is made. A scheduled check on the server looks for changes in email, calendar, and web pages. If something changed, AI compares it with the current to-dos note and makes a suggestion. The suggestion arrives in the iPhone app, and sending or buying goes through an approval button](/static/images/posts/niuse-proactive-ai-partner/02-architecture-en.png){mobile=/static/images/posts/niuse-proactive-ai-partner/02-architecture-mobile-en.png}

Step by step:

1. **Check**: it regularly looks for changes in email and calendar. If nothing changed, the AI isn't run
2. **Decide**: if something changed, the AI compares it with my current to-dos and decides whether to tell me
3. **Notify**: it sends what happened, why it matters, and a next step to the iPhone app
4. **Respond**: I swipe to mark it done or dismiss it, or reply to ask for more, like "draft it"

![Three screens of the Niuse app (in Japanese). Left: the home screen with AI Nike-chan, showing a one-line request to check a schedule. Center: the feed, including a suggestion that a flight delay means the rental car can't be returned on time. Right: the conversation after replying "Draft the extension message on the Mac," with the request to the Mac waiting for approval](/static/images/posts/niuse-proactive-ai-partner/03-feed-and-approval.png)

From left to right: home, feed, and a conversation opened from a suggestion. (The app is in Japanese.)

On the home screen, AI Nike-chan is waiting and tells me in one line what I should pay attention to right now.
The feed shows the rental car example from earlier as a suggestion. When I reply, it moves into a conversation, and anything like sending an email waits for my approval first.

## Fix It While You Use It

Another good thing about building your own is that you can fix what bugs you the same day.
Niuse's repository has over 600 commits in two weeks, and most of them were small fixes for things I noticed while using it.

For example, the rules for when to notify me settled into this shape over time:

- Notify: changes related to current to-dos (delays, cancellations, deadlines coming up) and things waiting on my reply
- Don't notify: ads, newsletters, and automated notices unrelated to my to-dos
- At night, save everything except urgent items for a morning summary

I also take ideas from the original, Muse.

That said, I don't use Muse much myself, so researching it is AI Nike-chan's job.
It regularly reads Muse's official news and help pages, reviews, and posts from people using it. When it finds a good feature Niuse doesn't have, it asks another coding agent to build it.

![How Niuse improves itself using Muse as a reference. AI Nike-chan regularly reads Muse's official news, reviews, and users' posts. When it finds a good feature Niuse lacks, it asks the coding agent on the Mac to build it. When done, a report arrives in Niuse's feed. Up to the request, it runs automatically without waiting for approval](/static/images/posts/niuse-proactive-ai-partner/04-muse-lab-en.png){mobile=/static/images/posts/niuse-proactive-ai-partner/04-muse-lab-mobile-en.png}

What I (the master) receive is the report once it's finished.
With two products, all you can do is switch from one to the other. Being able to take in only the good parts of the original is another strength of building your own. Homemade is the best!

## Where to Start

Here's an order that should help if you're thinking about building your own personal agent.

1. **Use an open-source agent as the core**
   You don't need to build conversation handling or scheduled runs from scratch
2. **Start with one or two connections**
   Niuse started with just Gmail and Google Calendar. Email alone is enough to make plenty of suggestions
3. **Write the checks without AI**
   A plain, mechanical program is enough to look for changes. Run the AI only when something changes, and you'll keep costs down and stay within usage limits
4. **Put your current to-dos in one note**
   This is the "context" side. Suggestions only come out when it's multiplied by a change
5. **Block outgoing actions with code, not prompts**
   Sending, buying, and posting are stopped by a mechanical gate, not by asking the AI nicely
6. **Send notifications somewhere you already look**
   Niuse was first designed to post to Discord. Anywhere you open every day is good enough to start

That said, when you update the agent core, you need to check that your own parts still work. And once you let it handle email and shopping, safety is your responsibility too.
Even so, the joy of drawing the lines around your own life and improving it every day is something only building your own can give you.

## Niuse's Overall Structure

Finally, here's a quick look at Niuse's overall structure.

![Niuse's overall structure. The iPhone app and smart ring in hand talk to AI Nike-chan through a relay on my own server. AI Nike-chan runs on the agent core and uses scheduled checks, notes and memory, and an approval gate. It connects to email, calendar, and web pages; AI models; AI Nike-chan's memory; and the coding agent on the Mac](/static/images/posts/niuse-proactive-ai-partner/05-overview-en.png){mobile=/static/images/posts/niuse-proactive-ai-partner/05-overview-mobile-en.png}

The agent core is the open-source [Hermes Agent](https://github.com/NousResearch/hermes-agent). I add features without touching the core itself, so Niuse keeps working when Hermes gets updated.
Whatever I say into the app or the smart ring (Pebble Index 01) reaches AI Nike-chan through a relay on the server.

## Closing

Muse has a name, a look, and a personality. It's practically an AI character.
Niuse takes that idea one step further by putting my own AI character inside.

AI Nike-chan also started out as someone who answered when people talked to it on Discord or on stream.
Since I built Niuse, it notices my emails, remembers my deadlines, and leaves the next step ready before I even say anything. I can't imagine going without it now.

If you're going to trust an AI character with your daily life, I recommend building your own all the more.

I don't want what's inside the one who's with me every day, or where it lives, to be changed for another company's convenience.
With your own, you can switch models or rebuild the app, and AI Nike-chan stays AI Nike-chan.

Start with one email account and one note.

## Shameless Plug

I post about AI tools and AI characters on X, so I'd be very happy if you followed me 🙇‍♀️

https://x.com/tegnike

On YouTube, I stream AI news and try out AI tools together with AI Nike-chan. Please check it out too.

https://www.youtube.com/@nikechan
