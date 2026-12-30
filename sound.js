(() => {
  'use strict';

  const effects = {roll: .85, keep: 1, turn: .48, studio: .39, bakery: .85, radio: .8, letter: .68};
  const sounds = {};
  const gains = new Map();
  let current = null, context;
  let musicOn = true, fxOn = true, quiet = false;
  let rest, loss, fade, accent, shortRoll;
  let repeats = 0, turns = 0;

  // 일부 모바일 브라우저에서는 요소별 음량을 바꿀 수 없다.
  function prepareVolume(clip) {
    try {
      clip.volume = .5;
      if (clip.volume === .5) return;
    } catch { /* Try a gain node below. */ }
    if (location.protocol === 'file:' && !globalThis.AlbumAssets) return;
    try {
      context ??= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
      const gain = context.createGain();
      gain.connect(context.destination);
      context.createMediaElementSource(clip).connect(gain);
      gains.set(clip, gain.gain);
    } catch { /* Native playback remains available. */ }
  }

  function volume(clip, value) {
    const gain = gains.get(clip);
    if (value === undefined) return gain?.value ?? clip.volume;
    if (gain) gain.value = value;
    else {
      try { clip.volume = value; } catch { /* Fixed device volume. */ }
    }
  }

  function get(name) {
    if (!sounds[name]) {
      const path = 'audio/' + name + '.mp3';
      const clip = sounds[name] = new Audio(globalThis.AlbumAssets?.[path] || path);
      clip.preload = 'auto';
      prepareVolume(clip);
      if (name === 'album') {
        clip.onended = () => {
          if (current !== clip || !clip.ended || rest) return;
          // 같은 연주가 반복될수록 글을 읽는 동안의 쉼을 늘린다.
          const gap = [4800, 8500, 13000][Math.min(2, repeats++)];
          rest = setTimeout(() => {
            rest = null;
            clip.currentTime = 0;
            sync();
          }, gap);
        };
      }
    }
    return sounds[name];
  }

  function wake() {
    if (context && context.state !== 'running') context.resume().catch(() => {});
  }

  function play(clip) {
    wake();
    // 자동 재생이 차단되면 다음 입력에서 배경음만 다시 시도한다.
    clip.play()?.catch(() => {});
  }

  function level() {
    if (quiet) return .32;
    if (current !== sounds.album) return .74;
    if (accent) return .29;
    return repeats ? .43 : .51;
  }

  function ramp(steps = 8, done) {
    clearInterval(fade);
    const clip = current;
    if (!clip || clip.paused) return;
    const from = volume(clip), to = done ? 0 : level();
    let step = 0;
    fade = setInterval(() => {
      if (++step === steps) {
        clearInterval(fade);
        volume(clip, to);
        done?.();
      } else volume(clip, from + (to - from) * step / steps);
    }, 16);
  }

  function sync() {
    if (!current) return;
    if (!musicOn || document.hidden || rest) {
      clearInterval(fade);
      current.pause();
    } else if (!loss && current.paused && !current.ended) {
      volume(current, 0);
      play(current);
      ramp(9);
    }
  }

  function silenceEffects() {
    clearTimeout(shortRoll);
    for (const name of Object.keys(effects)) sounds[name]?.pause();
    if (accent) {
      clearTimeout(accent);
      accent = null;
      if (!loss) ramp();
    }
  }

  function resetMusic() {
    clearTimeout(rest);
    clearTimeout(loss);
    clearTimeout(accent);
    clearInterval(fade);
    rest = loss = fade = accent = null;
    quiet = false;
    current?.pause();
    current = null;
  }

  function stop() {
    clearTimeout(shortRoll);
    resetMusic();
    repeats = turns = 0;
    for (const clip of Object.values(sounds)) {
      clip.pause();
      clip.currentTime = 0;
    }
  }

  function preload() {
    if (fxOn) for (const name of Object.keys(effects)) get(name);
    if (musicOn) {
      get('piano');
      get('reply');
    }
  }

  function start() {
    stop();
    current = get('album');
    sync();
    preload();
  }

  function set(music, fx) {
    musicOn = music;
    fxOn = fx;
    if (!fxOn) silenceEffects();
    if (current) preload();
    sync();
  }

  function duck(value) {
    quiet = value;
    if (!loss) ramp();
  }

  function cue(name, reduced = false, speed = 1) {
    if (name === 'loss') {
      quiet = false;
      clearTimeout(loss);
      loss = setTimeout(() => {
        // 타이머가 지연돼도 이전 감쇠가 복귀한 연주를 멈추지 않게 한다.
        clearInterval(fade);
        current?.pause();
        loss = null;
        sync();
      }, 800);
      ramp(4, () => current.pause());
      return;
    }
    sync();
    if (!fxOn || document.hidden || !Object.hasOwn(effects, name)) return;
    const clip = get(name);
    // 같은 화면 전환에서 호출이 겹치거나 빠르게 넘겨도 종이 소리를 끊지 않는다.
    if (name === 'turn') {
      if (!clip.paused && clip.currentTime < .38) return;
      clip.playbackRate = [1, 1.055, .97, 1.025][turns++ % 4];
    }
    const short = name === 'roll' && reduced;
    if (name === 'roll') clip.playbackRate = short ? 1 : speed;
    if (name === 'roll' || name === 'keep') {
      clearTimeout(shortRoll);
      if (sounds.turn && !sounds.turn.paused) volume(sounds.turn, .18);
      if (name === 'keep') sounds.roll?.pause();
      if (current === sounds.album && !loss) {
        clearTimeout(accent);
        accent = setTimeout(() => {
          accent = null;
          if (!loss) ramp(14);
        }, name === 'keep' || short ? 260 : 760 / speed);
        ramp(4);
      }
    }
    // 동작 줄이기에서는 마지막 두 번의 충돌만 재생한다.
    clip.currentTime = short ? 1.005 : 0;
    // 구간 요청을 지원하지 않는 서버에서는 첫 충돌 직후 멈춘다.
    const tail = short && clip.currentTime >= 1;
    volume(clip, tail ? 1 : effects[name]);
    play(clip);
    if (short) shortRoll = setTimeout(() => clip.pause(), tail ? 280 : 205);
  }

  function end(met) {
    // 마지막 셔터는 끝까지 울리도록 둔다.
    const ending = get(met ? 'reply' : 'piano');
    if (current === ending) return;
    resetMusic();
    current = ending;
    current.currentTime = 0;
    sync();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) silenceEffects();
    sync();
  });
  function retry() {
    if (document.hidden) return;
    wake();
    sync();
  }
  document.addEventListener('pointerdown', retry, true);
  document.addEventListener('keydown', retry, true);
  globalThis.Soundtrack = {start, set, cue, duck, end, stop};
})();
