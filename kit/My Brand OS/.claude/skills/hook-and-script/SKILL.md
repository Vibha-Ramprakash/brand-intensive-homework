---
name: hook-and-script
description: Writes filmable reel scripts in the person's voice and preferred length, each with 3 hooks on the same body (one per trial reel), the payoff on screen by second 4, a cover-worthy first 2 seconds, one of 4 body formats, and a final "before I post" check. Saves to the dashboard's Scripts tab. Use when they say "Script my top 3 ideas, 3 hooks each", "write a script", "script idea 4", "3 hooks", "rewrite this hook".
---

# Hook and script

## Read first
- `my-brand/BRAND.md`: ideal viewer, voice (3 words, never-sound-like, words they use), **script length they like**, offer + keyword, lanes.
- `my-brand/HOOK-BANK.md`: rules, patterns P1 to P20, their niche winners N1 to N10, and their own results (repeat what worked for them).
- `engine/data.js`: the ideas (and the trend each came from).

**Which ideas?** The ones they named. Else the top 3 in `ideas` (status "picked" first, then the first "new" ones). Say which 3 you're scripting in one line, then go.

## For each script
**1. The first 4 seconds, written first.** What's on screen at 0 s, 2 s and 4 s. The payoff (the result, the thing working, the proof) must be visible by second 4. If you can't name what's on screen at second 2, the script isn't ready. The first 2 seconds must also work as the reel's cover: clear, bright, one big readable line of text.

**2. Three hooks on the same body (A, B, C), one per trial reel.**
- Each uses a different pattern. At least one is **P9 · Show the result first**. Use a niche winner (N1 to N10) or a pattern that already won for them when one fits.
- Each changes **frame 0 AND the words** (a new line over the same first picture doesn't count).
- Topic in the first 3 to 5 words. Break a belief. Never a title card over their face. Numbers only if real (else `[your number]`).
- Each hook: `label`, `pattern`, `frame`, `screen` (3 to 8 words), `say`.

**3. Pick a body format.**
- **Quick one-idea** (15 to 30 s): hook → 3 or 4 short steps, one breath each → result again → call to action.
- **Step stack** (30 to 60 s): hook → "Most people [specific thing they do wrong], so [what it costs them]" → 3 or 4 steps, each "Instead of [old way], try [named step]. It [does what], so [result]" → call to action.
- **Silent visual** (7 to 15 s, no talking): small "before" on one side → arrow → big "after" playing. On-screen text = labels only. The hook lives in the label and the caption's first line.
- **Series** (25 to 45 s): same opening look, numbering and end card every time, so people recognise it ("Desk reset #3").
Match the length in `BRAND.md`. Rough guide: 2.5 to 3 spoken words per second.

**4. Write it in their voice.** Short, spoken sentences joined with and / but / so. Their words, not yours. One honest line that only they would say (what it won't do, where it's hard). Show WHAT it does, not a lecture on how it works. No buzzwords, no dash overload.

**5. Close.** Spoken call to action at the END. SELL lane: "Comment [KEYWORD] and I'll send you [freebie]." REACH/TRUST: save, share or follow for the next part. One call to action only.

**6. Before I post (print this check under each script):**
| Check | Yes / fix |
|---|---|
| Who: does this genuinely help my ideal viewer? | |
| Do: what can they do after watching that they couldn't before? | |
| More: what makes them want to come back? | |
| Payoff on screen by second 4? (say what's there) | |
| A belief is broken? (name it) | |
| Frame 0 is moving and cover-worthy, no title card over my face? | |
Fix anything that fails before you hand it over.

## Save
Add each script to `scripts` in `engine/data.js` (format: `engine/DATA-FORMAT.md`): `id`, `ideaId`, `title`, `lane`, `length`, `format`, `hooks` (A/B/C), `body` (one spoken line per item, with [on-screen cues] in brackets), `payoff`, `cta`, `check` {who, do, more}, `status: "to film"`, `date`. Mark those ideas `"scripted"`. Check the file parses.

## Tell them
Show each script cleanly in the chat (hooks A/B/C, then the body, ready to read out). Then:
"Saved to your dashboard under Scripts. Film one body, then the 3 different openings, and post them as 3 trial reels about 5 hours apart. After 24 hours the one with the most views goes on your feed.
When you're ready to post, type: **Write the caption and DM funnel for script 1.**"
