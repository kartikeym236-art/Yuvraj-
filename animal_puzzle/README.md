# Hidden Animal Count Puzzle

Turn any animal PNG into a "How many do you see?" puzzle: a 3×3 grid that looks like 9 animals,
with extra copies hidden as **twins** (peeking out from behind) and **babies** (tiny copies on the body).

```bash
pip install pillow
python make_puzzle.py dog.png                 # 9 + 6 hidden = 15
python make_puzzle.py cat.png --hidden 8      # 17 total
python make_puzzle.py fox.png --bg "#CDEAC0" --seed 42
python make_puzzle.py pic.jpg --remove-white  # image with white background
```

Outputs `<name>_puzzle.png` and `<name>_answer.png` (hidden ones circled + total).

Options: `--hidden` (0–9), `--twins` (share of twins vs babies, 0–1), `--bg`, `--size`, `--seed`, `--out`.
