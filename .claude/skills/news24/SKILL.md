---
name: news24
description: Make today's "World in 24h" vertical news video (satellite globe + map animations synced to narration). Use when the user asks for today's / a day's world news video, "last 24 hours" video, or types /news24.
---

# Make the daily "World in 24h" video

Everything lives in `news24/`. The engine renders a 720x1280 30fps MP4 from a JSON spec.
Read `news24/README.md` for the full spec format before writing one.

## Shorts: always THREE versions (from 15 Dec 2026, the user's standing rule; overrides below)
Every short is delivered as the original plus two clones, from the same voiceover and spec:
1. `world-in-24h-<date>.mp4`: original, old style. Caption on the intro line only, no music.
2. `world-in-24h-<date>-captions.mp4`: clone 1, Reels-style captions the whole time (white
   sentence-case TikTok Sans, thin outline, spoken word bold, 1-2 lines, upper frame) and the
   track `assets/music/else-paris.mp3`. Spec: `variant(spec.json, spec-captions.json, "reels")`.
3. `world-in-24h-<date>-captions2.mp4`: clone 2, karaoke captions (one line of Inter SemiBold
   revealed word by word: upcoming words grey, spoken white, numbers and key verbs red) and the
   track `assets/music/a_good_man_with_a_broken_heart.mp3`.
   Spec: `variant(spec.json, spec-captions2.json, "karaoke")`.
Photo framing (user's rule, 15 Dec): every photo must show its subject (faces) in the vertical
frame. The renderer centres crops on faces it detects (OpenCV), but ALWAYS check each photo beat in
a preview and set `focus: [fx, fy]` (subject position as fractions of the image) on the photo item;
for two people too far apart for a vertical crop add `zoom: 0.7` (shows more, blurred fill).
Styles live in `engine/captions_variant.py` STYLES. Render each clone spec with `--voiceover`,
then compress its `-music.mp4` output. Send all three.
Latest format (15 Dec): one ~2-minute short + one 16:9 long (7–8 min), Follow outro on the short.

## Shorts format (14 Dec 2026, superseded by the rule above)
Make **three 1-minute shorts per day** instead of one 3-minute short, in **one style only**:
the captions house style (Anton captions the whole time, spoken word in #FFD23F, music bed
`assets/music/else-paris.mp3`). No separate Follow / Subscribe / captions copies, and no alternate photo set.
- Split the short stories across parts 1–3 (story key `part`); each part about 150–166 words (0:55–1:00, never over 1:00).
- Intro: "Here's what happened in the world in the last 24 hours. Part one." (two, three).
- Outro (all three parts): "Follow for everyday news."
- `days/2026-12-14/make_specs.py` is the template: it writes `spec-part{1,2,3}.json` already in house style
  (via `captions_variant.variant`), `elevenlabs-short-part{1,2,3}.txt`, and the long spec as before.
- Voiceovers arrive as three files → `voiceover-part{N}.mp3` (copy the original to `voiceover-part{N}-orig.mp3`,
  transcribe, tighten), render each spec; the music file is `<out>-music.mp4`, compress that one.
The YouTube long video (12–15 min, Script B) is unchanged.

## Square (1:1) news posts (from 14 Dec 2026)
Also make one 1080x1080 post per main story (about 8-10 a day): full-bleed photo, dark fade, a rule with the
"WORLD IN 24H" mark, and a short uppercase Anton headline (6-9 words, a fact the sources support).
Write `days/<date>/posts.json` (see the 14 Dec one; `focus` moves the crop up/down, `[word]` draws it yellow)
and run `python3 engine/post.py days/<date>/posts.json` → `days/<date>/posts/*.jpg`. Check them on a contact sheet.
Never use another outlet's logo.

## Carousels / slider posts (Things Explained, from 27 Dec 2026)
- Renderer: `python3 news24/engine/carousel.py <dir>/spec.json`, 1080x1350 slides, last slide is the follow CTA.
- **CTA placement (from 1 Jan 2027): NO separate CTA slide.** Shrink the LAST content slide to the top and set the
  CTA sentence + @THINGS__EXPLAINED under it, exactly like news24/carousels/science19/slides/20.jpg:
  `C.cta_band(last_slide_image, style)` (samples in news24/assets/cta/band_*.jpg). If the source has its own
  follow/CTA slide, drop it and put the band on the last real content slide. The user names the style per post:
  - "dangerous" -> "Follow if you want to become dangerously educated, because we educate you everyday"
    Caption: "Follow @things__explained if you want to become dangerously educated, because we educate you everyday 🧠"
  - "explain" -> "Follow if you want me to explain these things"
    Caption: "Follow @things__explained if you want me to explain these things 🧠"
  - "liked this" -> "Liked this? Follow because we bring something interesting everyday"
    Caption: "Liked this? Follow @things__explained because we bring something interesting everyday 🧠"
  - "image" (added 2 Jan 2027) -> NO band. Instead APPEND news24/assets/cta/image_cta.jpg (the user's
    "You might never see our page again if you don't follow us" profile-card slide) as the final slide.
    Caption: "You might never see our page again if you don't follow @things__explained 🧠"
  (Old full-slide C.cta() styles remain in carousel.py but are no longer used unless the user asks.)
- **Slide 1 is the hook: show the people the story is about.** If the story is about famous people,
  their faces go on the cover (e.g. RDJ + Chris Evans together, not just the car). Objects and details
  come on later slides. A cover without the recognisable faces gives people no reason to swipe.
- **User rule (27 Dec 2026): slide wording must match the reference post exactly, and the slide styling (layout, fonts, colours, text placement) must be as close to the reference as possible.** Images: the closest matching photos we can source (don't reuse the reference's own slide images). Firecrawl/Instagram scrapes only return the caption, so ask the user for screenshots of every slide before building; don't guess the wording.
- **Format rule (1 Jan 2027):** if the source post is NOT in a photo-with-overlaid-headline layout like ours (e.g. white background with plain text above a framed photo, tweet/meme style), REBUILD it in our carousel.py template: cut out each photo, use it full-bleed with a soft fade, put the source's exact wording in as title (key number/phrase in [brackets]) + body, our TE header and counter, and our CTA last (see news24/carousels/calendars/ for the method). Only keep the source's own layout when it is already a designed photo-overlay slide.
- **Reposting user-supplied slides (updated 28 Dec 2026):** on EVERY slide, erase the other creator's logo cleanly (fill with the surrounding background, or cv2 inpaint over photos) and put OUR logo in that same spot: blue TE badge + @things__explained, with the divider lines redrawn around it. Never stack ours on top of theirs, and never let it touch the headline text. Our CTA text (from 1 Jan 2027, default in carousel.py cta()): "Follow us / If you want to become / dangerously educated". Post only to Things Explained (not Genius Mind). Replace the other creator's follow/CTA slide with our own CTA (carousel.py cta() on a clean, text-free photo) as the last slide. Cover goes first. Slides are 1080x1440 (3:4): fit to 1080x1350 by scaling the height to 1350 and filling the side bars with a blurred copy, so nothing gets cropped. Check the cover and one inner slide at full size before posting.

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
  in the Follow/Subscribe/long videos (the captions version below captions everything).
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
Deliver these every time (only the captions version has music):
1. `world-in-24h-<date>.mp4`: the user's recording as is (outro "Follow…", FOLLOW button).
1b. `world-in-24h-<date>-captions.mp4`: the CAPTIONS version of video 1 (Follow CTA). House style,
   standing rule from the user: word captions the whole time, placed below badges/panels so they
   cover no content; a different caption font (Anton, uppercase, spoken word in yellow); a
   DIFFERENT photo for every photo beat (save alternates as `img/alt/<same file name>`, one per
   photo used in the short); and the music bed `assets/music/else-paris.mp3` under the voice.
   `python3 engine/captions_variant.py days/<date>/spec.json` writes `spec-captions.json`
   (it lists any photo still missing an alternate), then
   `python3 engine/render.py days/<date>/spec-captions.json days/<date>/world-in-24h-<date>-captions-raw.mp4 --voiceover days/<date>/voiceover.mp3`
   writes the raw video plus `...-captions-raw-music.mp4`; compress the -music one to
   `world-in-24h-<date>-captions.mp4`.
2. `world-in-24h-<date>-subscribe.mp4`: splice the user's saved "subscribe" clip
   (`assets/voice/subscribe.mp3`, a single word "SUBSCRIBE!") over the "Follow" outro with
   `python3 engine/cta_swap.py days/<date>/voiceover.mp3 assets/voice/subscribe.mp3 days/<date>/voiceover-subscribe.mp3`,
   then render with `--voiceover days/<date>/voiceover-subscribe.mp3 --cta SUBSCRIBE`.
3. `world-in-24h-<date>-long.mp4`: the YouTube long video, 16:9, 12–15 min, from
   `days/<date>/spec-long.json` (~2,000–2,300 words, ~20–25 stories, main ones in depth;
   `"cta": "SUBSCRIBE"`, outro "…Subscribe for your daily world briefing.") and its own recording
   `voiceover-long.<ext>`. Roughly halfway, a one-beat story titled "Stay updated every day"
   reads the channel line "On this channel, I upload the last 24 hours of world updates every day,
   so subscribe if you want to stay updated." with `{"type": "subscribe"}` in its show list.
   Render: `python3 engine/render.py days/<date>/spec-long.json days/<date>/world-in-24h-<date>-long.mp4 --landscape --workers 4`
   (~1.5 h for 13 min: background, timeout 7200000). Preview with `--landscape --preview ...` too.
Give the user the scripts READY TO PASTE INTO ELEVENLABS (plain text, no numbers or headings,
one line per paragraph, blank line between lines; split the long one at story boundaries into
parts under 4,800 characters): `elevenlabs-short.txt` and `elevenlabs-long-partN.txt`, pasted in
the chat inside code blocks, plus the files. Multiple long parts are joined in order before rendering
(`ffmpeg -f concat`). Also keep the reference scripts: SCRIPT.md (Script A, ~480 words, the "Follow" one,
used for both shorts) and SCRIPT-long.md (Script B). `days/<date>/make_specs.py` shows how one
story list builds both specs (beats marked `S=` also go in the short). Extract 6-8 frames from each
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
Commit `days/<date>/` (specs, scripts, sources.md, all three mp4s) on the session's working branch and push.
Send the MP4s (follow, follow + captions, subscribe, long) to the user with SendUserFile and list the stories with their sources.
Remind them to check the facts before posting. Never post to social accounts unless asked.
