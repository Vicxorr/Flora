/* ==========================================================================
   IBM FLORA-SYS — 14 Distinct 3D Rotating Progressive ASCII Bouquets
   True 3D Y-axis rotation, depth sorting, 14 flower species, 6 3D vessels,
   6 spatial layouts, Sobel directional edges (/ \ | -), and woven name.
   ========================================================================== */

(function (global) {
  const DECK_KEY = 'ibm_flora_bouquet_deck_v1';
  const LAST_KEY = 'ibm_flora_bouquet_last_v1';

  // 14 dsintios creaciones (shape, species, layout, vessel, harmony)
  const BOUQUET_PRESETS = [
    {
      id: 'crimson_roses',
      title: 'ROSAS CARMESÍ REALES',
      layout: 'dome',
      vessel: 'ribbed_vase',
      vesselColors: ['#2a456e', '#589ec0', '#e8c88c', '#b47f48', '#322b44'],
      shapes: ['rose', 'peony', 'rose'],
      leafTone: [44, 168, 86],
      bloomCount: 12,
      palettes: [
        { outer: [204, 28, 72], mid: [248, 82, 132], inner: [255, 186, 208], core: [255, 218, 96] },
        { outer: [224, 96, 136], mid: [255, 174, 204], inner: [255, 240, 232], core: [255, 208, 84] },
        { outer: [176, 22, 62], mid: [228, 62, 102], inner: [255, 162, 184], core: [255, 224, 102] }
      ]
    },
    {
      id: 'sunflowers',
      title: 'GIRASOLES SOLARES',
      layout: 'wild_meadow',
      vessel: 'terracotta',
      vesselColors: ['#6e321e', '#b85a32', '#e88b54', '#9e4624', '#421c10'],
      shapes: ['sunflower', 'sunflower', 'daisy'],
      leafTone: [56, 168, 72],
      bloomCount: 10,
      palettes: [
        { outer: [218, 136, 18], mid: [255, 198, 36], inner: [255, 238, 118], core: [96, 52, 22] },
        { outer: [208, 112, 22], mid: [252, 176, 42], inner: [255, 226, 112], core: [84, 44, 18] },
        { outer: [232, 168, 32], mid: [255, 220, 74], inner: [255, 248, 172], core: [112, 64, 28] }
      ]
    },
    {
      id: 'spring_tulips',
      title: 'TULIPANES DE PRIMAVERA',
      layout: 'tall_fan',
      vessel: 'tall_fluted',
      vesselColors: ['#224864', '#4ec0dc', '#9ceeff', '#3a8aa8', '#162c3e'],
      shapes: ['tulip', 'tulip', 'tulip'],
      leafTone: [52, 184, 98],
      bloomCount: 11,
      palettes: [
        { outer: [226, 52, 82], mid: [255, 112, 136], inner: [255, 204, 214], core: [255, 230, 104] },
        { outer: [228, 122, 34], mid: [255, 182, 68], inner: [255, 238, 158], core: [255, 250, 216] },
        { outer: [198, 56, 162], mid: [248, 122, 218], inner: [255, 206, 244], core: [255, 234, 118] },
        { outer: [232, 92, 128], mid: [255, 168, 192], inner: [255, 238, 242], core: [255, 222, 102] }
      ]
    },
    {
      id: 'sakura_cascade',
      title: 'CEREZO SAKURA EN CASCADA',
      layout: 'cascade',
      vessel: 'shallow_bowl',
      vesselColors: ['#202648', '#46548a', '#8aa0d8', '#343e6c', '#141830'],
      shapes: ['sakura', 'sakura', 'sakura'],
      leafTone: [98, 162, 102],
      bloomCount: 14,
      palettes: [
        { outer: [224, 114, 156], mid: [255, 178, 208], inner: [255, 238, 246], core: [255, 214, 122] },
        { outer: [238, 148, 182], mid: [255, 204, 226], inner: [255, 250, 252], core: [255, 198, 118] },
        { outer: [204, 88, 134], mid: [248, 148, 186], inner: [255, 224, 236], core: [255, 226, 134] }
      ]
    },
    {
      id: 'lavender_lilies',
      title: 'LAVANDA Y LIRIOS NOCTURNOS',
      layout: 'tall_fan',
      vessel: 'tall_fluted',
      vesselColors: ['#2a2c58', '#6874c4', '#b4c2ff', '#485296', '#181a38'],
      shapes: ['lavender', 'lily', 'lavender'],
      leafTone: [56, 162, 122],
      bloomCount: 12,
      palettes: [
        { outer: [108, 72, 218], mid: [164, 128, 255], inner: [224, 208, 255], core: [255, 232, 128] },
        { outer: [142, 86, 224], mid: [202, 154, 255], inner: [242, 226, 255], core: [255, 226, 112] },
        { outer: [72, 98, 226], mid: [132, 164, 255], inner: [216, 228, 255], core: [255, 236, 134] }
      ]
    },
    {
      id: 'imperial_orchids',
      title: 'ORQUÍDEAS IMPERIALES',
      layout: 'cascade',
      vessel: 'shallow_bowl',
      vesselColors: ['#2c2234', '#6a527c', '#b498c8', '#483656', '#1a1420'],
      shapes: ['orchid', 'orchid', 'orchid'],
      leafTone: [42, 156, 94],
      bloomCount: 10,
      palettes: [
        { outer: [174, 42, 168], mid: [238, 102, 226], inner: [255, 198, 248], core: [255, 218, 72] },
        { outer: [218, 188, 228], mid: [248, 234, 255], inner: [255, 255, 255], core: [255, 118, 174] },
        { outer: [136, 54, 208], mid: [198, 118, 255], inner: [240, 206, 255], core: [255, 226, 92] }
      ]
    },
    {
      id: 'bridal_pearl',
      title: 'RAMO PERLA Y CHAMPAGNE',
      layout: 'dome',
      vessel: 'paper_wrap',
      vesselColors: ['#8c6e54', '#c9a886', '#f2dec2', '#a88668', '#5c4634'],
      shapes: ['peony', 'rose', 'peony'],
      leafTone: [74, 162, 112],
      bloomCount: 12,
      palettes: [
        { outer: [204, 186, 168], mid: [246, 236, 224], inner: [255, 255, 252], core: [255, 216, 112] },
        { outer: [224, 166, 178], mid: [255, 214, 224], inner: [255, 246, 248], core: [255, 212, 102] },
        { outer: [208, 174, 128], mid: [248, 222, 176], inner: [255, 248, 226], core: [255, 234, 148] }
      ]
    },
    {
      id: 'daisy_meadow',
      title: 'PRADERA DE MARGARITAS',
      layout: 'wild_meadow',
      vessel: 'paper_wrap',
      vesselColors: ['#6e5638', '#b49264', '#e4c898', '#8c6e48', '#483824'],
      shapes: ['daisy', 'daisy', 'daisy'],
      leafTone: [62, 182, 88],
      bloomCount: 13,
      palettes: [
        { outer: [196, 212, 226], mid: [242, 248, 255], inner: [255, 255, 255], core: [255, 206, 48] },
        { outer: [228, 176, 206], mid: [255, 222, 240], inner: [255, 248, 252], core: [255, 212, 62] },
        { outer: [182, 222, 242], mid: [226, 246, 255], inner: [255, 255, 255], core: [255, 218, 68] }
      ]
    },
    {
      id: 'cosmic_dahlia',
      title: 'DALIAS CÓSMICAS NEÓN',
      layout: 'dome',
      vessel: 'prism_vase',
      vesselColors: ['#281c58', '#6844d8', '#56e2ff', '#b644d8', '#181036'],
      shapes: ['dahlia', 'dahlia', 'lily'],
      leafTone: [40, 184, 152],
      bloomCount: 11,
      palettes: [
        { outer: [176, 36, 198], mid: [244, 92, 255], inner: [255, 198, 255], core: [255, 234, 96] },
        { outer: [34, 144, 218], mid: [86, 222, 255], inner: [204, 250, 255], core: [255, 232, 118] },
        { outer: [224, 48, 122], mid: [255, 112, 178], inner: [255, 208, 232], core: [255, 240, 128] }
      ]
    },
    {
      id: 'celestial_lotus',
      title: 'LOTO CELESTIAL ACUÁTICO',
      layout: 'tier',
      vessel: 'shallow_bowl',
      vesselColors: ['#2e4648', '#5ca49e', '#d6c48a', '#8c7648', '#1c2c2e'],
      shapes: ['lotus', 'lotus', 'lotus'],
      leafTone: [44, 166, 126],
      bloomCount: 10,
      palettes: [
        { outer: [46, 158, 198], mid: [112, 224, 246], inner: [218, 252, 255], core: [255, 228, 108] },
        { outer: [214, 104, 158], mid: [255, 174, 212], inner: [255, 238, 246], core: [255, 222, 98] },
        { outer: [148, 188, 224], mid: [214, 238, 255], inner: [255, 255, 255], core: [255, 234, 122] }
      ]
    },
    {
      id: 'scarlet_poppies',
      title: 'AMAPOLAS DE FUEGO',
      layout: 'wild_meadow',
      vessel: 'terracotta',
      vesselColors: ['#5c2a1c', '#a84e2e', '#de7c4e', '#863c22', '#381810'],
      shapes: ['poppy', 'poppy', 'poppy'],
      leafTone: [62, 166, 78],
      bloomCount: 11,
      palettes: [
        { outer: [204, 24, 28], mid: [252, 68, 52], inner: [255, 156, 112], core: [48, 28, 36] },
        { outer: [224, 62, 24], mid: [255, 118, 56], inner: [255, 198, 126], core: [54, 32, 34] },
        { outer: [192, 22, 54], mid: [244, 64, 92], inner: [255, 168, 174], core: [46, 26, 38] }
      ]
    },
    {
      id: 'blue_hydrangeas',
      title: 'HORTENSIAS DE CIELO',
      layout: 'cloud',
      vessel: 'ribbed_vase',
      vesselColors: ['#344a72', '#7aa4d6', '#eef6ff', '#5878a8', '#223250'],
      shapes: ['hydrangea', 'hydrangea', 'hydrangea'],
      leafTone: [44, 154, 96],
      bloomCount: 10,
      palettes: [
        { outer: [56, 108, 218], mid: [116, 174, 255], inner: [208, 234, 255], core: [248, 252, 255] },
        { outer: [96, 98, 224], mid: [158, 162, 255], inner: [224, 226, 255], core: [252, 252, 255] },
        { outer: [46, 146, 214], mid: [108, 206, 255], inner: [212, 246, 255], core: [255, 255, 255] }
      ]
    },
    {
      id: 'tropical_hibiscus',
      title: 'HIBISCO TROPICAL',
      layout: 'tier',
      vessel: 'terracotta',
      vesselColors: ['#583822', '#a86e3c', '#e6a864', '#86542c', '#382214'],
      shapes: ['hibiscus', 'hibiscus', 'lily'],
      leafTone: [34, 178, 86],
      bloomCount: 10,
      palettes: [
        { outer: [222, 34, 88], mid: [255, 92, 134], inner: [255, 186, 198], core: [255, 232, 72] },
        { outer: [228, 92, 26], mid: [255, 158, 52], inner: [255, 224, 128], core: [255, 248, 186] },
        { outer: [214, 48, 156], mid: [255, 112, 208], inner: [255, 204, 238], core: [255, 236, 92] }
      ]
    },
    {
      id: 'gothic_gold',
      title: 'ROSA CARMESÍ Y ORO ESTELAR',
      layout: 'dome',
      vessel: 'prism_vase',
      vesselColors: ['#221c28', '#524662', '#d4b46a', '#3e324c', '#120e16'],
      shapes: ['rose', 'dahlia', 'rose'],
      leafTone: [48, 134, 96],
      bloomCount: 12,
      palettes: [
        { outer: [138, 18, 52], mid: [198, 42, 86], inner: [246, 118, 146], core: [255, 224, 102] },
        { outer: [96, 26, 112], mid: [162, 62, 184], inner: [224, 148, 238], core: [255, 228, 112] },
        { outer: [198, 146, 36], mid: [248, 204, 78], inner: [255, 244, 168], core: [255, 252, 224] }
      ]
    }
  ];

  const DENSITY_RAMP = ' .,:;-=+*o08#%@';
  const BASE_COLS = 118;
  const BASE_ROWS = 74;

  let offCanvas = null;
  let offCtx = null;

  function ensureOffscreen(cols, rows) {
    if (!offCanvas) {
      offCanvas = document.createElement('canvas');
      offCtx = offCanvas.getContext('2d', { willReadFrequently: true });
    }
    if (offCanvas.width !== cols || offCanvas.height !== rows) {
      offCanvas.width = cols;
      offCanvas.height = rows;
    }
    return { canvas: offCanvas, ctx: offCtx };
  }

  function normalizeName(raw) {
    return (raw || '').trim().replace(/\s+/g, ' ').toUpperCase();
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function easeOutCubic(x) {
    const c = clamp01(x);
    return 1 - Math.pow(1 - c, 3);
  }

  function easeOutBack(x) {
    const c = clamp01(x);
    const c1 = 1.32;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
  }

  function shadeColor(col, factor, alpha = 1) {
    const r = Math.min(255, Math.max(0, Math.round(col[0] * factor)));
    const g = Math.min(255, Math.max(0, Math.round(col[1] * factor)));
    const b = Math.min(255, Math.max(0, Math.round(col[2] * factor)));
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // Non-repeating shuffled deck persisted in localStorage so every page reload gives a NEW bouquet!
  function pickNextPreset() {
    const total = BOUQUET_PRESETS.length;
    let deck = [];
    let lastIdx = -1;

    try {
      const savedDeck = JSON.parse(global.localStorage.getItem(DECK_KEY) || '[]');
      if (Array.isArray(savedDeck)) {
        deck = savedDeck.filter((n) => Number.isInteger(n) && n >= 0 && n < total);
      }
      const savedLast = Number(global.localStorage.getItem(LAST_KEY));
      if (Number.isInteger(savedLast)) lastIdx = savedLast;
    } catch {
      deck = [];
    }

    if (deck.length === 0) {
      deck = Array.from({ length: total }, (_, i) => i);
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      // Guarantee back-to-back reloads never repeat the exact same preset
      if (deck.length > 1 && deck[deck.length - 1] === lastIdx) {
        [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
      }
    }

    const nextIdx = deck.pop();
    try {
      global.localStorage.setItem(DECK_KEY, JSON.stringify(deck));
      global.localStorage.setItem(LAST_KEY, String(nextIdx));
    } catch {
      // Ignore storage quota / privacy mode errors
    }

    return BOUQUET_PRESETS[nextIdx];
  }

  /* ========================================================================
     1. Build 3D Bouquet Geometry from Selected Archetype
     ======================================================================== */

  function generateLayoutPoints(preset) {
    const pts = [];
    const n = preset.bloomCount;
    const layout = preset.layout;
    const baseAngle = Math.random() * Math.PI * 2;

    if (layout === 'tall_fan') {
      // Tall elegant bouquet (tulips, lavender & lilies)
      for (let i = 0; i < n; i++) {
        const ring = i === 0 ? 0 : i < 5 ? 1 : 2;
        const a = baseAngle + i * 2.39996; // golden angle spiral
        const r = ring === 0 ? 1.5 : ring === 1 ? 8 + Math.random() * 3 : 14 + Math.random() * 4;
        const y = ring === 0 ? -22 : ring === 1 ? -17 + Math.random() * 4 : -10 + Math.random() * 5;
        pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, radius: ring === 0 ? 8.6 : 6.6 + Math.random() * 1.4 });
      }
    } else if (layout === 'cascade') {
      // Sweeping waterfall / Zen sakura & orchid branches arching in 3D!
      for (let i = 0; i < n; i++) {
        const t = i / Math.max(1, n - 1);
        const branchAngle = baseAngle + t * Math.PI * 2.15;
        const r = 3 + t * 21;
        const y = -20 + t * 22 + Math.sin(t * Math.PI * 2) * 3;
        pts.push({
          x: Math.cos(branchAngle) * r,
          y,
          z: Math.sin(branchAngle) * r,
          radius: (1 - t * 0.35) * 8.4 + Math.random() * 1.2
        });
      }
    } else if (layout === 'cloud') {
      // Dense billowy hydrangea spheres clustered closely
      for (let i = 0; i < n; i++) {
        const a = baseAngle + i * 2.39996;
        const r = i === 0 ? 1.2 : Math.sqrt(i / n) * 16.5;
        const y = -16 + (r / 17) * 11 + (Math.random() - 0.5) * 2.5;
        pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, radius: 8.6 + Math.random() * 1.8 });
      }
    } else if (layout === 'tier') {
      // Distinct sculptural Zen / Lotus / Tropical elevation tiers
      const tiers = [
        { count: 1, r: 1.5, y: -19, rad: 9.6 },
        { count: Math.floor((n - 1) * 0.45), r: 11.5, y: -11.5, rad: 8.0 },
        { count: n - 1 - Math.floor((n - 1) * 0.45), r: 18.5, y: -3.5, rad: 7.2 }
      ];
      tiers.forEach((tier, ti) => {
        for (let i = 0; i < tier.count; i++) {
          const a = baseAngle + ti * 0.7 + (i * Math.PI * 2) / Math.max(1, tier.count);
          pts.push({
            x: Math.cos(a) * tier.r,
            y: tier.y + (Math.random() - 0.5) * 2.2,
            z: Math.sin(a) * tier.r,
            radius: tier.rad + (Math.random() - 0.5) * 1.0
          });
        }
      });
    } else if (layout === 'wild_meadow') {
      // Organic airy multi-height meadow bouquet (sunflowers, daisies, poppies)
      for (let i = 0; i < n; i++) {
        const a = baseAngle + i * 2.39996;
        const dist = i === 0 ? 2 : 6 + Math.sqrt(i / n) * 16.5;
        const y = -20 + (i / n) * 16 + (Math.random() - 0.5) * 5;
        pts.push({ x: Math.cos(a) * dist, y, z: Math.sin(a) * dist, radius: 7.2 + Math.random() * 2.2 });
      }
    } else {
      // Classic lush 3D dome
      pts.push({ x: 0, y: -18, z: 0, radius: 9.5 });
      const midCount = Math.min(5, Math.floor((n - 1) * 0.45));
      for (let i = 0; i < midCount; i++) {
        const a = baseAngle + (i * Math.PI * 2) / midCount;
        const r = 10.8 + Math.random() * 2.2;
        pts.push({ x: Math.cos(a) * r, y: -12.5 + (Math.random() - 0.5) * 2.8, z: Math.sin(a) * r, radius: 7.6 + Math.random() * 1.2 });
      }
      const outCount = n - 1 - midCount;
      for (let i = 0; i < outCount; i++) {
        const a = baseAngle + Math.PI / Math.max(1, outCount) + (i * Math.PI * 2) / Math.max(1, outCount);
        const r = 17.8 + Math.random() * 2.8;
        pts.push({ x: Math.cos(a) * r, y: -4.2 + (Math.random() - 0.5) * 3.5, z: Math.sin(a) * r, radius: 6.8 + Math.random() * 1.4 });
      }
    }

    return pts;
  }

  function createRandomBouquet(rawName) {
    const name = normalizeName(rawName) || 'FLORA';
    const cleanChars = name.replace(/\s+/g, '') || 'FLORA';
    const preset = pickNextPreset();
    const rawPts = generateLayoutPoints(preset);

    const blooms = rawPts.map((pt, idx) => {
      const frac = idx / Math.max(1, rawPts.length - 1);
      const shape = preset.shapes[idx % preset.shapes.length];
      const palette = preset.palettes[idx % preset.palettes.length];
      const petalMap = {
        sakura: 5,
        hibiscus: 5,
        orchid: 5,
        poppy: 5,
        tulip: 5,
        sunflower: 14,
        daisy: 12,
        dahlia: 11,
        hydrangea: 10,
        lavender: 9,
        lily: 6,
        lotus: 8,
        rose: 8,
        peony: 9
      };

      return {
        id: idx,
        x: pt.x,
        y: pt.y,
        z: pt.z,
        radius: pt.radius,
        petals: petalMap[shape] || 8,
        layers: shape === 'sakura' || shape === 'daisy' || shape === 'poppy' || shape === 'hibiscus' ? 2 : 3,
        shape,
        palette,
        rot: Math.random() * Math.PI * 2,
        stemStart: 0.12 + frac * 0.28,
        stemEnd: 0.28 + frac * 0.28,
        bloomStart: 0.24 + frac * 0.54,
        bloomEnd: 0.44 + frac * 0.54
      };
    });

    // 12–14 3D foliage leaves encircling the bouquet collar
    const leafCount = 13;
    const leaves = [];
    for (let i = 0; i < leafCount; i++) {
      const a = (i * Math.PI * 2) / leafCount + (Math.random() - 0.5) * 0.22;
      const dist = 14.5 + (i % 2) * 5.8 + Math.random() * 2.2;
      const frac = i / leafCount;
      leaves.push({
        x: Math.cos(a) * dist,
        y: 1.5 + (i % 2) * 3.8 + (Math.random() - 0.5) * 1.8,
        z: Math.sin(a) * dist,
        size: preset.layout === 'tier' ? 9.2 : 7.2 + Math.random() * 2.4,
        startT: 0.14 + frac * 0.24,
        endT: 0.34 + frac * 0.24
      });
    }

    return {
      name,
      cleanChars,
      preset,
      title: preset.title,
      blooms,
      leaves,
      rotationSpeed: 0.34 + Math.random() * 0.08
    };
  }

  /* ========================================================================
     2. 3D Projection & Multi-Species Botanical Painter
     ======================================================================== */

  function project3D(x, y, z, yaw, cx, cy) {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;

    const tilt = 0.24;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const ty = y * cosT - rz * sinT;
    const tz = y * sinT + rz * cosT;

    const camDist = 96;
    const persp = camDist / (camDist - tz);
    return {
      sx: cx + rx * persp,
      sy: cy + ty * persp,
      depth: tz,
      scale: persp,
      rx,
      rz
    };
  }

  function paintPetal(ctx, len, wid, shape, outerCol, innerCol, light) {
    const grad = ctx.createLinearGradient(0, 0, 0, -len);
    grad.addColorStop(0, shadeColor(outerCol, light * 0.9, 0.96));
    grad.addColorStop(0.56, shadeColor(innerCol, light, 1));
    grad.addColorStop(
      1,
      shadeColor(
        [
          Math.min(255, innerCol[0] + 34),
          Math.min(255, innerCol[1] + 34),
          Math.min(255, innerCol[2] + 34)
        ],
        light,
        1
      )
    );

    ctx.beginPath();
    ctx.moveTo(0, 0);

    if (shape === 'sunflower' || shape === 'daisy') {
      // Crisp narrow radiant ray petals
      ctx.bezierCurveTo(wid * 0.5, -len * 0.25, wid * 0.38, -len * 0.8, 0, -len);
      ctx.bezierCurveTo(-wid * 0.38, -len * 0.8, -wid * 0.5, -len * 0.25, 0, 0);
    } else if (shape === 'sakura') {
      // Classic notched cherry-blossom petal
      ctx.bezierCurveTo(wid * 0.95, -len * 0.22, wid * 1.02, -len * 0.85, wid * 0.18, -len);
      ctx.lineTo(0, -len * 0.82);
      ctx.lineTo(-wid * 0.18, -len);
      ctx.bezierCurveTo(-wid * 1.02, -len * 0.85, -wid * 0.95, -len * 0.22, 0, 0);
    } else if (shape === 'poppy' || shape === 'hibiscus') {
      // Broad ruffled flaring petals
      ctx.bezierCurveTo(wid * 0.65, -len * 0.18, wid * 1.35, -len * 0.72, wid * 0.35, -len * 0.98);
      ctx.quadraticCurveTo(0, -len * 1.06, -wid * 0.35, -len * 0.98);
      ctx.bezierCurveTo(-wid * 1.35, -len * 0.72, -wid * 0.65, -len * 0.18, 0, 0);
    } else if (shape === 'lily' || shape === 'dahlia') {
      ctx.bezierCurveTo(wid * 0.68, -len * 0.24, wid * 0.52, -len * 0.76, 0, -len);
      ctx.bezierCurveTo(-wid * 0.52, -len * 0.76, -wid * 0.68, -len * 0.24, 0, 0);
    } else if (shape === 'lotus') {
      ctx.bezierCurveTo(wid * 0.52, -len * 0.14, wid * 1.12, -len * 0.58, 0, -len);
      ctx.bezierCurveTo(-wid * 1.12, -len * 0.58, -wid * 0.52, -len * 0.14, 0, 0);
    } else {
      // Rose / Peony lush cupped petal
      ctx.bezierCurveTo(wid * 1.08, -len * 0.15, wid * 1.04, -len * 0.92, 0, -len);
      ctx.bezierCurveTo(-wid * 1.04, -len * 0.92, -wid * 1.08, -len * 0.15, 0, 0);
    }

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.lineWidth = 0.68;
    ctx.stroke();
  }

  function paintSpecialBloom(ctx, b, radius, bp, light, yaw) {
    const pal = b.palette;

    if (b.shape === 'tulip') {
      // Upright sculpted chalice tulip!
      const h = radius * 1.55;
      const w = radius * 0.92;
      const p = easeOutCubic(bp);
      // Left, right, and central overlapping chalice petals
      [-0.28, 0.28, 0].forEach((tilt, idx) => {
        ctx.save();
        ctx.translate(0, h * 0.35);
        ctx.rotate(tilt * p);
        paintPetal(
          ctx,
          h * (idx === 2 ? 1.02 : 0.94) * p,
          w * (idx === 2 ? 0.62 : 0.52) * p,
          'rose',
          idx === 2 ? pal.mid : pal.outer,
          idx === 2 ? pal.inner : pal.mid,
          light
        );
        ctx.restore();
      });
      return;
    }

    if (b.shape === 'lavender') {
      // Vertical lavender floret spire!
      const spireH = radius * 2.15 * easeOutCubic(bp);
      const whorls = 7;
      for (let w = 0; w < whorls; w++) {
        const frac = w / (whorls - 1);
        const yy = spireH * 0.4 - frac * spireH;
        const spread = (1 - frac * 0.55) * radius * 0.42;
        for (let s = -1; s <= 1; s++) {
          ctx.fillStyle = shadeColor(w % 2 === 0 ? pal.mid : pal.inner, light, 0.98);
          ctx.beginPath();
          ctx.ellipse(s * spread, yy, Math.max(1.2, radius * 0.24), Math.max(1.4, radius * 0.3), s * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return;
    }

    if (b.shape === 'hydrangea') {
      // Cloud-like cluster of 11 tiny 4-petal florets!
      const p = easeOutCubic(bp);
      const count = 11;
      for (let i = 0; i < count; i++) {
        const a = i * 2.39996 + yaw * 0.25;
        const dist = Math.sqrt(i / count) * radius * 0.78 * p;
        const fx = Math.cos(a) * dist;
        const fy = Math.sin(a) * dist;
        const fr = radius * 0.36 * p;
        const col = i % 3 === 0 ? pal.inner : i % 2 === 0 ? pal.mid : pal.outer;

        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(a);
        for (let q = 0; q < 4; q++) {
          ctx.rotate(Math.PI * 0.5);
          ctx.fillStyle = shadeColor(col, light, 0.96);
          ctx.beginPath();
          ctx.ellipse(0, -fr * 0.52, fr * 0.38, fr * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = shadeColor(pal.core, light, 1);
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(0.8, fr * 0.2), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    if (b.shape === 'orchid') {
      // Sculpted butterfly orchid: 3 sepals + 2 broad wings + contrasting luminous lip!
      const p = easeOutCubic(bp);
      const angles = [-Math.PI / 2, -Math.PI / 2 + 2.1, -Math.PI / 2 - 2.1];
      angles.forEach((a) => {
        ctx.save();
        ctx.rotate(a);
        paintPetal(ctx, radius * 0.98 * p, radius * 0.38 * p, 'lily', pal.outer, pal.mid, light);
        ctx.restore();
      });
      // Broad lateral butterfly wings
      [-1.15, 1.15].forEach((a) => {
        ctx.save();
        ctx.rotate(a);
        paintPetal(ctx, radius * 0.95 * p, radius * 0.68 * p, 'poppy', pal.mid, pal.inner, light);
        ctx.restore();
      });
      // Luminous contrasting orchid throat/lip
      ctx.fillStyle = shadeColor(pal.core, light, 1);
      ctx.beginPath();
      ctx.ellipse(0, radius * 0.16 * p, radius * 0.34 * p, radius * 0.42 * p, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Standard layered radial flowers (rose, peony, dahlia, sunflower, daisy, sakura, lotus, poppy, hibiscus, lily)
    for (let layer = 0; layer < b.layers; layer++) {
      const layerDelay = layer * 0.14;
      const lProg = easeOutCubic(clamp01((bp - layerDelay) / (1 - layerDelay)));
      if (lProg <= 0.02) continue;

      const lScale = 1 - layer * 0.28;
      const count = layer === 0 ? Math.min(8, b.petals) : Math.max(5, Math.min(7, b.petals - layer));
      const len = radius * lScale * lProg;
      // Sleeker sculpted petal width so clear dark notches appear between outer petals (unmistakably flower-shaped!)
      const widRatio =
        b.shape === 'sunflower' || b.shape === 'daisy'
          ? 0.22
          : b.shape === 'dahlia' || b.shape === 'lily'
            ? 0.28
            : b.shape === 'sakura' || b.shape === 'poppy' || b.shape === 'hibiscus'
              ? 0.38
              : 0.35;
      const wid = radius * widRatio * lScale * lProg;
      const angleBase = b.rot + yaw * 0.35 + (layer * Math.PI) / count;

      const cOuter = layer === 0 ? pal.outer : pal.mid;
      const cInner = layer === 0 ? pal.mid : pal.inner;

      for (let i = 0; i < count; i++) {
        const theta = angleBase + (i * Math.PI * 2) / count;
        ctx.save();
        ctx.rotate(theta);
        paintPetal(ctx, len, wid, b.shape, cOuter, cInner, light);
        ctx.restore();
      }
    }

    // Crisp dark contrast ring + bright luminous circular flower center so every bloom pops unmistakably!
    if (bp > 0.24) {
      const coreP = easeOutCubic((bp - 0.24) / 0.76);
      const coreScale = b.shape === 'sunflower' ? 0.38 : b.shape === 'daisy' ? 0.34 : 0.29;
      const coreR = Math.max(1.8, radius * coreScale * coreP);

      // Dark separation ring around center
      ctx.fillStyle = 'rgba(0, 0, 0, 0.82)';
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 1.24, 0, Math.PI * 2);
      ctx.fill();

      const coreGrad = ctx.createRadialGradient(-coreR * 0.15, -coreR * 0.15, 0.2, 0, 0, coreR);
      if (b.shape === 'sunflower' || b.shape === 'poppy') {
        coreGrad.addColorStop(0, shadeColor([255, 224, 108], light, 1));
        coreGrad.addColorStop(0.55, shadeColor([138, 74, 28], light, 1));
        coreGrad.addColorStop(1, shadeColor([255, 214, 92], light, 1));
      } else {
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.62, shadeColor(pal.core, light * 1.15, 1));
        coreGrad.addColorStop(1, shadeColor(pal.mid, light, 0.95));
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fill();

      if (b.shape === 'hibiscus') {
        ctx.strokeStyle = shadeColor(pal.core, 1.2, 1);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(radius * 0.38 * coreP, -radius * 0.52 * coreP);
        ctx.stroke();
      }
    }
  }

  function paint3DBloom(ctx, item, progress, yaw) {
    const b = item.bloom;
    const bp = clamp01((progress - b.bloomStart) / (b.bloomEnd - b.bloomStart));
    if (bp <= 0.01) return null;

    const pEase = easeOutBack(bp);
    const radius = b.radius * item.proj.scale * Math.min(1.06, pEase);
    const depthNorm = clamp01((item.proj.depth + 22) / 44);
    const light = 0.66 + depthNorm * 0.44;
    const sideSquash = 0.8 + 0.2 * clamp01(1 - Math.abs(item.proj.rx) / 28);

    ctx.save();
    ctx.translate(item.proj.sx, item.proj.sy);
    ctx.scale(sideSquash, 1);

    // Crisp dark depth-separation halo behind each bloom so overlapping 3D flowers stay distinctly separated!
    ctx.fillStyle = 'rgba(0, 0, 0, 0.86)';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.06, 0, Math.PI * 2);
    ctx.fill();

    if (bp < 0.92) {
      const sparkR = radius * 1.38;
      const aura = ctx.createRadialGradient(0, 0, 0.5, 0, 0, sparkR);
      aura.addColorStop(0, shadeColor(b.palette.core, 1.2, (1 - bp) * 0.55));
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, sparkR, 0, Math.PI * 2);
      ctx.fill();
    }

    paintSpecialBloom(ctx, b, radius, bp, light, yaw);

    ctx.restore();
    return { x: item.proj.sx, y: item.proj.sy, r: radius };
  }

  /* ========================================================================
     3. Six 3D Rotating Vessel & Bouquet Wrap Styles
     ======================================================================== */

  function paintRotatingVessel(ctx, preset, cx, tieY, bottomY, yaw, prog) {
    if (prog <= 0.02) return;
    const p = easeOutCubic(prog);
    const fullH = bottomY - tieY;
    const currTop = bottomY - fullH * p;
    const cols = preset.vesselColors;
    const style = preset.vessel;

    ctx.save();

    let w = 23 * (0.4 + 0.6 * p);
    ctx.beginPath();

    if (style === 'paper_wrap') {
      // Flared romantic bouquet wrap cone with cinched waist & ribbon!
      w = 28 * (0.45 + 0.55 * p);
      const waistY = currTop + fullH * p * 0.58;
      ctx.moveTo(cx - w * 0.52, currTop);
      ctx.lineTo(cx - w * 0.16, waistY);
      ctx.lineTo(cx - w * 0.28, bottomY);
      ctx.lineTo(cx + w * 0.28, bottomY);
      ctx.lineTo(cx + w * 0.16, waistY);
      ctx.lineTo(cx + w * 0.52, currTop);
      ctx.closePath();
    } else if (style === 'tall_fluted') {
      // Tall slender hourglass / fluted vase
      w = 18 * (0.45 + 0.55 * p);
      ctx.moveTo(cx - w * 0.42, currTop);
      ctx.bezierCurveTo(cx - w * 0.28, currTop + fullH * p * 0.45, cx - w * 0.55, bottomY - fullH * p * 0.2, cx - w * 0.32, bottomY);
      ctx.lineTo(cx + w * 0.32, bottomY);
      ctx.bezierCurveTo(cx + w * 0.55, bottomY - fullH * p * 0.2, cx + w * 0.28, currTop + fullH * p * 0.45, cx + w * 0.42, currTop);
      ctx.closePath();
    } else if (style === 'shallow_bowl') {
      // Wide serene Zen ceramic basin
      const bowlTop = bottomY - fullH * 0.72 * p;
      w = 30 * (0.45 + 0.55 * p);
      ctx.moveTo(cx - w * 0.48, bowlTop);
      ctx.bezierCurveTo(cx - w * 0.54, bottomY - 2, cx - w * 0.32, bottomY, cx - w * 0.24, bottomY);
      ctx.lineTo(cx + w * 0.24, bottomY);
      ctx.bezierCurveTo(cx + w * 0.32, bottomY, cx + w * 0.54, bottomY - 2, cx + w * 0.48, bowlTop);
      ctx.closePath();
    } else if (style === 'prism_vase') {
      // Geometric faceted crystal/cosmic prism vessel
      w = 24 * (0.45 + 0.55 * p);
      const midY = (currTop + bottomY) * 0.5;
      ctx.moveTo(cx - w * 0.36, currTop);
      ctx.lineTo(cx - w * 0.54, midY);
      ctx.lineTo(cx - w * 0.26, bottomY);
      ctx.lineTo(cx + w * 0.26, bottomY);
      ctx.lineTo(cx + w * 0.54, midY);
      ctx.lineTo(cx + w * 0.36, currTop);
      ctx.closePath();
    } else {
      // Ribbed ceramic or warm curved terracotta amphora
      w = (style === 'terracotta' ? 25 : 23) * (0.4 + 0.6 * p);
      ctx.moveTo(cx - w * 0.36, currTop);
      ctx.bezierCurveTo(
        cx - w * 0.66, currTop + fullH * p * 0.28,
        cx - w * 0.56, bottomY - fullH * p * 0.16,
        cx - w * 0.28, bottomY
      );
      ctx.lineTo(cx + w * 0.28, bottomY);
      ctx.bezierCurveTo(
        cx + w * 0.56, bottomY - fullH * p * 0.16,
        cx + w * 0.66, currTop + fullH * p * 0.28,
        cx + w * 0.36, currTop
      );
      ctx.closePath();
    }

    const vGrad = ctx.createLinearGradient(cx - w * 0.6, currTop, cx + w * 0.6, currTop);
    vGrad.addColorStop(0, cols[0]);
    vGrad.addColorStop(0.28, cols[1]);
    vGrad.addColorStop(0.52, cols[2]);
    vGrad.addColorStop(0.76, cols[3]);
    vGrad.addColorStop(1, cols[4]);
    ctx.fillStyle = vGrad;
    ctx.fill();

    // Rotating 3D vertical ribs / facets in sync with `yaw`
    ctx.clip();
    const ribCount = style === 'prism_vase' ? 8 : 12;
    for (let i = 0; i < ribCount; i++) {
      const a = yaw + (i * Math.PI * 2) / ribCount;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      if (cosA <= -0.15) continue;

      const xTop = cx + sinA * (w * 0.38);
      const xMid = cx + sinA * (w * 0.54);
      const xBot = cx + sinA * (w * 0.26);
      const ribAlpha = (0.14 + 0.36 * clamp01(cosA)).toFixed(2);

      ctx.strokeStyle = i % 2 === 0
        ? `rgba(255, 246, 220, ${ribAlpha})`
        : `rgba(12, 20, 42, ${ribAlpha})`;
      ctx.lineWidth = style === 'prism_vase' ? 1.4 : 1.15;
      ctx.beginPath();
      ctx.moveTo(xTop, currTop);
      ctx.quadraticCurveTo(xMid, (currTop + bottomY) * 0.5, xBot, bottomY);
      ctx.stroke();
    }

    // Glowing silk ribbon band on paper-wrapped bouquets
    if (style === 'paper_wrap') {
      const waistY = currTop + fullH * p * 0.58;
      ctx.fillStyle = 'rgba(255, 190, 212, 0.95)';
      ctx.fillRect(cx - w * 0.22, waistY - 1.2, w * 0.44, 2.4);
    } else {
      ctx.fillStyle = 'rgba(255, 242, 206, 0.85)';
      ctx.fillRect(cx - w * 0.44, style === 'shallow_bowl' ? bottomY - fullH * 0.72 * p : currTop, w * 0.88, 1.3);
    }

    ctx.restore();
  }

  /* ========================================================================
     4. Depth-Sorted 3D Scene Assembly
     ======================================================================== */

  function paintBouquetSceneToBuffer(bouquet, progress, time, cols, rows, isMobile, transform) {
    const { ctx } = ensureOffscreen(cols, rows);
    ctx.save();
    ctx.clearRect(0, 0, cols, rows);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, cols, rows);

    // Exact 1:1 screen-aspect-corrected transform (circles painted in logical units render as TRUE circles on screen!)
    ctx.translate(transform.originBufX, transform.originBufY);
    ctx.scale(transform.scaleX, transform.scaleY);

    // Logical origin (0, 0) is the heart of the bouquet; top crown reaches ~-27, vase bottom reaches ~+27
    const cx = 0;
    const cy = -2;
    const tieY = 11;
    const bottomY = 26;
    const yaw = time * bouquet.rotationSpeed;
    const leafCol = bouquet.preset.leafTone;

    // On mobile, pick 6 well-spaced, bold blooms so EVERY flower is wide, round, and unmistakably distinct!
    const spreadX = isMobile ? 1.08 : 1.05;
    const spreadY = isMobile ? 0.96 : 0.98;
    const radiusMult = isMobile ? 0.96 : 1.0;
    const activeBlooms = isMobile ? bouquet.blooms.slice(0, 6) : bouquet.blooms;
    const activeLeaves = isMobile ? bouquet.leaves.slice(0, 7) : bouquet.leaves;

    // Falling stardust particles
    const rainAlphaScale = progress < 0.95 ? 1 : 0.34;
    for (let i = 0; i < 16; i++) {
      const phase = (time * 0.82 + i * 0.17) % 1;
      const sx = cx + Math.sin(i * 2.9 + time * 0.7) * 22;
      const sy = -28 + phase * 42;
      const a = (1 - Math.abs(phase - 0.5) * 1.8) * 0.85 * rainAlphaScale;
      if (a > 0.08) {
        ctx.fillStyle = i % 3 === 0
          ? `rgba(255, 224, 128, ${a.toFixed(2)})`
          : `rgba(92, 222, 255, ${a.toFixed(2)})`;
        ctx.fillRect(sx, sy, 1.1, 1.4);
      }
    }

    const drawItems = [];

    activeLeaves.forEach((leaf) => {
      const lp = clamp01((progress - leaf.startT) / (leaf.endT - leaf.startT));
      if (lp <= 0.01) return;
      const proj = project3D(leaf.x * spreadX, leaf.y * spreadY, leaf.z * spreadX, yaw, cx, cy);
      drawItems.push({ kind: 'leaf', depth: proj.depth, proj, leaf, lp });
    });

    activeBlooms.forEach((bloom) => {
      const sp = clamp01((progress - bloom.stemStart) / (bloom.stemEnd - bloom.stemStart));
      if (sp <= 0.01) return;
      const proj = project3D(bloom.x * spreadX, bloom.y * spreadY, bloom.z * spreadX, yaw, cx, cy);
      const mobileBloom = radiusMult === 1 ? bloom : { ...bloom, radius: bloom.radius * radiusMult };
      drawItems.push({ kind: 'stem', depth: proj.depth - 1.5, proj, bloom: mobileBloom, sp });
      drawItems.push({ kind: 'bloom', depth: proj.depth, proj, bloom: mobileBloom });
    });

    const vaseProg = clamp01(progress / 0.16);
    drawItems.push({ kind: 'vessel', depth: 2.5, vaseProg });

    drawItems.sort((a, b) => a.depth - b.depth);

    const bloomCenters = [];

    for (let i = 0; i < drawItems.length; i++) {
      const item = drawItems[i];

      if (item.kind === 'vessel') {
        paintRotatingVessel(ctx, bouquet.preset, cx, tieY, bottomY, yaw, item.vaseProg);
      } else if (item.kind === 'stem') {
        const p = easeOutCubic(item.sp);
        const depthNorm = clamp01((item.depth + 22) / 44);
        const light = 0.62 + depthNorm * 0.42;
        const baseX = cx + (item.proj.sx - cx) * 0.18;
        const baseY = tieY + 3;
        const ctrlX = (baseX + item.proj.sx) * 0.5 + (item.proj.sx - cx) * 0.14;
        const ctrlY = (baseY + item.proj.sy) * 0.54;

        ctx.strokeStyle = shadeColor(leafCol, light, 1);
        ctx.lineWidth = 1.6 * item.proj.scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const steps = 12;
        const maxS = Math.max(1, Math.floor(steps * p));
        for (let s = 0; s <= maxS; s++) {
          const t = s / steps;
          const inv = 1 - t;
          const px = inv * inv * baseX + 2 * inv * t * ctrlX + t * t * item.proj.sx;
          const py = inv * inv * baseY + 2 * inv * t * ctrlY + t * t * item.proj.sy;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else if (item.kind === 'leaf') {
        const lp = easeOutCubic(item.lp);
        const depthNorm = clamp01((item.depth + 22) / 44);
        const light = 0.62 + depthNorm * 0.42;
        const lSize = item.leaf.size * item.proj.scale * lp;
        const ang = Math.atan2(item.proj.sy - tieY, item.proj.sx - cx);

        ctx.save();
        ctx.translate(item.proj.sx, item.proj.sy);
        ctx.rotate(ang);
        const brightLeaf = [
          Math.min(255, leafCol[0] + 34),
          Math.min(255, leafCol[1] + 42),
          Math.min(255, leafCol[2] + 34)
        ];
        const lGrad = ctx.createLinearGradient(-lSize * 0.3, 0, lSize * 0.7, 0);
        lGrad.addColorStop(0, shadeColor(leafCol, light * 0.9, 0.95));
        lGrad.addColorStop(1, shadeColor(brightLeaf, light, 1));
        ctx.fillStyle = lGrad;
        ctx.beginPath();
        ctx.moveTo(-lSize * 0.35, 0);
        ctx.quadraticCurveTo(lSize * 0.15, -lSize * 0.44, lSize * 0.75, 0);
        ctx.quadraticCurveTo(lSize * 0.15, lSize * 0.44, -lSize * 0.35, 0);
        ctx.fill();
        ctx.restore();
      } else if (item.kind === 'bloom') {
        const info = paint3DBloom(ctx, item, progress, yaw);
        if (info) bloomCenters.push(info);
      }
    }

    ctx.restore();
    return bloomCenters;
  }

  /* ========================================================================
     5. Fullscreen Starfield + Live 24-Bit Colored ASCII + Sobel Renderer
     ======================================================================== */

  function drawStarfield(ctx, w, h, time) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    const starCount = Math.max(85, Math.min(180, Math.floor((w * h) / 8600)));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let s = 0; s < starCount; s++) {
      // 3 parallax depth layers drifting smoothly upward
      const layer = s % 3; // 0 = far/slow, 1 = mid, 2 = near/brighter
      const speed = layer === 0 ? 11 : layer === 1 ? 22 : 36;
      const sx = ((s * 0.61803398875) % 1) * w;
      const baseY = (((s * 0.38196601125 + (s % 13) * 0.071) % 1)) * h;
      const sy = (((baseY - time * speed) % h) + h) % h;

      const twinkle = 0.2 + 0.68 * (0.5 + 0.5 * Math.sin(time * (1.4 + layer * 0.45) + s * 2.13));
      const depthAlpha = layer === 0 ? 0.55 : layer === 1 ? 0.8 : 1.0;
      const alpha = twinkle * depthAlpha;

      if (s % 7 === 0) {
        ctx.fillStyle = `rgba(198, 142, 255, ${alpha.toFixed(2)})`;
      } else if (s % 11 === 0) {
        ctx.fillStyle = `rgba(116, 224, 255, ${(alpha * 0.9).toFixed(2)})`;
      } else if (s % 13 === 0) {
        ctx.fillStyle = `rgba(255, 196, 232, ${(alpha * 0.85).toFixed(2)})`;
      } else {
        ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.82).toFixed(2)})`;
      }

      const fontSize = layer === 2 ? 12 : layer === 1 ? 11 : 9;
      ctx.font = `600 ${fontSize}px "IBM Plex Mono", monospace`;
      const glyph = layer === 2 && s % 6 === 0 ? '*' : layer >= 1 && s % 5 === 0 ? '+' : '.';
      ctx.fillText(glyph, sx, sy);
    }
  }

  function renderSpaceScene(canvas, bouquet, progress, time, viewW, viewH) {
    const ctx = canvas.getContext('2d');
    const w = viewW || canvas.width;
    const h = viewH || canvas.height;
    const isMobile = w < 600;

    drawStarfield(ctx, w, h, time);

    if (!bouquet) return;

    // High-resolution Retina ASCII grid fitted to screen with TRUE 1:1 circle aspect ratio (no skinny squishing!)
    const padTop = Math.max(12, h * (isMobile ? 0.04 : 0.02));
    const padBottom = isMobile ? Math.max(140, h * 0.19) : Math.max(94, h * 0.13);
    const availW = w - (isMobile ? 10 : 24);
    const availH = h - padTop - padBottom;

    // Choose stage rectangle matching bouquet proportion (~0.88 width:height on mobile, ~1.05 on desktop)
    const targetAspect = isMobile ? 0.82 : 1.02;
    let stageW = availW;
    let stageH = stageW / targetAspect;
    if (stageH > availH) {
      stageH = availH;
      stageW = stageH * targetAspect;
    }

    const gridCols = isMobile ? 84 : 118;
    const gridRows = isMobile ? 64 : 74;
    const originX = (w - stageW) * 0.5;
    const originY = padTop + (availH - stageH) * 0.48;
    const cellW = stageW / gridCols;
    const cellH = stageH / gridRows;

    // Logical bouquet spans ~56 wide x ~60 tall (-30..+30); fit cleanly with 90% fill and ZERO top clipping!
    const pxPerUnit = Math.min((stageW * 0.90) / 56, (stageH * 0.90) / 62);
    const transform = {
      originBufX: gridCols * 0.5,
      originBufY: gridRows * 0.54,
      scaleX: pxPerUnit / cellW,
      scaleY: pxPerUnit / cellH
    };

    const bloomCenters = paintBouquetSceneToBuffer(bouquet, progress, time, gridCols, gridRows, isMobile, transform);
    const { ctx: octx } = ensureOffscreen(gridCols, gridRows);
    const img = octx.getImageData(0, 0, gridCols, gridRows).data;
    const lumGrid = new Float32Array(gridCols * gridRows);

    for (let i = 0; i < gridCols * gridRows; i++) {
      const p = i * 4;
      lumGrid[i] = (0.299 * img[p] + 0.587 * img[p + 1] + 0.114 * img[p + 2]) / 255;
    }

    const fontSize = Math.max(5.5, Math.min(cellW * 1.48, cellH * 1.04));

    ctx.font = `700 ${fontSize.toFixed(1)}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const nameChars = bouquet.cleanChars;

    for (let y = 0; y < gridRows; y++) {
      for (let x = 0; x < gridCols; x++) {
        const idx = y * gridCols + x;
        const lum = lumGrid[idx];
        if (lum < 0.06) continue;

        const p = idx * 4;
        const r = Math.min(255, Math.round(img[p] * 1.2));
        const g = Math.min(255, Math.round(img[p + 1] * 1.2));
        const b = Math.min(255, Math.round(img[p + 2] * 1.2));

        let ch = ' ';
        let isEdge = false;

        if (x > 0 && x < gridCols - 1 && y > 0 && y < gridRows - 1) {
          const tl = lumGrid[(y - 1) * gridCols + (x - 1)];
          const tc = lumGrid[(y - 1) * gridCols + x];
          const tr = lumGrid[(y - 1) * gridCols + (x + 1)];
          const ml = lumGrid[y * gridCols + (x - 1)];
          const mr = lumGrid[y * gridCols + (x + 1)];
          const bl = lumGrid[(y + 1) * gridCols + (x - 1)];
          const bc = lumGrid[(y + 1) * gridCols + x];
          const br = lumGrid[(y + 1) * gridCols + (x + 1)];

          const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const mag = Math.hypot(gx, gy);

          if (mag > 0.94) {
            isEdge = true;
            const angle = Math.atan2(gy, gx);
            const deg = ((angle * 180) / Math.PI + 180) % 180;
            if (deg < 22.5 || deg >= 157.5) ch = '|';
            else if (deg < 67.5) ch = '/';
            else if (deg < 112.5) ch = '-';
            else ch = '\\';
          }
        }

        // Convert buffer pixel back to isotropic logical bouquet coordinates
        const bx = (x - transform.originBufX) / transform.scaleX;
        const by = (y - transform.originBufY) / transform.scaleY;
        let inPetalRing = false;
        for (let k = 0; k < bloomCenters.length; k++) {
          const bc = bloomCenters[k];
          const dist = Math.hypot(bx - bc.x, by - bc.y);
          // Weave the name in the outer petal ring while keeping the glowing round center pure & luminous!
          if (dist <= bc.r * 1.02 && dist >= bc.r * 0.34) {
            inPetalRing = true;
            break;
          }
        }

        const px = originX + x * cellW;
        const py = originY + y * cellH;
        let isNameLetter = false;

        if (!isEdge) {
          if (inPetalRing && lum > 0.22) {
            const word = `${nameChars}·`;
            const rowShift = (y % 4) * 3;
            const charIdx = (x + rowShift) % word.length;
            ch = word[charIdx];
            isNameLetter = ch !== '·';
          } else {
            const rampIdx = Math.min(
              DENSITY_RAMP.length - 1,
              Math.floor(lum * (DENSITY_RAMP.length - 1))
            );
            ch = DENSITY_RAMP[rampIdx];
          }
        }

        if (lum > 0.12) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(lum * 0.24).toFixed(3)})`;
          ctx.fillRect(px, py, cellW + 0.5, cellH + 0.5);
        }

        if (isNameLetter) {
          const lr = Math.min(255, Math.round(r * 0.72 + 255 * 0.28));
          const lg = Math.min(255, Math.round(g * 0.72 + 255 * 0.28));
          const lb = Math.min(255, Math.round(b * 0.72 + 255 * 0.28));
          ctx.fillStyle = `rgb(${lr}, ${lg}, ${lb})`;
        } else {
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        }
        ctx.fillText(ch, px + cellW * 0.5, py + cellH * 0.54);
      }
    }

    // Glowing retro IBM nameplate + subtle bouquet variety subtitle
    if (progress > 0.22) {
      const alpha = clamp01((progress - 0.22) / 0.3);
      const label = `[  ${bouquet.name}  ]`;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${isMobile ? 15 : 17}px "IBM Plex Mono", monospace`;
      const boxW = Math.max(isMobile ? 150 : 170, Math.min(w - 32, ctx.measureText(label).width + 40));
      const boxH = isMobile ? 34 : 36;
      const boxX = (w - boxW) * 0.5;
      const maxBoxY = isMobile ? h - 108 : h - 70;
      const boxY = Math.min(maxBoxY, originY + stageH + (isMobile ? 10 : 6));

      ctx.fillStyle = 'rgba(12, 5, 22, 0.94)';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = '#c48bff';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(boxX, boxY, boxW, boxH);
      ctx.strokeRect(boxX + 3, boxY + 3, boxW - 6, boxH - 6);

      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(185, 122, 255, 0.75)';
      ctx.shadowBlur = 8;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, w * 0.5, boxY + boxH * 0.5 + 0.5, boxW - 20);
      ctx.shadowBlur = 0;

      // Subtle bouquet variety subtitle underneath nameplate
      ctx.font = `600 ${isMobile ? 10.5 : 11}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = 'rgba(205, 168, 255, 0.82)';
      ctx.fillText(`— ${bouquet.title} —`, w * 0.5, boxY + boxH + 15, w - 24);
      ctx.restore();
    }
  }

  global.IBMFlora = {
    BOUQUET_PRESETS,
    normalizeName,
    createRandomBouquet,
    renderSpaceScene
  };
})(window);
