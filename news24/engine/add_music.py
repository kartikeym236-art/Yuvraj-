"""Add a music bed under a finished video's narration (video stream copied, no re-render).

    python3 engine/add_music.py in.mp4 music.mp3 out.mp4 [--level -20] [--start 10]

The music is set `level` dB below the narration's average loudness, ducks a further
few dB while someone is speaking (sidechain), starts `start` s into the song (default 10), fades in over 1 s and out over the last 3 s.
"""
import argparse, re, subprocess


def mean_db(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-vn", "-af", "volumedetect", "-f", "null", "-"],
                       capture_output=True, text=True)
    return float(re.search(r"mean_volume: (-?[\d.]+) dB", r.stderr).group(1))


def duration(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                                capture_output=True, text=True, check=True).stdout)


def add_music(video, music, out, level=-20.0, start=10.0):
    gain = mean_db(video) + level - mean_db(music)
    d = duration(video)
    fc = (f"[1:a]volume={gain:.2f}dB,afade=t=in:d=1,afade=t=out:st={max(0, d - 3):.2f}:d=3,"
          f"atrim=0:{d:.3f},aformat=sample_rates=48000:channel_layouts=stereo[m];"
          f"[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit[v][sc];"
          f"[m][sc]sidechaincompress=threshold=0.02:ratio=4:attack=40:release=500[md];"
          f"[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-stream_loop", "-1", "-ss", f"{start:.2f}", "-i", music,
                    "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("music"); ap.add_argument("out")
    ap.add_argument("--level", type=float, default=-20.0, help="music dB relative to narration")
    ap.add_argument("--start", type=float, default=10.0, help="start the song this many seconds in")
    a = ap.parse_args()
    add_music(a.video, a.music, a.out, a.level, a.start)
    print("wrote", a.out)
