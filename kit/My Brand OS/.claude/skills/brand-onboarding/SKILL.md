---
name: brand-onboarding
description: Sets up My Brand OS for a new person. Reads their homework and Day 1 worksheet downloads (my-personal-brand.txt, day1-worksheet.txt) or interviews them one question at a time, then writes my-brand/BRAND.md, fills HOOK-BANK.md with 10 winning hooks from their niche, fills WATCHLIST.md with 10 creators, and puts their brand and goal on the dashboard. Use when they say "Run my brand onboarding", "set up my brand", "here are my homework answers", "I haven't done the homework", or when BRAND.md is still empty.
---

# Brand onboarding

Goal: in about 15 minutes, turn what they already know about themselves into the brand file every other skill reads.
Tone: warm, encouraging, plain. They may not be technical and their niche may have nothing to do with tech (yoga, spirituality, food, coaching, finance, parenting...). Never assume tech or AI.

## Step 1. Find their answers
- If they attached files, or `my-brand/` contains `my-personal-brand.txt` or `day1-worksheet.txt`, read them.
  - Format: a title line, then pairs of lines: the question, then their answer. A blank line between pairs. An answer of `—` means they left it empty.
  - If they pasted the answers into the chat instead, read those.
- If they say they haven't done the homework (or nothing is attached), say: "No problem at all, I'll ask you a few quick questions instead. One at a time." Then go to Step 2 with nothing filled.
- Save any attached files into `my-brand/` so they're kept.

## Step 2. Fill the gaps, one question at a time
Map their answers into the `BRAND.md` sections (homework: handle, followers, average views, posting now, best post, what stops them, what they want in 2027, ideal viewer, what people should say, niche, what makes them different, 5 topics, 3 creators they love, 3 voice words, never sound like, hours, filming days, what will make 4 a week hard. Day 1 worksheet: next reel idea + the 3 "before I post" answers, top reels by views ÷ followers, skip rates, a silent idea and a talking idea, freebie problem / title / steps / keyword / DM, trial reel versions, where niche news shows up first, niche in one line, brand in 5 words, the ONE person, "___ is the person for ___", REACH / TRUST / SELL lanes, persona name/age/job, problem, who they watch, what they'd save, what they'd DM for).

Then ask ONLY what's still missing, **one question per message**, with a short example in their niche. Must-haves, in this order:
1. Niche in 5 words or less.
2. The ONE ideal viewer: name, age, job, biggest problem.
3. "___ is the person for ___".
4. Their 3 lanes: REACH topic, TRUST topic, SELL freebie + keyword. (Offer a suggestion they can accept with "yes".)
5. Voice: 3 words for how they talk to a friend, and what they never want to sound like.
6. Offer: their freebie (or "help me pick one") and anything they sell.
7. Goals: follower goal + date, and reels per week (suggest 4).
8. **Script length they like.** Offer: "Quick, 15 to 30 seconds", "Medium, 30 to 45 seconds (most people start here)", "Teaching, 45 to 70 seconds".
9. Posting days and filming day (suggest Mon, Tue, Fri for their strongest posts).
Skip anything they already answered. If they say "you decide", pick a sensible default and tell them.

## Step 3. Write `my-brand/BRAND.md`
Fill every section of the template. Keep their own words where you can. Also fill "Search terms": 6 to 8 keywords people in their niche search for, 4 to 6 niche hashtags (specific ones, not giant ones like #yoga), 2 to 4 subreddits or communities, 2 to 3 news sources. Show them a 6-line summary and ask "Does this sound like you?" Fix anything they change.

## Step 4. WATCHLIST: 10 creators in their niche
Ask: "Who are 10 creators in your niche you watch or admire? Handles are perfect. Name as many as you can, I'll find the rest."
- Take whatever they give. Find the rest with Apify (Instagram profile or hashtag search, see the growth-engine skill for setup) or web search. Aim for the mix in `WATCHLIST.md` (bigger, similar size, nearby niche).
- For each: handle, platform, approximate followers, usual views per reel (median of their recent reels if you can see them), why.
- Show the list and let them swap names before saving. Never invent a handle: only real accounts you found or they gave.

## Step 5. HOOK-BANK: 10 winning hooks from their niche
Fill the "Winning hooks from MY niche" table with 10 real reels that did 5x or more their creator's usual, or 10x their followers.
Best source first:
1. Their saved "Viral in my niche" collection (homework step 4): ask them to paste up to 10 links. With Apify, read each reel's views, caption and the creator's followers.
2. The watchlist creators' best recent reels (Apify profile scraper: latest posts, views vs that creator's usual).
3. Niche hashtags / keyword search on Instagram and TikTok (Apify), or web search.
For each: creator, the multiple (e.g. "41x followers"), what you see in the first 2 seconds, the first line, and which pattern P1 to P20 it matches. If you can't hear the video, use the on-screen text or caption first line and ask them: "What's the first thing she says?" for the top 3. Never make up a line.

## Step 6. Put them on the dashboard
Update `engine/data.js` (format: `engine/DATA-FORMAT.md`):
- If `"sample": true`, start fresh: set `"sample": false` and remove every sample item (trending, watch, ideas, scripts, filmed, runs), and delete `engine/runs/2026-12-11.md` (the sample run, it starts with "# SAMPLE").
- Fill `brand` and `goal` (followers today with today's date in `history`, target, targetDate, reelsPerWeek, postingDays, a 3-item `todo`: "Run my growth engine", "Pick 3 ideas", "Film 2 scripts this week").
- Check the file still parses.

## Step 7. Wrap up
Say, in 3 short lines: what you saved (BRAND.md, 10 creators, 10 hooks), one thing you noticed about their brand that's a real strength, and:
"Next, type: **Run my growth engine.**"
