/* ==========================================================================
   IBM FLORA-SYS — Minimalist Space & Slow Rotating Progressive Bouquet
   ========================================================================== */

(function () {
  const canvas = document.getElementById('space-canvas');
  const promptOverlay = document.getElementById('prompt-overlay');
  const nameForm = document.getElementById('name-form');
  const nameInput = document.getElementById('name-input');
  const bottomControls = document.getElementById('bottom-controls');
  const btnAudio = document.getElementById('btn-audio');
  const btnReset = document.getElementById('btn-reset');

  let currentBouquet = null;
  let progress = 0; // 0 -> 1 over ~14 seconds for slow, peaceful progressive creation
  let lastFrameTime = performance.now();
  let lastRenderTime = 0;
  let elapsed = 0;
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function showPrompt() {
    currentBouquet = null;
    progress = 0;
    promptOverlay.classList.remove('hidden');
    bottomControls.classList.add('hidden');
    if (window.IBMBeep) IBMBeep.stopMusic();
    nameInput.value = '';
    setTimeout(() => nameInput.focus(), 60);
  }

  function startBouquetForName(rawName) {
    const clean = IBMFlora.normalizeName(rawName);
    if (!clean) {
      nameInput.focus();
      return;
    }

    currentBouquet = IBMFlora.createRandomBouquet(clean);
    progress = 0.005;

    promptOverlay.classList.add('hidden');
    bottomControls.classList.remove('hidden');

    if (window.IBMBeep) {
      IBMBeep.bloom();
    }
  }

  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    startBouquetForName(nameInput.value);
  });

  nameInput.addEventListener('input', () => {
    if (window.IBMBeep) {
      IBMBeep.keyClick();
    }
  });

  btnAudio.addEventListener('click', () => {
    if (!window.IBMBeep) return;
    const on = IBMBeep.toggle();
    btnAudio.textContent = on ? '[ ♪ ON ]' : '[ ♪ OFF ]';
  });

  btnReset.addEventListener('click', () => {
    if (window.IBMBeep) IBMBeep.click();
    showPrompt();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentBouquet) {
      e.preventDefault();
      if (window.IBMBeep) IBMBeep.click();
      showPrompt();
    }
  });

  window.addEventListener('resize', resizeCanvas);

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    elapsed += dt;

    if (currentBouquet && progress < 1) {
      // Slow, gentle progressive creation (~14.5 seconds from base to full bloom)
      progress = Math.min(1, progress + dt * 0.068);
    }

    // Smooth ~24fps retro terminal cadence
    if (now - lastRenderTime >= 40) {
      lastRenderTime = now;
      IBMFlora.renderSpaceScene(canvas, currentBouquet, progress, elapsed, viewW, viewH);
    }

    requestAnimationFrame(tick);
  }

  resizeCanvas();
  nameInput.focus();
  requestAnimationFrame(tick);
})();
