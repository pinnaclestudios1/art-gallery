import * as THREE from 'three';

/* Procedural canvas textures: every image in the gallery is drawn in code. */

export const SERIF = 'Fraunces, Georgia, serif';
export const SANS = '"Manrope Variable", Manrope, system-ui, sans-serif';
export const MONO = '"JetBrains Mono", ui-monospace, monospace';

export function rng(seed = 1) {
  let s = typeof seed === 'string' ? [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) : seed >>> 0;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTex(w, h, draw, { repeat, srgb = true, aniso = 8 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  // GPU-backed canvas: the drawing (blurred marble veins etc.) is far faster
  // there than in CPU mode, which outweighs the one pixel read-back for grain.
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  c.__tex = t; // lets an async grain pass flag the texture for re-upload
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

/* Film grain. The per-pixel loop runs in a worker (identical maths and seed), so
   building textures never stalls the page. Falls back to running in-page. */

let _worker;
let _jobId = 0;
const _pending = new Map();
/** Outstanding grain passes; await `grainDone()` before showing new textures. */
const _jobs = new Set();
// (with a safety timeout so a broken worker can never block the gallery)
export const grainDone = () => Promise.race([Promise.all([..._jobs]), new Promise((r) => setTimeout(r, 4000))]);

function grainWorker() {
  if (_worker !== undefined) return _worker;
  try {
    _worker = new Worker(new URL('./grain.worker.js', import.meta.url), { type: 'module' });
    _worker.onmessage = (e) => {
      const done = _pending.get(e.data.id);
      _pending.delete(e.data.id);
      done?.(e.data.buf);
    };
    _worker.onerror = () => {
      _worker = null;
      for (const done of _pending.values()) done(null);
      _pending.clear();
    };
  } catch (err) {
    _worker = null;
  }
  return _worker;
}

function grainSync(d, amount, seed) {
  const r = rng(seed);
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
}

export function grain(ctx, w, h, amount = 18, seed = 3) {
  const img = ctx.getImageData(0, 0, w, h);
  const worker = grainWorker();
  if (!worker) {
    grainSync(img.data, amount, seed);
    ctx.putImageData(img, 0, 0);
    return;
  }
  const id = ++_jobId;
  const job = new Promise((resolve) => {
    _pending.set(id, (buf) => {
      if (!buf) return resolve();
      ctx.putImageData(new ImageData(new Uint8ClampedArray(buf), w, h), 0, 0);
      if (ctx.canvas.__tex) ctx.canvas.__tex.needsUpdate = true;
      resolve();
    });
  });
  _jobs.add(job);
  job.then(() => _jobs.delete(job));
  worker.postMessage({ id, buf: img.data.buffer, amount, seed: seed >>> 0 }, [img.data.buffer]);
}

function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/* ───────────── Surfaces ───────────── */

export const marbleTex = () =>
  canvasTex(
    1024,
    1024,
    (ctx, w, h) => {
      const r = rng(11);
      ctx.fillStyle = '#141317';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(${40 + r() * 20},${36 + r() * 20},${44 + r() * 20},0.25)`;
        ctx.beginPath();
        ctx.arc(r() * w, r() * h, 60 + r() * 220, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.filter = 'blur(1.2px)';
      for (let i = 0; i < 26; i++) {
        ctx.strokeStyle = `rgba(210,200,190,${0.05 + r() * 0.14})`;
        ctx.lineWidth = 0.6 + r() * 2.2;
        ctx.beginPath();
        let x = r() * w;
        let y = -20;
        ctx.moveTo(x, y);
        while (y < h + 20) {
          x += (r() - 0.5) * 90;
          y += 30 + r() * 60;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.filter = 'none';
      // tile seams
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, w, h);
      grain(ctx, w, h, 10);
    },
    { repeat: [6, 6] },
  );

export const concreteTex = () =>
  canvasTex(
    1024,
    1024,
    (ctx, w, h) => {
      const r = rng(5);
      ctx.fillStyle = '#d8d3cb';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 180; i++) {
        const g = 190 + r() * 40;
        ctx.fillStyle = `rgba(${g},${g - 4},${g - 10},0.12)`;
        ctx.beginPath();
        ctx.arc(r() * w, r() * h, 20 + r() * 160, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(120,112,100,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.lineTo(w, 1);
      ctx.moveTo(1, 0);
      ctx.lineTo(1, h);
      ctx.stroke();
      grain(ctx, w, h, 14);
    },
    { repeat: [5, 30] },
  );

export const herringboneTex = () =>
  canvasTex(
    1024,
    1024,
    (ctx, w, h) => {
      const r = rng(21);
      ctx.fillStyle = '#2a1c12';
      ctx.fillRect(0, 0, w, h);
      const L = 128;
      const W = 32;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(Math.PI / 4);
      for (let i = -14; i < 14; i++) {
        for (let j = -14; j < 14; j++) {
          const x = i * L;
          const y = j * W * 2;
          for (let k = 0; k < 2; k++) {
            const tone = 70 + r() * 45;
            ctx.fillStyle = `rgb(${tone + 52},${tone * 0.78 + 14},${tone * 0.5})`;
            if (k === 0) ctx.fillRect(x + (j % 2) * W, y, L - 2, W - 2);
            else ctx.fillRect(x + L - W + (j % 2) * W, y + W, W - 2, L - 2);
          }
        }
      }
      ctx.restore();
      grain(ctx, w, h, 16);
    },
    { repeat: [4, 20] },
  );

export const deckTex = () =>
  canvasTex(
    1024,
    1024,
    (ctx, w, h) => {
      const r = rng(31);
      const rows = 16;
      const ph = h / rows;
      for (let i = 0; i < rows; i++) {
        let x = -r() * 400;
        while (x < w) {
          const len = 300 + r() * 400;
          const tone = 52 + r() * 22;
          ctx.fillStyle = `rgb(${tone + 22},${tone + 6},${tone - 6})`;
          ctx.fillRect(x, i * ph, len - 3, ph - 4);
          ctx.strokeStyle = 'rgba(0,0,0,0.12)';
          for (let k = 0; k < 5; k++) {
            ctx.beginPath();
            const yy = i * ph + r() * ph;
            ctx.moveTo(x, yy);
            ctx.lineTo(x + len, yy + (r() - 0.5) * 4);
            ctx.stroke();
          }
          x += len;
        }
      }
      grain(ctx, w, h, 14);
    },
    { repeat: [4, 4] },
  );

export const stoneRingsTex = () =>
  canvasTex(2048, 2048, (ctx, w, h) => {
    const r = rng(41);
    const cx = w / 2;
    const cy = h / 2;
    ctx.fillStyle = '#b9a68f';
    ctx.fillRect(0, 0, w, h);
    const rings = 9;
    for (let i = rings; i > 0; i--) {
      const rad = (i / rings) * (w / 2);
      const seg = 6 + i * 6;
      for (let s = 0; s < seg; s++) {
        const a0 = (s / seg) * Math.PI * 2;
        const a1 = ((s + 1) / seg) * Math.PI * 2;
        const tone = 160 + r() * 40 - (i % 2) * 18;
        ctx.fillStyle = `rgb(${tone + 14},${tone},${tone - 18})`;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rad, a0, a1);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(70,52,36,0.5)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    // Inlaid compass star
    ctx.translate(cx, cy);
    for (let k = 0; k < 8; k++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = k % 2 ? '#7a4b2e' : '#e9dcc6';
      ctx.beginPath();
      ctx.moveTo(0, -w * 0.09);
      ctx.lineTo(w * 0.018, 0);
      ctx.lineTo(-w * 0.018, 0);
      ctx.fill();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    grain(ctx, w, h, 12);
  });

export const plasterTex = (base = '#ece7df', seed = 9) =>
  canvasTex(
    512,
    512,
    (ctx, w, h) => {
      const r = rng(seed);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = `rgba(0,0,0,${r() * 0.014})`;
        ctx.beginPath();
        ctx.arc(r() * w, r() * h, 10 + r() * 80, 0, Math.PI * 2);
        ctx.fill();
      }
      grain(ctx, w, h, 8);
    },
    { repeat: [6, 2] },
  );

export const glowTex = (inner = 'rgba(255,240,220,1)', outer = 'rgba(255,240,220,0)') =>
  canvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

export const shadowTex = () =>
  canvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(0,0,0,0.75)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

/* ───────────── Typography on walls ───────────── */

/**
 * lines: [{ text, font, color, size, y, align?, spacing? }]  (size/y in px)
 */
export const textTex = ({ w = 1024, h = 512, bg = null, lines = [], pad = 40 }) =>
  canvasTex(w, h, (ctx) => {
    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.textBaseline = 'alphabetic';
    for (const l of lines) {
      ctx.fillStyle = l.color || '#fff';
      ctx.font = `${l.weight || 400} ${l.size}px ${l.font || SERIF}`;
      ctx.textAlign = l.align || 'left';
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${l.spacing || 0}px`;
      const x = l.align === 'center' ? w / 2 : l.align === 'right' ? w - pad : pad;
      ctx.fillText(l.text, x, l.y);
    }
  });

/* ───────────── Case-study artworks ───────────── */

/**
 * A painting for the Painting Hall: a full-canvas abstract composition in the
 * work's palette, finished with a fine canvas weave, soft vignette and grain.
 */
export function paintingTex(c, index) {
  return canvasTex(1280, 930, (ctx, w, h) => {
    const [a, b, cream, accent] = c.palette;
    const r = rng(c.slug);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    switch (c.style) {
      case 'orbits': {
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let i = 1; i < 12; i++) {
          ctx.strokeStyle = `rgba(242,230,201,${0.06 + i * 0.025})`;
          ctx.lineWidth = 2 + (i % 3);
          ctx.beginPath();
          ctx.ellipse(cx, cy, i * 58, i * 40, -0.3, 0, Math.PI * 2);
          ctx.stroke();
          const ang = r() * Math.PI * 2;
          ctx.fillStyle = i % 3 === 0 ? accent : cream;
          ctx.globalAlpha = 0.9;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * i * 58, cy + Math.sin(ang) * i * 40, 6 + r() * 16, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        const sun = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, 70);
        sun.addColorStop(0, '#fff2d8');
        sun.addColorStop(0.35, accent);
        sun.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sun;
        ctx.beginPath();
        ctx.arc(cx, cy, 70, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'grid': {
        const s = 82;
        const gap = 16;
        const cols = Math.floor((w - 80) / (s + gap));
        const rows = Math.floor((h - 80) / (s + gap));
        const ox = (w - cols * (s + gap) + gap) / 2;
        const oy = (h - rows * (s + gap) + gap) / 2;
        for (let i = 0; i < cols; i++)
          for (let j = 0; j < rows; j++) {
            const k = r();
            const x = ox + i * (s + gap);
            const y = oy + j * (s + gap);
            rrect(ctx, x, y, s, s, 14);
            if (k < 0.14) {
              ctx.fillStyle = accent;
              ctx.fill();
            } else if (k < 0.52) {
              ctx.fillStyle = `rgba(246,240,220,${0.6 + r() * 0.3})`;
              ctx.fill();
            } else {
              ctx.strokeStyle = 'rgba(246,240,220,0.32)';
              ctx.lineWidth = 2;
              ctx.stroke();
            }
          }
        break;
      }
      case 'waves': {
        for (let i = 0; i < 30; i++) {
          ctx.strokeStyle = i === 15 ? accent : `rgba(229,229,229,${0.1 + (i % 5) * 0.05})`;
          ctx.lineWidth = i === 15 ? 7 : 2;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 8) {
            const y = 90 + i * 26 + Math.sin(x * 0.007 + i * 0.4) * 44 + Math.sin(x * 0.019 + i) * 12;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        break;
      }
      case 'blocks': {
        // Hard-edge blocks with black dividing lines (after Mondrian)
        const cols = [cream, cream, accent, b, a, '#ffffff'];
        let y = 0;
        while (y < h) {
          const bh = 90 + r() * 220;
          let x = 0;
          while (x < w) {
            const bw = 110 + r() * 300;
            ctx.fillStyle = cols[Math.floor(r() * cols.length)];
            ctx.fillRect(x, y, bw, bh);
            ctx.strokeStyle = '#141414';
            ctx.lineWidth = 12;
            ctx.strokeRect(x, y, bw, bh);
            x += bw;
          }
          y += bh;
        }
        break;
      }
      case 'bars': {
        const n = 46;
        const bw = (w - 80) / n;
        for (let i = 0; i < n; i++) {
          const bh = (0.18 + Math.abs(Math.sin(i * 0.5)) * 0.55 + r() * 0.22) * h * 0.78;
          ctx.fillStyle = i % 7 === 3 ? accent : i % 2 ? cream : '#3fc1c9';
          ctx.globalAlpha = i % 2 ? 0.92 : 0.62;
          rrect(ctx, 40 + i * bw, h / 2 - bh / 2, bw - 7, bh, 6);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'rings': {
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = i % 2 ? accent : cream;
          ctx.globalAlpha = 0.72;
          ctx.lineWidth = 34 + i * 6;
          ctx.beginPath();
          ctx.arc(w * 0.22 + i * 150, h * 0.5 + Math.sin(i * 1.3) * 90, 150 + i * 14, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        break;
      }
    }
    ctx.restore();

    // Canvas weave: fine cross-hatching that catches the light like linen.
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < w; x += 4) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y < h; y += 4) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    ctx.restore();

    // Gentle vignette, like varnish darkening toward the edges.
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.7);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    grain(ctx, w, h, 16, index + 1);
  });
}

/* ───────────── Exhibition pieces ───────────── */

export function browserMockTex(variant, palette) {
  return canvasTex(768, 520, (ctx, w, h) => {
    const [bg, fg, accent] = palette;
    ctx.fillStyle = bg;
    rrect(ctx, 0, 0, w, h, 28);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 0, w, 52);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(30 + i * 24, 26, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    rrect(ctx, 120, 14, w - 240, 24, 12);
    ctx.fill();
    ctx.fillStyle = fg;
    if (variant === 0) {
      ctx.font = `700 64px ${SERIF}`;
      ctx.fillText('Look', 48, 160);
      ctx.fillStyle = accent;
      ctx.fillText('closer.', 48, 230);
      ctx.fillStyle = fg;
      rrect(ctx, 48, 270, 180, 52, 26);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(w - 170, 300, 120, 0, Math.PI * 2);
      ctx.fill();
    } else if (variant === 1) {
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 1 ? accent : 'rgba(255,255,255,0.12)';
        rrect(ctx, 40 + i * 236, 90, 212, 280, 20);
        ctx.fill();
        ctx.fillStyle = fg;
        ctx.globalAlpha = 0.8;
        rrect(ctx, 64 + i * 236, 300, 120, 14, 7);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = fg;
      ctx.font = `600 26px ${SANS}`;
      ctx.fillText('Scroll, pause, see', 40, 430);
    } else {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = 40; x < w - 40; x += 10) {
        const y = 340 - (x / w) * 180 - Math.sin(x * 0.03) * 24;
        x === 40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = `700 48px ${SANS}`;
      ctx.fillText('Now', 40, 130);
      ctx.font = `500 20px ${MONO}`;
      ctx.globalAlpha = 0.6;
      ctx.fillText('ON VIEW', 40, 162);
      ctx.globalAlpha = 1;
    }
  });
}

export function sealTex() {
  return canvasTex(1024, 1024, (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const g = ctx.createRadialGradient(cx * 0.8, cy * 0.7, 50, cx, cy, w / 2);
    g.addColorStop(0, '#f6d58e');
    g.addColorStop(1, '#a8752e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(70,40,10,0.6)';
    ctx.lineWidth = 6;
    [480, 360, 340].forEach((rad) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(70,40,10,0.8)';
    ctx.font = `600 52px ${MONO}`;
    const text = '  CIVITAS IGNOTA · MONETA · ANNO MMXXV · ';
    const step = (Math.PI * 2) / text.length;
    for (let i = 0; i < text.length; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(i * step);
      ctx.fillText(text[i], -14, -400);
      ctx.restore();
    }
    // An imaginary city's emblem: a radiant sun over a city skyline.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(90,52,14,0.85)';
    ctx.fillStyle = 'rgba(90,52,14,0.9)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2;
      const r0 = 120;
      const r1 = k % 2 ? 200 : 240;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0 - 40);
      ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1 - 40);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, -40, 92, 0, Math.PI * 2);
    ctx.stroke();
    const towers = [[-170, 70], [-120, 120], [-60, 90], [0, 160], [60, 100], [120, 130], [170, 60]];
    for (const [x, hgt] of towers) ctx.fillRect(x - 24, 230 - hgt, 48, hgt);
    ctx.fillRect(-210, 226, 420, 14);
    ctx.fillStyle = '#c8402a';
    ctx.beginPath();
    ctx.arc(0, -40, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

export function plaqueTex({ no, title, sub }) {
  return textTex({
    w: 1024,
    h: 1024,
    lines: [
      { text: no, font: SERIF, weight: 800, size: 420, y: 470, color: 'rgba(20,18,22,0.92)' },
      { text: title, font: SERIF, weight: 600, size: 84, y: 640, color: 'rgba(20,18,22,0.9)' },
      { text: sub.toUpperCase(), font: MONO, weight: 500, size: 30, y: 710, color: 'rgba(20,18,22,0.55)', spacing: 4 },
    ],
    pad: 70,
  });
}

/* ───────────── Studio pieces ───────────── */

/**
 * Movement emblems for the Learning Rotunda: each canvas is a small visual
 * summary of one art movement's look (dabs, swirls, facets, dream, gesture, grid).
 */
export function movementTex(name, i) {
  return canvasTex(640, 800, (ctx, w, h) => {
    const r = rng(name);
    const ground = ['#e9e2d0', '#1f2a4a', '#cfc6b4', '#2b3a55', '#efe8dc', '#f4f1ea'][i % 6];
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, w, h);
    const H = h - 120;
    if (i === 0) {
      // Impressionism: short dabs of broken colour, water and light
      const cols = ['#8fb8de', '#f2c57c', '#a3c9a8', '#e8a0a0', '#ffffff', '#6d8fbf'];
      for (let k = 0; k < 2600; k++) {
        const x = r() * w;
        const y = r() * H;
        ctx.fillStyle = cols[Math.floor(r() * cols.length)];
        ctx.globalAlpha = 0.55;
        ctx.fillRect(x, y, 10 + r() * 10, 4 + r() * 3);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#f08a4b';
      ctx.beginPath();
      ctx.arc(w * 0.62, H * 0.32, 34, 0, Math.PI * 2);
      ctx.fill();
    } else if (i === 1) {
      // Post-Impressionism: swirling night sky
      ctx.lineCap = 'round';
      for (let k = 0; k < 70; k++) {
        const cx = r() * w;
        const cy = r() * H * 0.75;
        ctx.strokeStyle = k % 6 === 0 ? '#f2d16b' : k % 2 ? '#5b7fc7' : '#9fb7e6';
        ctx.lineWidth = 6 + r() * 6;
        ctx.beginPath();
        ctx.arc(cx, cy, 20 + r() * 60, r() * 6, r() * 6 + 2.5);
        ctx.stroke();
      }
      ctx.fillStyle = '#f2d16b';
      ctx.beginPath();
      ctx.arc(w * 0.75, H * 0.2, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1a2440';
      ctx.beginPath();
      ctx.moveTo(w * 0.15, H);
      ctx.quadraticCurveTo(w * 0.2, H * 0.4, w * 0.24, H);
      ctx.fill();
    } else if (i === 2) {
      // Cubism: overlapping faceted planes in earth tones
      const cols = ['#8a7a63', '#b5a487', '#5f5444', '#d2c4a5', '#7d6b52'];
      for (let k = 0; k < 26; k++) {
        ctx.fillStyle = cols[k % cols.length];
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        const x = r() * w;
        const y = r() * H;
        ctx.moveTo(x, y);
        ctx.lineTo(x + (r() - 0.3) * 260, y + (r() - 0.5) * 220);
        ctx.lineTo(x + (r() - 0.7) * 260, y + r() * 260);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(40,32,24,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else if (i === 3) {
      // Surrealism: a floating apple over a dusk horizon
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#2b3a55');
      sky.addColorStop(1, '#d9a27a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, H);
      ctx.fillStyle = '#3d3a33';
      ctx.fillRect(0, H * 0.78, w, H * 0.22);
      ctx.fillStyle = '#5e9a45';
      ctx.beginPath();
      ctx.arc(w / 2, H * 0.42, 110, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath();
      ctx.ellipse(w / 2, H * 0.86, 90, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4a3420';
      ctx.fillRect(w / 2 - 4, H * 0.42 - 140, 8, 40);
    } else if (i === 4) {
      // Abstract Expressionism: poured, gestural drips
      ctx.lineCap = 'round';
      for (let k = 0; k < 40; k++) {
        ctx.strokeStyle = ['#111', '#c0392b', '#f1c40f', '#ecf0f1', '#2c3e50'][k % 5];
        ctx.lineWidth = 1 + r() * 7;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        let x = r() * w;
        let y = r() * H;
        ctx.moveTo(x, y);
        for (let j = 0; j < 8; j++) {
          x += (r() - 0.5) * 220;
          y += (r() - 0.5) * 220;
          ctx.quadraticCurveTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 120, x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      // Minimalism: a pale grid of fine lines, one quiet square
      ctx.strokeStyle = 'rgba(60,60,60,0.35)';
      ctx.lineWidth = 1.5;
      for (let x = 60; x < w - 40; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 60);
        ctx.lineTo(x, H - 40);
        ctx.stroke();
      }
      for (let y = 60; y < H - 30; y += 40) {
        ctx.beginPath();
        ctx.moveTo(60, y);
        ctx.lineTo(w - 60, y);
        ctx.stroke();
      }
      ctx.fillStyle = '#2b2b2b';
      ctx.fillRect(w / 2 - 60, H / 2 - 60, 120, 120);
    }
    ctx.fillStyle = 'rgba(12,11,10,0.82)';
    ctx.fillRect(0, h - 120, w, 120);
    ctx.fillStyle = '#f2efe8';
    ctx.font = `600 44px ${SERIF}`;
    ctx.textAlign = 'left';
    let size = 44;
    while (ctx.measureText(name).width > w - 70 && size > 26) {
      size -= 2;
      ctx.font = `600 ${size}px ${SERIF}`;
    }
    ctx.fillText(name, 36, h - 48);
    grain(ctx, w, h, 12, i + 30);
  });
}

/** A single colour swatch for the colour-wheel wall. */
export function swatchTex(color, label) {
  return canvasTex(256, 320, (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fillRect(0, h - 64, w, 64);
    ctx.fillStyle = '#1c1b19';
    ctx.font = `600 26px ${SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText(label, w / 2, h - 24);
  });
}

export function windowsTex() {
  return canvasTex(
    256,
    512,
    (ctx, w, h) => {
      const r = rng(77);
      ctx.fillStyle = '#07080d';
      ctx.fillRect(0, 0, w, h);
      for (let y = 8; y < h; y += 16)
        for (let x = 8; x < w; x += 14) {
          const k = r();
          if (k < 0.32) {
            ctx.fillStyle = k < 0.06 ? '#ffd9a0' : k < 0.2 ? 'rgba(255,196,120,0.75)' : 'rgba(160,190,255,0.45)';
            ctx.fillRect(x, y, 7, 9);
          }
        }
    },
    { repeat: [1, 1] },
  );
}

export function lobbyBannerTex(title, words) {
  return canvasTex(512, 2048, (ctx, w, h) => {
    ctx.fillStyle = '#15130f';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2 + 40, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2efe8';
    ctx.font = `600 150px ${SERIF}`;
    ctx.fillText(title, 0, -40);
    ctx.font = `500 34px ${MONO}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '8px';
    ctx.fillStyle = '#c9a46a';
    ctx.fillText(words.map((x) => x.toUpperCase()).join(' · '), 0, 60);
    ctx.restore();
  });
}
