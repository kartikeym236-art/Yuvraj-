---
name: explained-reels
description: Make the user's "Things Explained" Instagram reels (1080x1920, ~60-90s) from a script and an ElevenLabs voiceover, in their locked flat-vector story style - dark warm rooms, cream-outlined cartoon people with faces, film grain, slow camera moves, one-word captions, a "The idea of / TOPIC" title card, a sunrise walk at the end, and the Me And The Devil music bed ducked under the voice. Use whenever the user sends a script and/or voiceover for a psychology or philosophy concept video (Stoicism, Nihilism, Social Conditioning, Bystander Effect, ...), even if they just paste the script and attach an mp3.
---

# Things Explained reels

You turn a **script + voiceover** into a finished reel. Everything is drawn in code on a canvas
(deterministic `drawFrame(t)`), rendered with Playwright into ffmpeg at 30fps, then mixed with
the voice and the music bed.

Reference outputs: Stoicism (king story), Nihilism (man who built a perfect life),
Social Conditioning (boy who stopped asking why). Their full scene code is in
`engine/reels/examples/` and is the best guide to the style; read one before writing a new reel.

## Locked style rules (from the user's feedback, do not drift)

- **Style 1 only**: one word at a time, centred at y=880, crossfade between scenes. (No style 2.)
- **Show the line literally.** Each sentence gets a scene that acts it out with characters
  ("someone else would take his position" = a new man walks in and sits in his office chair).
  Never use abstract symbols or icons to stand in for a line.
- **No text inside the animation** except the captions and one title card on the line that names
  the concept: `titleCard('The idea of', 'NIHILISM', alpha, 470)` (small italic line + big
  gradient caps). Chalkboard *drawings* are fine; written words are not.
- Look: flat vector, cream outlines (`OUT`), warm dark rooms, hanging lamps with light cones,
  round windows with a city or sun, `texture()` on big shapes, `vignette()` and `grain()` last
  in every scene.
- Camera: every scene has a slow push-in or pull-out (`camPath`), never static, never shaky.
- Same protagonist across the whole reel (same outfit preset), the story reads as one life.
- Ending line "If you want to become dangerously educated..." is always the sunrise walk:
  `sunrise(t, () => toon(...walk...))`.
- The quote line ("Remember: ...") gets its own visual metaphor scene acted out by the character
  (lantern in the dark, walking in a meadow inside a glass cage, calm on a cliff in a storm).
- Music: `assets/music.mp3` from 5.5s at -29dB with sidechain ducking (render.sh does this).
  The user may ask for voice only: `NOMUSIC=1`.

## Workflow

Work from the skill folder. `KEY` is a short id (2-3 letters, e.g. `sc`); `NAME` the output name.

1. **Save the script** to a text file exactly as the user wrote it.
2. **Prepare voice and word timings**:
   ```bash
   bash scripts/prepare.sh KEY /path/voice.mp3 /path/script.txt
   ```
   It transcribes with faster-whisper (`pip install faster-whisper` if missing), cuts silences,
   normalises to about -15 LUFS, writes `engine/voice/KEY.wav`, `engine/reels/KEY_words.js`
   (`WORDS_NEW=[[time,word],...]`, `REEL_DUR`) and `engine/reels/KEY.html`, and prints the
   timeline `time:word`. Words have punctuation stripped, so anchors are written `at('Youve')`,
   `at('thats')`. Check the printed spellings match the script before writing anchors.
3. **Plan the scenes**: one scene per sentence or beat, written against the printed times.
   Note repeated words (He, One, the, house...) since `at()` counts occurrences.
4. **Write `engine/reels/KEY.js`** (see the structure below and the examples).
5. **Check for errors**: `cd engine && node ../scripts/check.js KEY`. It must print `done`.
6. **Look at stills**. Pick one time per scene, mid-line:
   ```bash
   cd engine && PAGE='reels/KEY.html?v=1' node render.js --stills /tmp/KEYst 1.5,4,7.2,...
   bash ../scripts/sheet.sh /tmp/KEYst /tmp/KEYsheet.jpg 8
   ```
   Open the sheet and check: characters fully in frame and not cut by the edges, faces visible,
   each still obviously shows its line, nothing blank, the caption not sitting on a face. Fix
   and re-check single frames until it reads well. This step matters most.
7. **Render**: `bash scripts/render.sh KEY NAME` creates `output/NAME.mp4` (about 8 min for 80s).
   It re-encodes at 9 Mbps so files stay under 100MB for GitHub. Verify the duration and
   loudness (`ffmpeg -i f -af ebur128 -f null -`, aim for about -15 LUFS integrated).
8. Deliver the mp4. In your message, list what each scene shows so the user can ask for changes.
   Fixing one scene only needs a re-render (`REMIX=1` skips the video render when only the audio changed).

## Reel file structure

```js
let A;                                   // anchor times, computed lazily once words are loaded
function anchors() { if (A) return; A = {
  touched: at('touched'), he2: at('He', 1, 23.8),   // at(word, nth=1, afterTime=-1)
  ... }; }
const HE = { top: 'shirt', col: '#5a6a7e', hair: 'short', hairCol: '#1d1d21' };  // cast presets
const k = (o, extra) => Object.assign({}, o, extra);
function home(t) { wallBG(); roundWindow(840, 600, 170, t); floorBG(); hangLamp(520, 520, t); }
SEQ([                                    // [startTime, drawFn]; must be in time order
  [0, t => { anchors();
    camPath(t, [[0, 360, 1300, 1.6], [A.touched, 520, 1280, 1.05, 1.6]]);  // [t, cx, cy, zoom, dur]
    home(t);
    toon(t, 480, GY + 60, k(HE, { mood: 'smile', talk: talking(t, 0, 2) }));
    vignette(); grain(); }],
  [at('His', 1, 4), t => { ... }],
]);
```

- World space is 1080 wide, floor at `GY = 1600`. `camPath` puts world `(cx, cy)` at screen
  (540, 1300) with the given zoom and eases between keys; `dur` is the ease length.
- Timing helpers: `prog(t, t0, dur)` gives 0..1, `eio` and `eout` ease, `lerp`, `clamp`, and
  `rnd(i)` is deterministic noise. Never use `Math.random`, because frames must match every render.
- `layer(alpha, fn)` draws a whole second set over the scene (cross-dissolve inside a scene).

### Kit (`engine/reels/fv-kit.js`)

- **Characters**: `toon(t, x, y, o)` draws a full figure standing on y. Options:
  - Outfit: `top` (hoodie, shirt, jacket, robe, tunic, dress), `col`, `col2`, `pants`,
    `shoes`, `tie`, `belt`, `cape`, `ermine`.
  - Pose: `sit`, `kneel`, `walk: t*6` (walk phase), `lean`, and arm angles `la`/`ra: [upper, lower]`
    in radians (0 is down, about 1.5 is forward, about 2.9 is up). `itemL`/`itemR` take a function
    drawn in the hand.
  - Placement: `flip`, `s` (scale), `a` (alpha), `noShadow`.
  - Face (passed through to `faceHead`):
    - `hair` (short, bun, long, curly, side, bald), `hairCol`, `beard`, `crown`, `helmet`, `glasses`
    - `mood` (smile, calm, sad, angry, shock, worry), `eyes` (closed, half), `look: [dx, dy]`
    - `talk` (0..1 mouth), `tears`, `tilt`, `hs` (head scale), and skin via `skin`/`skin2`/`skinHi`
  - Children: `s: .6, hs: 1.2`.
  - `headPos(x, y, s, {sit, flip})` gives the head position for camera targets, and
    `talking(t, t0, t1)` gives mouth movement for a line.
- **Sets**:
  - Rooms: `wallBG`, `floorBG`, `checkerFloor`, `hangLamp(x, y, t, a, len)`,
    `roundWindow(x, y, r, t, {sun})`
  - Light: `cone`, `floorPool`, `softGlow`, `dust`, `wash(rgba)`
  - Weather and fire: `fireRow`, `flame`, `smoke`, `embers`, `rain`, `bolt`
  - Ending and title: `sunrise(t, walkerFn)`, `titleCard`
- **Props**: `chair(x, y, col, flip)`, `throne`, `desk(x, y, {monitor, lamp, books})`, `bed`,
  `book`, and the hand items `CUP`, `SWORD`, `SPEAR`, `CHEST`, `LANTERN`.
- **Drawing primitives** (`noir-lib.js`): `rr`, `circle`, `line`, `stroke(col, w)`,
  `fillOut(fill, w)` (fill plus cream outline), `limb`, `texture(a)`.
- The examples define more sets you can copy: balcony with a skyline, office, classroom with
  chalk drawings, street with lamps, house exterior, wedding arch, space void and planet,
  mirror, puppet strings, glass cage, meadow, gravestone, battlefield, throne hall, cliff.

## Pitfalls

- `at()` throws "word not found" if the word isn't in the words file. Check spelling against the
  printed timeline (names and numbers come out as Whisper heard them).
- A scene whose start is earlier than the previous one breaks `SEQ`; keep times increasing.
- Call `camPath` once per scene. A second call overrides the first.
- People placed near x<150 or x>930 get cut off once the camera zooms; check the stills.
- Keep wide shots at zoom ≥0.75 or characters become tiny; keep close-ups ≤2.8.
