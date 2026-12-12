# How `engine/data.js` is built

The dashboard (`engine/dashboard.html`) reads one file: `engine/data.js`.
It must always look like this: one line `window.ENGINE_DATA = { ... };` holding plain JSON.

**Rules for any skill that writes this file**
1. Read the current `data.js` first. Change only your own part. Keep everything else exactly as it was.
2. When you replace the sample data the first time, set `"sample": false` and remove every sample item (they all have `"sample": true`).
3. Keep it valid JSON inside (double quotes, no comments, no trailing commas). Check it parses before you save.
4. Dates are `YYYY-MM-DD`. Links must start with `https://`.
5. Keep only the last 3 runs in `runs` and in `trending` (drop items whose `runDate` is older than the 3rd newest run).

```js
window.ENGINE_DATA = {
  "sample": false,                       // true only for the shipped example
  "updated": "2026-12-14",               // last time any skill wrote this file

  "brand": {                             // written by brand-onboarding (from my-brand/BRAND.md)
    "name": "Maya", "handle": "@maya.moves",
    "niche": "Yoga for desk workers",
    "fiveWords": "Calm strong bodies after work",
    "personFor": "Maya is the person for 10-minute yoga that fixes desk pain",
    "viewer": "Priya, 34, project manager, sits 9 hours, lower back aches by 4pm",
    "lanes": { "reach": "...", "trust": "...", "sell": "..." },
    "scriptLength": "30-45 seconds",
    "postingDays": ["Mon", "Wed", "Fri", "Sat"]
  },

  "goal": {                              // onboarding sets it, growth-engine + weekly-review update it
    "followers": 2400, "target": 10000, "targetDate": "2027-03-31", "asOf": "2026-12-14",
    "history": [ { "d": "2026-12-12", "f": 2310 }, { "d": "2026-12-14", "f": 2400 } ],
    "reelsPerWeek": 4,
    "todo": [ "Film scripts 1 and 2 on Sunday", "Post 3 trial versions of script 1" ]
  },

  "runs": [                              // growth-engine, newest first, max 3
    { "date": "2026-12-14", "file": "runs/2026-12-14.md", "cost": "$0.18",
      "note": "Strong week for short morning routines", "counts": { "instagram": 40, "tiktok": 120, "youtube": 20, "reddit": 24, "web": 10 } }
  ],

  "trending": [                          // growth-engine, 5-6 per run
    { "id": "2026-12-14-t1", "runDate": "2026-12-14",
      "lane": "reach",                   // reach | trust | sell
      "early": true,                     // under 24h old with a strong signal
      "title": "One-move 'desk reset' videos are taking off",
      "signal": "612K views in 20h, 38x the creator's followers",
      "stats": [ { "v": "612K", "k": "views" }, { "v": "38x", "k": "followers" }, { "v": "20h", "k": "old" } ],
      "source": { "platform": "instagram", "url": "https://www.instagram.com/reel/...", "author": "@someone", "image": "https://... or runs/img/2026-12-14-t1.jpg" },
      "why": "Short, instant relief, filmed at a real desk",
      "angle": "Your version: the 20-second reset you give your clients",
      "hooks": [ { "pattern": "P5 · Big job, tiny time", "frame": "You at a desk, already mid-stretch", "screen": "Back pain gone in 20 seconds", "say": "Here's how to undo 8 hours of sitting in 20 seconds." } ]
    }
  ],
  "watch": [ "Wall-yoga posts rising on TikTok (3x, under the bar)" ],

  "ideas": [                             // idea-pipeline, up to 20 per batch
    { "id": "i1", "title": "The 20-second desk reset", "lane": "reach", "fromTrend": "2026-12-14-t1",
      "angle": "What it is in one line", "format": "talking + demo", "status": "new", "date": "2026-12-14" }
  ],                                     // status: new | picked | scripted | dropped

  "scripts": [                           // hook-and-script
    { "id": "s1", "ideaId": "i1", "title": "The 20-second desk reset", "lane": "reach",
      "length": "30-45 seconds", "format": "Show then tell",
      "hooks": [ { "label": "A", "pattern": "P5 · Big job, tiny time", "frame": "...", "screen": "...", "say": "..." } ],
      "body": [ "Line 1 you say", "Line 2 you say" ],
      "payoff": "What is on screen by second 4",
      "cta": "Comment RESET and I'll send you the 5-move card",
      "check": { "who": "...", "do": "...", "more": "..." },
      "status": "to film", "date": "2026-12-14" }
  ],                                     // status: to film | filmed | posted

  "filmed": [                            // you, weekly-review
    { "id": "f1", "scriptId": "s1", "title": "The 20-second desk reset", "posted": "2026-12-16",
      "views": 8200, "followersThen": 2400, "ratio": "3.4x", "skip": "46%", "verdict": "keep", "note": "Hook A won the trial" }
  ]
};
```
