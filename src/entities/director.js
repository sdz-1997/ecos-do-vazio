/**
 * Paces the night. Creatures decide what to do; this decides how many may hunt at once, when the
 * player gets to breathe, and who is nudged closer when nothing has happened for too long.
 * It also remembers how the player survives, so the same trick works a little worse each time.
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createDirector() {
  const d = {
    /** 'build' looks for trouble, 'peak' is a hunt, 'rest' calls everyone off. */
    phase: 'build',
    /** 0 calm .. 1 hunted; drives music, fog and torches. */
    dread: 0,
    /** 1 while something is actively after the player. */
    hunt: 0,
    timer: 0,
    quiet: 0,
    hunters: 0,
    maxHunters: 1,
    lastType: '',
    /** Seconds left in which nobody starts a hunt: the first walk, and right after waking up. */
    grace: 70,
    habits: { cabin: 0, parry: 0, dark: 0, still: 0 },
  };
  const { habits } = d;

  function reset() {
    d.phase = 'build';
    d.dread = d.hunt = d.timer = d.quiet = d.hunters = 0;
    d.lastType = '';
    d.grace = 70;
    habits.cabin = habits.parry = habits.dark = habits.still = 0;
  }

  /**
   * @param {{ dt: number, elapsed: number, hunters: number, nearest: number, shards: number,
   *   inCabin: boolean, hurt: boolean, finale: boolean, lightOn: boolean, still: boolean }} s
   * @returns {boolean} true when somebody should be sent towards the player
   */
  function update(s) {
    const { dt } = s;
    const heat = s.shards / 10;
    if (d.grace > 0) d.grace -= dt;
    d.maxHunters = d.grace > 0 ? 0 : s.finale ? 5 : s.shards >= 7 ? 3 : s.shards >= 3 ? 2 : 1;
    d.hunters = s.hunters;
    d.timer += dt;
    habits.cabin = clamp(habits.cabin + (s.inCabin ? dt / 40 : -dt / 240), 0, 1);
    habits.dark = clamp(habits.dark + (s.lightOn ? -dt / 90 : dt / 70), 0, 1);
    habits.still = clamp(habits.still + (s.still ? dt / 60 : -dt / 120), 0, 1);

    let send = false;
    if (s.finale) d.phase = 'peak';
    else if (d.phase === 'peak') {
      // A hunt ends when they lose the player, or when it has gone on long enough
      if (s.hunters === 0 && d.timer > 4) turn('rest');
      else if (d.timer > 40 + heat * 30) turn('rest');
    } else if (d.phase === 'rest') {
      if (d.timer > 32 - heat * 16 + (s.hurt ? 14 : 0)) turn('build');
      else if (s.hunters > 0 && d.timer > 10) turn('peak');
    } else {
      if (s.hunters > 0) turn('peak');
      d.quiet = s.nearest > 26 && !s.inCabin ? d.quiet + dt : Math.max(0, d.quiet - dt * 0.5);
      if (s.elapsed > 50 && d.quiet > 46 - heat * 24) {
        d.quiet = 0;
        send = true;
      }
    }

    const near = clamp(1 - (s.nearest - 6) / 26, 0, 1);
    const target = s.hunters > 0 ? 1 : d.phase === 'rest' ? near * 0.35 : Math.max(near * 0.75, clamp(d.quiet / 60, 0, 0.45));
    d.dread += (target - d.dread) * Math.min(1, dt * (target > d.dread ? 0.9 : 0.25));
    d.hunt += ((s.hunters > 0 ? 1 : 0) - d.hunt) * Math.min(1, dt * (s.hunters > 0 ? 2.5 : 0.5));
    return send;
  }

  function turn(phase) {
    d.phase = phase;
    d.timer = 0;
    d.quiet = 0;
  }

  return Object.assign(d, { update, reset, turn });
}
