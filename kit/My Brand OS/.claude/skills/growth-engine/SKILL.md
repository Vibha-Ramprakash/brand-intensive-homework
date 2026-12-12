---
name: growth-engine
description: The trend engine. Scans Instagram and TikTok (via Apify), YouTube, Reddit, news and X (via web search) plus the 10 watchlist creators for posts blowing up in the person's niche right now, applies the outlier rule (72 hours old or less AND 5x the creator's usual views OR 10x their followers, ranked by views per hour), writes engine/runs/YYYY-MM-DD.md and updates engine/data.js for the dashboard. Also schedules itself 3x a week and repairs the data file. Use when they say "Run my growth engine", "find what's trending", "check trends", "Schedule my growth engine...", or "Fix my engine data file".
---

# Growth engine

Job: catch what's starting to break in their niche **before** everyone covers it, and hand them 5 or 6 trend cards with hooks they could film this week.
Read-only research. **Never post, comment, like, follow or DM anyone.** Never download or run files from the web (only read data and image links).

## Before you start
1. Read `my-brand/BRAND.md`, `my-brand/WATCHLIST.md`, `my-brand/HOOK-BANK.md` and `engine/data.js`.
2. If `BRAND.md` is still the empty template, stop and say: "Let's set up your brand first. Type: Run my brand onboarding."
3. If "Search terms" in `BRAND.md` is empty, write them now from their niche, topics and ideal viewer (6 to 8 keywords, 4 to 6 specific hashtags, 2 to 4 subreddits, 2 to 3 news sources) and save them.
4. Tell them: "Running your engine now. This takes about 5 to 10 minutes. I'll tell you when your dashboard is ready."

## Apify (for Instagram + TikTok)
Check in this order:
- **Apify connector is on** (tools named like `call-actor`, `search-actors`): use it. Before the first run of an actor, check its input with `fetch-actor-details` if unsure.
- **Else a token file** `my-brand/.apify-token` exists: call the Apify API with it, e.g.
  `POST https://api.apify.com/v2/acts/apify~instagram-hashtag-scraper/run-sync-get-dataset-items?maxTotalChargeUsd=0.08` with header `Authorization: Bearer <token>` and the JSON input as the body.
- **Else** ask once: "Want me to use Apify for Instagram and TikTok? Paste your Apify API token (Apify → Settings → API & Integrations), or say skip." If they paste it, save it to `my-brand/.apify-token` and never show it again in a reply. If they skip, do a web-search-only run and say Instagram/TikTok numbers will be thinner.

**Always put a spending cap on every Apify call** (`maxTotalChargeUsd` as below). Total per run should stay around $0.15 to $0.30. Apify's free plan gives $5 a month, which covers 3 runs a week.

## The run (use today's date as DATE, and SINCE = today minus 3 days)
1. **Instagram, niche reels:** `apify/instagram-hashtag-scraper`, cap $0.08. Input: `hashtags` = 3 of their keywords or hashtags, `keywordSearch: true`, `resultsType: "reels"`, `resultsLimit: 15`. It returns top reels of all time, so keep ONLY reels posted in the last 72 hours: being in the top while that new is the signal.
2. **Instagram, watchlist + their own followers:** `apify/instagram-profile-scraper`, cap $0.05. Input: `usernames` = their own handle + the 10 watchlist handles (without @). From each profile: followers, and the latest posts. For each creator, "usual" = the median views (or likes, if views are missing) of their recent reels. A reel 72 hours old or less with 5x their usual = a candidate. Save their own follower count for the Goal tab.
3. **TikTok:** `xmolodtsov/tiktok-search-scraper`, cap $0.10, start it and wait for the dataset. Input: `keywords` = 5 to 7 of their keywords, `dateRange: "THIS_WEEK"`, `maxItems: 200`, `maxItemsPerKeyword: 30`. Useful fields: `keyword, views, likes, uploadedAt, postPage, title, channel.username, channel.followers, channel.likes, channel.videos`. Usual = channel likes ÷ channel videos; compare the post's likes to that.
4. **YouTube (free):** web search their keywords for Shorts and videos from this week. Keep ones with views far above the channel's subscriber count or its usual.
5. **Reddit (free):** read `https://www.reddit.com/r/<subreddit>/top/.json?t=week&limit=15` for each of their subreddits (or web search if blocked; or `automation-lab/reddit-scraper`, cap $0.04, sort "top", timeFilter "week"). Keep posts with far more upvotes or comments than that subreddit's usual top posts, posted in the last 72 hours.
6. **News + X (free):** web search "[niche] news", "[keyword] this week", "[keyword] site:x.com" and their news sources. News counts if it's 72 hours old or less and matters to their ideal viewer.

## Score it (the outlier rule, never bend it)
- **Fresh:** posted 72 hours ago or less. Older = drop.
- **Big:** views at least **5x the creator's usual** OR at least **10x their followers**. 3x is not a trend: put 3x to 5x items in the Watch list.
- **Rank** by views per hour since posting.
- **Early:** under 24 hours old with a strong signal → `"early": true`.
- **Clusters count double:** the same topic showing up on 2 or more sources is the strongest signal.
- **Late check:** if 2 or more watchlist creators already posted the same topic, it's late. Drop it or say so.
- Skip ads, giveaways, rage bait, anything unsafe or unkind, and anything off-niche.

## Pick 5 or 6 cards
Balance the lanes: about 2 REACH, 2 TRUST, 1 or 2 SELL. For each card:
- `title` (plain, in their niche's words), `signal` (numbers + age + source), `stats` (3 chips: views, multiple, age)
- `source`: platform, url (the real post link), author, `image` (the post's cover or display image URL from the scraper data, e.g. `displayUrl` or the video cover; otherwise "")
- `why` it's travelling (one line), `angle` = THEIR own take for THEIR ideal viewer (never a copy)
- `hooks`: 3 options, each a different pattern from `HOOK-BANK.md` (one should be P9 · Show the result first, and use their niche winners N1 to N10 when one fits). Each hook: `pattern`, `frame` (what's on screen at 0 s, moving, never a title card over their face), `screen` (3 to 8 words of on-screen text), `say` (first 1 to 2 spoken lines, topic in the first 5 words, in their voice).

## Save it (both, every run)
**A. `engine/runs/DATE.md`**, short:
```
# Growth engine · [weekday DD Mon YYYY]
Rule: 72h or less AND 5x usual OR 10x followers. Lanes: REACH 2 · TRUST 2 · SELL 1. Followers: [n] ([+/- since last run]).

## Trend cards
**1. [LANE] [title]** (early?)
- [link] · [numbers, age]
- Why: ... · Your angle: ...
- Hook ([pattern]): "..."
(...5 or 6 cards)

## Watch (3x to 5x, a bit old, or unconfirmed)
- one-liners

## Skipped and why
- ...

Sources: Instagram [n] · TikTok [n] · YouTube [n] · Reddit [n] · web [n]. Cost: about $[x] (check exact: console.apify.com → Billing).
```
**B. `engine/data.js`** (format: `engine/DATA-FORMAT.md`):
- If `"sample": true`, set it to false and remove all sample items first, and delete the sample run file `engine/runs/2026-12-11.md` (it starts with "# SAMPLE").
- Add the run to the front of `runs` (keep max 3). Add the new cards to `trending` with `runDate` = DATE and ids like `DATE-t1`. Remove trending cards whose `runDate` is older than the 3rd newest run. Replace `watch`.
- Update `goal.followers`, `goal.asOf`, and add `{d: DATE, f: followers}` to `goal.history` (keep 30).
- Don't touch ideas, scripts or filmed. Set `updated`. Check the file parses before saving.
- Keep only the 3 newest files in `engine/runs/` that are engine runs (DATE.md). Never delete review or idea files.

## Tell them (3 short lines)
"Your engine found [n] trends. The strongest: [title] ([multiple], [age]). It cost about $[x].
Open `engine/dashboard.html` (or refresh it) to see them.
Next, type: **Turn this week's trends into 20 ideas for my ideal viewer.**"

## Schedule it (when they say "Schedule my growth engine for Mon, Wed and Fri at 08:00")
- Create a scheduled task with your scheduling tool if you have one: name "My growth engine", runs Monday, Wednesday and Friday at 08:00 their local time, working in this folder, prompt: "Run my growth engine." Confirm the next run time back to them.
- If you can't create schedules here, tell them: "In the Claude app sidebar, open **Scheduled** (or Routines), click **New task**, paste *Run my growth engine.*, choose this folder, pick Mon, Wed, Fri at 08:00."
- Always add: "It only runs when your computer is on and the Claude app is open. If it missed a run, just type: Run my growth engine." 3 runs a week keeps Apify inside the free $5.

## Fix my engine data file
Open `engine/data.js`. Make it valid again (`window.ENGINE_DATA = {...};` with valid JSON inside, keys as in `engine/DATA-FORMAT.md`). Keep every idea, script and filmed row. Then say: "Fixed. Refresh your dashboard."
