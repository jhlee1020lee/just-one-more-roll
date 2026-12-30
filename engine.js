(() => {
  'use strict';

  if(typeof module!=='undefined'&&module.exports){
    require('./paths.js');
    require('./bonds.js');
  }

  // The calendar, lifespan and dice each have their own random stream.
  function draw(stream, size) {
    stream.rng = (stream.rng + 0x6D2B79F5) >>> 0;
    let t = stream.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * size);
  }

  const offersForJobs=new Set([24,27,32,35]);
  function create(seed, prev = null) {
    const { groups, threads } = globalThis.Story.ko;
    const deck = { rng: seed >>> 0 };
    const take = pool => pool.splice(draw(deck, pool.length), 1)[0];
    // Leave two possible promises even on a third consecutive life.
    const id = take(threads.map((_, i) => i).filter(i => i !== prev?.id && i !== prev?.road?.previousId));
    const [, start, mid, goal] = threads[id];
    const pool = [0, 1, 3, 4, 5];
    const extras = Array.from({ length: draw(deck, 3) }, () => take(pool));
    // All four promises have the same odds. A life without a reroll reaches its promise.
    const calendar = { rng: (seed ^ 0x7cf8ab41) >>> 0 };
    const spans = Array.from({ length: 14 }, (_, n) => goal + n + 1)
      .filter(value => value !== prev?.initial);
    const initial = spans[draw(calendar, spans.length)];
    const queue = [[4, 'base'], [start, 'start'], [goal, 'end']];
    const firsts = [];
    const offers = [];
    groups.forEach((group, i) => {
      const ages = group.map(row => row[0]).filter(age => i || !prev?.firsts?.includes(age));
      if (i === 2) {
        offers.push(take(ages), take(ages));
        return;
      }
      const picks = [take(ages)];
      if (extras.includes(i)) picks.push(take(ages));
      if (i === 0) firsts.push(...picks.sort((a, b) => a - b));
      for (const age of picks) queue.push([age, 'base']);
    });
    if (draw(deck, 100) < 65) queue.push([mid, 'mid']);

    const s = {
      seed: seed >>> 0, rng: (seed ^ 0x485493c3) >>> 0,
      id, firsts, goal, initial, last: initial, queue, offers, job: null, road: {people:2,calendar:{}},
      totals: { 행복: 3, 재산: 3, 관계: 3 }, history: [],
      miss: null, early: false, bonus: null, extraLost: null
    };
    if(Number.isInteger(prev?.id)&&threads[prev.id])s.road.previousId=prev.id;
    if(Array.isArray(prev?.offers) && prev.offers.length===2 && prev.offers.every(a=>offersForJobs.has(a))) {
      s.road.lastOffers=prev.offers.slice();
    }
    advance(s);
    return s;
  }

  function advance(s) {
    s.queue.sort((a, b) => a[0] - b[0]);
    s.age = s.kind = s.draft = null;
    s.rolls = [];
    // A later appointment can expire while the player is still in school.
    // The career event is only put in the queue after the player chooses it.
    if (s.job === null && (s.queue[0]?.[0] ?? Infinity) > 21 && s.last >= 21) {
      globalThis.Paths.consider(s);
      s.stage = 'career';
    } else if (!s.queue.length || s.queue[0][0] > s.last) {
      s.stage = 'done';
    } else {
      [s.age, s.kind] = s.queue.shift();
      s.stage = 'ready';
    }
  }

  function choose(s, index) {
    if (s.stage !== 'career' || (index !== 0 && index !== 1)) return false;
    if(s.road)delete s.road.lastOffers;
    s.job = index;
    s.queue.push([s.offers[index], 'base']);
    globalThis.Bonds.begin(s);
    advance(s);
    return true;
  }

  // The queue only contains confirmed events. A draft cannot unlock a follow-up.
  function preview(s) {
    const cost = s.stage === 'rolled' && s.rolls.length < 4 ? 2 ** (s.rolls.length - 1) : 0;
    const after = s.last - cost;
    const allowed = cost > 0 && after >= s.age;
    const crossed = age => allowed && after < age && age <= s.last;
    return {
      cost, after, allowed,
      loseGoal: crossed(s.goal),
      loseBox: !!s.bonus && crossed(74),
      lostAges: s.queue.filter(([age, kind]) => kind !== 'end' && crossed(age)).map(([age]) => age)
    };
  }

  function scoreKey(s) {
    if (s.kind === 'bond') return '관계';
    if (s.kind === 'follow' || s.age === 4) return '행복';
    if (s.kind !== 'base') return s.id === 3 ? '행복' : '관계';
    return globalThis.Story.ko.groups.flat().find(row => row[0] === s.age)[5];
  }

  function roll(s) {
    if (s.stage !== 'ready' && s.stage !== 'rolled') return false;
    const { age, kind } = s;
    const before = s.draft?.before ?? s.last;
    if (s.stage === 'rolled') {
      const p = preview(s);
      if (!p.allowed) return false;
      s.last = p.after;
      // Keep the whole event's cost, even across two different date crossings.
      if (before >= s.goal && s.last < s.goal) {
        s.miss = [age, before, s.last];
        s.early = age < globalThis.Story.ko.threads[s.id][1];
      }
      if (s.bonus && before >= 74 && s.last < 74) s.extraLost = [age, before, s.last];
    }
    // A separate deterministic sequence per meeting makes actual retakes
    // reproducible. Looking at a draft never consumes another set of dice.
    const stream = kind==='bond' ? {
      rng:(s.seed ^ Math.imul(globalThis.Bonds.slot(s,age),0x9e3779b1) ^ Math.imul(s.rolls.length+1,0x35a8f39d))>>>0
    } : s;
    const face = 1 + draw(stream, 6);
    s.rolls.push(face);
    const stat = scoreKey(s);
    const from = s.totals[stat];
    const delta = kind === 'bond' ? 0 : age === 32 ? [-3, -2, -1, 1, 3, 5][face - 1]
      : age === 35 ? [-1, 0, 0, 1, 1, 2][face - 1] : face - 3;
    const to = Math.max(0, Math.min(10, from + delta));
    s.draft = {
      age, kind, face, band: Math.floor((face - 1) / 2),
      rolls: s.rolls.slice(), stat, from, to, before, last: s.last
    };
    s.stage = 'rolled';
    return true;
  }

  function keep(s) {
    if (s.stage !== 'rolled') return false;
    const record = s.draft;
    s.totals[record.stat] = record.to;
    s.history.push(record);
    globalThis.Paths.commit(s,record);
    globalThis.Bonds.commit(s,record);
    const { age, face, band } = record;
    if (age === s.offers[s.job] && (face <= 2 || face === 6)) {
      // The promise to open a box can't depend on knowing how long we'll live.
      s.bonus = [age, face === 6 ? 1 : 0];
      const lost=s.history.find(r=>r.before>=74 && r.last<74);
      if (lost) s.extraLost=[lost.age,lost.before,lost.last];
    }
    const follow = record.kind !== 'bond' && globalThis.Story.ko.adds.find(([a, b]) => a === age && b === band);
    if (follow) {
      s.queue.push([follow[2], 'follow']);
      let count = s.history.filter(r => r.kind === 'follow').length;
      s.queue.sort((a, b) => a[0] - b[0]);
      s.queue = s.queue.filter(([, kind]) => kind !== 'follow' || ++count <= 2);
    }
    advance(s);
    return true;
  }

  // Older saves store the original span only on the earliest photograph.
  function lifespan(s) {
    return s.initial ?? s.history[0]?.before ?? s.draft?.before ?? s.last;
  }

  function ending(s) {
    if (s.early) return 'early';
    if (s.miss) return 'miss';
    if (s.last === lifespan(s)) return 'plain';
    if (s.bonus && s.last >= 74) return 'both';
    return 'default';
  }

  globalThis.Life = { draw, create, roll, keep, choose, preview, lifespan, ending };
})();
