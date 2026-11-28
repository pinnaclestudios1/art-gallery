import * as THREE from 'three';
import { damp, sharedGlow } from './kit.js';

/**
 * The gallery light: a small glowing pearl that sits as the dot of the "i" in
 * the foyer title, then drifts beside visitors as a quiet guide. Tap it for an
 * art fact. (Kept as `Mascot` so the rest of the app needs no changes.)
 */
export class Mascot {
  constructor(app) {
    this.app = app;
    this.root = new THREE.Group();
    this.root.name = 'gallery-light';
    this.body = new THREE.Group();
    this.body.position.y = 1;
    this.root.add(this.body);

    this.core = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.MeshPhysicalMaterial({
        color: '#fff4e0',
        emissive: '#ffcf8a',
        emissiveIntensity: 0.9,
        roughness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        sheen: 0.6,
        sheenColor: new THREE.Color('#ffe2b5'),
      }),
    );
    this.body.add(this.core);
    // A fine gold ring orbiting the pearl
    this.orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.035, 10, 96),
      new THREE.MeshStandardMaterial({ color: '#c79a52', metalness: 1, roughness: 0.25, emissive: '#5a4020', emissiveIntensity: 0.4 }),
    );
    this.orbit.rotation.x = 1.15;
    this.body.add(this.orbit);
    this.glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: sharedGlow(), color: '#ffcf8a', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.glow.scale.setScalar(4.2);
    this.body.add(this.glow);

    this.mode = 'perch';
    this.perches = [];
    this.perch = 0;
    this.size = 1;
    this.perchSize = 0.2;
    this.guideSide = 1;
    this.hop = null; // a gentle rise used for "celebrate" and arrivals
    this.pulse = 0;
    this._v = new THREE.Vector3();
    this._base = new THREE.Vector3();
  }

  setPerches(points, size) {
    this.perches = points;
    this.perchSize = size;
  }

  setMode(mode, instant = false) {
    this.mode = mode;
    this.hop = null;
    if (instant) {
      this._computeBase(this._base);
      this.root.position.copy(this._base);
      this.size = this._targetSize();
      this.root.scale.setScalar(this.size);
    }
  }

  _targetSize() {
    return this.mode === 'perch' ? this.perchSize : this.app.engine.aspect < 1 ? 0.12 : 0.14;
  }

  _computeBase(out) {
    if (this.mode === 'perch') return out.copy(this.perches[this.perch] || out);
    const cam = this.app.engine.camera;
    const d = 4.2;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * d;
    const halfW = halfH * cam.aspect;
    const portrait = cam.aspect < 1;
    out.set(portrait ? halfW * 0.66 : this.guideSide * halfW * 0.76, portrait ? halfH * 0.42 : -halfH * 0.46, -d);
    return cam.localToWorld(out);
  }

  /** Descend gently onto the "i" (used at the end of the foyer intro). */
  dropIn() {
    const home = this.perches[this.perch];
    if (!home) return;
    this.root.position.copy(home).add(this._v.set(0, 3, 0));
    this.hop = { from: this.root.position.clone(), to: home.clone(), t: 0, dur: 1.6, kind: 'descend' };
  }

  /** A soft brightening and rise: the light's way of saying hello. */
  celebrate() {
    this.pulse = 1;
    this.hop = { t: 0, dur: 0.9, kind: 'rise' };
    this.app.sound?.pop();
  }

  jump() {
    this.celebrate();
  }

  update(dt, t) {
    this.size = damp(this.size, this._targetSize(), 5, dt);
    this.root.scale.setScalar(this.size);
    this._computeBase(this._base);

    let lift = 0;
    if (this.hop) {
      const h = this.hop;
      h.t += dt / h.dur;
      const k = Math.min(1, h.t);
      if (h.kind === 'descend') {
        const e = 1 - Math.pow(1 - k, 3);
        this.root.position.lerpVectors(h.from, h.to, e);
      } else {
        lift = Math.sin(k * Math.PI) * 0.9;
      }
      if (k >= 1) this.hop = null;
    }
    if (!this.hop || this.hop.kind !== 'descend') {
      if (this.mode === 'perch') this.root.position.copy(this._base);
      else {
        const p = this.root.position;
        p.set(damp(p.x, this._base.x, 3, dt), damp(p.y, this._base.y, 3, dt), damp(p.z, this._base.z, 3, dt));
      }
    }
    const reduced = this.app.engine.reducedMotion;
    const float = reduced ? 0 : Math.sin(t * 1.4) * 0.12;
    this.body.position.y = 1 + float + lift;

    // Breathing glow, brighter after a tap
    this.pulse = Math.max(0, this.pulse - dt * 0.8);
    const breath = 0.5 + 0.5 * Math.sin(t * 1.8);
    this.core.material.emissiveIntensity = 0.75 + breath * 0.25 + this.pulse * 1.2;
    this.glow.material.opacity = 0.4 + breath * 0.15 + this.pulse * 0.4;
    this.glow.scale.setScalar(4.2 + this.pulse * 2);
    this.orbit.rotation.z = t * 0.8;
    this.orbit.rotation.x = 1.15 + Math.sin(t * 0.5) * 0.15;

    if (this.mode === 'guide') this.root.quaternion.slerp(this.app.engine.camera.quaternion, 1 - Math.exp(-6 * dt));
    else this.root.quaternion.identity();
  }

  screenPosition(out = new THREE.Vector3()) {
    out.copy(this.root.position);
    out.y += this.size * 2.6;
    out.project(this.app.engine.camera);
    return { x: (out.x * 0.5 + 0.5) * this.app.engine.width, y: (-out.y * 0.5 + 0.5) * this.app.engine.height, behind: out.z > 1 };
  }
}
