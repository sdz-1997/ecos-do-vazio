#!/usr/bin/env python3
"""
Cuts the CC0 field recordings into the takes the game plays.

    python3 tools/build-audio.py <dir>

<dir> holds bsb/mp3/<id>.mp3 (bigsoundbank.com/UPLOAD/mp3/<id>.mp3) and
esc/c/*.wav (the CC0 clips of ESC-50). Writes src/assets/audio/<name>-<n>.mp3.
Credits for every source are in src/assets/CREDITS.md.
"""
import glob, os, subprocess, sys
import numpy as np

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'audio')
SR = 44100
cache = {}


def load(key):
    if key not in cache:
        p = f'{SRC}/bsb/mp3/{key}.mp3' if len(key) == 4 else glob.glob(f'{SRC}/esc/c/*__{key}*.wav')[0]
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        cache[key] = np.frombuffer(raw, np.float32).astype(np.float64)
    return cache[key]


def band(x, lo=0, hi=0):
    """Zero-phase smooth band limits."""
    n = len(x)
    f = np.fft.rfftfreq(n * 2, 1 / SR)
    g = np.ones_like(f)
    if lo:
        g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** 6)
    if hi:
        g *= 1 / np.sqrt(1 + (f / hi) ** 6)
    return np.fft.irfft(np.fft.rfft(x, n * 2) * g)[:n]


def rate(x, r):
    return np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)


def fade(x, a=0.004, b=0.06):
    x = x.copy()
    na, nb = int(a * SR), min(int(b * SR), len(x) // 2)
    x[:na] *= np.linspace(0, 1, na)
    x[-nb:] *= np.cos(np.linspace(0, np.pi / 2, nb)) ** 2
    return x


def cut(key, t0, dur, r=1.0, lo=70, hi=0, a=0.004, b=0.06):
    s, e = int(t0 * SR), int((t0 + dur) * SR)
    m = min(s, SR // 2)
    x = band(load(key)[s - m:e + SR // 2], lo, hi)[m:m + e - s]
    return fade(rate(x, r) if r != 1 else x, a, b)


def env(x, w=0.012):
    k = int(w * SR)
    return np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same'))


def hits(key, n, gap, pre, dur, lo=70, hi=0, r=1.0, b=0.08):
    """The n clearest separate events: strong attacks whose surroundings are quiet."""
    x = band(load(key), lo, hi)
    e = env(x)
    q = int(0.004 * SR)
    ed = e[::q]
    g = max(1, int(gap * SR / q))
    peaks = [i for i in range(g, len(ed) - g) if ed[i] == ed[i - g:i + g + 1].max()]
    peaks = [i for i in peaks if i * q + dur * SR < len(x)]
    contrast = lambda i: ed[i] / (np.median(ed[max(0, i - g):i + g]) + 1e-9)
    mid = np.median([ed[i] for i in peaks])
    peaks = [i for i in peaks if mid * 0.45 < ed[i] < mid * 4] if len(peaks) > n * 1.5 else peaks
    best = sorted(sorted(peaks, key=contrast, reverse=True)[:n])
    out = []
    for i in best:
        s = max(0, int(i * q - pre * SR))
        out.append(fade(rate(x[s:s + int(dur * SR)], r), 0.006, b))
    return out


def lay(*parts):
    n = max(len(p) for p, _ in parts)
    y = np.zeros(n)
    for p, g in parts:
        y[:len(p)] += p / (np.abs(p).max() + 1e-9) * g
    return y


def splice(parts, x=0.35):
    """Join clips with equal-power crossfades."""
    k = int(x * SR)
    y = parts[0]
    for p in parts[1:]:
        t = np.linspace(0, np.pi / 2, k)
        y = np.concatenate([y[:-k], y[-k:] * np.cos(t) + p[:k] * np.sin(t), p[k:]])
    return y


def level(x, seconds=1.0):
    """Flatten slow swells so a bed never jumps out."""
    e = env(x, seconds)
    return x / (e + e.mean() * 0.25)


def crickets():
    chirp = band(load('3-134802'), 2500, 9000)
    soft = band(load('4-202749'), 1800, 8000)
    a = splice([rate(chirp, r) for r in (1.0, 0.985, 1.01, 0.99, 1.005)], 0.12)
    b = splice([rate(soft, r) for r in (1.0, 0.97, 1.02, 0.98, 1.01)], 0.8)
    n = min(len(a), len(b))
    return a[:n] / a.std() * 0.5 + b[:n] / b.std() * 0.5


def breaths(want):
    """Breathing alternates in and out; the brighter, shorter one is the inhale."""
    x = band(load('2195'), 180, 8000)
    e = env(x, 0.09)
    th = np.percentile(e, 38)
    on = e > th
    edge = np.flatnonzero(np.diff(on.astype(int)))
    seg = [(s, t) for s, t in zip(edge[:-1], edge[1:]) if on[(s + t) // 2] and 0.4 * SR < t - s < 2.2 * SR]
    def bright(s, t):
        m = np.abs(np.fft.rfft(x[s:t] * np.hanning(t - s))) ** 2
        return (m * np.fft.rfftfreq(t - s, 1 / SR)).sum() / m.sum()
    order = sorted(seg, key=lambda c: bright(*c), reverse=want == 'in')
    pick = [c for c in order[:len(order) // 3]]
    pick = pick[:: max(1, len(pick) // 3)][:3]
    return [fade(x[max(0, s - 1500):t + 2500], 0.08, 0.22) for s, t in pick]


def steps_leaves():
    crisp = hits('2889', 8, 0.24, 0.07, 0.42, lo=160, hi=8500, b=0.16)
    body = hits('0854', 8, 0.24, 0.07, 0.42, lo=70, hi=1800, b=0.16)
    return [lay((c, 0.62), (g, 0.60)) for c, g in zip(crisp, body)]


TAKES = {
    'stepDirt': steps_leaves,
    'stepWood': lambda: hits('0165', 6, 0.28, 0.05, 0.42, lo=55, b=0.12),
    'wind': lambda: [level(cut('0904', 96, 26, lo=110, hi=7000, a=0.01, b=0.01), 2.5)],
    'night': lambda: [crickets()],
    'fire': lambda: [level(cut('0987', 9, 22, lo=90, a=0.01, b=0.01), 3.0)],
    'heart': lambda: [cut('0243', 0.02, 0.62, lo=28, hi=900, b=0.15)],
    'rustle': lambda: [cut('0137', 11.2, 0.8, lo=220, a=0.05, b=0.35), cut('0137', 31.5, 0.9, lo=220, a=0.05, b=0.35)],
    'metal': lambda: hits('1198', 2, 0.6, 0.03, 0.7, lo=120, b=0.25),
    'paper': lambda: [cut('2211', 0.05, 1.5, lo=150, b=0.3), cut('0362', 0.0, 1.5, lo=150, b=0.4)],
    'swing': lambda: [cut('0128', 0, 0.5, lo=120), cut('0128', 0, 0.5, r=0.84, lo=120), lay((cut('1795', 0.18, 0.5, lo=100), 0.5), (cut('0128', 0, 0.5, r=1.12), 0.6))],
    'hit': lambda: [lay((cut(p, 0.05, 0.7, r=r, lo=50, b=0.3), 0.85), (cut(g, 0.05, 0.8, r=0.72, lo=120, b=0.4), 0.4)) for p, g, r in (('2460', '2593', 0.72), ('2461', '2594', 0.66), ('2467', '2593', 0.6))],
    'wound': lambda: [lay((cut('2361', 0.05, 0.65, r=0.86, lo=110, b=0.2), 0.7), (cut('2465', 0.05, 0.6, r=0.7, lo=50, b=0.3), 0.7)), lay((cut('2361', 0.05, 0.65, r=0.78, lo=110, b=0.2), 0.7), (cut('2460', 0.05, 0.6, r=0.62, lo=50, b=0.3), 0.7))],
    'breathIn': lambda: breaths('in'),
    'breathOut': lambda: breaths('out'),
    'creak': lambda: [cut('1-51805-A', 0.4, 1.9, lo=130, a=0.04, b=0.3), cut('2-91912-B', 0.25, 1.0, lo=130, a=0.04, b=0.25), cut('2-91912-B', 2.3, 1.2, lo=130, a=0.04, b=0.3), cut('5-191497', 0.0, 0.85, lo=130, a=0.03, b=0.25)],
    'treeCreak': lambda: [cut('1-51805-A', 0.4, 1.9, r=0.42, lo=80, hi=5000, a=0.05, b=0.4), cut('5-191497', 3.0, 1.1, r=0.40, lo=80, hi=5000, a=0.05, b=0.4), cut('2-91912-A', 3.0, 0.9, r=0.38, lo=80, hi=5000, a=0.05, b=0.4)],
    'snap': lambda: hits('1299', 2, 0.25, 0.02, 0.5, lo=140, r=0.85, b=0.2) + hits('1301', 2, 0.4, 0.02, 0.5, lo=140, r=0.9, b=0.2),
    'owl': lambda: [cut('1764', 0, 7.6, lo=250, b=0.4), cut('1763', 0, 6.7, lo=250, b=0.4)],
    'sharpen': lambda: [cut('0832', 0.15, 2.7, lo=300, b=0.3)],
    'switchOn': lambda: hits('0026', 1, 0.5, 0.02, 0.22, lo=200, b=0.08),
    'switchOff': lambda: hits('0026', 2, 0.5, 0.02, 0.22, lo=200, r=0.9, b=0.08)[1:],
    'growl': lambda: [lay((cut('1881', 0, 1.1, r=0.5, lo=45, hi=4500, a=0.05, b=0.4), 0.8), (cut('2110', 0, 1.6, r=0.72, lo=45, hi=3500, a=0.1, b=0.5), 0.5)), cut('2109', 0.1, 2.3, r=0.74, lo=45, hi=5000, a=0.08, b=0.6), lay((cut('1883', 0, 0.9, r=0.42, lo=45, hi=4500, a=0.05, b=0.4), 0.8), (cut('2112', 0, 1.8, r=0.7, lo=45, a=0.05, b=0.6), 0.5))],
    'scream': lambda: [lay((cut('1400', 0.0, 2.1, r=0.86, lo=300, a=0.01, b=0.25), 0.8), (cut('1882', 0, 0.9, r=0.45, lo=80, b=0.4), 0.3)), cut('3617', 0.15, 3.0, r=1.05, lo=300, a=0.03, b=0.5), lay((cut('1400', 4.7, 2.0, r=0.70, lo=250, a=0.01, b=0.3), 0.8), (cut('1884', 0, 0.9, r=0.4, lo=80, b=0.4), 0.3))],
    'rasp': lambda: [cut('2110', 1.7, 2.0, r=0.78, lo=70, a=0.08, b=0.5), cut('2108', 5.3, 2.2, r=0.72, lo=70, a=0.05, b=0.5)],
    'laugh': lambda: [cut('2094', 0.1, 3.0, r=0.76, lo=130, b=0.5), cut('2101', 0.05, 2.3, r=0.72, lo=130, b=0.4), cut('2097', 0.15, 2.4, r=0.80, lo=130, b=0.5)],
    'knife': lambda: [cut('0327', 0.08, 0.5, r=0.62, lo=200, b=0.2), cut('0330', 0.08, 0.5, r=0.7, lo=200, b=0.2), cut('0332', 0.05, 0.55, r=0.6, lo=200, b=0.2)],
    'siren': lambda: [cut('4-121532', 1.0, 4.0, r=0.56, lo=140, hi=3500, a=1.2, b=2.6), cut('1-54084', 0.0, 5.0, r=0.72, lo=140, hi=3500, a=1.4, b=3.0)],
}

os.makedirs(OUT, exist_ok=True)
total = 0
for name, make in TAKES.items():
    bed = name in ('wind', 'night', 'fire')
    info = []
    for i, x in enumerate(make()):
        x = x / (np.abs(x).max() + 1e-9) * 0.86
        path = f'{OUT}/{name}-{i}.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-b:a', '80k' if bed else '96k', path], input=x.astype(np.float32).tobytes(), check=True)
        total += os.path.getsize(path)
        info.append(f'{len(x) / SR:.2f}s')
    print(name, *info)
print(f'{total / 1e6:.2f} MB')
