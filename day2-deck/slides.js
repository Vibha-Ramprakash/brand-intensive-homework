// Day 2 · Personal Brand Intensive · "Your AI content system" · slides + speaker notes (shared by index.html and notes.html)
const M='media/';
const ERR = n => `onerror="this.outerHTML='<div class=ph>missing: ${n}</div>'"`;
const V = (src, cls='', st='') => `<div class="phone ${cls}" style="${st}"><video src="${src}" autoplay muted loop playsinline ${ERR(src.split('/').pop())}></video></div>`;
const I = (src, cls='', st='') => `<div class="phone ${cls}" style="${st}"><img src="${src}" ${ERR(src.split('/').pop())}></div>`;
const BR = (src, url) => `<div class="browser"><div class="bar"><i></i><i></i><i></i><span>${url}</span></div><img src="${src}"></div>`;
const WIN = (title, html, cls='', st='') => `<div class="win ${cls}" style="${st}"><div class="bar"><i></i><i></i><i></i><span>${title}</span></div>${html}</div>`;
const STK = (txt, cls, style) => `<span class="stk ${cls}" style="${style}">${txt}</span>`;
const STAR = (style, w=110) => `<img class="pop" src="${M}stickers/star.png" style="width:${w}px;${style}">`;
const PNG = (n, style, w=150) => `<img class="pop" src="${M}stickers/${n}.png" style="width:${w}px;${style}">`;
const BURST = (txt, style, col='#FFD84D') => `<div class="burst" style="${style}"><svg viewBox="0 0 100 100"><polygon fill="${col}" stroke="#2D2320" stroke-width="2" points="${Array.from({length:32},(_,i)=>{const r=i%2?38:50,a=i*Math.PI/16;return (50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1)}).join(' ')}"/></svg><span>${txt}</span></div>`;
const STEAL = (t, d='d3') => `<div class="steal in ${d}"><b>STEAL THIS</b>${t}</div>`;
const RULES = ['Useful beats vulnerable','Judge a reel by views ÷ followers','The first 2 seconds are the whole reel','The format can BE the hook','Give it away, then gate it','Test hooks quietly with trial reels','Be first, not best','BONUS · Niche down to grow fast'];
// Day 2 helpers
const TCH = m => `<span class="tchip">⏱ <b data-timer="${m*60}">${m}:00</b> · ${m}-MIN BLOCK</span>`;
const META = (label, step, mins) => `<div class="meta in">${label||''}${step?`<span class="stepc">STEP ${step} OF 6</span>`:''}${mins?TCH(mins):''}</div>`;
const LBL = (t, c='') => `<span class="label ${c}">${t}</span>`;
const PROMPT = (n, text, foot='', cls='') => `<div class="pbig in d2"><div class="h"><span><b>PROMPT ${n}</b>type this into Claude</span><button class="cp">⧉ copy</button></div><div class="pt ${cls}">${text}</div>${foot?`<div class="pf">${foot}</div>`:''}</div>`;
const P = [
 'Run my brand onboarding. Here are my homework and Day 1 worksheet answers.',
 'Run my growth engine.',
 'Turn this week\'s trends into 20 ideas for my ideal viewer.',
 'Script my top 3 ideas, 3 hooks each.',
 'Schedule my growth engine for Mon, Wed and Fri at 08:00.',
 'Write the caption and DM funnel for script 1.'];
const KITURL = 'vibha-ramprakash.github.io/brand-intensive-homework/kit/';
const TREE = (hi='') => WIN('My Brand OS', `<div class="rows">
  <div class="${hi==='start'?'hi':''}"><i>📄</i>START-HERE.md<em>5-step setup</em></div>
  <div class="${hi==='claude'?'hi':''}"><i>📄</i>CLAUDE.md<em>+ AGENTS.md · brand first</em></div>
  <div class="${hi==='brand'?'hi':''}"><i>📁</i>my-brand<em>brand file · hooks · watchlist</em></div>
  <div class="${hi==='engine'?'hi':''}"><i>📁</i>engine<em>growth engine + dashboard</em></div>
  <div class="${hi==='skills'?'hi':''}"><i>📁</i>skills<em>8 skills Claude uses</em></div>
  <div class="${hi==='prompts'?'hi':''}"><i>📁</i>prompts<em>every prompt from today</em></div></div>`);

const S = [
// ───────── A · WELCOME (17:00–17:08)
{sec:'00 · Welcome', t:'Title', min:'17:00', h:`<div class="split">
  <div><span class="label bl in">PERSONAL BRAND INTENSIVE · DAY 2</span>
  <div class="hd in d1" style="font-size:150px">Your AI <span class="patch">content system.</span></div>
  <p class="lede in d2">Today you build it, live. A brand file, a growth engine for YOUR niche, 20 ideas and 3 scripts.</p></div>
  <div class="in d2" style="justify-self:center;width:720px">${TREE()}</div></div>
  ${STK('built live, together','y','right:150px;bottom:110px')}`,
 n:``},

{sec:'00 · Welcome', t:'Quick housekeeping', min:'17:01', h:`<span class="label in">BEFORE WE START</span><div class="hd m in d1">Have these <span class="patch">open.</span></div>
  <div class="check"><div><i>✓</i>Claude desktop app, signed in</div><div><i>✓</i>Your Day 1 worksheet download + homework</div><div><i>✓</i>This deck in one tab, Claude in the other</div><div><i>✓</i>The Zoom chat (that's where you'll shout "stuck!")</div></div>
  ${STK('recorded · rewatch anytime','w','right:130px;top:160px')}`,
 n:``},

{sec:'00 · Day 1 recap', t:'Day 1 in 60 seconds', min:'17:02', h:`<span class="label bu in">DAY 1 IN 60 SECONDS</span><div class="hd m in d1">The <span class="patch">7 rules.</span></div>
  <div class="recap in d2">${RULES.map((r,i)=>`<div><b>${i<7?i+1:'✨'}</b>${r}</div>`).join('')}</div>`,
 n:``},

{sec:'00 · The promise', t:'By 19:00 you\'ll have', min:'17:03', c:1, pal:0, h:`<div class="body center" style="display:flex;justify-content:center;align-items:center;flex-direction:column">
  <span class="label bu in">TODAY'S PROMISE</span><div class="hd l wh in d1" style="text-align:center;margin-top:16px">By 19:00 you'll have…</div>
  <div class="lanes five in d2" style="width:1640px;margin-top:40px">
    <div><b>📒</b><span>A brand file</span><em>Claude knows who you're for</em></div>
    <div><b>📡</b><span>A growth engine</span><em>finds what works in YOUR niche</em></div>
    <div><b>💡</b><span>20 ideas</span><em>original, for your viewer</em></div>
    <div><b>🎬</b><span>3 scripts</span><em>3 hooks each, ready to film</em></div>
    <div><b>⏰</b><span>Autopilot</span><em>engine runs 3× a week</em></div></div></div>`,
 n:``},

{sec:'00 · Why a system', t:'System beats motivation', min:'17:04', h:`<span class="label in">WHY A SYSTEM?</span><div class="hd m in d1">Motivation runs out. <span class="patch">Systems don't.</span></div>
  <div class="vs in d2" style="max-width:1500px"><div><h5>Motivation 😩</h5><li>"What do I post today?"</li><li>Blank page every time</li><li>Great week, then nothing for a month</li><li>Guessing what works</li></div><div><h5>A system ✨</h5><li>Trends land in your folder</li><li>Ideas are already waiting</li><li>Scripts in your voice</li><li>The data tells you what works</li></div></div>`,
 n:``},

{sec:'00 · Why a system', t:'4 reels a week', min:'17:05', h:`<span class="label in">THE GOAL FROM DAY 1</span><div class="hd m in d1"><span class="patch">4 reels</span> a week, into January.</div>
  <div class="week in d2">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<div class="${[0,1,3,4].includes(i)?'on':''}" style="animation-delay:${.4+i*.15}s"><span>${d}</span>${[0,1,3,4].includes(i)?'<i>🎬</i>':''}</div>`).join('')}</div>
  <p class="lede in d3">That's 16 ideas a month. Nobody has that on willpower. Your system will.</p>`,
 n:``},

{sec:'00 · Map of today', t:'Map of today: 6 steps', min:'17:06', h:`<span class="label in">THE MAP OF TODAY</span><div class="hd m in d1">6 steps. <span class="patch">6 prompts.</span></div>
  <div class="map6">
    <div><span class="t">17:20</span><b>1</b><span>Onboarding</span><em>your brand file</em></div>
    <div><span class="t">17:40</span><b>2</b><span>Growth engine</span><em>first run</em></div>
    <div><span class="t">18:10</span><b>3</b><span>20 ideas</span><em>trend × you × viewer</em></div>
    <div><span class="t">18:30</span><b>4</b><span>3 scripts</span><em>3 hooks each</em></div>
    <div><span class="t">18:50</span><b>5</b><span>Schedule</span><em>Mon · Wed · Fri</em></div>
    <div class="opt"><span class="t">bonus</span><b>6</b><span>Caption + DM</span><em>if time, else take-home</em></div></div>`,
 n:``},

{sec:'00 · The kit', t:'What\'s in the kit', min:'17:07', h:`<div class="split r">
  <div style="justify-self:center;width:760px" class="in d2">${TREE('brand')}</div>
  <div><span class="label bl in">YOUR BRAND OS KIT</span><div class="hd m in d1" style="font-size:86px">One folder. <span class="patch">Your whole system.</span></div>
  <p class="lede in d2">Same rules I use for my own account, made for ANY niche. Claude reads your brand file before it does anything.</p>
  ${STEAL('Works in Claude. Same folder runs in Codex. ChatGPT? Use the prompt pack.')}</div></div>`,
 n:``},

// ───────── B · INSTALL (17:08–17:20)
{sec:'01 · Install', t:'Install the kit', min:'17:08', c:1, pal:0, h:`<div class="body center" style="display:flex;justify-content:center;align-items:center;flex-direction:column">
  <span class="label bu in">DO THIS NOW · 12 MINUTES</span><div class="hd l wh in d1" style="margin-top:16px;text-align:center">Let's install<br>your kit.</div>
  <div class="slots">${[1,2,3,4].map(i=>`<i style="animation-delay:${.8+i*.25}s">${i}</i>`).join('')}</div></div>`,
 n:``},

{sec:'01 · Install', t:'Install 1 · Download the zip', min:'17:09', h:`<div class="split">
  <div>${META(LBL('INSTALL 1 OF 4','bl'),0,3)}<div class="hd m in d1" style="font-size:86px">Download <span class="patch">the zip.</span></div>
  <div class="dosteps in d2"><div><i>1</i><span>Open the kit page<small>link is in the Zoom chat + your email</small></span></div><div><i>2</i><span>Click <b>Download brand-os-kit.zip</b><small>it lands in your Downloads</small></span></div></div></div>
  <div class="in d2" style="justify-self:center;width:860px">${WIN(KITURL, `<div class="kitpg"><div class="kt">Brand OS kit</div><div class="kb">⬇ Download brand-os-kit.zip</div><div class="ks">then open START-HERE.md</div></div>`)}</div></div>`,
 n:``},

{sec:'01 · Install', t:'Install 2 · Unzip', min:'17:11', h:`<div class="split">
  <div>${META(LBL('INSTALL 2 OF 4','bl'),0,3)}<div class="hd m in d1" style="font-size:86px">Unzip it. <span class="patch">Move it.</span></div>
  <div class="dosteps in d2"><div><i>1</i><span>Double-click the zip<small>Windows: right-click → Extract all</small></span></div><div><i>2</i><span>You get a folder: <b>My Brand OS</b></span></div><div><i>3</i><span>Drag it into <b>Documents</b><small>not Downloads, so it doesn't get cleaned up</small></span></div></div></div>
  <div class="in d2" style="justify-self:center;width:720px">${TREE('start')}</div></div>
  ${STK('📁 → Documents','y','right:150px;bottom:105px')}`,
 n:``},

{sec:'01 · Install', t:'Install 3 · Open it in Claude', min:'17:14', h:`<div class="split">
  <div>${META(LBL('INSTALL 3 OF 4','bl'),0,3)}<div class="hd m in d1" style="font-size:80px">Open the folder <span class="patch">in Claude.</span></div>
  <div class="dosteps in d2"><div><i>1</i><span>Open the Claude desktop app</span></div><div><i>2</i><span>Switch to <b>Cowork</b></span></div><div><i>3</i><span><b>Project or folder</b> → <b>Add folder</b> → <b>My Brand OS</b><small>Claude can now read and write your files</small></span></div></div>
  ${STEAL('Codex? Open the same folder. ChatGPT only? Open prompts/PROMPT-PACK.md and copy-paste.','d4')}</div>
  <div class="in d2" style="justify-self:center;width:720px">${WIN('Claude', `<div class="rows"><div class="hi"><i>📁</i>My Brand OS<em>✓ folder selected</em></div><div><i>💬</i>Claude reads CLAUDE.md first<em>automatic</em></div><div><i>📒</i>then my-brand/BRAND.md<em>every time</em></div></div>`)}</div></div>`,
 n:``},

{sec:'01 · Install', t:'Install 4 · Connect Apify', min:'17:17', h:`<div class="split">
  <div>${META(LBL('INSTALL 4 OF 4','bl'),0,3)}<div class="hd m in d1" style="font-size:86px">Connect <span class="patch">Apify.</span></div>
  <p class="lede in d2" style="margin-top:14px">Apify is what lets your engine look at Instagram and TikTok. A free account is enough.</p>
  <div class="dosteps in d3"><div><i>1</i><span>Make a free Apify account</span></div><div><i>2</i><span><b>Customize → Connectors → +</b> → Add custom connector<small>URL: mcp.apify.com · then Connect + sign in</small></span></div><div><i>3</i><span>Thumbs up 👍 in the chat</span></div></div></div>
  <div class="in d2" style="justify-self:center;text-align:center">
    <div class="block" style="font-size:150px">FREE</div><div class="hand" style="margin-top:18px">3 runs a week stays inside<br>the free monthly credit ✨</div></div></div>`,
 n:``},

// ───────── C · STEP 1 ONBOARDING (17:20–17:35)
{sec:'02 · Step 1 · Onboarding', t:'Step 1 · What onboarding does', min:'17:20', h:`<div class="split">
  <div>${META('',1,0)}<div class="hd m in d1" style="font-size:90px">Onboarding: Claude <span class="patch">learns your brand.</span></div>
  <p class="lede in d2">It reads your homework and Day 1 worksheet. Anything missing, it asks you. <b>One question at a time.</b></p>
  ${STEAL('Answer like you\'re talking to a friend. Short and honest beats polished.')}</div>
  <div class="in d2" style="justify-self:center;width:720px">${TREE('brand')}</div></div>`,
 n:``},

{sec:'02 · Step 1 · Onboarding', t:'What it writes: 3 files', min:'17:21', h:`${META('',1,0)}<div class="hd m in d1">It writes <span class="patch">3 files</span> for you.</div>
  <div class="lanes in d2">
    <div><b>BRAND.md</b><span>who you are, who you're for, your 3 lanes, your voice</span><em>Claude reads this before EVERYTHING</em></div>
    <div><b>HOOK-BANK</b><span>hook patterns + 10 winning hooks from YOUR niche</span><em>not mine. yours.</em></div>
    <div><b>WATCHLIST</b><span>10 creators in your niche to watch</span><em>your growth engine checks them every run</em></div></div>`,
 n:``},

{sec:'02 · Step 1 · Onboarding', t:'PROMPT 1 · Onboard', min:'17:22', h:`${META(LBL('DO THIS NOW','bu'),1,15)}<div class="hd s in d1">Type this. Attach your 2 downloads.</div>
  ${PROMPT(1, P[0], 'No homework? Type: <b>"Run my brand onboarding. I haven\'t done the homework."</b> and it interviews you instead.')}`,
 n:``},

{sec:'02 · Step 1 · Onboarding', t:'What good looks like · BRAND.md', min:'17:25', h:`<div class="split">
  <div><span class="label pk in">WHAT GOOD LOOKS LIKE</span><div class="hd m in d1" style="font-size:84px">A meditation teacher's <span class="patch">brand file.</span></div>
  <p class="lede in d2">Not tech. Not AI. Any niche works. Look how <b>specific</b> it is.</p>
  <div class="hand in d3" style="margin-top:20px">specific = Claude can actually help you 💛</div></div>
  <div class="bfile in d2" style="justify-self:center"><div class="bh"><span>my-brand/BRAND.md</span><span>EXAMPLE</span></div><div class="bb">
    <div><b>5 WORDS</b>Calm for busy, anxious minds.</div>
    <div><b>MY ONE VIEWER</b>Priya, 34, project manager. Lies awake replaying work. Follows wellness accounts, never sticks with apps.</div>
    <div><b>"THE PERSON FOR…"</b>Anna is the person for 2-minute calm you can do at your desk.</div>
    <div><b>3 LANES</b>Reach: Sunday-night dread breath · Trust: what I do when I can't meditate · Sell: comment CALM for my 7-day reset</div></div></div></div>`,
 n:``},

{sec:'02 · Step 1 · Onboarding', t:'What good looks like · Hook bank', min:'17:28', h:`<span class="label pk in">WHAT GOOD LOOKS LIKE<span class="ex">EXAMPLE</span></span><div class="hd m in d1" style="font-size:84px">Same patterns. <span class="patch">Her niche.</span></div>
  <div class="hooks">
    <div><b>Proof first</b><span>"I fell asleep before this breath even ended."</span></div>
    <div><b>The mistake</b><span>"You're meditating wrong if you're trying to empty your mind."</span></div>
    <div><b>The list</b><span>"3 things I stopped doing before bed."</span></div>
    <div><b>The flip</b><span>"Stop trying to relax on a Sunday."</span></div></div>`,
 n:``},

{sec:'02 · Step 1 · Onboarding', t:'Hot seat · Your brand file', min:'17:31', h:`<span class="label bu in">HOT SEAT 🔥</span><div class="hd m in d1">Read us <span class="patch">your brand file.</span></div>
  <div class="bubbles">${['You'].map((t,i)=>`<span style="animation-delay:${.3+i*.18}s!important">🎤 ${t}</span>`).join('')}</div>
  <p class="lede in d3">Your 5 words + your "person for" sentence. We'll sharpen it together.</p>`,
 n:``},

// ───────── D · DEMO (17:35–17:40)
{sec:'03 · My growth engine', t:'Demo · My growth engine', min:'17:35', h:`<div class="split r">
  <div class="in d2" style="width:900px;justify-self:center">${BR(M+'growth-engine-trending.png','my growth engine · today')}</div>
  <div><span class="label bl in">WHERE THIS GOES</span><div class="hd m in d1" style="font-size:86px">This is <span class="patch">mine.</span></div>
  <p class="lede in d2">It runs on my laptop. It tells me what's taking off, what to make next, and how I'm doing against my goal.</p>
  <div class="hand in d3" style="margin-top:20px">yours starts today 🚀</div></div></div>
  ${STK('5 min demo','y','right:120px;top:140px')}`,
 n:``},

{sec:'03 · My growth engine', t:'The outlier rule', min:'17:37', h:`<span class="label bl in">THE OUTLIER RULE</span><div class="hd m in d1">What counts as <span class="patch">a trend?</span></div>
  <div class="rulebox in d2">
    <div><b>≤72h</b><span>posted in the last 3 days<br>(rule 7: be first)</span></div>
    <div><b>5×</b><span>the creator's usual views<br><small style="font-weight:600">or 10× their followers</small></span></div>
    <div><b>/hr</b><span>views per hour<br>fast beats big</span></div></div>
  <div style="text-align:center" class="in d3"><span class="no3">🚫 3× isn't a trend. It's a good day.</span></div>`,
 n:``},

{sec:'03 · My growth engine', t:'Where it looks', min:'17:38', h:`<span class="label bl in">WHERE YOUR ENGINE LOOKS</span><div class="hd m in d1">6 places, <span class="patch">every run.</span></div>
  <div class="srcs">
    <div><i>📸</i><p><b>Instagram</b><span>reels in your niche</span></p></div>
    <div><i>🎵</i><p><b>TikTok</b><span>often days ahead of IG</span></p></div>
    <div><i>▶️</i><p><b>YouTube</b><span>what people search for</span></p></div>
    <div><i>💬</i><p><b>Reddit</b><span>real questions, real words</span></p></div>
    <div><i>📰</i><p><b>News + X</b><span>what just happened</span></p></div>
    <div><i>👀</i><p><b>Your watchlist</b><span>your 10 creators</span></p></div></div>`,
 n:``},

{sec:'03 · My growth engine', t:'3 runs a week', min:'17:39', h:`<span class="label bl in">HOW OFTEN</span><div class="hd m in d1">3 runs a week. <span class="patch">Free.</span></div>
  <div class="week wk3 in d2">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<div class="${[0,2,4].includes(i)?'on':''}" style="animation-delay:${.4+i*.15}s"><span>${d}</span>${[0,2,4].includes(i)?'<i>📡</i><span class="tm">08:00</span>':''}</div>`).join('')}</div>
  <p class="lede in d3">Mon, Wed, Fri morning. Enough to catch every 72-hour window, and it stays inside Apify's free credit.</p>`,
 n:``},

// ───────── E · STEP 2 ENGINE (17:40–18:05)
{sec:'04 · Step 2 · Growth engine', t:'PROMPT 2 · Run the engine', min:'17:40', h:`${META(LBL('DO THIS NOW','bu'),2,25)}<div class="hd m in d1">Your engine's <span class="patch">first run.</span></div>
  ${PROMPT(2, P[1], 'It takes a while the first time. That\'s normal. Keep Claude open and let it work.', 'xl')}`,
 n:``},

{sec:'04 · Step 2 · Growth engine', t:'What it\'s doing right now', min:'17:42', h:`${META('',2,0)}<div class="hd m in d1">What it's doing <span class="patch">right now.</span></div>
  <div class="flow in d2">
    <div class="box"><b>Reads</b><span>your brand + watchlist</span></div><div class="ar">→</div>
    <div class="box"><b>Looks</b><span>6 sources, last 72h</span></div><div class="ar">→</div>
    <div class="box"><b>Filters</b><span>outliers only. 3× is out.</span></div><div class="ar">→</div>
    <div class="box"><b>Writes</b><span>a run file + your dashboard</span></div></div>
  <p class="lede in d3">Every run saves a dated file in <b>engine/runs/</b>. Your dashboard is <b>engine/dashboard.html</b>.</p>`,
 n:``},

{sec:'04 · Step 2 · Growth engine', t:'Your dashboard: 5 tabs', min:'17:47', h:`<div class="split">
  <div>${META('',2,0)}<div class="hd m in d1" style="font-size:86px">Your dashboard: <span class="patch">5 tabs.</span></div>
  <div class="dosteps in d2"><div><i>1</i><span>Goal<small>where you are vs where you want to be</small></span></div><div><i>2</i><span>Trending<small>what broke out in your niche</small></span></div><div><i>3</i><span>Ideas<small>trends turned into YOUR ideas</small></span></div><div><i>4</i><span>Scripts<small>ready to film</small></span></div><div><i>5</i><span>Filmed<small>done, posted, and how it did</small></span></div></div></div>
  <div class="in d2" style="justify-self:center">${WIN('engine/dashboard.html', `<div class="dash"><div class="tabs"><span>Goal</span><span class="on">Trending</span><span>Ideas</span><span>Scripts</span><span>Filmed</span></div><div class="pane">
    <div><small>TRENDING · 31h old</small>Breathwork for Sunday dread<div class="x">14×</div></div>
    <div><small>TRENDING · 2 days old</small>"Things I quit" list format<div class="x">8×</div></div>
    <div><small>REDDIT</small>"Why can't I switch off after work?"</div>
    <div><small>WATCHLIST</small>Silent desk-stretch reel</div></div></div>`)}<div class="hand" style="text-align:center;margin-top:18px">example · meditation niche</div></div></div>`,
 n:``},

{sec:'04 · Step 2 · Growth engine', t:'How to read a trend card', min:'17:52', h:`<div class="split">
  <div>${META('',2,0)}<div class="hd m in d1" style="font-size:84px">How to read <span class="patch">a trend card.</span></div>
  <div class="dosteps in d2"><div><i>1</i><span>How fresh?<small>under 72h = still time to be first</small></span></div><div><i>2</i><span>How far above normal?<small>5× or more = real outlier</small></span></div><div><i>3</i><span>WHY did it work?<small>the format, the hook, the feeling</small></span></div><div><i>4</i><span>Your angle<small>same format, YOUR topic</small></span></div></div></div>
  <div class="tcard in d2" style="justify-self:center"><div class="src"><span>📸 INSTAGRAM · watchlist</span><span>EXAMPLE</span></div>
    <div class="ttl">"I stopped meditating in the morning"</div>
    <div class="nums3"><div><b>31h</b><span>OLD</span></div><div><b>14×</b><span>THEIR USUAL</span></div><div><b>fast</b><span>VIEWS / HOUR</span></div></div>
    <div class="why"><b>WHY IT WORKED</b>The flip hook. Breaks a rule everyone believes. Payoff by second 3.</div>
    <div class="ang"><b>YOUR ANGLE</b>"I stopped ___ and my ___ got better" for your viewer.</div></div></div>`,
 n:``},

{sec:'04 · Step 2 · Growth engine', t:'Share a trend', min:'17:58', h:`<span class="label bu in">SHARE ONE 🔥</span><div class="hd m in d1">What did <span class="patch">your engine find?</span></div>
  <div class="check"><div><i>1</i>Drop one trend in the chat</div><div><i>2</i>Say WHY you think it worked</div><div><i>3</i>Empty or weird? Tell Claude: "my results are too broad / too narrow"</div></div>
  ${STK('fewer results = fine on run 1','w','right:130px;top:160px')}`,
 n:``},

{sec:'04 · Break', t:'Break · 5 minutes', min:'18:05', c:1, pal:3, h:`<div class="body center" style="display:flex;justify-content:center;align-items:center;flex-direction:column">
  <span class="label bu in">BREAK ☕</span><div class="hd l wh in d1" style="text-align:center;margin-top:16px">Stretch. Water.<br>Let it finish.</div>
  <div class="bigx in d2" style="margin-top:30px" data-timer="300">5:00</div></div>`,
 n:``},

// ───────── F · STEP 3 IDEAS (18:10–18:30)
{sec:'05 · Step 3 · Ideas', t:'Step 3 · The idea formula', min:'18:10', h:`${META('',3,0)}<div class="hd m in d1">The idea <span class="patch">formula.</span></div>
  <div class="flow in d2">
    <div class="box"><b>Trend</b><span>a format that's breaking out</span></div><div class="ar">×</div>
    <div class="box"><b>Your topic</b><span>what you're the person for</span></div><div class="ar">×</div>
    <div class="box"><b>Your viewer</b><span>their problem, their words</span></div></div>
  <p class="lede in d3" style="text-align:center;max-width:none">= an <b>original</b> idea that rides a wave nobody else in your niche has caught yet.</p>`,
 n:``},

{sec:'05 · Step 3 · Ideas', t:'Steal the format, not the topic', min:'18:12', h:`${META('',3,0)}<div class="hd m in d1">Steal the format, <span class="patch">not the topic.</span></div>
  <div class="vs in d2" style="max-width:1500px"><div><h5>Copying 🙅</h5><li>Same topic, same words</li><li>Their audience, not yours</li><li>You're second. Always.</li></div><div><h5>Stealing the format ✨</h5><li>Same structure, same rhythm</li><li>YOUR topic, YOUR viewer</li><li>You're first in your niche</li></div></div>`,
 n:``},

{sec:'05 · Step 3 · Ideas', t:'Reach · trust · sell tags', min:'18:14', h:`${META('',3,0)}<div class="hd m in d1">Every idea gets <span class="patch">a tag.</span></div>
  <div class="funnel in d2">
    <div style="--w:100%"><b>REACH</b>silent, visual, trend · strangers find you</div>
    <div style="--w:78%"><b>TRUST</b>your opinion, how you work · they get to know you</div>
    <div style="--w:56%"><b>SELL</b>free thing + keyword → DM · they become leads</div></div>
  <p class="lede in d3" style="text-align:center;max-width:none">Your 20 ideas come back tagged, so your week is always a mix.</p>`,
 n:``},

{sec:'05 · Step 3 · Ideas', t:'PROMPT 3 · 20 ideas', min:'18:16', h:`${META(LBL('DO THIS NOW','bu'),3,20)}<div class="hd m in d1">Get your <span class="patch">20 ideas.</span></div>
  ${PROMPT(3, P[2], 'They land in your <b>Ideas</b> tab, each tagged reach, trust or sell.')}`,
 n:``},

{sec:'05 · Step 3 · Ideas', t:'Pick your top 3', min:'18:24', h:`<div class="split">
  <div>${META('',3,0)}<div class="hd m in d1" style="font-size:86px">Pick your <span class="patch">top 3.</span></div>
  <div class="check" style="margin-top:30px"><div><i>✓</i>Would a stranger save it?</div><div><i>✓</i>Can they DO something after?</div><div><i>✓</i>Could only YOU make it?</div></div></div>
  <div class="persona in d2"><div class="av">🏆</div><b>Your top 3</b><span>1 reach · 1 trust · 1 sell</span></div></div>`,
 n:``},

// ───────── G · STEP 4 SCRIPTS (18:30–18:50)
{sec:'06 · Step 4 · Scripts', t:'Step 4 · Hook rules', min:'18:30', h:`${META('',4,0)}<div class="hd m in d1">The hook <span class="patch">rules.</span></div>
  <div class="lanes in d2">
    <div><b>2 sec</b><span>Stop the scroll</span><em>frame 1 + first line do all the work</em></div>
    <div><b>4 sec</b><span>Payoff by second 4</span><em>show what they'll get, fast</em></div>
    <div><b>Proof</b><span>Open on proof</span><em>the result, the finished thing, a number</em></div></div>`,
 n:``},

{sec:'06 · Step 4 · Scripts', t:'3 hooks per body', min:'18:32', h:`${META('',4,0)}<div class="hd m in d1">One body. <span class="patch">3 hooks.</span></div>
  <div class="lanes in d2">
    <div><b>A</b><span>Spoken hook</span><em>change what you say first</em></div>
    <div><b>B</b><span>Visual hook</span><em>change what they see first</em></div>
    <div><b>C</b><span>A blend</span><em>new line + new first frame</em></div></div>
  <p class="lede in d3" style="max-width:none">Post as trial reels ~5 hours apart. After 24h, most views wins. Then check skip rate: <b>under 50%</b>.</p>`,
 n:``},

{sec:'06 · Step 4 · Scripts', t:'PROMPT 4 · 3 scripts', min:'18:34', h:`${META(LBL('DO THIS NOW','bu'),4,20)}<div class="hd m in d1">Script your <span class="patch">top 3.</span></div>
  ${PROMPT(4, P[3], 'Onboarding already asked how long you like your reels. Scripts land in your <b>Scripts</b> tab.', 'lg')}`,
 n:``},

{sec:'06 · Step 4 · Scripts', t:'Before I post: 3 questions', min:'18:40', h:`<span class="label pk in">BEFORE YOU FILM IT</span><div class="hd m in d1">Check every script: <span class="patch">3 questions.</span></div>
  <div class="lanes in d2">
    <div><b>WHO?</b><span>Is this for my one viewer, and will it genuinely help them?</span><em>not my friends. not "everyone".</em></div>
    <div><b>DO?</b><span>What can they DO after this reel that they couldn't before?</span><em>"nothing" = don't film it</em></div>
    <div><b>MORE?</b><span>What value makes them want to come back for more?</span><em>this is what earns the follow</em></div></div>`,
 n:``},

{sec:'06 · Step 4 · Scripts', t:'Hot seat · 2 scripts', min:'18:43', h:`<span class="label bu in">HOT SEAT 🔥 · 2 PEOPLE</span><div class="hd m in d1">Read us <span class="patch">your best hook.</span></div>
  <div class="bubbles">${['You'].map((t,i)=>`<span style="animation-delay:${.3+i*.18}s!important">🎤 ${t}</span>`).join('')}</div>
  <p class="lede in d3">Hook + first 4 seconds. Would a stranger stop? Is the payoff by second 4?</p>`,
 n:``},

// ───────── H · STEP 5 + 6 (18:50–18:55)
{sec:'07 · Step 5 · Schedule', t:'PROMPT 5 · Schedule', min:'18:50', h:`${META(LBL('DO THIS NOW','bu'),5,5)}<div class="hd m in d1">Put it on <span class="patch">autopilot.</span></div>
  ${PROMPT(5, P[4], 'Three runs a week = inside Apify\'s free credit. No time now? It\'s in your prompt pack.')}`,
 n:``},

{sec:'07 · Step 6 · Caption + DM', t:'PROMPT 6 · Caption + DM funnel', min:'18:53', h:`${META(LBL('IF WE HAVE TIME · ELSE TAKE-HOME','pk'),6,5)}<div class="hd m in d1">Caption + <span class="patch">DM funnel.</span></div>
  ${PROMPT(6, P[5], 'Rule 5: give it away, then gate it. We use this properly on Sunday when you post.', 'lg')}`,
 n:``},

// ───────── I · CLOSE (18:55–19:00)
{sec:'08 · Homework', t:'Homework · Film 2 scripts', min:'18:55', h:`<div class="split">
  <div><span class="label bu in">TONIGHT'S HOMEWORK 📝</span><div class="hd m in d1" style="font-size:86px">Film <span class="patch">2 scripts.</span></div>
  <div class="check" style="margin-top:30px"><div><i>1</i>Film 2 of your 3 scripts</div><div><i>2</i>All 3 hooks for each one</div><div><i>3</i>Phone, window light, done</div></div></div>
  <div class="in d2" style="justify-self:center;text-align:center"><div class="block" style="font-size:180px">SUNDAY<br>= EDIT DAY</div>
  <div class="hand" style="margin-top:24px">bring a video of yourself + Studio open 🎬</div></div></div>`,
 n:``},

{sec:'08 · Take-home', t:'Your take-home prompt pack', min:'18:57', h:`<div class="split r">
  <div class="in d2" style="justify-self:center;width:760px">${TREE('prompts')}</div>
  <div><span class="label bl in">TAKE-HOME</span><div class="hd m in d1" style="font-size:86px">Your <span class="patch">prompt pack.</span></div>
  <p class="lede in d2">Every prompt from today, plus 3 extras: <b>weekly review</b>, <b>carousel writer</b> and <b>reel study</b>.</p>
  ${STEAL('Missed a step? Open prompts/PROMPT-PACK.md and pick up where you left off.')}</div></div>`,
 n:``},

{sec:'08 · Recap', t:'What you built today', min:'18:58', c:1, pal:1, h:`<div class="body center" style="display:flex;justify-content:center;align-items:center;flex-direction:column">
  <span class="label bu in">LOOK WHAT YOU BUILT 💛</span><div class="hd l wh in d1" style="text-align:center;margin-top:16px">You have a system now.</div>
  <div class="lanes five in d2" style="width:1640px;margin-top:40px">
    <div><b>✓</b><span>Brand file</span><em>Claude knows you</em></div>
    <div><b>✓</b><span>Growth engine</span><em>trends in your niche</em></div>
    <div><b>✓</b><span>20 ideas</span><em>tagged, ready</em></div>
    <div><b>✓</b><span>3 scripts</span><em>3 hooks each</em></div>
    <div><b>✓</b><span>Autopilot</span><em>Mon · Wed · Fri</em></div></div></div>`,
 n:``},

{sec:'08 · See you', t:'See you tomorrow', min:'18:59', h:`<div class="body center" style="display:flex;justify-content:center;align-items:center;flex-direction:column">
  <div class="block in">SEE YOU<br>TOMORROW</div>
  <div class="follow in d2"><img src="${M}ig/profile.jpg"><div><b>@vibha.in.progress</b><span>106K followers</span></div><button><span class="a">Follow</span><span class="b">Following</span></button><i>🔔</i></div></div>`,
 n:``},
];
