---
name: weekly-review
description: Weekly check-in on what worked. Reads Instagram insights screenshots (or typed numbers) for the week's reels, works out views ÷ followers and skip rate (under 50% = good), says which formats and hooks to keep or kill, picks trial reel winners, updates the dashboard's Filmed and Goal tabs and the hook bank, and plans next week's 4 reels. Use when they say "Run my weekly review", "here are my insights", "what worked this week", "keep or kill".
---

# Weekly review

Rule 2 from Day 1: **judge a reel by views ÷ followers**, not by how it felt. Rule 3: **skip rate under 50%** is how you get reach.

## Get the numbers
Ask for screenshots of each reel's insights from the last 7 days (Instagram: open the reel → View insights), plus their follower count today. Or they can type the numbers.
For each reel read: date posted, views, skip rate (shown as "skip rate" or how many swiped away in the first seconds), shares, saves, follows, comments, and whether it was a trial reel.
If a number isn't in the screenshot, leave it blank. **Never guess a number.**

## Work it out
For each reel:
- **Views ÷ followers** (followers on the day it was posted if known, else today). e.g. 8,200 ÷ 2,400 = **3.4x**.
- **Skip rate:** under 50% = the first 2 seconds worked. 50% or more = fix the hook, not the body.
- Match it to its script in `engine/data.js` to see which hook pattern and format it used.
- **Trial reels:** for each A/B/C set, the most views after 24 hours wins, then check its skip rate. All 3 flopped? Don't post it to the feed.

Then call it:
- **Keep** (do more of this): 1x followers or more, or skip under 50%, or lots of shares/saves/follows.
- **Fix the hook:** good saves/shares but skip 50% or more.
- **Kill** (stop this format): under 0.3x followers and skip over 60%.
Look for the pattern across reels: which format, which hook pattern, which lane, which posting day.

## Save
- `engine/data.js`: add each reel to `filmed` (title, posted, views, followersThen, ratio, skip, verdict keep/kill, note), set those scripts to `"posted"`, update `goal.followers`, `goal.asOf`, add a `goal.history` point, and refresh `goal.todo` with next week's 3 to-dos. Check the file parses.
- `my-brand/HOOK-BANK.md`: add each reel to "My own results".
- `engine/runs/review-DATE.md`: the table + 3 lessons + next week's plan.

## Tell them (short and kind)
1. Best reel this week and why (one line, with its numbers).
2. One thing to stop. One thing to try.
3. **Next week's 4 reels:** which ideas or scripts, which format, which day (their posting days, strongest on Mon, Tue or Fri), and when to film (their filming day).
End with something encouraging and true. Then: "Next, type: **Run my growth engine.**" (or "it runs on its own Monday morning").
