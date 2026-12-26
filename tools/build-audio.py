#!/usr/bin/env python3
"""
Cuts the CC0 field recordings into the takes the game plays.

    python3 tools/build-audio.py <dir> [name ...]

<dir> holds bsb/mp3/<id>.mp3 (bigsoundbank.com/UPLOAD/mp3/<id>.mp3) and
esc/c/*.wav (the CC0 clips of ESC-50). Writes src/assets/audio/<name>-<n>.mp3.
Credits for every source are in src/assets/CREDITS.md.
"""
import glob, os, subprocess, sys
import numpy as np

SRC = sys.argv[1]
ONLY = sys.argv[2:]  # optional: rebuild just these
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


def lullaby():
    """The tune Neide made up, played on single recorded teeth of a music box; it runs down at the end."""
    teeth = {'G#4': '1865', 'A#4': '1866', 'C5': '1867', 'C#5': '1868', 'D#5': '1869', 'F5': '1870', 'G5': '1871', 'A#5': '1873', 'C6': '1874', 'C#6': '1875', 'D#6': '1876', 'F6': '1877'}
    # 3/8 in F minor: (tooth, start in quavers)
    tune = [('C6', 0), ('G#4', 0), ('A#5', 2), ('C6', 3), ('F5', 5), ('C5', 5), ('C#6', 6), ('C#5', 6), ('C6', 8), ('A#5', 9), ('G5', 11), ('D#5', 11),
            ('C6', 12), ('G#4', 12), ('A#5', 14), ('C6', 15), ('D#6', 17), ('C5', 17), ('F6', 18), ('C#5', 18), ('D#6', 20), ('C#6', 21), ('C6', 23), ('F5', 23), ('G5', 24.2), ('F5', 26), ('G#4', 26)]
    y = np.zeros(int(11.5 * SR))
    r = np.random.default_rng(4)
    for name, q in tune:
        t = q * 0.30 + max(0, q - 17) ** 2 * 0.016 + r.normal(0, 0.008)
        x = rate(load(teeth[name])[int(0.05 * SR):], 0.994 + r.normal(0, 0.0015))
        s = int((t + 0.1) * SR)
        n = min(len(x), len(y) - s)
        y[s:s + n] += x[:n] * (0.55 + 0.2 * r.random()) * (0.8 if name[-1] == '4' else 1)
    return fade(y, 0.01, 0.8)


def reverse(x):
    return x[::-1].copy()


def cluster(key, t0, dur, rates, lo=90, hi=0):
    """One bowed note played by a whole section, all of them slightly wrong."""
    return lay(*[(cut(key, t0 + i * 0.37, dur * r, r=r, lo=lo, hi=hi, a=0.01, b=0.3), 0.5) for i, r in enumerate(rates)])


def sting(shriek, r, gong):
    n = int(2.6 * SR)
    return lay((cut(shriek, 0.05, 1.7, r=r, lo=160, a=0.002, b=0.7), 0.75), (cluster('1560', 2.0, 1.5, (0.94, 1.0, 1.06, 1.41)), 0.7), (cut('2454', 0.1, 1.0, r=0.5, lo=30, b=0.6), 0.9), (cut(gong, 0, 4.0, r=0.62, lo=40, a=0.002, b=2.4)[:n], 0.5))


def dread():
    low = level(cut('2047', 1.5, 6.5, r=0.36, lo=60, hi=1400, a=0.01, b=0.01), 3.0)
    bow = level(cut('1559', 1, 11.5, r=0.5, lo=90, hi=2400, a=0.01, b=0.01), 2.0)
    rope = level(cut('3426', 3, 15, r=0.55, lo=50, hi=700, a=0.01, b=0.01), 1.5)
    n = min(len(low), len(bow), len(rope))
    return lay((low[:n], 0.6), (bow[:n], 0.62), (rope[:n], 0.25))


BEAT = 1.6
def chase():
    """Exactly periodic (BEAT seconds a bar) so recordings.js can close the loop on the beat."""
    bars = 12
    y = np.zeros(int(bars * BEAT * SR))
    def put(x, t, g):
        s = int(t * SR)
        idx = (s + np.arange(len(x))) % len(y)
        np.add.at(y, idx, x / np.abs(x).max() * g)
    drum = cut('2454', 0.1, 0.7, r=0.55, lo=30, hi=500, b=0.4)
    knock = cut('2452', 0.1, 0.5, r=0.8, lo=60, hi=1600, b=0.25)
    for b in range(bars):
        for k, g in ((0, 1.0), (0.25, 0.45), (0.5, 0.8), (0.875, 0.5)):
            put(drum, (b + k) * BEAT, g)
        put(knock, (b + 0.75) * BEAT, 0.35)
        put(cluster('1560', 1.0 + (b % 4) * 2.1, 0.30, (0.47, 0.50, 0.53), lo=80, hi=2600), (b + 0.5) * BEAT, 0.42)
        put(cluster('1559', 1.0 + (b % 3) * 2.7, 0.7, (0.71, 0.75), lo=80, hi=2200), b * BEAT, 0.30)
    return np.concatenate([y, y[:int(2.2 * SR)]])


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
    'knock': lambda: [cut('0374', 0.0, 1.35, r=0.78, lo=45, hi=5000, b=0.3), cut('0374', 2.65, 0.55, r=0.72, lo=45, hi=5000, b=0.25), cut('0374', 5.15, 0.75, r=0.70, lo=45, hi=5000, b=0.3)],
    'tap': lambda: [cut('0320', 0.0, 1.3, lo=120, b=0.2)],
    'whisper': lambda: [reverse(cut('3255', t, d, r=0.86, lo=250, a=0.08, b=0.1)) for t, d in ((0.3, 1.7), (7.3, 1.6), (12.2, 1.5), (20.4, 1.7))],
    'glass': lambda: [lay((cut('0148', 0, 1.8, r=0.94, lo=200, b=0.4), 0.8), (cut('2453', 0.1, 0.4, lo=80, b=0.2), 0.3)), cut('0148', 0, 1.8, r=0.82, lo=200, b=0.4)],
    'fizz': lambda: [level(cut('1279', 6, 14, r=0.82, lo=250, a=0.01, b=0.01), 1.5)],
    'ignite': lambda: [cut('1278', 0.1, 1.5, r=0.8, lo=250, a=0.02, b=0.5)],
    'thud': lambda: [cut('2452', 0.05, 1.3, r=0.8, lo=40, b=0.3), cut('2453', 0.1, 1.2, r=0.75, lo=40, b=0.3)],
    'rope': lambda: [cut('3426', 3.0, 2.4, r=0.72, lo=70, a=0.05, b=0.6), cut('3426', 20.0, 2.4, r=0.66, lo=70, a=0.05, b=0.6)],
    'bark': lambda: [cut('2954', 0.0, 0.75, r=0.93, lo=150, b=0.25), cut('2954', 7.9, 0.8, r=0.93, lo=150, b=0.25)],
    'gate': lambda: [cut('0306', 0.3, 4.2, r=0.62, lo=90, a=0.2, b=1.2), cut('3205', 0.1, 1.8, r=0.7, lo=90, a=0.05, b=0.4)],
    'windup': lambda: [cut('1674', 0.2, 1.0, lo=200, b=0.15)],
    'bag': lambda: [cut('0626', 0.4, 1.4, lo=150, a=0.03, b=0.3)],
    'panic': lambda: [cut('1103', 1.0, 5.0, r=0.95, lo=150, a=0.1, b=0.8)],
    'musicBox': lambda: [lullaby()],
    'sting': lambda: [sting('1662', 0.62, '1484'), sting('1664', 0.55, '1485'), sting('1662', 0.50, '1485')],
    'riser': lambda: [lay((reverse(cut('1482', 0, 3.4, r=0.8, lo=60, a=0.01, b=1.2)), 0.7), (reverse(cut('1559', 14.0, 2.4, r=0.5, lo=80, a=0.01, b=0.9)), 0.4))],
    'dread': lambda: [dread()],
    'chase': lambda: [chase()],
    'siren': lambda: [cut('4-121532', 1.0, 4.0, r=0.56, lo=140, hi=3500, a=1.2, b=2.6), cut('1-54084', 0.0, 5.0, r=0.72, lo=140, hi=3500, a=1.4, b=3.0)],
}

os.makedirs(OUT, exist_ok=True)
total = 0
for name, make in TAKES.items():
    if ONLY and name not in ONLY:
        continue
    bed = name in ('wind', 'night', 'fire', 'fizz', 'dread', 'chase')
    info = []
    for i, x in enumerate(make()):
        x = x / (np.abs(x).max() + 1e-9) * 0.86
        path = f'{OUT}/{name}-{i}.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-b:a', '80k' if bed else '96k', path], input=x.astype(np.float32).tobytes(), check=True)
        total += os.path.getsize(path)
        info.append(f'{len(x) / SR:.2f}s')
    print(name, *info)
print(f'{total / 1e6:.2f} MB')
