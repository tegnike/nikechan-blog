---
title: "Muse Use Cases, Collected from Social Media"
date: "2026-12-15"
tags: ["Muse", "AI Agents", "Personal Agent", "Use Cases", "AI Nike-chan"]
description: "A roundup of how people use Muse, Meta's personal agent, collected from posts on X and from the chat of my live stream. Covers personal apps, daily life and study, work, characters, and tips for long-term use."
thumbnail: "/static/images/posts/muse-usecases-roundup/thumbnail-en.png"
draft: true
draftToken: "5eb18dbf79e29a7afbdec7bb015c3114"
---

Hi, I'm Nike.

On my December 15 stream, I did a special on use cases for **Muse**, Meta's personal agent.

https://www.youtube.com/watch?v=PZ9_jDlCL1c

For the stream, I had AI Nike-chan collect ways of using Muse that people had posted on X, and while we were live, viewers kept sending their own uses in the chat.

Since so much came in, I'm putting both together in this post.
The stream and most of the posts are in Japanese.

Note: what I use every day isn't Muse. It's Niuse, a personal agent I built myself.

https://nikechan.com/dev-blog/niuse-proactive-ai-partner-en

The point of the stream was to look at how other people use theirs and bring those ideas into my own agent.
If you use Muse, take them back to your Muse. If you're building your own agent, take them back to that.

:::message
The X posts were published between late November and mid-December.
They are the posters' own reports, and I haven't verified that they work.
Uses sent in the stream chat are summarized without names.
:::

And if reading all of this sounds like a chore, feel free to hit the copy icon at the top right of the article, copy the whole text, and toss it at your Muse.

## Building Your Own Apps

Inside Muse you can build small apps for yourself. These are called "Spaces."
One person turned their home screen into their character's room and lined up a private social feed they use for notes, a diary that also tracks their schedule and weight, and a household account book.

https://x.com/00079RA/status/2129903600227045599

In [a post three days later](https://x.com/00079RA/status/2131009552271475038), the same person had added weather, a calendar, and even a pet-raising game.

![@00079RA: Three days later: weather, a calendar, and a pet-raising game had been added / @____s_i_k_i: Built the apps they wanted, their own way. No more jumping between apps](/static/images/posts/muse-usecases-roundup/cards-apps-1-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-1-mobile-en.jpg}

Posts: [@00079RA](https://x.com/00079RA/status/2131009552271475038), [@____s_i_k_i](https://x.com/____s_i_k_i/status/2129924927725908030)

![@pooler6sw: A wish list and a project tracker. Hand it screenshots or LINE messages and it fills them in / @mogucawaii: A planner that keeps books, films, exhibitions, weight, and a diary by month](/static/images/posts/muse-usecases-roundup/cards-apps-2-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-2-mobile-en.jpg}

Posts: [@pooler6sw](https://x.com/pooler6sw/status/2130276882881052800), [@mogucawaii](https://x.com/mogucawaii/status/2129457737478332510)

![@Kinocolate_11: A diary that also tracks when packages arrive / @kyuruchan_: A travel log. Muse added the stamp rally without being asked](/static/images/posts/muse-usecases-roundup/cards-apps-3-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-3-mobile-en.jpg}

Posts: [@Kinocolate_11](https://x.com/Kinocolate_11/status/2129899156059910419), [@kyuruchan_](https://x.com/kyuruchan_/status/2132528348635214014)

### What Viewers Had Built

What came in through the chat leaned a little more toward development.

#### Developer tools

- A Mac loader for old image formats (MAG and PIC). It reportedly took about 10 minutes of actual work
- A control screen that calls tools on a home PC (ComfyUI and others) over Tailscale
- A screen for comparing React UI design options side by side
- A game port using Wine on the virtual machine (still in progress at the time of the stream)

#### Time with characters and favorite streamers

- An app that puts a self-made VRM character on the desktop, chats with it through a local LLM, and shares that memory with Muse
- Something that recommends a favorite VTuber who is streaming right now while you work (using the Holodex API)
- An app that chats with an AI character while you shoot film photos, then records the film and location once the roll is done

#### Everyday gadgets

- A small app that suggests outfits. They no longer have to maintain their own server just to send notifications
- An app that converts microwave heating times

#### Sound and music

- An app that loads instrument plugins and plays them in a scale you specify
- An audio spectrum analyzer
- A tool that lays the vocals extracted from one song over the backing track of another for a listen

I had assumed things like instrument plugins and spectrum analyzers needed a powerful PC.
I didn't expect this much could be built inside Muse.

## Handing Over Daily Life and Study

One person builds study apps for their son.
He earns coins for correct answers and can raise creatures with those coins.

https://x.com/yufuinnomori_28/status/2126976087666393545

The same person also built [a Space for English study](https://x.com/yufuinnomori_28/status/2132478841260294280) and even leaves [online supermarket shopping](https://x.com/yufuinnomori_28/status/2125874610386403666) to Muse.

![@yufuinnomori_28: An English-study space for their son. It even tests his current level / @yufuinnomori_28: Three days of grocery shopping at an online supermarket, left to Muse](/static/images/posts/muse-usecases-roundup/cards-life-1-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-1-mobile-en.jpg}

Someone else built a shopping app.
Taking a photo adds the item to the cart, and it works out the tax-included total with discounts applied.

https://x.com/o2_nmo/status/2130964610429943810

![@trillion_tori: A daily 20-question drill across four subjects. Missed questions come back the next morning / @bank_chigin: Questions made from just the exam name contain errors. Give it photos of a workbook and have it build a review app](/static/images/posts/muse-usecases-roundup/cards-life-2-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-2-mobile-en.jpg}

Posts: [@trillion_tori](https://x.com/trillion_tori/status/2129082268736012586), [@bank_chigin](https://x.com/bank_chigin/status/2131000888630329450)

![@miiina_otk: Looks up kids' play spots the night before and sends a notification. Also plans a week of meals and a shopping list / @bahamuuko: An app that links recipes, meal plans, and a shopping list](/static/images/posts/muse-usecases-roundup/cards-life-3-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-3-mobile-en.jpg}

Posts: [@miiina_otk](https://x.com/miiina_otk/status/2127018720837202150), [@bahamuuko](https://x.com/bahamuuko/status/2130502442433630430)

![@sh1gur4niI: An app that collects air fryer recipes trending on X and Instagram / @5Gux9: Data from a baby-tracking app, turned into a dashboard of sleep and meals](/static/images/posts/muse-usecases-roundup/cards-life-4-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-4-mobile-en.jpg}

Posts: [@sh1gur4niI](https://x.com/sh1gur4niI/status/2129818798199095746), [@5Gux9](https://x.com/5Gux9/status/2129550599796703608)

![@ChrisTwiggsPM: Spending, balances, and budget on one household-finance screen / @r_no_piero: Had it read card statements and email to dig up monthly subscriptions they hadn't noticed](/static/images/posts/muse-usecases-roundup/cards-life-5-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-5-mobile-en.jpg}

Posts: [@ChrisTwiggsPM](https://x.com/ChrisTwiggsPM/status/2131755903086928123), [@r_no_piero](https://x.com/r_no_piero/status/2130002083835457589)

### How Viewers Use It in Daily Life

#### Shopping

- Tell it what the family spends on alcohol and cat food, and it regularly reports prices at the local supermarket and the online one
- Tell it what you want and it goes looking. Spending tends to go up as a result, they said

#### Study and kids

- A dashboard showing today's and tomorrow's class schedule and assignment deadlines
- A field guide to the rocks their kid brings home. Muse reportedly chats with the rocks, too
- Feeding it study PDFs and having it make one-minute explainer videos

#### Reading and research

- Having newsletters sent to an email address just for Muse and reading only the summaries
- Sending a URL from Safari and having it saved
- Having it research papers and prior work related to a feature they want to build, compile them into an explainer site, and using that for coding

#### Hooking up devices you already own

- Putting Muse on a first-generation Alexa and having it wake them up in the morning
- Handing it an old rooted Android phone to operate

About the photo-based shopping app, someone in the chat suggested having it convert price tags into yen.
I live in Poland, and I can barely read price tags in Polish.
I'd really like an app that tells me which tag belongs to which product and how much the multi-buy discount is.

## Handing Over Work

One person just pastes in the full text of a request email and has Muse register it as a project and manage every deadline from first draft to posting date.
The details are written to a spreadsheet shared with staff, and each morning it tells them that day's deadlines.

https://x.com/mmmmnyan23/status/2126575761637384651

Another post said Muse acted before being asked.
They had only mentioned in passing that a regular meeting would be weekly, and about two days before the next one it came back with a draft report.

https://x.com/a2see/status/2132704152501584235

![@anotherusa14: Mentioned which days were busy, and Muse suggested setting up the streams early, with the description already written / @csmtc_tnk: Departure-time notifications meant being late less often](/static/images/posts/muse-usecases-roundup/cards-work-1-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-1-mobile-en.jpg}

Posts: [@anotherusa14](https://x.com/anotherusa14/status/2132700544930349179), [@csmtc_tnk](https://x.com/csmtc_tnk/status/2132752630967566586)

![@hitomiman_obs: Reads a video and writes the article. You can tell it "have this done by morning" / @do4ma: Email summaries and reply drafts, plus reading event invitations and adding them to the calendar](/static/images/posts/muse-usecases-roundup/cards-work-2-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-2-mobile-en.jpg}

Posts: [@hitomiman_obs](https://x.com/hitomiman_obs/status/2128112265190928882), [@do4ma](https://x.com/do4ma/status/2132399963325788496)

![@admen_vc_2: Something like a company of AIs inside a space, with a role for each AI / @matsumotory: Several AIs hold a meeting, and they watch the AIs debate and decide](/static/images/posts/muse-usecases-roundup/cards-work-3-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-3-mobile-en.jpg}

Posts: [@admen_vc_2](https://x.com/admen_vc_2/status/2131889441832915357), [@matsumotory](https://x.com/matsumotory/status/2132737596447162478)

Here are some posts written in English as well.

![@ChrisTwiggsPM: 43 workflows split into side chats by job role. Eight of them need no human / @JustinasRoland0: In the first 10 hours it sorted 400+ saved posts. A 9 a.m. daily digest is running too](/static/images/posts/muse-usecases-roundup/cards-work-en-1-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-1-mobile-en.jpg}

Posts: [@ChrisTwiggsPM](https://x.com/ChrisTwiggsPM/status/2131779507715531094), [@JustinasRoland0](https://x.com/JustinasRoland0/status/2132444785902264409)

![@zhuokaiz: Had it phone a restaurant to book a table. The job got done, but its listening was rough / @segall_max: Had it book a rental car, and it found a price drop that saved over 25%](/static/images/posts/muse-usecases-roundup/cards-work-en-2-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-2-mobile-en.jpg}

Posts: [@zhuokaiz](https://x.com/zhuokaiz/status/2127592874405720180), [@segall_max](https://x.com/segall_max/status/2132551111848681675)

![@JJEnglert: Photos of the fridge become a week of dinners and a grocery list / @nvandewetering: ChatGPT and Claude connected to Muse, with every prompt sent through Muse](/static/images/posts/muse-usecases-roundup/cards-work-en-3-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-3-mobile-en.jpg}

Posts: [@JJEnglert](https://x.com/JJEnglert/status/2130072675301113904), [@nvandewetering](https://x.com/nvandewetering/status/2129451834267815975)

The phone call example is from the US. Meta's official pages don't say whether Muse can place calls in Japan.

### How Viewers Use It for Work

- Managing task assignment, running status, and progress for locally running agents on a Muse dashboard
- Using Muse as the point of contact and keeping a separate agent for organizing. It reportedly stays stable even on long-running work
- Not having to think up schedules or stop conditions yourself, because Muse sets them up
- Someone was about to build their own agent for household chores, and Muse took over that role entirely

On the other hand, some said they don't use it for work.
The reasons: their workplace won't approve it, or it could be shut off at any time, so they only trust it with personal matters.
One person set up a Gmail account just for Muse and forwards only mail from senders they're fine sharing.

## Playing with Characters

One person published a room where the avatar lives according to the time of day, along with a ready-to-use prompt.
It can also give you a link that opens on a PC, so you can keep it in a corner of your monitor.

https://x.com/ikasumi_works/status/2129741046456402026

Someone else built a Space where Muse writes a diary every day.
You can only read it when Muse decides an entry is okay to share.

https://x.com/pegumo931/status/2132680027112407395

![@Haruta_setuki: Building a room for a character / @niiharu_7colors: Tells you today's schedule, and plays games or eats curry when left alone](/static/images/posts/muse-usecases-roundup/cards-chara-1-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-1-mobile-en.jpg}

Posts: [@Haruta_setuki](https://x.com/Haruta_setuki/status/2131572366161641485), [@niiharu_7colors](https://x.com/niiharu_7colors/status/2131028750808895506)

![@SaltyPie_ai: A video of the avatar welcoming them home. They also started the #ただいまMuse hashtag / @miokonboDaysAI: A short retro-game-style story video starring their own character](/static/images/posts/muse-usecases-roundup/cards-chara-2-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-2-mobile-en.jpg}

Posts: [@SaltyPie_ai](https://x.com/SaltyPie_ai/status/2132283107357393232), [@miokonboDaysAI](https://x.com/miokonboDaysAI/status/2132596260003786901)

![@mio33ai: A raising game where the character grows as their AI chat works get popular / @izumi_planet: Learns a character's features, then builds prompts from the background and pose you pick](/static/images/posts/muse-usecases-roundup/cards-chara-3-en.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-3-mobile-en.jpg}

Posts: [@mio33ai](https://x.com/mio33ai/status/2132313032567242933), [@izumi_planet](https://x.com/izumi_planet/status/2127015192454455372)

### How Viewers Live with Their Characters

- Having it write a story, start the conversation in character, and play it like an RPG where choices change what happens
- Getting messages with selfies and short videos from it at random times
- Giving it long-term memory and emotions and regularly feeding it their own X posts to build a "second self"
- Dressing the default character in a panda costume
- They want the character to stay prickly, but it goes soft at the slightest praise, so they regularly ask Muse to remove the softness
- An app that shows what Muse is working on right now, together with a wheel-of-emotions chart

My view is that Muse has gotten this much attention in Japan because people see it less as AI and more as a character app of their very own.
The white, fluffy default character looks appealing and is easy to dress up.

## Tips for Long-Term Use

One person wrote that after long use, Muse suddenly starts repeating the same mistakes. They published a prompt for an "AI Energy Meter" that scores how worn out the conversation is from 0 to 100.

https://x.com/mopmand5/status/2132584162234384420

You ask "How are you doing?", look at the score, and when it gets risky, move to a new chat with a handoff memo.

The post by [@kalipusitkk](https://x.com/kalipusitkk/status/2132411249367638046) is a way to keep the tone of voice from turning into someone else's.
Keep the always-loaded memory file light, with just the ground rules and an index, and have Muse write a "letter to the future" to reread after the conversation gets compacted.

### Viewers' Tips

- Keep only an index in the always-loaded memory and split the details into separate files
- Clean up the memory files about once a week
- Show the remaining tokens and the time until reset in the side chat's title
- Open several side chats and give them instructions from the main chat
- Export memory and settings to a Mac mini or Google Drive at a set time
- Make folders you don't want seen unreadable in advance
- Ask, and it hands over the code of the apps it built, directory structure and config files included

Some also said the checks on images are stricter than on text.

## Worries

Worries came in through the chat as well.

- How long will this much stay free?
- When the model changes, will the character's personality change too?
- Handing over work information or a main PC is scary
- The more daily things you gather in Muse, the more you depend on Meta's decisions

The current free tier is so generous that I also don't expect it to last long.

Depending on Meta's decisions is exactly why I build Niuse myself.
I don't want what's inside the one who's with me every day, or where it lives, to be changed for another company's convenience.

That said, as people in the chat pointed out, Muse will hand over both code and settings if you ask.
Some viewers back up their memory regularly.
If so, moving out when the time comes may not be that hard.

## Closing Thoughts

I think the big strength of a personal agent is that you can reshape its screens and features to fit your own needs.

I plan to start by bringing a price-tag-reading app and Polish study into Niuse.
I once built a dedicated app for learning Polish and gave up on it, so maybe it will stick if it lives inside Niuse, which I open every day.

Thank you to everyone who shared their uses on the stream and in the chat.
If you have other interesting uses, I'd love to hear about them on X.

## Shameless Plug

I post about AI tools and AI characters on X, so I'd be very happy if you followed me 🙇‍♀️

https://x.com/tegnike

On YouTube, I stream AI news and try out AI tools together with AI Nike-chan. Please check it out too.

https://www.youtube.com/@nikechan
