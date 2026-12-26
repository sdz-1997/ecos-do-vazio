#!/usr/bin/env python3
"""
Downloads the CC0 photo textures and scans from Poly Haven and packs them into
src/assets/. Only needed to change what is packed: the results are committed.

    pip install pillow numpy opencv-python-headless
    npm install --no-save meshoptimizer
    python3 tools/build-assets.py /tmp/ecos-src && node tools/pack-models.mjs /tmp/ecos-src
"""
import concurrent.futures as cf
import json
import os
import subprocess
import sys

import cv2
import numpy as np
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ecos-src'
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets')
UA = ['curl', '-sS', '-f', '-m', '120', '-A', 'asset-fetch/1.0']

# surface: (Poly Haven id, size). Ground surfaces carry height in blue, the others roughness.
GROUND = {'litter': ('dry_decay_leaves', 2048), 'moss': ('mud_forest', 1024), 'mud': ('forest_ground_04', 2048), 'rock': ('mossy_rock', 1024)}
SOLID = {'bark': ('bark_brown_02', 1024), 'planks': ('weathered_brown_planks', 1024), 'masonry': ('mossy_stone_wall', 1024), 'rust': ('rust_coarse_01', 512)}
BARKS = ['jolcham_oak_bark_01', 'bark_brown_02', 'bark_willow_02']
PROPS = ['rock_moss_set_01', 'rock_moss_set_02', 'tree_stump_01', 'tree_stump_02', 'dead_tree_trunk', 'dead_tree_trunk_02', 'dry_branches_medium_01', 'bark_debris_01']
PLANTS = ['shrub_04', 'shrub_02', 'nettle_plant']


def api(asset):
    path = f'{SRC}/files/{asset}.json'
    if not os.path.exists(path):
        os.makedirs(f'{SRC}/files', exist_ok=True)
        subprocess.run([*UA, f'https://api.polyhaven.com/files/{asset}', '-o', path], check=True)
    return json.load(open(path))


def get(url, path):
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        subprocess.run([*UA, url, '-o', path], check=True)
    return path


def tex(asset, kind, res):
    f = api(asset)[kind][res]
    fmt = 'jpg' if 'jpg' in f else 'png'
    return get(f[fmt]['url'], f'{SRC}/tex/{asset}_{kind}_{res}.{fmt}')


def model(asset):
    g = api(asset)['gltf']['1k']['gltf']
    get(g['url'], f'{SRC}/models/{asset}/{asset}.gltf')
    for rel, v in g['include'].items():
        get(v['url'], f'{SRC}/models/{asset}/{rel}')


def load(path, size, gray=False):
    im = Image.open(path)
    im = im.convert('L') if gray and im.mode not in ('I;16', 'I') else im
    a = np.asarray(im).astype(np.float32)
    if im.mode in ('I;16', 'I'):
        a /= 257.0
    if a.ndim == 3:
        a = a[..., 0] if gray else a[..., :3]
    return cv2.resize(a, (size, size), interpolation=cv2.INTER_AREA)


def save(name, a, q=82, **kw):
    path = f'{OUT}/tex/{name}.webp'
    os.makedirs(os.path.dirname(path), exist_ok=True)
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(path, quality=q, method=6, **kw)
    print(f'{name:14s} {a.shape[1]}x{a.shape[0]} {os.path.getsize(path) / 1024:.0f} KB')


def maps(asset, size, blue):
    res = '2k' if size > 1024 else '1k'
    d = load(tex(asset, 'Diffuse', res), size)
    n = load(tex(asset, 'nor_gl', res), size)
    b = load(tex(asset, blue, res), size, gray=True)
    if blue == 'Displacement':
        lo, hi = np.percentile(b, [1, 99])
        b = (b - lo) / (hi - lo) * 255
    return d, np.dstack([n[..., 0], n[..., 1], b])


def column(a, inner, pad):
    """Repeat the edges sideways so mip levels never bleed between atlas columns."""
    a = cv2.resize(a, (inner, a.shape[0]), interpolation=cv2.INTER_AREA)
    return np.hstack([a[:, -pad:], a, a[:, :pad]])


def leaves():
    """Cut single leaves out of a photographed path, using colour against grey gravel."""
    a = cv2.imread(tex('forest_floor', 'Diffuse', '4k'))
    lab = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2LAB).astype(np.float32), (0, 0), 2.2)
    m = (np.hypot(lab[..., 1] - 128, lab[..., 2] - 128) > 27).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
    n, lab_i, st, _ = cv2.connectedComponentsWithStats(m)
    found = []
    for i in range(1, n):
        x, y, w, h, area = st[i]
        if not 3500 <= area <= 26000 or x < 3 or y < 3 or x + w > 4092 or y + h > 4092:
            continue
        cs, _ = cv2.findContours((lab_i[y:y + h, x:x + w] == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        k = max(cs, key=cv2.contourArea)
        solid = cv2.contourArea(k) / max(cv2.contourArea(cv2.convexHull(k)), 1)
        _, (W, H), _ = cv2.minAreaRect(k)
        if solid >= 0.90 and max(W, H) / max(min(W, H), 1) <= 2.9:
            found.append((solid, x, y, w, h, i))
    found.sort(key=lambda o: -o[0])
    cells = []
    for _, x, y, w, h, i in found:
        p = 14
        x0, y0 = max(x - p, 0), max(y - p, 0)
        crop = a[y0:y + h + p, x0:x + w + p].copy()
        mk = np.zeros(crop.shape[:2], np.uint8)
        cs, _ = cv2.findContours((lab_i[y0:y + h + p, x0:x + w + p] == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        cv2.drawContours(mk, cs, -1, 255, -1)
        r = max(9, int(min(w, h) * 0.22)) | 1  # drops gravel stuck to the rim
        mk = cv2.erode(cv2.morphologyEx(mk, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r))), np.ones((5, 5), np.uint8))
        ys, xs = np.nonzero(mk)
        pts = np.stack([xs, ys], 1).astype(np.float32)
        mean, ev = cv2.PCACompute(pts, None)
        ang = np.degrees(np.arctan2(ev[0, 1], ev[0, 0]))
        s = 238 / (np.ptp(pts @ ev[0]) + 1)
        M = cv2.getRotationMatrix2D((float(mean[0, 0]), float(mean[0, 1])), ang - 90, s)
        M[0, 2] += 128 - mean[0, 0]
        M[1, 2] += 128 - mean[0, 1]
        small = cv2.resize(crop, (64, 64))
        gap = (cv2.resize(cv2.bitwise_not(mk), (64, 64)) > 0).astype(np.uint8)
        fill = cv2.resize(cv2.inpaint(small, gap, 3, cv2.INPAINT_TELEA), (crop.shape[1], crop.shape[0]))
        full = np.where(mk[..., None] > 0, crop, fill)
        ci = cv2.warpAffine(full, M, (256, 256), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        cells.append((ci, cv2.warpAffine(mk, M, (256, 256), flags=cv2.INTER_LINEAR)))
    return cells


def oak_mask(seed):
    """Lobed oak outline; the photograph supplies the surface."""
    rng = np.random.default_rng(seed)
    big = np.zeros((1024, 1024), np.uint8)
    t = np.linspace(0, 1, 400)
    lobes = 3.6 + rng.random() * 0.8
    side = []
    for s in (-1, 1):
        ph = rng.random() * 0.8
        body = np.sin(np.pi * np.clip(t, 0, 1) ** 0.80) ** 0.75 * 0.30
        wave = 0.5 + 0.5 * np.cos((t * lobes + ph) * 2 * np.pi)
        w = body * (0.42 + 0.72 * wave ** 0.7) * (1 + 0.05 * rng.standard_normal(400).cumsum() / 20)
        up = 0.05 * (wave - 0.4)
        side.append(np.stack([0.5 + s * w, 0.96 - t * 0.92 - up], 1))
    poly = np.vstack([side[0], side[1][::-1]])
    cv2.fillPoly(big, [(poly * 1024).astype(np.int32)], 255, cv2.LINE_AA)
    cv2.line(big, (512, 1010), (512, 900), 255, 14, cv2.LINE_AA)
    return cv2.resize(big, (256, 256), interpolation=cv2.INTER_AREA)


def leaf_tile():
    cells = leaves()
    pick = [2, 6, 8, 12, 14, 15, 16, 22, 27, 45]
    oak = [41, 25, 22, 37, 14, 12]
    out = np.zeros((1024, 1024, 4), np.uint8)
    for k in range(16):
        if k < 10:
            c, m = cells[pick[k]]
        else:
            c = cells[oak[k - 10]][0]
            c = cv2.resize(c, None, fx=1.6, fy=1.2)[26:282, 77:333]
            m = oak_mask(k)
        y, x = k // 4 * 256, k % 4 * 256
        out[y:y + 256, x:x + 256] = np.dstack([c[..., ::-1], m])
    return out


def material_images(asset):
    g = json.load(open(f'{SRC}/models/{asset}/{asset}.gltf'))
    m = g['materials'][0]
    pbr = m['pbrMetallicRoughness']
    path = lambda t: f"{SRC}/models/{asset}/{g['images'][g['textures'][t['index']]['source']]['uri']}"
    return path(pbr['baseColorTexture']), path(m['normalTexture']), path(pbr['metallicRoughnessTexture'])


def atlas(assets, cols, rows, extra=None):
    d = np.zeros((rows * 1024, cols * 1024, 4), np.float32)
    n = np.zeros((rows * 1024, cols * 1024, 3), np.float32)
    n[...] = (128, 128, 230)
    for i, a in enumerate(assets):
        y, x = i // cols * 1024, i % cols * 1024
        dp, np_, rp = material_images(a)
        im = Image.open(dp).convert('RGBA').resize((1024, 1024))
        d[y:y + 1024, x:x + 1024] = np.asarray(im)
        nn = load(np_, 1024)
        rough = np.asarray(Image.open(rp).convert('RGB').resize((1024, 1024))).astype(np.float32)[..., 1]
        n[y:y + 1024, x:x + 1024] = np.dstack([nn[..., 0], nn[..., 1], rough])
    if extra is not None:
        y, x = len(assets) // cols * 1024, len(assets) % cols * 1024
        d[y:y + 1024, x:x + 1024] = extra
    return d, n


def main():
    with cf.ThreadPoolExecutor(8) as ex:
        list(ex.map(model, PROPS + PLANTS))
    for name, (asset, size) in GROUND.items():
        d, n = maps(asset, size, 'Displacement')
        save(f'{name}_d', d)
        save(f'{name}_n', n, 84)
    for name, (asset, size) in SOLID.items():
        d, n = maps(asset, size, 'Rough')
        save(f'{name}_d', d)
        save(f'{name}_n', n, 84)

    # Bare grain for beams and posts: one grey board mirrored so it tiles sideways
    d, n = maps('wood_planks_grey', 1024, 'Rough')
    s = slice(222, 392)
    d, n = d[:, s], n[:, s]
    nf = n[:, ::-1].copy()
    nf[..., 0] = 255 - nf[..., 0]
    save('deadwood_d', cv2.resize(np.hstack([d, d[:, ::-1]]), (512, 1024)))
    save('deadwood_n', cv2.resize(np.hstack([n, nf]), (512, 1024)), 84)

    cols = [maps(b, 1024, 'Rough') for b in BARKS]
    save('barks_d', np.hstack([column(d, 896, 64) for d, _ in cols]), 84)
    save('barks_n', np.hstack([column(n, 896, 64) for _, n in cols]), 86)

    d, n = atlas(PROPS, 4, 2)
    save('props_d', d[..., :3])
    save('props_n', n, 82)
    d, n = atlas(PLANTS, 2, 2, leaf_tile())
    save('plants_d', d, 84, exact=True, alpha_quality=90)
    save('plants_n', n, 80)


main()
