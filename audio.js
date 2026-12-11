/* ==========================================================================
   IBM FLORA-SYS — Local Soundtrack & Retro Key-Click Audio Controller
   ========================================================================== */

(function (global) {
  let ctx = null;
  let enabled = true;
  let isPlayingMusic = false;
  let fadeTimer = null;

  const soundtrack = new Audio('sound.mp3');
  soundtrack.loop = true;
  soundtrack.preload = 'auto';
  soundtrack.volume = 0;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, durationMs, volume = 0.025) {
    if (!enabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.02);
  }

  function clearFade() {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeVolumeTo(target, onDone) {
    clearFade();
    fadeTimer = setInterval(() => {
      const diff = target - soundtrack.volume;
      if (Math.abs(diff) <= 0.035) {
        soundtrack.volume = Math.max(0, Math.min(1, target));
        clearFade();
        if (onDone) onDone();
        return;
      }
      soundtrack.volume = Math.max(0, Math.min(1, soundtrack.volume + Math.sign(diff) * 0.035));
    }, 55);
  }

  function startMusic() {
    isPlayingMusic = true;
    if (!enabled) return;

    clearFade();
    soundtrack.currentTime = 0;
    soundtrack.volume = 0;
    const playPromise = soundtrack.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          fadeVolumeTo(0.85);
        })
        .catch(() => {});
    }
  }

  function stopMusic() {
    isPlayingMusic = false;
    fadeVolumeTo(0, () => {
      soundtrack.pause();
      soundtrack.currentTime = 0;
    });
  }

  const IBMBeep = {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled && isPlayingMusic) {
        soundtrack.play().catch(() => {});
        fadeVolumeTo(0.85);
      } else {
        fadeVolumeTo(0, () => {
          soundtrack.pause();
        });
      }
      return enabled;
    },
    keyClick() {
      playTone(1380, 12, 0.015);
    },
    click() {
      playTone(840, 24, 0.02);
    },
    bloom() {
      startMusic();
    },
    stopMusic
  };

  global.IBMBeep = IBMBeep;
})(window);
