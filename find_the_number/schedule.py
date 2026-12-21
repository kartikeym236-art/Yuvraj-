#!/usr/bin/env python3
"""Spread N posts over a window with random 2-11 minute gaps.

Usage: python3 schedule.py START_EPOCH END_EPOCH N SEED  -> prints N epoch times
Gaps are random whole minutes in [2, 11]; if their total would run past
END, random gaps are shortened (never below 2 min) until everything fits.
"""
import random, sys

def plan(start, end, n, seed, lo=2, hi=11):
    rng = random.Random(seed)
    gaps = [rng.randint(lo, hi) for _ in range(n - 1)]
    budget = (end - start) // 60
    if lo * (n - 1) > budget:
        raise SystemExit("window too short for minimum gap")
    while sum(gaps) > budget:
        i = rng.choice([k for k, g in enumerate(gaps) if g > lo])
        gaps[i] -= 1
    times, t = [start], start
    for g in gaps:
        t += g * 60 + rng.randint(-20, 20) * (g > lo)   # a little second-level jitter
        times.append(t)
    return times

if __name__ == "__main__":
    s, e, n, seed = map(int, sys.argv[1:5])
    for t in plan(s, e, n, seed):
        print(t)
