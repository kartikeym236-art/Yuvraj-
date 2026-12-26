# Short-video workflow (read this first)

**Two separate pipelines** (per the user):
- 9:16 reels (1:1 image on a black 1080x1920 frame, title, captions):
  `python pipeline/make_short.py projects/<name>`
- 16:9 long videos (full-screen 1920x1080, no title, no captions):
  `python pipeline/make_long.py projects/<name>`
Both share pipeline/make_video.py; the entry point fixes the mode, so a reel
never picks up long-form behaviour and vice versa. Wherever this file says
`make_video.py`, use the matching entry point.

The user makes narrated explainer shorts from AI scene images. They commit the
inputs to this repo; Claude builds the MP4 and **sends it to them directly**
with SendUserFile (status `normal`, display `render`). Don't ask them to
download anything from the repo.

## Input: one folder per video

```
projects/<name>/
  images/       scene images (Gemini, 1024x1024, any filenames, NOT in order)
  voiceover.*   narration (mp3/wav/m4a)
  music.*       background music (optional, any length)
  settings.json optional per-video options, e.g. {"music": "end"} (or "middle") to use the
                track's last segment so its ending lands on the video's end,
                {"watermark": false} for images with no Gemini sparkle
                (e.g. screenshots sent in chat), avoiding false detections
                (mixed sets are fine with detection on: it only touches marked
                images), {"captions": "reel"} for the lowercase Montserrat
                style, {"captions": "centre"} for small lowercase words in the
                middle of the image (School = Prison reel look), {"captions": "yellow"} for bold yellow
                words with a black outline in the centre, original casing (Jensen reel look), {"speed": 1.15} for a different speed-up, {"max_gap": 0.15} to change
                the pause cap for one video, {"alignment": "cached"} to reuse
                out/word_alignment.json when automatic alignment fails on
                a word or two (fix it by hand first; its words must match script.txt)
  title.txt     top caption, e.g.  BURIDAN ASS PARADOX *EXPLAINED*   (*word* = yellow)
  script.txt    exact voiceover text (needed for word timing)
```

In script.txt (and scenes.json lines), write numbers as `{display|spoken}`, e.g.
`{2017|twenty seventeen}` or `{1,400|one thousand four hundred}`. The caption
shows the display form and the alignment uses the spoken words; check how the
narrator actually says it with `_recognise`. A bare number raises an error.
Add any word missing from the pronunciation dictionary to
`pipeline/extra_dict.txt` (CMU phones).

New uploads land on `main`. Bring them in with `git fetch origin main && git
merge origin/main`, not a rebase: rebasing rewrites the branch, and the
force-push it needs is blocked.

If the user commits files elsewhere (e.g. repo root, odd names like
`buridans .mp3`), `git mv` them into this layout yourself. If `script.txt` is
missing, ask for it. No speech-to-text model is downloadable here: Hugging Face,
OpenAI and Vosk hosts are blocked; only PyPI and GitHub are reachable.

## Bulk image uploads via Google Drive

For big image sets (long videos), the user drops images in a Google Drive
folder and sends its link. Google Drive is connected in the Composio MCP
(account googledrive_punish-juke): list the folder with GOOGLEDRIVE_FIND_FILE
(folder_id = the id in the link, pageSize 1000, follow nextPageToken), then
GOOGLEDRIVE_DOWNLOAD_FILE each file in the workbench (ThreadPool), zip to
/home/user, `upload_local_file`, and `curl -L` the link here. Direct Drive
links return 401 here (folders are private).

## Free voiceover: Kokoro (local, no key)

`pip install -q kokoro-onnx soundfile`, then
`python pipeline/kokoro_tts.py projects/<name> --voice am_michael` writes
voiceover.mp3 from script_tts.txt (or script.txt). Model files (~350 MB) come
from the kokoro-onnx GitHub release into ~/kokoro, since Hugging Face is
blocked. Male voices: am_michael, am_adam, am_onyx, am_fenrir, am_eric, bm_george,
bm_daniel; samples in projects/_kokoro_samples. Runs about 2x real time on CPU.
ElevenLabs through Composio only allows its curated voices (e.g. Brian
nPczCjzI2devNBz1zQrb); the user's own ElevenLabs key was disabled.

## Generating images with Composio (when asked)

Composio's `GEMINI_GENERATE_IMAGE` works (prompt max 1000 chars; a long
system_instruction gets blocked). Run it in `COMPOSIO_REMOTE_WORKBENCH` with a
ThreadPool (16 images take ~30 s; a direct 20-image multi-execute times out),
zip the results to /home/user (not /mnt/files), `upload_local_file`, then
`curl -L` the link here. Use a short style line, plus "NO people, NO faces"
for scenes without characters (otherwise it adds random cartoon faces). Then
run `python pipeline/crop_borders.py projects/<name>/images` to strip the
cream frames it often draws, view every image, and regenerate bad ones. These
images have no sparkle: set {"watermark": false}.

## Posting to Instagram (via Composio, when asked)

Accounts: things__explained (English, account id instagram_shend-figged; ig_user_id 29157435047217554) and
chize_samjho (Hindi, instagram_bar-inca); pass `account=` to pick one.

Stage the MP4 in the Composio workbench (download the raw GitHub URL of the
pushed file, `upload_local_file`), then INSTAGRAM_POST_IG_USER_MEDIA with
`video_file` {s3key} + media_type REELS + share_to_feed, then
INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH (processing takes ~90 s; run long steps in
a background thread, since the client times out at 60 s). Write hashtags with a
plain `#`: the tool docs say `%23`, but that posts literally "%23" and captions
can't be edited afterwards. Stories must be 60 s or shorter: cut at a sentence end
and add a "FULL VIDEO ON OUR PAGE" end card (warm/out/warm_story.mp4).

After every things__explained reel is published, comment on the reel (not the
story) with INSTAGRAM_POST_IG_MEDIA_COMMENTS: "These reels are made using AI.
Learn to make your own (Link in Bio)". The API has no pin endpoint: remind the
user to pin it in the app.

## First image = the hook (user, Nov 2026)

Instagram's skip rate counts swipes in the first 3 s (Brain storage: 59.7%
with a calm narrator-at-desk opener; Nov 13: 39.4% with a blood-red city and
a scared crowd). Scene 1 (and the first ~3 s) must be the most dramatic,
eye-catching image of the reel: high stakes, strong colour/contrast, motion
or danger, a striking close-up, never a calm narrator shot or plain setup.
Generate it with extra care (regenerate until it pops). The user writes a
strong first line; Claude makes the first image match it.
This applies only when Claude writes the scenes. When the user supplies their
own storyboard or image prompts, generate them as written: no dramatic
replacement of the first scene (user, Nov 2026).

## US audience script refinement (user, Nov 2026)

things__explained is written for a US audience. Before voicing any script the user sends, refine it
for US viewers while keeping the main content: US units and comparisons (gallons, teaspoons,
"American homes"), US references instead of UK/Indian ones, "Congress" not "Parliament", no Hinglish
filler, correct obvious number/unit errors, soften unverified claims ("by some estimates"). Tell the
user exactly what changed and why.

## Metadata + AI badge + watermark removal: on EVERY image (user, Nov 2026)

`pipeline/remove_marks.py` must run on every image set before rendering. It removes the sparkle
watermark and the "AI" badge AND strips all metadata (EXIF/XMP, PNG text chunks and the C2PA
"made with AI" content credentials, caBX/c2pa/jumb), then reports "metadata stripped N/N".
Run it ONCE on the original downloads (a second pass re-applies the sparkle fix and darkens
corners). make_video.py also writes the MP4 with no container metadata (-map_metadata -1).

## New Gemini marks (Nov 2026): ALWAYS run remove_marks.py and LOOK at the corners

Newer Gemini images carry a smaller sparkle at ~(853,853) on 1024px and/or a grey
"AI" pill badge at the bottom-right (~968,974); clean_images misses both. Before every
render of square images: `python pipeline/remove_marks.py projects/<name>/images`, then
view `out/corners.png` (bottom-right corner of every image) and fix anything left by
hand. A missed "AI" badge on a light floor reached a posted reel once (storage, image 3):
never skip the visual corner check.

## Hindi videos

Put the user's Hindi transcript in projects/<name>/transcript.txt and run
`python pipeline/hindi.py projects/<name>/transcript.txt`: it writes
script.txt with every Devanagari word as {हिंदी|key} and adds approximate
phones to extra_dict.txt, so the English aligner times Hindi speech (238/238
words on the swarg video). Write numbers as {1,72,000|एक लाख बहत्तर हज़ार}.
settings.json: {"font": "Noto Sans Devanagari Black"} (bundled). Hindi needs
letter spacing 0: any spacing breaks Devanagari shaping into dotted circles,
so the font override turns it off. Use {"speech_check": false} if the
narrator drags words and the check flags a gap with no missing text.

## Long-form 16:9 videos (e.g. projects/depression)

Everything in this section applies ONLY to {"layout": "landscape"} projects
(make_video.py's LONGFORM flag). 9:16 shorts with the 1:1 image keep their
settings and alignment unchanged; re-aligning all 10 shorts after this change
gave identical word times.

settings.json {"layout": "landscape"}: full-screen 1920x1080, no title, no
captions and NO music track (user: long videos never get a track; don't put a
music.* in the folder). Gemini 16:9 images (1376x768) carry the sparkle at
(1279, 671); clean_images removes it, so leave watermark detection on. Voiceovers in parts are joined with ffmpeg
concat. Audio over 4 min skips whole-file alignment and goes sentence by
sentence, with recognition and alignment run in parallel (16 min audio: ~2
min). Check the audio really says the script: the part-1 voiceover here used
the rewritten script on branch ccr-51f21acf, not the pasted text; storyboard
shots were mapped onto it word by word. MP4s over 100 MB can't be pushed
(GitHub limit), so they're git-ignored and just sent.

## Steps

1. `pip install -q pocketsphinx opencv-python-headless` (if not already installed).
2. `python pipeline/make_video.py projects/<name> --align-only` checks that
   the script matches the audio. Fix out-of-dictionary words by spelling them
   phonetically in script.txt. If the whole-file alignment fails it automatically
   retries sentence by sentence; if it still names sentences that don't match,
   compare them with the audio (see `_recognise` for a rough transcript).
   If it reports "Speech found where script.txt has no words", the narrator
   says something the script lacks (often the title read aloud at the start):
   add it to script.txt and give it a scene.
   If a scene-making session left `prompts/<name>/scenes.py` on another branch
   (`git log --all -- prompts/`), reuse its phrase split and scene
   descriptions as the scene lines.
3. **Match images to lines (Claude does this by looking).** Images are not in
   order. Make labelled contact sheets (12 per sheet, square tiles), view
   every image, split the script into short phrases (one per natural pause or
   comma). From now on (user, Nov 2026) each scene must last 0.5-1 s on screen
   (after pause trimming and speed-up), so plan about 2-3 words per scene, and assign the best-fitting image to each
   phrase. Use every image exactly once. If there are more phrases than images,
   merge adjacent phrases so one image covers both; if there are more images,
   split a phrase so both images get screen time. Exact duplicate uploads
   (near-zero pixel difference) are used once; tell the user which one was
   skipped. Write
   `projects/<name>/scenes.json`:
   `[{"line": "Imagine a donkey", "image": "995238171_....jpg"}, ...]`.
   The lines, concatenated in order, must cover every word of script.txt; the
   script errors out if they don't.
4. `python pipeline/make_video.py projects/<name>` writes
   `projects/<name>/out/<name>.mp4`, plus `timeline.csv`, `words.srt` and
   `clean/` (watermark-free images).
5. Spot-check frames (ffmpeg `-ss T -frames:v 1`) to make sure captions sit
   on the right images, then send the MP4 with SendUserFile, along with a short
   table of line → image. Commit `pipeline` changes, `scenes.json` and the
   MP4, and push to the session branch.

## Approved style (defaults in pipeline/make_video.py)

- 1080x1920 black frame, image 1080x1080 at y=420.
- Long pauses trimmed: every silence in the voiceover (between words, lead-in
  and tail) is capped at 0.3 s before speed-up (`--max-gap`, 0 turns it off).
  Word times are remapped, so captions and cuts stay in sync. A re-alignment
  check agreed to within 30 ms.
- Reels: speed 1.15x (user, Nov 30 2026) and pause cap 0.13 s (user, Nov 25 2026; the defaults for every new reel; ThingsExplained skill). {"speed": x} in settings.json still overrides per video.
- Title: Inter Display Black 66px, white with soft shadow, highlighted word in
  yellow #FFC816, centred just above the image, shown the whole video,
  auto-shrinks to fit one line.
- Captions (default, per the user: "older videos" style, use it in every video):
  one word at a time, UPPERCASE, Inter Black 49px, white with black outline,
  centred on the image, small pop-in. A word stays up until the next word and
  clears on pauses of 0.25 s or more. The lowercase Montserrat reel style is
  still available with {"captions": "reel"} in settings.json.
- Audio: voice loudnorm -15 LUFS, then volume 1.5 (150%) on reels (user, Nov 25 2026; the final limiter catches peaks), music -33 LUFS (about 18 dB under), music
  from its start (looped if short), 1 s fade-in, 2.5 s fade-out, limiter;
  final mix about -15 LUFS.
- Watermark: the Gemini sparkle (white, ~35% opacity, centre 922,922) is
  removed by inverting the blend with `pipeline/wm_alpha.npy`. No inpainting,
  because inpainting breaks lines that cross the mark. It's applied only where
  detected: a brightness step at the outline, or image edges that follow the
  sparkle shape. This caught 101/101 marked images with 0 false positives.
- Caption words drop , . : ; and quote marks; ! ? and apostrophes stay.

## Reference project

`buridan_alignment/` is the first video (Buridan's donkey): the original scene
matching (`build_timeline.py`), the script and the approved renders.

## Ending call to action (user, Nov 27 2026)

Every things__explained script ends with: "If you want updates related to <topic> then make sure to
follow our page, Things Explained." Pick the topic from the reel (geopolitics / business / tech /
finance / AI, or two of them). Write it into the script before voicing, and give it 2-3 scenes in
the prompts (e.g. THE GUY with a topic-themed tablet, pointing at a Follow button, next to a
"THINGS EXPLAINED" sign) so it never needs extra images later.

## First image: simply hooky, not forced-dramatic (user, Nov 27 2026)

This replaces the "most dramatic image" rule above. Scene 1 should be clear and intriguing at a glance
and show the reel's core idea directly. No forced danger, blood-red skies, explosions or storms unless
the story itself is about that.

## CURRENT REEL PIPELINE (user, Nov 28 2026): copy the "shovels" reel for every new reel

projects/shovels is the template. For every new things__explained reel:
- Script: refine for a US audience; simple curious hook; end with the Things Explained follow CTA.
- Voice: Fish Audio model 8ee27f84226c4a15881fa68e7b9a2b2a (Brian-style), via the Composio CLI.
- Prompts: the creamy stick-figure storybook style of projects/shovels/image_prompts.md, the full
  style block repeated in EVERY prompt, one scene per voiceover phrase, each prompt in its own ``` box,
  headed `### N. "line"`. Text in images only for key numbers/words (hand-lettered label); every other
  prompt ends "No text or letters anywhere in the image."
- Images: remove_marks.py once, then crop the cream/white borders (gentle plain-border trim, see the
  shovels commit), look at every image and the corners.
- settings.json: {"captions": "yellow", "music": "start", "speech_check": false}. Defaults now give
  speed 1.15, pause cap 0.13 s, yellow captions at caption_scale 0.625 with caption_stroke 0.55, voice 150%.
- Title: a curiosity title (e.g. HOW HE GOT RICH WITHOUT FINDING *GOLD*).
- Music: pick the track that suits the topic from music/ (paris, can_you_hear, girlfriends, cornfield,
  me_and_the_devil, track_avoid, track_catholic, track_bulldozer) and copy it to projects/<name>/music.mp3.

## Deliverables for every new script (user, Dec 5 2026)

Whenever Claude writes image prompts for a script, also send the final voiceover script as a
plain-text file (display form, CTA included) alongside the prompts. The user pastes it into
ElevenLabs and sends back the voiceover; don't generate the voice unless asked.

## Colour grade + reference caption look (user, Dec 5 2026)

Every reel now gets the "fossil" colour grade by default: make_video.py applies
pipeline/grade_fossil.npy (a polynomial colour map fitted to the user's graded Mars-fossil reel;
grade_fossil.cube is the same as a 3D LUT) to the clean images. {"grade": null} turns it off.
The reference caption look: {"captions": "yellow", "caption_case": "lower", "caption_scale": 0.78,
"caption_stroke": 1.15, "title_highlight": "#FB6E06"} (lowercase yellow word, orange title word).

## Batch24 reels (user, Dec 6 2026)

solarbob, newtonyear, indiarich, quasimoon, planetages follow the "single" pipeline
(fossil grade, reference captions, crop on) but with {"speed": 1.05}.

## Call to action, current form (user, Dec 6 2026; replaces the "Things Explained" ending)

Every script ends with "Follow our page for more reels on <topic>." (with a Follow-button scene).
Only space-topic reels also get, somewhere in the middle where it fits: "By the way, this page is
all about space, so if you're not into that, don't follow." (two scenes).

## Metadata stripped before EVERY render (user, Dec 6 2026)

make_video.py (both make_short.py and make_long.py) now runs strip_metadata() on projects/<name>/images
before rendering: any image carrying EXIF/XMP/ICC, PNG text chunks or C2PA/JUMBF credentials is re-written
as plain pixels (clean files are left untouched, so JPEGs aren't re-compressed). It prints
"metadata: checked N images, stripped M". This applies to every image source (Gemini, internet, NASA),
including projects with {"watermark": false} where remove_marks.py isn't run.

## Reel pacing (user, Dec 11 2026; replaces the 1.15x / 0.13 s defaults)

Every reel: speed 1.08x and pauses between words/sentences capped at 0.11 s (the user's range is
0.10-0.12). These are now the make_video.py reel defaults; don't put "speed" or "max_gap" in a new
reel's settings.json unless the user asks for a different value.

## Twin reels: Brian original + Adam clone (user, Dec 17 2026; the pipeline for future reels)

The user sends one Brian voiceover file and one Adam voiceover file, each holding ALL the scripts back to
back in order. Align the whole file against the joined scripts (--align-only in a scratch project) and cut
between the last "along" of one reel and the first word of the next. Each reel gets two projects:
- projects/<name>: Brian, yellow lowercase captions (reference look), music/paris.mp3 from the start.
- projects/<name>_adam: Adam, same images and scenes.json, {"caption_color": "white"},
  music/experience.mp3 with {"music": 103} (its first big spike is at ~111 s, so it hits about 8 s in).
Both: watermark false after remove_marks.py, grade null, speech_check false. Example: projects/geo301(+_adam).

## No more 2x2 grids: single-image prompts (user, Dec 25 2026)

Image prompts are one image per prompt again, never 2x2 grids. Style: the "52 Factorial" muted creamy base
(BASE in prompts/build_dec25.py), full base in every prompt, one scene per ~6-word line, each prompt in its own
copy box under `### N. "line"`, no title text. `single()` in prompts/build_renaissance.py writes this format.
The user's script wording is never changed; only the middle CTA is added, between two full sentences.
The user scrolls prompts on a phone and wants each copy box ONE LINE tall (same wording): also run
`python prompts/one_line_page.py prompts/<name>/<name>_image_prompts.md` and send the .html page.

## Sparkle outline + margin crop (Dec 25 2026)

remove_marks.py leaves a faint 1-2 px sparkle outline on plain backgrounds. After it, ALWAYS run
`python pipeline/finish_images.py <cleaned_dir> projects/<name>/images` (erases the outline, crops the cream
margins; pass {"stem":[x,y,side]} for images with a drawn frame). For old 2x2 grids: --outline-only, then split.

## Big Three style, 2x2 on request (user, Dec 25 2026)

For the Doomsday reel the user asked for the projects/bigthree cartoon style in 2x2 grids:
prompts/build_doomsday_bigthree.py (one-line boxes, 18 grids). Single images stay the default unless they ask for grids.
