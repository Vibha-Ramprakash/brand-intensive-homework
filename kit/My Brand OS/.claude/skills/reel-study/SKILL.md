---
name: reel-study
description: Breaks down why a reel worked (or flopped) from its link, transcript and numbers, then remakes the idea for the person's own niche and ideal viewer without copying it. Adds strong hooks to the hook bank. Use when they say "Study this reel", "why did this work", "break this reel down", "remake this for my niche", or paste a reel link they admire.
---

# Reel study

Rule 4 from Day 1: **the format can be the hook.** Study what travels, then make your own version. Never copy someone's video, words or freebie.

## Get the facts
1. The link (or a screen recording/file). With Apify, read the reel's numbers using `apify/instagram-scraper` (`directUrls`: the link, cap $0.02) or the TikTok scraper: views, likes, comments, posted date, caption, the creator's followers. Without Apify, ask them for the views and the creator's follower count.
2. **What's said:** use the transcript if the data includes one. Otherwise ask them to paste the words or type the first 2 lines they hear. Never invent lines.
3. **What's seen:** ask them (or read from screenshots) what's on screen at 0 s, 2 s and 4 s, and any on-screen text.

## Break it down
| | |
|---|---|
| **Numbers** | views ÷ followers, and vs the creator's usual if known · age · outlier? (5x usual or 10x followers) |
| **First 2 seconds** | what you see · what you read · what you hear |
| **Hook pattern** | which P1 to P20 from `my-brand/HOOK-BANK.md` |
| **Payoff by second 4?** | what lands, and when |
| **Belief it breaks** | name it |
| **Structure** | the beats, with rough seconds |
| **Format** | talking, show-then-tell, silent visual, list, series... |
| **Call to action** | keyword? follow? none? |
| **Why it worked** | 3 bullets, plain |
| **What to skip** | anything that only works for that creator |

## Remake it for them
Using `my-brand/BRAND.md`: one idea in their niche that borrows the FORMAT and the hook pattern, not the content. Give: title, lane (reach/trust/sell), 3 hooks (different patterns, frame + screen + say), a 5 to 8 line outline at their script length, and the call to action.
Offer: "Want the full script? Type: **Script this remake, 3 hooks.**"

## Save
- If it's an outlier (5x usual or 10x followers), add it to "Winning hooks from MY niche" in `HOOK-BANK.md` (next N number).
- Add the remake to `ideas` in `engine/data.js` (`status: "new"`, `angle` mentions what it borrows). Check the file parses.
- Save the breakdown to `engine/runs/study-[creator]-DATE.md`.
