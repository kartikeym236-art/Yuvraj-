# World in 24h — daily news video engine

Renders a vertical (720×1280, 30 fps) "what happened in the last 24 hours" briefing:
satellite globe intro with pulsing story markers → fly-in to each country → glowing
country outlines, labels, pins, arcs, stat cards, badges and photo cards, all timed to
the narration line by line → follow outro.

```
python3 engine/render.py days/2026-11-30/spec.json out.mp4 --workers 4
python3 engine/render.py days/2026-11-30/spec.json previews/ --preview 2,6.5,14   # PNG stills
```
Each day is delivered as THREE voice-only videos (no music): `world-in-24h-<date>.mp4`
(ends "Follow…", FOLLOW button) and `world-in-24h-<date>-subscribe.mp4` (the user's
"subscribe" recording spliced over the outro with `engine/cta_swap.py`, rendered with
`--cta SUBSCRIBE`), both 9:16 and 2:50–3:00, plus `world-in-24h-<date>-long.mp4`, a 12–15 minute
16:9 YouTube video from `spec-long.json` and its own recording, rendered with `--landscape`
(1280x720 layout, encoded at 1920x1080; a `{"type": "subscribe"}` item shows a mid-video
subscribe card). A music bed is opt-in only: `--music file.mp3` or `"music"` in the spec
(`engine/add_music.py` adds one to an existing video).

Ask Claude to "make today's video" (or `/news24`) and it follows
`.claude/skills/news24/SKILL.md`: research → spec → preview → render → deliver.

## Sources
- Imagery: NASA GIBS *Blue Marble, Shaded Relief & Bathymetry* (public domain).
- Borders: Natural Earth (public domain). Font: Poppins (OFL).
- Voice: Microsoft neural voice via `edge-tts` (placeholder; free; unofficial endpoint).
  Change voice with `NEWS24_VOICE` (e.g. `en-GB-RyanNeural`) and speed with `NEWS24_RATE`.
  To switch provider, replace `synth()` in `engine/tts.py`: it only has to return an
  audio file and its duration.

## Spec format
```jsonc
{
  "date_label": "Monday, 30 November 2026",
  "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING",
  "intro": {"say": "Here's what happened in the world in the last 24 hours."},
  "stories": [{
    "kicker": "Europe · Spain",           // small caps line above the title
    "title": "Spain ousts Sánchez",
    "focus": ["ESP"],                      // ISO A3 codes; camera fits these
    "camera": {"focus": ["PHL"], "mainland": false, "zoom": 0.9, "shift": [1, -0.5]},
    // or {"center": [lon, lat], "span": deg_wide} or {"center": [...], "R": globe_radius_px, "cy": 740}
    "location": [-3.7, 40.4],              // marker on the intro globe
    "fly": 2.0,                            // seconds for the fly-in
    "beats": [{
      "say": "Spain has voted out Prime Minister Pedro Sánchez.",   // one spoken line
      "sub": "Sánchez [ousted] in Sunday's vote",                   // [..] = yellow
      "camera": {"center": [62, 40], "R": 400, "dur": 1.6},          // optional move
      "show": [ ...elements... ]
    }]
  }],
  "outro": {"say": "Follow for your daily world briefing."}
}
```
**Your own voiceover**: add `"voiceover": "voiceover.m4a"` to the spec (or pass
`--voiceover file`). The recording is transcribed (faster-whisper) and every script line
is matched to when it's actually said, so visuals, subtitles and captions follow your
delivery — pauses, pace, retakes (last clean take wins) and small wording changes are fine.
The render prints each line's time and match %; anything under 60% is flagged to check.
`--tts` ignores the voiceover and uses the built-in voice (for a guide/draft video).
Print the script for recording from `days/<date>/SCRIPT.md`.

**Intro flags**: a strip of round country flags (India, USA, UK, Japan, France, Germany,
Italy, Spain, Brazil, Canada, Australia, South Korea, UAE, Mexico) pops in under the
title and glides across during the intro. Change them with `"intro": {"flags": ["in", "us", ...]}`
(ISO 2-letter codes; icons live in `assets/flags/`, from the MIT-licensed HatScripts
circle-flags set; add more with the same naming), or turn them off with `"flags": false`.

**Captions**: the intro line gets word-synced captions (2-3 words at a time, white bold
with outline, lower third). Turn them off with `"intro": {"captions": false}`, or add
`"captions": true` to any beat to caption that line too.

Elements (all accept `delay` seconds after the beat starts, and `beats` = how many beats
to stay; map things default to the rest of the story, cards to their own beat):

| type | fields |
|---|---|
| `highlight` | `country`, `color` (red/blue/yellow/green/orange/white), `fill` 0-1, `draw` secs |
| `label` | `text`, `at` [lon,lat], `size` |
| `pin` | `name`, `sub`, `at`, `color` |
| `ring` | `at` (pulsing red target) |
| `arc` | `from`, `to`, `color`, `lift`, `draw` |
| `badge` | `text`, `color`, `at`+`dy` or `y` (0-1 of screen height) |
| `stat` | `value` ("2,100+"), `caption`, `from` (count-up start), `y` |
| `panel` | `stats` [[value, caption], ...], `footer`, `y` |
| `photo` | `path`, `archive`, `title`, `place`, `tag`, `y` (full-screen photo card) |

Each day's spec, sources and video live in `days/<date>/`.
