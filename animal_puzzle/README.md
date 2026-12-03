# Hidden Animal Count Puzzle

Turn animal PNGs into "How many do you see?" puzzles: a 3×3 grid that looks like 9 animals,
with extra copies hidden as **twins** (peeking out from behind) and **babies** (tiny copies on the body).
The answer is random between **12 and 20** for each puzzle.

## 1. Get animals from the internet (optional)

```bash
pip install pillow numpy onnxruntime
python fetch_animals.py                         # 12 default animals
python fetch_animals.py lion owl panda koala    # pick your own
python fetch_animals.py --random 10             # 10 random ones from the built-in list
```
Photos come from **iNaturalist**, only CC0 / CC BY / CC BY-SA (reusable, also commercially, with credit).
The background is removed with the ISNet model (downloads once, ~170 MB, into `models/`).
Photographer credits go to `animals/CREDITS.txt` — please credit them when you post.

## 2. Make puzzles

```bash
python make_puzzle.py animals/ --out puzzles/   # one puzzle per PNG, total 12-20 each
python make_puzzle.py dog.png                   # single image
python make_puzzle.py cat.png --hidden 6        # exact: 9 + 6 = 15
python make_puzzle.py fox.png --min-total 14 --max-total 18 --bg "#CDEAC0" --seed 42
python make_puzzle.py pic.jpg --remove-white    # image with a white background
```
Each puzzle gives `<name>_puzzle.png` (to post) and `<name>_answer.png` (hidden ones circled + the total).

Options: `--hidden` (0–18), `--min-total/--max-total`, `--twins` (share of twins vs babies, 0–1),
`--bg` (default: random pastel), `--size`, `--seed`, `--out`.
