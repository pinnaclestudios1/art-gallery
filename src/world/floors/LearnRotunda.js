import * as THREE from 'three';
import { Floor } from '../Floor.js';
import { spot, strip, frame, V, std, panel, brassMat, contactShadow, pedestal, C, dust, RovingSpots } from '../kit.js';
import { stoneRingsTex, plasterTex, movementTex, swatchTex, textTex, SERIF, MONO, SANS } from '../textures.js';
import { displayFont } from '../HeroTitle.js';
import { tplLesson } from '../../ui/templates.js';

const DEG = Math.PI / 180;
const dirAt = (a) => new THREE.Vector3(Math.sin(a), 0, -Math.cos(a));
const tanAt = (a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a));

// The painter's twelve-hue (red-yellow-blue) colour wheel. Complements sit opposite.
const WHEEL = [
  ['#f6d32d', 'Yellow'],
  ['#f6a623', 'Yel-Orange'],
  ['#f08a24', 'Orange'],
  ['#e8592a', 'Red-Orange'],
  ['#d7322b', 'Red'],
  ['#b02e5f', 'Red-Violet'],
  ['#7d3c98', 'Violet'],
  ['#5146a6', 'Blue-Violet'],
  ['#2c5aa8', 'Blue'],
  ['#178a8a', 'Blue-Green'],
  ['#3a9a48', 'Green'],
  ['#a4c83a', 'Yel-Green'],
];

const DOCENT = {
  elements: null, // uses the floor's welcome line
  history: 'Each era answered the one before it.',
  movements: 'Can you name the movement before reading the label?',
  colour: 'Find the opposite pairs: yellow & violet, red & green, blue & orange.',
  looking: 'Try it now: three minutes with one work.',
  theories: 'Which theory do you hold? Most people mix all four.',
};

/** Floor 3: a domed rotunda of six short lessons. The camera turns on the spot. */
export class LearnRotunda extends Floor {
  async build() {
    const g = this.group;
    const c = this.app.content;
    const topics = c.learn.topics;
    this.mood = { background: '#17110d', fogNear: 30, fogFar: 70, exposure: 1.0, env: 0.35, bloom: 0.5, bloomThreshold: 0.88, bloomRadius: 0.55 };
    const R = 15;
    const H = 11;

    const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 96), std({ map: stoneRingsTex(), roughness: 0.4, metalness: 0.05 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    g.add(floor);
    const wallTex = plasterTex('#c9ab8b', 17);
    wallTex.repeat.set(10, 2);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 120, 1, true), std({ map: wallTex, roughness: 0.95, side: THREE.BackSide }));
    wall.position.y = H / 2;
    wall.receiveShadow = true;
    g.add(wall);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 72, 24, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: '#7d5d44', roughness: 1, side: THREE.BackSide }));
    dome.scale.y = 0.45;
    dome.position.y = H;
    g.add(dome);
    const ocul = strip(1, 1, '#fff0d6', 2.2);
    ocul.geometry = new THREE.CircleGeometry(2.2, 48);
    ocul.rotation.x = Math.PI / 2;
    ocul.position.y = H + R * 0.45 - 0.05;
    g.add(ocul);
    const brass = brassMat();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.07, 10, 120), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf9e').multiplyScalar(2.2) }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 9.2;
    this.ring = ring;
    g.add(ring);
    const cornice = new THREE.Mesh(new THREE.TorusGeometry(R - 0.15, 0.18, 8, 160), brass);
    cornice.rotation.x = Math.PI / 2;
    cornice.position.y = H;
    g.add(cornice);
    const pilMat = std({ color: '#e6d6c0', roughness: 0.6 });
    for (let k = 0; k < 12; k++) {
      const a = (k * 30 + 15) * DEG;
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.7, H, 0.35), pilMat);
      p.position.copy(dirAt(a).multiplyScalar(R - 0.2));
      p.position.y = H / 2;
      p.lookAt(0, H / 2, 0);
      g.add(p);
    }

    g.add(new THREE.HemisphereLight('#ffe6c8', '#2a1a10', 0.75));
    const center = new THREE.PointLight('#ffd9b0', 60, 30, 2);
    center.position.y = 9;
    g.add(center);

    const sectors = topics.map((t, k) => ({
      id: t.id,
      label: t.title,
      html: tplLesson(t),
      docent: k === 0 ? c.floors[3].docent : DOCENT[t.id] || undefined,
    }));
    this.anim = [];
    const spotTargets = [];

    for (const [k, t] of topics.entries()) {
      await this.pause();
      const a = k * 60 * DEG;
      const d = dirAt(a);
      const tn = tanAt(a);
      const at = (dist, side = 0, y = 0) => d.clone().multiplyScalar(dist).addScaledVector(tn, side).setY(y);
      const from = at(3, 0, H - 0.3);
      const to = at(9, 0, 1.4);
      spot(g, { from, to, angle: 0.4, coneOpacity: 0.06, poolSize: 7, real: false });
      spotTargets.push({ from, to });
      if (t.id === 'elements') this._cairn(g, at(8.5));
      if (t.id === 'history') this._eras(g, t.timeline, at);
      if (t.id === 'movements') this._movements(g, t.list, a, R);
      if (t.id === 'colour') this._wheel(g, a, R);
      if (t.id === 'looking') this._quotes(g, at(9, 0, 3.6));
      if (t.id === 'theories') this._theories(g, t.list, at);
      // Every installation opens its lesson when clicked
    }

    this.roving = new RovingSpots(g, spotTargets, { count: 2, intensity: 150, angle: 0.42, penumbra: 0.8 });

    const titleWall = panel(
      5.6,
      1.75,
      textTex({ w: 2048, h: 640, lines: [{ text: 'THE LEARNING ROTUNDA', font: MONO, size: 52, weight: 500, y: 140, color: '#7a4b2e', spacing: 14, align: 'center' }, { text: 'Learn to look.', font: SERIF, size: 150, weight: 600, y: 420, color: '#2a1b12', align: 'center' }] }),
      { transparent: true },
    );
    titleWall.position.copy(dirAt(0).multiplyScalar(R - 0.1)).setY(6.6);
    titleWall.lookAt(0, 6.6, 0);
    g.add(titleWall);

    // Camera: turn on the spot through 300°
    const keys = [];
    for (let k = 0; k <= 10; k++) {
      const a = k * 30 * DEG;
      const d = dirAt(a);
      const pos = d.clone().multiplyScalar(-2.4).setY(2.9);
      const look = d.clone().multiplyScalar(10).setY(2.9);
      const key = { pos: pos.toArray(), look: look.toArray(), shift: 0.2 };
      if (k % 2 === 0) key.stop = { ...sectors[k / 2], align: 'left' };
      keys.push(key);
    }
    this.setPath(keys);
    this.dust = dust({ count: 380, box: [24, 10, 24], center: V(0, 5, 0), opacity: 0.4 });
    g.add(this.dust);
    // Keep the camera in the middle of the room (on narrow screens it pulls back
    // to fit the view, and must not back into the installations around the wall).
    this.bounds = new THREE.Box3(V(-4.2, 1, -4.2), V(4.2, 8, 4.2)).translate(V(0, this.y, 0));
  }

  _openLesson(id) {
    return () => this.app.openDetail('lesson', id);
  }

  /** Lesson 1: balanced stones show form, texture, space and colour emphasis. */
  _cairn(g, base) {
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.4, 48), std({ color: '#3a2c22', roughness: 0.6 }));
    plinth.position.copy(base).setY(0.2);
    plinth.castShadow = plinth.receiveShadow = true;
    g.add(plinth);
    const sh = contactShadow(5, 0.5);
    sh.position.set(base.x, 0.012, base.z);
    g.add(sh);
    const stones = new THREE.Group();
    stones.position.copy(base).setY(0.4);
    const sizes = [1.15, 0.95, 0.78, 0.62, 0.48, 0.36];
    let y = 0;
    sizes.forEach((r, i) => {
      const top = i === sizes.length - 1;
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(r, 40, 24),
        top ? new THREE.MeshStandardMaterial({ color: C.ember, emissive: C.ember, emissiveIntensity: 0.9, roughness: 0.35 }) : std({ color: ['#8f8478', '#6d655c', '#a59a8c', '#7b7064', '#958a7d'][i], roughness: 0.75 }),
      );
      const sy = 0.5;
      m.scale.set(1, sy, 0.92);
      y += r * sy;
      m.position.set((Math.random() - 0.5) * 0.12, y, (Math.random() - 0.5) * 0.12);
      m.rotation.set((Math.random() - 0.5) * 0.15, Math.random() * 3, (Math.random() - 0.5) * 0.15);
      y += r * sy * 0.92;
      m.castShadow = true;
      stones.add(m);
    });
    g.add(stones);
    this.interactive(stones, { label: 'The elements of art', onClick: this._openLesson('elements') });
    this.anim.push((dt, t) => (stones.rotation.z = Math.sin(t * 0.7) * 0.02));
  }

  /** Lesson 2: four eras as rising monoliths. */
  _eras(g, timeline, at) {
    const heights = [1.4, 2.2, 3.0, 3.8];
    const mat = std({ color: '#2b241f', roughness: 0.5, metalness: 0.2 });
    const group = new THREE.Group();
    timeline.forEach(([name, date], i) => {
      const h = heights[i];
      const face = new THREE.MeshStandardMaterial({
        map: textTex({ w: 512, h: Math.round(512 * (h / 1.1)), bg: '#2b241f', lines: [{ text: date, font: MONO, weight: 500, size: 46, y: 120, color: '#e0c48f' }, { text: name, font: SERIF, weight: 600, size: name.length > 11 ? 66 : 80, y: 230, color: '#f2efe8' }], pad: 40 }),
        roughness: 0.6,
      });
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.25, h, 0.6), [mat, mat, mat, mat, face, mat]);
      const p = at(9, (i - 1.5) * 1.65, h / 2);
      m.position.copy(p);
      m.lookAt(0, h / 2, 0);
      m.castShadow = m.receiveShadow = true;
      group.add(m);
      const sh = contactShadow(2.4, 0.5);
      sh.position.set(p.x, 0.012, p.z);
      g.add(sh);
    });
    g.add(group);
    this.interactive(group, { label: 'A short history of art', onClick: this._openLesson('history') });
  }

  /** Lesson 3: six movement emblems, hung salon-style. */
  _movements(g, list, a, R) {
    const brass = brassMat();
    const group = new THREE.Group();
    list.forEach(([name], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const ang = a + (col - 1) * 10.5 * DEG;
      const f = frame({ w: 2.0, h: 2.5, map: movementTex(name, i), border: 0.16, thick: 0.12, depth: 0.1, frameMat: brass });
      f.position.copy(dirAt(ang).multiplyScalar(R - 0.25)).setY(row === 0 ? 5.25 : 1.95);
      f.lookAt(0, f.position.y, 0);
      group.add(f);
    });
    g.add(group);
    this.interactive(group, { label: 'Six movements to recognise', onClick: this._openLesson('movements') });
  }

  /** Lesson 4: a twelve-hue colour wheel on a dark disc. */
  _wheel(g, a, R) {
    const holder = new THREE.Group();
    holder.position.copy(dirAt(a).multiplyScalar(R - 0.35)).setY(4.1);
    holder.lookAt(0, 4.1, 0);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(3.1, 64), std({ color: '#1d1a17', roughness: 0.7 }));
    holder.add(disc);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.05, 8, 96), brassMat());
    holder.add(rim);
    WHEEL.forEach(([hex, name], k) => {
      const ang = Math.PI / 2 - (k / 12) * Math.PI * 2;
      const tex = swatchTex(hex, name);
      // Self-lit so the colours read true in the dim rotunda
      const sw = panel(0.78, 0.97, tex, { rough: 0.6, mat: { emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.6 } });
      sw.position.set(Math.cos(ang) * 2.3, Math.sin(ang) * 2.3, 0.02);
      holder.add(sw);
    });
    const hub = panel(1.6, 0.5, textTex({ w: 640, h: 200, lines: [{ text: 'Colour wheel', font: SERIF, weight: 600, size: 72, y: 120, color: '#f2efe8', align: 'center' }] }), { transparent: true });
    hub.position.z = 0.02;
    holder.add(hub);
    g.add(holder);
    this.interactive(holder, { label: 'Colour theory', onClick: this._openLesson('colour') });
    this.anim.push((dt, t) => (holder.children[1].rotation.z = t * 0.1));
  }

  /** Lesson 5: an oversized quotation mark, the start of every conversation. */
  _quotes(g, pos) {
    const font = displayFont();
    const shapes = font.generateShapes('“', 4.2);
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: 0.6, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 12 });
    geo.center();
    const m = new THREE.Mesh(geo, brassMat());
    m.castShadow = true;
    const holder = new THREE.Group();
    holder.position.copy(pos);
    holder.lookAt(0, pos.y, 0);
    holder.add(m);
    g.add(holder);
    const ped = pedestal({ w: 1.2, h: 0.6, d: 1.2, color: '#2b241f' });
    ped.position.copy(pos).setY(0);
    g.add(ped);
    this.interactive(holder, { label: 'How to look at art', onClick: this._openLesson('looking') });
    this.anim.push((dt, t) => {
      m.rotation.y = Math.sin(t * 0.5) * 0.5;
      m.position.y = Math.sin(t * 0.9) * 0.15;
    });
  }

  /** Lesson 6: four theories of art as four crystals on rising plinths. */
  _theories(g, list, at) {
    const heights = [0.9, 1.1, 1.3, 1.5];
    const sizes = [0.36, 0.42, 0.48, 0.56];
    const colors = ['#9fd8ff', '#ffb38a', '#e0c48f', '#c7a4ff'];
    const group = new THREE.Group();
    list.forEach(([name], i) => {
      const base = at(9, (i - 1.5) * 1.9, 0);
      const ped = pedestal({ w: 1.05, h: heights[i], d: 1.05, color: '#efe4d4' });
      ped.position.copy(base);
      ped.lookAt(0, 0, 0);
      g.add(ped);
      const word = name.split(' ')[0];
      const label = panel(1.0, 0.3, textTex({ w: 512, h: 150, lines: [{ text: word, font: SERIF, weight: 600, size: word.length > 9 ? 62 : 78, y: 104, color: '#2a1b12', align: 'center' }] }), { transparent: true });
      label.position.set(0, heights[i] * 0.55, 0.535);
      ped.add(label);
      const cr = new THREE.Mesh(
        new THREE.OctahedronGeometry(sizes[i], 0),
        new THREE.MeshPhysicalMaterial({ color: colors[i], emissive: colors[i], emissiveIntensity: 0.3, roughness: 0.05, metalness: 0.1, iridescence: 0.8, clearcoat: 1, flatShading: true }),
      );
      cr.scale.y = 1.5;
      cr.position.copy(base).setY(heights[i] + sizes[i] * 1.6 + 0.2);
      cr.castShadow = true;
      group.add(cr);
      const y0 = cr.position.y;
      this.anim.push((dt, t) => {
        cr.rotation.y = t * (0.4 + i * 0.15);
        cr.position.y = y0 + Math.sin(t * 1.2 + i) * 0.1;
      });
    });
    g.add(group);
    this.interactive(group, { label: 'What is art? Four theories', onClick: this._openLesson('theories') });
  }

  update(dt, t) {
    this.dust.update(t);
    this.roving.update(dt, this.app.focus);
    this.ring.rotation.z = t * 0.05;
    for (const f of this.anim) f(dt, t);
  }
}
