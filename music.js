/**
 * Studio Acoustic & MIDI Web Audio Engine + Lightweight MP3 Support
 * Synthesizes copyright-free classical pieces with concert-hall reverb,
 * stereo panning, velocity-sensitive filtering, and optional local MP3 playback.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'infinite_sudoku_music_v1';

  const TIMBRES = {
    piano: {
      id: 'piano',
      oscType: 'triangle',
      detuneOscType: 'sine',
      detuneCents: 3,
      harmonicGain: 0.24,
      attack: 0.012,
      decay: 0.42,
      sustain: 0.28,
      release: 0.45,
      filterAttackFreq: 3400,
      filterBodyFreq: 1450,
      wetLevel: 0.26
    },
    strings: {
      id: 'strings',
      oscType: 'sawtooth',
      detuneOscType: 'triangle',
      detuneCents: 7,
      harmonicGain: 0.14,
      attack: 0.18,
      decay: 0.3,
      sustain: 0.62,
      release: 0.6,
      filterAttackFreq: 1450,
      filterBodyFreq: 980,
      wetLevel: 0.36
    },
    harp: {
      id: 'harp',
      oscType: 'sine',
      detuneOscType: 'triangle',
      detuneCents: 2,
      harmonicGain: 0.32,
      attack: 0.006,
      decay: 0.55,
      sustain: 0.12,
      release: 0.72,
      filterAttackFreq: 4200,
      filterBodyFreq: 2100,
      wetLevel: 0.32
    },
    chiptune: {
      id: 'chiptune',
      oscType: 'square',
      detuneOscType: 'triangle',
      detuneCents: 0,
      harmonicGain: 0.16,
      attack: 0.006,
      decay: 0.16,
      sustain: 0.42,
      release: 0.14,
      filterAttackFreq: 2200,
      filterBodyFreq: 1800,
      wetLevel: 0.1
    }
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /**
   * Builds Bach's Prelude in C Major (BWV 846) from classic 5-note arpeggio cells.
   */
  function buildBachPreludeEvents() {
    const chords = [
      [60, 64, 67, 72, 76], // C
      [60, 62, 69, 74, 77], // Dm7/C
      [59, 62, 67, 74, 77], // G7/B
      [60, 64, 67, 72, 76], // C
      [60, 64, 69, 76, 81], // Am/C
      [60, 62, 66, 69, 74], // D7/C
      [59, 62, 67, 74, 79], // G/B
      [59, 60, 64, 67, 72], // Cmaj7/B
      [57, 60, 64, 67, 72], // Am7
      [50, 57, 62, 66, 72], // D7
      [55, 59, 62, 67, 71], // G
      [55, 65, 67, 74, 77]  // G7
    ];
    const events = [];
    let t = 0;
    const step = 0.25;

    chords.forEach(function (c) {
      for (let rep = 0; rep < 2; rep++) {
        events.push({ time: t, midi: c[0], dur: 1.9, vel: 0.56 });
        events.push({ time: t + step, midi: c[1], dur: 1.05, vel: 0.58 });
        events.push({ time: t + step * 2, midi: c[2], dur: 0.55, vel: 0.65 });
        events.push({ time: t + step * 3, midi: c[3], dur: 0.55, vel: 0.72 });
        events.push({ time: t + step * 4, midi: c[4], dur: 0.55, vel: 0.78 });
        events.push({ time: t + step * 5, midi: c[2], dur: 0.55, vel: 0.65 });
        events.push({ time: t + step * 6, midi: c[3], dur: 0.55, vel: 0.72 });
        events.push({ time: t + step * 7, midi: c[4], dur: 0.55, vel: 0.76 });
        t += 2.0;
      }
    });

    return { totalBeats: t, events: events };
  }

  /**
   * Builds Beethoven's Für Elise (WoO 59) main theme + B response.
   */
  function buildFurEliseEvents() {
    const events = [];
    let t = 0;
    const e = 0.25;

    function push(midi, durBeats, vel, offset) {
      if (midi !== null) {
        events.push({
          time: t + (offset || 0),
          midi: midi,
          dur: durBeats,
          vel: vel || 0.72
        });
      }
    }

    function addLeadUp() {
      push(76, e, 0.74); t += e;
      push(75, e, 0.70); t += e;
      push(76, e, 0.74); t += e;
      push(75, e, 0.70); t += e;
      push(76, e, 0.76); t += e;
      push(71, e, 0.72); t += e;
      push(74, e, 0.74); t += e;
      push(72, e, 0.74); t += e;
    }

    function addPhraseA(endingResolve) {
      addLeadUp();
      push(69, 0.72, 0.78);
      push(45, 0.72, 0.55);
      t += e;
      push(52, 0.5, 0.52);
      t += e;
      push(57, 0.5, 0.52);
      t += e;

      push(60, e, 0.68); t += e;
      push(64, e, 0.70); t += e;
      push(69, e, 0.74); t += e;

      push(71, 0.72, 0.78);
      push(40, 0.72, 0.55);
      t += e;
      push(52, 0.5, 0.52);
      t += e;
      push(56, 0.5, 0.52);
      t += e;

      if (!endingResolve) {
        push(64, e, 0.68); t += e;
        push(68, e, 0.72); t += e;
        push(71, e, 0.74); t += e;
        push(72, 0.72, 0.78);
        push(45, 0.72, 0.55);
        t += e;
        push(52, 0.5, 0.52);
        t += e;
        push(57, 0.5, 0.52);
        t += e;
        push(64, e, 0.68); t += e;
      } else {
        push(64, e, 0.68); t += e;
        push(72, e, 0.74); t += e;
        push(71, e, 0.72); t += e;
        push(69, 0.95, 0.8);
        push(45, 0.9, 0.55);
        t += e;
        push(52, 0.5, 0.52);
        t += e;
        push(57, 0.5, 0.52);
        t += e;
      }
    }

    addPhraseA(false);
    addPhraseA(true);

    push(71, e, 0.72); t += e;
    push(72, e, 0.74); t += e;
    push(74, e, 0.76); t += e;

    push(76, 0.88, 0.8);
    push(48, 0.75, 0.55);
    t += e;
    push(55, 0.5, 0.52);
    t += e;
    push(60, 0.5, 0.52);
    t += e;

    push(67, e, 0.68); t += e;
    push(77, e, 0.76); t += e;
    push(76, e, 0.74); t += e;

    push(74, 0.88, 0.78);
    push(43, 0.75, 0.55);
    t += e;
    push(55, 0.5, 0.52);
    t += e;
    push(59, 0.5, 0.52);
    t += e;

    push(65, e, 0.68); t += e;
    push(76, e, 0.76); t += e;
    push(74, e, 0.74); t += e;

    push(72, 0.88, 0.78);
    push(45, 0.75, 0.55);
    t += e;
    push(52, 0.5, 0.52);
    t += e;
    push(57, 0.5, 0.52);
    t += e;

    push(64, e, 0.68); t += e;
    push(74, e, 0.76); t += e;
    push(72, e, 0.74); t += e;

    push(71, 0.88, 0.76);
    push(40, 0.75, 0.55);
    t += e;
    push(52, 0.5, 0.52);
    t += e;
    push(56, 0.5, 0.52);
    t += e * 2;

    addPhraseA(true);

    return { totalBeats: t, events: events };
  }

  /**
   * Builds Erik Satie's Gymnopédie No. 1 (3/4 dreamy waltz).
   */
  function buildGymnopedieEvents() {
    const events = [];
    let t = 0;

    function addWaltzBar(bassMidi, chordMidis, melodyList) {
      events.push({ time: t, midi: bassMidi, dur: 2.85, vel: 0.52 });
      chordMidis.forEach(function (m) {
        events.push({ time: t + 1.0, midi: m, dur: 1.85, vel: 0.42 });
      });
      if (melodyList) {
        melodyList.forEach(function (note) {
          events.push({
            time: t + note[0],
            midi: note[1],
            dur: note[2],
            vel: 0.76
          });
        });
      }
      t += 3.0;
    }

    const gMaj7 = [59, 62, 66];
    const dMaj7 = [57, 61, 66];

    addWaltzBar(43, gMaj7);
    addWaltzBar(38, dMaj7);
    addWaltzBar(43, gMaj7, [[1.0, 78, 0.95], [2.0, 81, 0.95]]);
    addWaltzBar(38, dMaj7, [[0.0, 79, 0.95], [1.0, 78, 0.95], [2.0, 73, 0.95]]);
    addWaltzBar(43, gMaj7, [[0.0, 71, 0.95], [1.0, 73, 0.95], [2.0, 74, 0.95]]);
    addWaltzBar(38, dMaj7, [[0.0, 69, 2.85]]);
    addWaltzBar(43, gMaj7, [[0.0, 66, 2.85]]);
    addWaltzBar(38, dMaj7, [[0.0, 66, 2.85]]);

    addWaltzBar(43, gMaj7, [[1.0, 78, 0.95], [2.0, 81, 0.95]]);
    addWaltzBar(38, dMaj7, [[0.0, 79, 0.95], [1.0, 78, 0.95], [2.0, 73, 0.95]]);
    addWaltzBar(43, gMaj7, [[0.0, 71, 0.95], [1.0, 73, 0.95], [2.0, 74, 0.95]]);
    addWaltzBar(38, dMaj7, [[0.0, 69, 2.85]]);
    addWaltzBar(40, [59, 64, 67], [[0.0, 71, 2.85]]);
    addWaltzBar(45, [57, 61, 67], [[0.0, 69, 2.85]]);
    addWaltzBar(38, dMaj7, [[0.0, 66, 2.85]]);
    addWaltzBar(38, dMaj7);

    return { totalBeats: t, events: events };
  }

  /**
   * Builds Pachelbel's Canon in D (4/4 ground bass + 2 melodic phrases).
   */
  function buildCanonEvents() {
    const events = [];
    let t = 0;

    const basses = [50, 45, 47, 42, 43, 38, 43, 45];
    const harmonies = [
      [62, 66], [61, 64], [59, 62], [57, 61],
      [59, 62], [57, 62], [59, 62], [61, 64]
    ];
    const leadQuarter = [78, 76, 74, 73, 71, 69, 71, 73];
    const leadEighth = [
      [74, 78], [73, 76], [71, 74], [69, 73],
      [67, 71], [66, 69], [67, 71], [69, 73]
    ];

    for (let i = 0; i < 8; i++) {
      events.push({ time: t, midi: basses[i], dur: 1.9, vel: 0.54 });
      harmonies[i].forEach(function (h) {
        events.push({ time: t, midi: h, dur: 1.8, vel: 0.36 });
      });
      events.push({ time: t, midi: leadQuarter[i], dur: 1.9, vel: 0.76 });
      t += 2.0;
    }

    for (let i = 0; i < 8; i++) {
      events.push({ time: t, midi: basses[i], dur: 1.9, vel: 0.54 });
      harmonies[i].forEach(function (h) {
        events.push({ time: t, midi: h, dur: 1.8, vel: 0.36 });
      });
      events.push({ time: t, midi: leadEighth[i][0], dur: 0.95, vel: 0.74 });
      events.push({ time: t + 1.0, midi: leadEighth[i][1], dur: 0.95, vel: 0.78 });
      t += 2.0;
    }

    return { totalBeats: t, events: events };
  }

  const TRACKS = [
    {
      id: 'elise',
      composer: 'L. van Beethoven (1810)',
      bpm: 106,
      titleKey: 'trackElise',
      data: buildFurEliseEvents()
    },
    {
      id: 'bach',
      composer: 'J. S. Bach (1722)',
      bpm: 78,
      titleKey: 'trackBach',
      data: buildBachPreludeEvents()
    },
    {
      id: 'satie',
      composer: 'E. Satie (1888)',
      bpm: 72,
      titleKey: 'trackSatie',
      data: buildGymnopedieEvents()
    },
    {
      id: 'canon',
      composer: 'J. Pachelbel (~1680)',
      bpm: 70,
      titleKey: 'trackCanon',
      data: buildCanonEvents()
    }
  ];

  // Synth + MP3 Player State
  const savedPrefs = (function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  })();

  const player = {
    ctx: null,
    masterGain: null,
    dryGain: null,
    wetGain: null,
    convolver: null,
    compressor: null,
    audioEl: null,
    mp3Url: null,
    mp3Name: null,
    mode: 'synth', // 'synth' | 'mp3'
    isPlaying: false,
    trackIndex: typeof savedPrefs.trackIndex === 'number' && TRACKS[savedPrefs.trackIndex]
      ? savedPrefs.trackIndex
      : 0,
    timbre: TIMBRES[savedPrefs.timbre] ? savedPrefs.timbre : 'piano',
    volume: typeof savedPrefs.volume === 'number' ? Math.max(0, Math.min(1, savedPrefs.volume)) : 0.45,
    schedulerId: null,
    nextNoteIndex: 0,
    cycleStartCtxTime: 0,
    onStateChange: null
  };

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          trackIndex: player.trackIndex,
          timbre: player.timbre,
          volume: player.volume
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  /**
   * Generates a warm stereo concert-hall impulse response buffer for ConvolverNode.
   */
  function createImpulseResponse(ctx, durationSec, decay) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = Math.random() * 2 - 1;
        // Gentle low-pass damping so reverb tail sounds warm, never metallic
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env * 0.65;
      }
    }
    return impulse;
  }

  function ensureContext() {
    if (!player.ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      player.ctx = ctx;

      player.compressor = ctx.createDynamicsCompressor();
      player.compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      player.compressor.knee.setValueAtTime(18, ctx.currentTime);
      player.compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
      player.compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      player.compressor.release.setValueAtTime(0.22, ctx.currentTime);

      player.masterGain = ctx.createGain();
      player.masterGain.gain.value = player.volume;

      player.dryGain = ctx.createGain();
      player.dryGain.gain.value = 0.86;

      player.wetGain = ctx.createGain();
      player.wetGain.gain.value = (TIMBRES[player.timbre] || TIMBRES.piano).wetLevel;

      player.convolver = ctx.createConvolver();
      player.convolver.buffer = createImpulseResponse(ctx, 1.55, 2.7);

      player.dryGain.connect(player.compressor);
      player.convolver.connect(player.wetGain);
      player.wetGain.connect(player.compressor);
      player.compressor.connect(player.masterGain);
      player.masterGain.connect(ctx.destination);
    }

    if (player.ctx.state === 'suspended') {
      player.ctx.resume();
    }
    return player.ctx;
  }

  function scheduleMidiNote(ctx, when, midi, durSec, velocity) {
    const tConfig = TIMBRES[player.timbre] || TIMBRES.piano;
    const freq = midiToFreq(midi);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const osc2Gain = ctx.createGain();
    const osc3Gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

    osc1.type = tConfig.oscType;
    osc1.frequency.setValueAtTime(freq, when);

    // Subtle unison detuned layer for acoustic warmth
    osc2.type = tConfig.detuneOscType;
    osc2.frequency.setValueAtTime(freq, when);
    osc2.detune.setValueAtTime(tConfig.detuneCents, when);
    osc2Gain.gain.setValueAtTime(0.55, when);

    // Soft octave overtone
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 2, when);
    osc3Gain.gain.setValueAtTime(tConfig.harmonicGain, when);

    // Velocity-sensitive low-pass filter sweep
    const brightPeak = Math.min(5500, tConfig.filterAttackFreq * (0.75 + velocity * 0.45));
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(0.65, when);
    filter.frequency.setValueAtTime(brightPeak, when);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(300, tConfig.filterBodyFreq),
      when + Math.min(durSec, 0.35)
    );

    const peak = Math.max(0.02, Math.min(0.42, velocity * 0.28));
    const sustainLevel = Math.max(0.008, peak * tConfig.sustain);
    const attackEnd = when + tConfig.attack;
    const decayEnd = Math.min(when + durSec, attackEnd + tConfig.decay);
    const noteEnd = when + durSec;
    const releaseEnd = noteEnd + tConfig.release;

    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, attackEnd);
    env.gain.exponentialRampToValueAtTime(sustainLevel, decayEnd);
    env.gain.setValueAtTime(sustainLevel, Math.max(decayEnd, noteEnd));
    env.gain.exponentialRampToValueAtTime(0.0001, releaseEnd);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    osc3.connect(osc3Gain);
    osc3Gain.connect(filter);
    filter.connect(env);

    if (panner) {
      // Gentle piano-style stereo image: bass left, treble right
      const pan = Math.max(-0.35, Math.min(0.35, ((midi - 62) / 24) * 0.35));
      panner.pan.setValueAtTime(pan, when);
      env.connect(panner);
      panner.connect(player.dryGain);
      panner.connect(player.convolver);
    } else {
      env.connect(player.dryGain);
      env.connect(player.convolver);
    }

    osc1.start(when);
    osc2.start(when);
    osc3.start(when);
    osc1.stop(releaseEnd + 0.03);
    osc2.stop(releaseEnd + 0.03);
    osc3.stop(releaseEnd + 0.03);
  }

  function runScheduler() {
    if (!player.isPlaying || player.mode !== 'synth' || !player.ctx) return;

    const track = TRACKS[player.trackIndex];
    const secPerBeat = 60 / track.bpm;
    const loopSec = track.data.totalBeats * secPerBeat;
    const events = track.data.events;
    const lookAhead = 0.2;
    const now = player.ctx.currentTime;

    while (true) {
      if (player.nextNoteIndex >= events.length) {
        player.nextNoteIndex = 0;
        player.cycleStartCtxTime += loopSec;
      }

      const ev = events[player.nextNoteIndex];
      const eventTime = player.cycleStartCtxTime + ev.time * secPerBeat;

      if (eventTime > now + lookAhead) {
        break;
      }

      if (eventTime >= now - 0.05) {
        const durSec = Math.max(0.09, ev.dur * secPerBeat);
        scheduleMidiNote(player.ctx, Math.max(now, eventTime), ev.midi, durSec, ev.vel);
      }

      player.nextNoteIndex += 1;
    }
  }

  function stopSchedulerOnly() {
    if (player.schedulerId !== null) {
      clearInterval(player.schedulerId);
      player.schedulerId = null;
    }
  }

  function ensureAudioElement() {
    if (!player.audioEl) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = player.volume;
      player.audioEl = audio;
    }
    return player.audioEl;
  }

  function startPlayback() {
    if (player.mode === 'mp3' && player.mp3Url) {
      stopSchedulerOnly();
      const audio = ensureAudioElement();
      audio.volume = player.volume;
      audio.play().catch(function () {
        player.isPlaying = false;
        notify();
      });
      player.isPlaying = true;
      notify();
      return true;
    }

    const ctx = ensureContext();
    if (!ctx) return false;

    if (player.audioEl) {
      player.audioEl.pause();
    }
    stopSchedulerOnly();
    player.mode = 'synth';
    player.isPlaying = true;
    player.nextNoteIndex = 0;
    player.cycleStartCtxTime = ctx.currentTime + 0.05;
    if (player.masterGain) {
      player.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      player.masterGain.gain.setValueAtTime(player.volume, ctx.currentTime);
    }
    runScheduler();
    player.schedulerId = global.setInterval(runScheduler, 50);
    notify();
    return true;
  }

  function stopPlayback() {
    player.isPlaying = false;
    stopSchedulerOnly();

    if (player.audioEl) {
      player.audioEl.pause();
    }

    if (player.ctx && player.masterGain) {
      const now = player.ctx.currentTime;
      player.masterGain.gain.cancelScheduledValues(now);
      player.masterGain.gain.setValueAtTime(player.masterGain.gain.value, now);
      player.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.1);
      global.setTimeout(function () {
        if (!player.isPlaying && player.masterGain && player.ctx) {
          player.masterGain.gain.setValueAtTime(player.volume, player.ctx.currentTime);
        }
      }, 130);
    }
    notify();
  }

  function togglePlay() {
    if (player.isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
    return player.isPlaying;
  }

  function selectTrack(index, autoplay) {
    if (index < 0 || index >= TRACKS.length) return;
    const wasPlaying = player.isPlaying;
    player.mode = 'synth';
    if (player.audioEl) {
      player.audioEl.pause();
    }
    player.trackIndex = index;
    savePrefs();
    if (wasPlaying || autoplay) {
      startPlayback();
    } else {
      notify();
    }
  }

  function nextTrack() {
    const nextIdx = (player.trackIndex + 1) % TRACKS.length;
    selectTrack(nextIdx, player.isPlaying);
  }

  function loadLocalMp3(file) {
    if (!file) return;
    if (player.mp3Url) {
      URL.revokeObjectURL(player.mp3Url);
    }
    player.mp3Url = URL.createObjectURL(file);
    player.mp3Name = file.name.replace(/\.[^/.]+$/, '');
    player.mode = 'mp3';

    const audio = ensureAudioElement();
    audio.src = player.mp3Url;
    audio.load();
    startPlayback();
  }

  function setTimbre(timbreId) {
    if (!TIMBRES[timbreId]) return;
    player.timbre = timbreId;
    if (player.wetGain && player.ctx) {
      player.wetGain.gain.setValueAtTime(TIMBRES[timbreId].wetLevel, player.ctx.currentTime);
    }
    savePrefs();
    notify();
  }

  function setVolume(val) {
    player.volume = Math.max(0, Math.min(1, Number(val) || 0));
    if (player.masterGain && player.ctx && player.isPlaying) {
      player.masterGain.gain.setValueAtTime(player.volume, player.ctx.currentTime);
    }
    if (player.audioEl) {
      player.audioEl.volume = player.volume;
    }
    savePrefs();
    notify();
  }

  function notify() {
    if (typeof player.onStateChange === 'function') {
      player.onStateChange(getState());
    }
  }

  function getState() {
    return {
      mode: player.mode,
      mp3Name: player.mp3Name,
      isPlaying: player.isPlaying,
      trackIndex: player.trackIndex,
      track: TRACKS[player.trackIndex],
      tracks: TRACKS,
      timbre: player.timbre,
      volume: player.volume
    };
  }

  global.MidiMusicPlayer = {
    TRACKS: TRACKS,
    TIMBRES: TIMBRES,
    togglePlay: togglePlay,
    startPlayback: startPlayback,
    stopPlayback: stopPlayback,
    selectTrack: selectTrack,
    nextTrack: nextTrack,
    loadLocalMp3: loadLocalMp3,
    setTimbre: setTimbre,
    setVolume: setVolume,
    getState: getState,
    subscribe: function (fn) {
      player.onStateChange = fn;
      fn(getState());
    }
  };
})(window);
