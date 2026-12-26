import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
import { mulberry32 } from './noise.js';
import { getHeightAt, trailPoints } from './terrain.js';
import { merge, tint, place, roughBox, tube } from '../render/geo.js';

/**
 * Things lying around that fit in a pocket, plus the two that fly through the air: the bottle and
 * the flare. All pickups share one BatchedMesh; a taken item is just switched off.
 */

const lathe = (pts, hex, seg = 14) => tint(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), hex);

function shapes() {
  const roll = [];
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * Math.PI * 5;
    const r = 0.018 + i * 0.0010;
    roll.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
  }
  const gauze = merge([
    tint(new THREE.CylinderGeometry(0.044, 0.044, 0.085, 20, 1), 0xb9ad94),
    tint(place(new THREE.TorusGeometry(0.030, 0.003, 5, 18), 0, 0.043, 0, Math.PI / 2), 0x8d8168),
    tint(place(new THREE.TorusGeometry(0.016, 0.003, 5, 14), 0, 0.043, 0, Math.PI / 2), 0x8d8168),
    tint(place(new THREE.BoxGeometry(0.09, 0.082, 0.003), 0.045, 0, 0.040, 0, 0.35, 0), 0xb0a48b),
    tint(place(new THREE.BoxGeometry(0.030, 0.030, 0.002), -0.030, 0.005, 0.034, 0, -0.72, 0), 0x7a1c14),
  ]);
  const pills = merge([
    lathe([[0, 0], [0.030, 0], [0.030, 0.062], [0.022, 0.072], [0.022, 0.078]], 0x8a4a1c),
    lathe([[0.027, 0.074], [0.027, 0.100], [0, 0.102]], 0xc9c2b2),
    tint(new THREE.CylinderGeometry(0.0308, 0.0308, 0.036, 14, 1, true).translate(0, 0.032, 0), 0xb7ad97),
  ]);
  const bottle = lathe([[0, 0.004], [0.034, 0], [0.037, 0.010], [0.037, 0.150], [0.030, 0.180], [0.014, 0.215], [0.013, 0.262], [0.016, 0.264], [0.016, 0.276], [0.010, 0.276], [0.010, 0.215]], 0x3c2412, 18);
  const flare = merge([
    tint(new THREE.CylinderGeometry(0.016, 0.016, 0.21, 14), 0x7d1710),
    tint(new THREE.CylinderGeometry(0.0168, 0.0168, 0.030, 14).translate(0, 0.095, 0), 0xb8ab90),
    tint(new THREE.CylinderGeometry(0.0172, 0.0172, 0.012, 14).translate(0, -0.100, 0), 0x2a2624),
    tint(new THREE.CylinderGeometry(0.0165, 0.0165, 0.040, 14).translate(0, -0.02, 0), 0x9a8d74),
  ]);
  const box = merge([
    tint(roughBox(0.15, 0.060, 0.11, 0.004, 3, 3).translate(0, 0.030, 0), 0x5a3018),
    tint(place(roughBox(0.15, 0.012, 0.11, 0.003, 3, 4), 0, 0.105, -0.050, -1.15), 0x5a3018),
    tint(roughBox(0.128, 0.004, 0.088, 0.001, 2, 5).translate(0, 0.0615, 0), 0x6a1712),
    tint(place(new THREE.CylinderGeometry(0.014, 0.014, 0.060, 14), -0.018, 0.068, 0.006, 0, 0, Math.PI / 2), 0xb48a3c),
    tint(roughBox(0.060, 0.004, 0.016, 0.001, 2, 6).translate(-0.018, 0.066, 0.028), 0x9a958a),
    tint(place(tube([[0, 0, 0, 0.003], [0.02, 0.0, 0, 0.003], [0.03, 0.014, 0, 0.003]], { sides: 5 }), 0.075, 0.028, 0), 0xb48a3c),
    // A little dancer, missing an arm
    tint(new THREE.ConeGeometry(0.014, 0.022, 10).translate(0.040, 0.078, 0), 0xc4b6a4),
    tint(new THREE.CylinderGeometry(0.004, 0.005, 0.022, 7).translate(0.040, 0.096, 0), 0xd2b69c),
    tint(new THREE.SphereGeometry(0.0062, 9, 7).translate(0.040, 0.112, 0), 0xd2b69c),
    tint(place(new THREE.CylinderGeometry(0.0016, 0.0016, 0.022, 5), 0.048, 0.111, 0, 0, 0, -0.7), 0xd2b69c),
  ]);
  return { bandage: gauze, pills, bottle, flare, music: box };
}

/** Where everything lies. Angles are chosen by `free`, which keeps clear of walls and other pickups. */
function layout(free, cabin) {
  const L = CONFIG.LANDMARKS;
  const list = [
    { kind: 'bandage', x: cabin.x + 0.10, y: cabin.y, z: cabin.z + 0.10, flat: true },
    { kind: 'bottle', x: 2.05, z: 16.4 },
    { kind: 'bottle', x: -2.2, z: 1.4 },
  ];
  const at = (i, ...kinds) => kinds.forEach((kind) => list.push({ kind, ...free(L[i], 2.7) }));
  at(0, 'bottle');
  at(1, 'flare');
  at(2, 'music');
  at(3, 'bandage', 'bottle');
  at(4, 'pills', 'flare');
  at(5, 'bandage');
  at(6, 'pills', 'flare', 'bottle');
  at(7, 'bandage', 'bottle');
  at(8, 'pills', 'flare');
  at(9, 'bandage', 'flare');
  // And along the paths, a few steps off the light of the torches
  const kinds = ['bottle', 'pills', 'bottle', 'flare', 'bottle', 'bandage'];
  const rng = mulberry32(77);
  let k = 0;
  trailPoints(31).forEach(([x, z]) => {
    if (L.some((l) => Math.hypot(l.x - x, l.z - z) < 14) || Math.hypot(x, z - 10) < 22 || k >= 14) return;
    list.push({ kind: kinds[k++ % kinds.length], x: x * 0.985 + (rng() - 0.5) * 0.5, z: z * 0.985 + (rng() - 0.5) * 0.5 });
  });
  return list;
}

const LABEL = { bandage: 'Pegar a atadura', pills: 'Pegar o calmante', bottle: 'Pegar a garrafa', flare: 'Pegar o sinalizador', music: 'Pegar a caixinha' };

export function createItems(parent, { interactables, free, cabin }) {
  const geos = shapes();
  const spots = layout(free, cabin);
  let verts = 0;
  for (const g of Object.values(geos)) verts += g.attributes.position.count;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08, emissive: 0x2a1c10, emissiveIntensity: 0.35 });
  const mesh = new THREE.BatchedMesh(spots.length + 2, verts, 0, mat);
  mesh.name = 'pocket-items';
  mesh.receiveShadow = true;
  mesh.sortObjects = false;
  const ids = {};
  for (const [k, g] of Object.entries(geos)) {
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(name)) g.deleteAttribute(name);
    ids[k] = mesh.addGeometry(g);
  }

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  const pose = (id, x, y, z, rx, ry, rz) => mesh.setMatrixAt(id, m.compose(v.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), one));

  const recs = spots.map((s, i) => {
    const id = mesh.addInstance(ids[s.kind]);
    const lying = s.kind === 'bottle' || s.kind === 'flare' || (s.kind === 'bandage' && !s.flat);
    const lift = { bandage: s.flat ? 0.043 : 0.044, pills: 0.0, bottle: 0.036, flare: 0.018, music: 0 }[s.kind];
    const ground = s.y ?? getHeightAt(s.x, s.z) + 0.035; // on top of the leaves
    pose(id, s.x, ground + lift, s.z, lying ? Math.PI / 2 : 0, i * 1.7, lying ? 0 : (i % 3) * 0.03);
    const rec = { id: s.kind === 'music' ? 'music_box' : `${s.kind}_${i}`, type: 'pocket', kind: s.kind, label: LABEL[s.kind], x: s.x, y: ground + 0.1, z: s.z, collected: false, mesh: null, slot: id };
    interactables.push(rec);
    return rec;
  });
  parent.add(mesh);

  // --- Thrown bottle and burning flare ---
  const flying = [];
  const flightIds = { bottle: mesh.addInstance(ids.bottle), flare: mesh.addInstance(ids.flare) };
  for (const id of Object.values(flightIds)) mesh.setVisibleAt(id, false);

  /** Launches an item; `land(x, y, z)` runs when it hits the ground or a trunk. */
  function launch(kind, from, dir, speed, land) {
    flying.length = 0;
    flying.push({ kind, id: flightIds[kind], x: from.x, y: from.y, z: from.z, vx: dir.x * speed, vy: dir.y * speed + 2.6, vz: dir.z * speed, spin: 0, land });
    mesh.setVisibleAt(flightIds[kind], true);
  }

  function update(dt, solid) {
    for (let i = flying.length - 1; i >= 0; i--) {
      const f = flying[i];
      const nx = f.x + f.vx * dt;
      const nz = f.z + f.vz * dt;
      f.vy -= 15 * dt;
      const ny = f.y + f.vy * dt;
      f.spin += dt * 14;
      const ground = getHeightAt(nx, nz) + 0.05;
      const wall = solid?.blocked(f.x, f.z, nx, nz, 0.1, 0.04);
      if (ny <= ground || wall) {
        flying.splice(i, 1);
        if (f.kind === 'bottle') mesh.setVisibleAt(f.id, false);
        else pose(f.id, f.x, getHeightAt(f.x, f.z) + 0.05, f.z, Math.PI / 2, f.spin, 0);
        f.land(f.x, Math.max(ground, ny), f.z);
        continue;
      }
      f.x = nx;
      f.y = ny;
      f.z = nz;
      pose(f.id, f.x, f.y, f.z, f.spin, f.spin * 0.4, 0);
    }
  }

  function take(rec) {
    rec.collected = true;
    mesh.setVisibleAt(rec.slot, false);
  }

  function reset() {
    flying.length = 0;
    for (const id of Object.values(flightIds)) mesh.setVisibleAt(id, false);
    for (const r of recs) {
      r.collected = false;
      mesh.setVisibleAt(r.slot, true);
    }
  }

  return { take, launch, update, reset, douse: () => mesh.setVisibleAt(flightIds.flare, false) };
}
