---
name: news24
description: Make today's "World in 24h" vertical news video (satellite globe + map animations synced to narration). Use when the user asks for today's / a day's world news video, "last 24 hours" video, or types /news24.
---

# Make the daily "World in 24h" video

Everything lives in `news24/`. The engine renders a 720x1280 30fps MP4 from a JSON spec.
Read `news24/README.md` for the full spec format before writing one.

## 1. Setup (fresh container)
```bash
pip install -q edge-tts
```
Network needs `gibs.earthdata.nasa.gov` (NASA map imagery), `speech.platform.bing.com`
(voice) and arbitrary news-site hosts (photos). The "Yuvraj- news videos" cloud
environment has unrestricted network for this. If either is refused,
read the environment docs (read_documentation) rather than working around it.
First render downloads ~200 imagery tiles into `news24/assets/cache/` (gitignored, ~20 s).

## 2. Research the last 24 hours
- Run several WebSearch queries (mode "extended") for today's date: "world news <date>",
  "international news today <date> Reuters AP", plus regional ones if coverage is thin.
- If the user's Composio wallet has credits, `SERPER_SEARCH_NEWS` (time_filter "day") is a good
  extra source. If it says the wallet is empty, skip it and tell the user.
- Pick 5-7 stories with geographic variety. Each fact (numbers, names, who did what)
  must appear in at least two independent sources; drop or soften anything that doesn't.
  Prefer stories with a clear place on the map.
- Write `news24/days/<YYYY-MM-DD>/sources.md`: one bullet per story with source links.

## 3. Write the spec
`news24/days/<YYYY-MM-DD>/spec.json` (copy the most recent day as a template).
- Narration: short, punchy, broadcast style; one idea per beat; about 70-90 s in total.
  Spell numbers the way they should be spoken if TTS could misread them.
- The intro shows a strip of popular country flags automatically (see README, "Intro flags").
- The intro line always shows word-synced captions (on by default). Keep it in the form
  "Here's what happened in the world in the last 24 hours." Don't caption other beats
  unless the user asks.
- Every beat gets a `sub` line (5-7 words, key word in [brackets] → yellow).
- Visuals follow the words: highlight the country when it's named, a stat card when a
  number is spoken, an arc when movement between places is described, a badge for the
  one-word framing ("NOT GUILTY PLEA", "STATE VISIT").
- Coordinates: use real lon/lat for cities. Country codes: ISO A3 (ESP, PHL, PRK...).
- Never put an exact location you don't know: if reports say "eastern Afghanistan",
  label the region, don't invent a town.

## 4. Photos from Google Images
The user wants Google Images photos and handles copyright themselves. Add 2-4 photo
beats per video (a person in the news, a building, a scene), like the reference style.
- Search with Composio `SERPER_SEARCH_IMAGES` (Google Images; `query` like
  "Rodrigo Duterte ICC courtroom", `time_filter` "week" for fresh events, omit for
  people or buildings). Batch all queries in one COMPOSIO_MULTI_EXECUTE_TOOL call.
- Download with the helper, passing the top 5-6 `imageUrl`s (largest first):
  `python3 engine/images.py days/<date>/img/<name>.jpg URL1 URL2 ...`
  Some news sites refuse bots; the helper skips to the next URL.
- Look at each saved image (Read it) to confirm it shows the right subject and has
  no big watermark or embedded text. If not, try the next results.
- Use it in a beat: `{"type":"photo","path":"img/<name>.jpg","archive":"Archive · The Hague",
  "title":"Rodrigo Duterte","place":"Former Philippine president","tag":"On trial at the ICC"}`.
  Photos stay up for their beat only; put them on a beat whose line is about that subject.
- If the Composio wallet is out of credits, the search returns an error with a top-up link:
  tell the user and render the video without photos rather than scraping Google directly.

## 5. Check, then render
```bash
cd news24
python3 engine/render.py days/<date>/spec.json /tmp/prev --preview 2,6,10,...   # key moments
```
Look at the preview PNGs (stitch them into a contact sheet) and fix overlaps, off-screen
pins or arcs, bad framing (`camera.zoom`, `camera.center`/`R`, `shift`, `mainland:false`
for island nations). Then the full render (~6-8 min on 4 cores):
```bash
python3 engine/render.py days/<date>/spec.json days/<date>/world-in-24h-<date>.mp4 --workers 4
```
Deliver TWO voice-only videos every time (no music unless the user asks again):
1. `world-in-24h-<date>.mp4`: the user's recording as is (outro "Follow…", FOLLOW button).
2. `world-in-24h-<date>-subscribe.mp4`: splice the user's saved "subscribe" clip
   (`assets/voice/subscribe.mp3`, a single word "SUBSCRIBE!") over the "Follow" outro with
   `python3 engine/cta_swap.py days/<date>/voiceover.mp3 assets/voice/subscribe.mp3 days/<date>/voiceover-subscribe.mp3`,
   then render with `--voiceover days/<date>/voiceover-subscribe.mp3 --cta SUBSCRIBE`.
Only ONE script is given to the user (the "Follow" one). Extract 6-8 frames from each
final MP4 and check them (and listen to the spliced outro) before delivering. Renders
of ~3 min take ~20 min: run them in the background with a long timeout.

## 5b. When the user records the voiceover
If the user says they'll narrate: after step 3, write `days/<date>/SCRIPT.md`
(numbered lines grouped by story, recording tips, pronunciations of hard names), set
`"voiceover": "voiceover.m4a"` in the spec, render a guide with `--tts`, and send both.
When the recording arrives, copy it to `days/<date>/voiceover.<ext>` (update the spec
path), then render normally. Check the printed alignment: any line flagged
"weak match" means it was skipped or reworded; look at its preview frame. The first run
downloads the speech model (~500 MB, cached).

## 6. Deliver
Commit `days/<date>/` (spec, sources.md, both mp4s) on the session's working branch and push.
Send both MP4s (follow and subscribe) to the user with SendUserFile and list the stories with their sources.
Remind them to check the facts before posting. Never post to social accounts unless asked.
