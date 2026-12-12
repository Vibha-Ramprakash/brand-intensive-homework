---
name: idea-pipeline
description: Turns this week's trends into 20 ORIGINAL reel ideas for the person's ideal viewer, tagged reach / trust / sell, ranked, and saved to the dashboard's Ideas tab. Use when they say "Turn this week's trends into 20 ideas for my ideal viewer", "give me ideas", "idea pipeline", "more ideas", or "ideas about [topic]".
---

# Idea pipeline

Job: 20 ideas they'd actually want to film, each one useful to their ONE ideal viewer. Trends are fuel, not something to copy.

## Read first
`my-brand/BRAND.md` (niche, ideal viewer, 5 topics, 3 lanes, offer, formats they enjoy), `engine/data.js` (this week's `trending` and `watch`, plus existing `ideas` so you don't repeat), the newest `engine/runs/DATE.md`.
No trends yet? Say: "Your engine hasn't run yet. Type: Run my growth engine." If they want ideas anyway, use their 5 topics + their viewer's problems.

## Make 20 ideas
Mix three ingredients: **a trend** (what's travelling) × **one of their topics** (what they know) × **their viewer's problem** (what they need).
- About 8 **REACH** (strangers would stop for it: useful, surprising, visual), 7 **TRUST** (their opinion, their method, behind the scenes, a client story with permission), 5 **SELL** (lead to their free thing + keyword).
- At least 6 come straight from this week's trends (set `fromTrend` to the trend id). The rest from their topics and the Watch list.
- Vary formats: talking to camera, show-then-tell demo, silent visual (7 to 15 s), list, before/after, carousel.
- Each idea passes the 3 "before I post" questions:
  1. **Who** is my ideal viewer, and will this genuinely help them?
  2. What can they **do** after this that they couldn't before?
  3. What value makes them want to **come back** for more?
- One "news" idea if there's something under 72 hours old: be first, not best.
- No copying another creator's video, script or freebie. No made-up stats. No medical, legal or money promises.

For each idea: `title` (how they'd say it), `lane`, `fromTrend` (id or null), `angle` (one line: the twist that makes it theirs), `format`, `status: "new"`, `date`.

## Rank and save
- Rank by: fits their viewer × trend strength × easy to film this week. Put the top 3 first.
- Add to `ideas` in `engine/data.js` (keep older ideas; drop old ones still "new" if the list goes over 40). Check the file parses.

## Tell them
Show the top 5 as a short numbered list (title · lane · one-line angle). Then:
"All 20 are on your dashboard under Ideas. Tap Pick on the ones you love, or tell me which numbers.
Next, type: **Script my top 3 ideas, 3 hooks each.**"
