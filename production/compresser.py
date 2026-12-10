"""Compresse videos/NNNN/short.mp4 -> videos/NNNN/drive.mp4 (< 7 Mo, limite du connecteur Drive).

Usage : python3 production/compresser.py 1 2 3 ...
"""
import subprocess, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
CIBLE = 6.5 * 1024 * 1024  # octets
AUDIO = 96_000  # bit/s


def compresser(n):
    d = R / "videos" / f"{n:04d}"
    src, dst = d / "short.mp4", d / "drive.mp4"
    duree = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                           "-of", "csv=p=0", str(src)]))
    video = int(CIBLE * 8 / duree - AUDIO - 20_000)
    log = d / "passe"
    commun = ["-c:v", "libx264", "-preset", "slow", "-b:v", str(video), "-pix_fmt", "yuv420p",
              "-passlogfile", str(log)]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), *commun, "-pass", "1", "-an",
                    "-f", "mp4", "/dev/null"], check=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), *commun, "-pass", "2",
                    "-c:a", "aac", "-b:a", str(AUDIO), "-movflags", "+faststart", str(dst)], check=True)
    for f in d.glob("passe*"):
        f.unlink()
    print(f"{d.name} : {dst.stat().st_size / 1024 / 1024:.1f} Mo")


if __name__ == "__main__":
    for a in sys.argv[1:]:
        compresser(int(a))
