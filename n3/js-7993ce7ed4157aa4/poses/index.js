// ../../home/user/f6/n3/poses/slice.js
import { T } from "../monkey.js";
import { POSE } from "../m16.js";

// ../../home/user/f6/n3/poses/cats.js
import { T as T2, ITEM } from "../monkey.js";
import { POSE as POSE2 } from "../m16.js";
ITEM.cats_face = () => {
};

// ../../home/user/f6/n3/poses/tower.js
import { T as T3, ITEM as ITEM2, put } from "../monkey.js";
import { POSE as POSE3 } from "../m16.js";
import { lathe } from "../lib.js";
import { ell, U } from "../sdf.js";
ITEM2.tower_gown = (B) => {
  const o = B.torso;
  put(o, "twGo", lathe([[1.18, -0.95], [1.2, -0.8], [0.86, -0.3], [0.5, 0.18], [0.46, 0.45], [0.5, 0.72], [0.34, 0.86]]), [-1.35, -1.05, -1.35, 1.35, 1, 1.35], 0.05, "#ff6fb8", { g: 0.3, m: 0.01, o: 0.05, t: { k: "fold", on: "round", x: 0.22, y: 1, c: "#d83f92", a: 0.55 } });
  put(o, "twGh", lathe([[1.24, -1], [1.26, -0.8], [1.16, -0.76]]), [-1.4, -1.1, -1.4, 1.4, -0.6, 1.4], 0.05, "#fff0fa", { o: 0.04 });
  put(o, "twGb", lathe([[0.54, 0.12], [0.55, 0.28], [0.5, 0.3]]), [-0.7, 0, -0.7, 0.7, 0.42, 0.7], 0.04, "#ffd02e", { g: 0.6, m: 0.3, o: 0.03 });
};
POSE3.tower_help = (B, t, f, { arm }) => {
  const a = t * 6.2832, w = Math.sin(a);
  B.hips.position.y += 0.1 * Math.abs(w);
  B.torso.rotation.set(-0.05, 0, w * 0.08);
  B.head.rotation.set(-0.16, 0, -w * 0.1);
  for (const s of [-1, 1]) arm(s, [-0.25, 0, s * (2.35 + 0.3 * w * s)], s * 0.45, 0, [0, 0, 0], 1.7);
};
POSE3.tower_hurt = (B, t, f, { arm }) => {
  B.torso.rotation.set(-0.1, 0, 0);
  B.head.rotation.set(-0.1, 0, 0.22);
  for (const s of [-1, 1]) {
    arm(s, [-0.2, 0, s * 1.9], s * 0.3, 0, [0, 0, 0], 1.5);
    B["leg" + s].rotation.set(-0.3, 0, s * 0.3);
  }
};

// ../../home/user/f6/n3/poses/balloons.js
import { T as T4 } from "../monkey.js";
import { POSE as POSE4 } from "../m16.js";

// ../../home/user/f6/n3/poses/draw.js
import { T as T5, ITEM as ITEM3, put as put2 } from "../monkey.js";
import { POSE as POSE5 } from "../m16.js";
import { cap, ell as ell2, U as U2 } from "../sdf.js";
ITEM3.draw_brush = ({ grip: grip2 }) => {
  put2(grip2, "dbW", cap([0, -0.75, 0], [0, 1.15, 0], 0.13, 0.16), [-0.3, -1, -0.3, 0.3, 1.4, 0.3], 0.045, "#ffb84a", { g: 0.5, m: 0.01, o: 0.06 });
  put2(grip2, "dbF", cap([0, 1.15, 0], [0, 1.45, 0], 0.22), [-0.35, 0.85, -0.35, 0.35, 1.75, 0.35], 0.045, "#dfe6f4", { g: 0.8, m: 0.5, o: 0.055 });
  put2(grip2, "dbB", U2(0.08, ell2([0, 1.95, 0], [0.33, 0.45, 0.3]), cap([0, 2.1, 0], [0.06, 2.55, 0], 0.17, 0.05)), [-0.5, 1.35, -0.45, 0.5, 2.75, 0.45], 0.045, "#3b7bff", { g: 0.6, m: 0.01, o: 0.06 });
};
POSE5.draw_aim = (B, t, f, { reach }) => {
  const a = (45 + 160 * t) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  B.hips.rotation.y = -0.42;
  B.torso.rotation.set(0.04, -0.1, -c * 0.1);
  B.head.rotation.set(-0.1 - 0.12 * s, -0.12 + 0.3 * Math.max(0, -c) * -1, -c * 0.1);
  for (const o of B.held || []) {
    B.root.updateMatrixWorld(true);
    const h = B["arm" + o.sd].getWorldPosition(new T5.Vector3()), w = h.clone().add(new T5.Vector3(c * 1.15 - 0.1, s * 1.05 + 0.1, 0.95)), p = o.parent;
    o.position.copy(p.worldToLocal(w));
    const q = p.getWorldQuaternion(new T5.Quaternion()).invert();
    o.quaternion.copy(q.multiply(new T5.Quaternion().setFromEuler(new T5.Euler(0, 0, a - Math.PI / 2))));
    B.root.updateMatrixWorld(true);
    reach(o.sd, o.w1.getWorldPosition(new T5.Vector3()));
  }
};
POSE5.draw_aim.held = 1;
var hold = (B, reach, x, y, z, r) => {
  for (const o of B.held || []) {
    o.position.set(x * o.sd, y, z);
    o.rotation.set(0, 0, r * o.sd);
    B.root.updateMatrixWorld(true);
    reach(o.sd, o.w1.getWorldPosition(new T5.Vector3()));
  }
};
POSE5.draw_yes = (B, t, f, { arm, reach }) => {
  const w = t * 2 - 1;
  B.hips.rotation.y = -0.25;
  B.hips.position.y = B.hy + 0.1;
  B.torso.rotation.set(-0.06, 0, w * 0.12);
  B.head.rotation.set(-0.16, 0, -w * 0.12);
  arm(-1, [-0.3, 0, -2.35 - 0.15 * w], -0.4, 0, [0, 0, 0], 1.4);
  hold(B, reach, 1.35, 2.5, 0.5, -0.3 + w * 0.2);
  for (const s of [-1, 1]) B["leg" + s].rotation.set(-0.15, 0, s * (0.22 + 0.08 * w * s));
};
POSE5.draw_yes.held = 1;
POSE5.draw_no = (B, t, f, { arm, reach }) => {
  B.hips.rotation.y = -0.2;
  B.hips.position.y = B.hy - 0.1;
  B.torso.rotation.set(0.22, 0, 0.04);
  B.head.rotation.set(0.18, 0, -0.08);
  arm(-1, [-0.15, 0, -0.3], 0.1, 0);
  hold(B, reach, 0.95, -0.15, 0.55, -2.5);
};
POSE5.draw_no.held = 1;

// ../../home/user/f6/n3/poses/reef.js
import { T as T6, put as put3, G } from "../monkey.js";
import { POSE as POSE6 } from "../m16.js";
import { ell as ell3, cap as cap2, box, tor, chain, U as U3, MIR, cl } from "../sdf.js";
var S = Math.sin;
var C = Math.cos;
var PI = Math.PI;
var A = Math.abs;
var L = Math.hypot;
var gear = (B, spit) => {
  let g = B._rg;
  if (!g) {
    g = B._rg = { fin: [] };
    for (const s of [-1, 1]) {
      const f = G(B["foot" + s], 0, -0.02, 0.05);
      g.fin.push(f);
      put3(f, "reefFin", (x, y, z2) => {
        const u = cl((z2 - 0.05) / 0.95), w = 0.17 + 0.2 * u;
        return Math.max(L(x / w, (y + 0.02) / (0.13 - 0.055 * u)) - 1, 0) * 0.06 + Math.max(0, z2 - 1.02 - 0.05 * C(x * 20), -z2 - 0.1) * 0.8 - 0.02;
      }, [-0.5, -0.24, -0.2, 0.5, 0.2, 1.2], 0.045, "#ffc21e", { o: 0.04, g: 0.35, m: 0.01 });
      put3(f, "reefFin2", MIR(cap2([0.08, 0.09, 0.4], [0.2, 0.05, 0.95], 0.03, 0.025)), [-0.3, -0.02, 0.3, 0.3, 0.18, 1.05], 0.03, "#e07a10", { no: 1 });
      put3(f, "reefFin3", tor([0, 0.04, 0.02], 0.23, 0.055, "z"), [-0.35, -0.3, -0.1, 0.35, 0.35, 0.15], 0.035, "#2a3048", { no: 1 });
    }
    const back = B.q && (B.q.back || 0), z = back ? -0.98 : -0.74;
    const k = g.tk = G(B.torso, 0, 0.62, z);
    for (const s of [-1, 1]) {
      put3(k, "reefTk" + s, cap2([s * 0.235, -0.36, 0], [s * 0.235, 0.3, 0], 0.205, 0.205), [s * 0.235 - 0.27, -0.64, -0.27, s * 0.235 + 0.27, 0.58, 0.27], 0.045, "#ffb01c", { o: 0.045, g: 0.5, m: 0.3 });
      put3(k, "reefTv" + s, cap2([s * 0.235, 0.5, 0], [s * 0.235, 0.64, 0], 0.075, 0.085), [s * 0.235 - 0.13, 0.38, -0.13, s * 0.235 + 0.13, 0.78, 0.13], 0.035, "#48506a", { o: 0.03 });
    }
    put3(k, "reefTb", U3(0.01, box([0, -0.2, -0.02], [0.47, 0.05, 0.23], 0.03), box([0, 0.16, -0.02], [0.47, 0.05, 0.23], 0.03), cap2([-0.235, 0.62, 0], [0.235, 0.62, 0], 0.04, 0.04)), [-0.55, -0.3, -0.32, 0.55, 0.72, 0.28], 0.035, "#2a3048", { no: 1 });
    const h = g.sn = G(B.head, 0, 0, 0);
    put3(h, "reefSn", chain([[0.55, -0.3, 0.62], [0.8, -0.32, 0.45], [0.93, -0.2, 0.2], [0.98, 0.05, 0.05], [0.99, 0.5, 0], [1, 0.92, -0.02]], (t) => 0.085), [0.5, -0.45, -0.15, 1.25, 1.3, 0.75], 0.045, "#ff6a2a", { o: 0.04, g: 0.35, m: 0.01 });
    put3(h, "reefSt", cap2([0.995, 0.76, -0.02], [1, 0.92, -0.02], 0.1, 0.1), [0.85, 0.62, -0.15, 1.15, 1.06, 0.12], 0.035, "#fff2dc", { no: 1 });
    const m = g.mk = G(B.head, 0, 0.02, 0);
    const fr = (k2, q) => (x, y, z2) => {
      const d = Math.max(A(x) - 0.6 * q, A(y) - 0.34 * q);
      return d;
    };
    put3(m, "reefMf", (x, y, z2) => {
      const e = U3(0.1, ell3([-0.3, 0, 0], [0.44, 0.42, 9]), ell3([0.3, 0, 0], [0.44, 0.42, 9]))(x, y, 0), Z = 0.8 - 0.34 * x * x;
      return Math.max(e - 0.06, -e - 0.055, A(z2 - Z) - 0.16) * 0.8;
    }, [-0.9, -0.55, 0.3, 0.9, 0.55, 1.1], 0.04, "#ff8a1e", { o: 0.04, g: 0.35, m: 0.01 });
    put3(m, "reefMs", (x, y, z2) => Math.max(A(L(x, z2 + 0.03) - 0.9) - 0.04, A(y) - 0.09, z2 - 0.58) * 0.8, [-1.05, -0.15, -1.05, 1.05, 0.15, 0.65], 0.045, "#2a3048", { no: 1 });
    g.wt = [1, 2, 3, 4].map((n) => {
      const c = G(m, 0, 0, 0), top = -0.42 + 0.86 * n / 4;
      put3(c, "reefMw" + n, (x, y, z2) => {
        const e = U3(0.1, ell3([-0.3, 0, 0], [0.44, 0.42, 9]), ell3([0.3, 0, 0], [0.44, 0.42, 9]))(x, y, 0);
        return Math.max(e + 0.03, A(z2 - 0.86 + 0.34 * x * x) - 0.04, y - top - 0.03 * S(x * 7)) * 0.8;
      }, [-0.8, -0.5, 0.4, 0.8, 0.5, 1.05], 0.035, "#38b4ff", { no: 1, g: 0.4, m: 0.01 });
      return c;
    });
    g.ck = [-1, 1].map((s) => {
      const c = G(B.head, s * 0.5, -0.42, 0.62);
      put3(c, "reefCk", ell3([0, 0, 0], [0.36, 0.33, 0.3]), [-0.42, -0.4, -0.36, 0.42, 0.4, 0.36], 0.045, B.N && B.N.skin || "#fcc797", { o: 0.04 });
      return c;
    });
  }
  g.mk.visible = spit != null;
  for (const c of g.ck) {
    c.visible = spit != null && spit < 1;
    c.scale.setScalar(0.55 + 0.6 * (spit || 0));
  }
  g.wt.forEach((c, n) => {
    c.visible = spit != null && spit < 1 && Math.round(spit * 4) === n + 1;
  });
  return g;
};
var leg = (B, s, a, b, c, z = 0.1) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(b, 0, 0);
  B["foot" + s].rotation.set(c, s * 0.12, 0);
};
var swim = (B, t, arm) => {
  const a = t * 2 * PI;
  B.hips.position.y = B.hy + 0.62 + 0.05 * S(a * 2);
  B.torso.rotation.set(0.34 + 0.03 * S(a * 2), S(a) * 0.1, S(a) * 0.05);
  B.head.rotation.set(-0.26, -S(a) * 0.1, -S(a) * 0.05);
  for (const s of [-1, 1]) {
    const w = S(a + (s > 0 ? 0 : PI));
    leg(B, s, 0.1 - 0.62 * w, 0.3 + 0.34 * w, 1.02 - 0.42 * C(a + (s > 0 ? 0 : PI)), 0.14);
    const q = S(a + (s > 0 ? 0.6 : PI + 0.6));
    arm(s, [-0.5 - 0.55 * q, 0, s * (1.05 + 0.38 * C(a + (s > 0 ? 0.6 : PI + 0.6)))], -s * 0.3, 0, [-0.3, 0, 0], 1.28);
  }
  B.tail.rotation.set(-0.35 + 0.1 * S(a * 2), 0.35, 0.3 * S(a));
  if (B.cape) B.cape.rotation.x = 0.75 + 0.12 * S(a * 2);
};
POSE6.reef_swim = (B, t, f, { arm }) => {
  gear(B);
  swim(B, t, arm);
};
POSE6.reef_duck = (B, t, f, { arm }) => {
  gear(B);
  const a = t * 2 * PI;
  B.hips.position.y = B.hy + 0.1;
  B.torso.rotation.set(1.16, S(a) * 0.06, 0);
  B.head.rotation.set(-0.86, 0, 0);
  for (const s of [-1, 1]) {
    const w = S(a + (s > 0 ? 0 : PI));
    leg(B, s, 0.86 - 0.34 * w, 0.18 + 0.2 * w, 1.05 - 0.2 * w, 0.2);
    arm(s, [-2.7, 0, s * 0.42], -s * 0.2, 0, [-0.2, 0, 0], 1.3);
  }
  B.tail.rotation.set(-0.1, 0.35, 0.3 * S(a));
  if (B.cape) B.cape.rotation.x = 0.25;
};
POSE6.reef_up = (B, t, f, { arm }) => {
  gear(B);
  const u = 1 - t;
  B.hips.position.y = B.hy + 0.66;
  B.torso.rotation.set(0.22 * u + 0.42 * t, 0, 0);
  B.head.rotation.set(-0.4 * u - 0.3 * t, 0, 0);
  for (const s of [-1, 1]) {
    leg(B, s, 0.3 * u - 0.55 * t, 0.1 + 1 * t, 1.15, 0.1 + 0.22 * t);
    arm(s, [-2.75 * u - 1.1 * t, 0, s * (0.42 + 0.85 * t)], -s * 0.2, 0, [-0.2, 0, 0], 1.5);
  }
  B.tail.rotation.set(-0.7, 0.4, 0.3);
  if (B.cape) B.cape.rotation.x = 0.9 - 0.5 * t;
};
POSE6.reef_hit = (B, t, f, { arm }) => {
  gear(B);
  const w = S(t * 2 * PI);
  B.hips.position.y = B.hy + 0.35;
  B.torso.rotation.set(-0.35, 0.35, 0.16 * w);
  B.head.rotation.set(-0.3, 0.2, -0.2 * w);
  for (const s of [-1, 1]) {
    leg(B, s, -0.75 + 0.2 * w * s, 0.5, 0.6, 0.38);
    arm(s, [-0.6, 0, s * (2 + 0.2 * w * s)], s * 0.4, 0, [0, 0, s * 0.3], 1.5);
  }
  B.tail.rotation.set(-0.6, 0.4, 0.5 * w);
};
POSE6.reef_spit = (B, t, f, { arm }) => {
  const i = Math.round(t * 6), v = i < 5 ? i / 4 : 1;
  gear(B, i < 5 ? v * 0.999 : 1);
  swim(B, i % 3 / 3, arm);
  const o = i >= 5;
  B.torso.rotation.y = 0.55;
  B.head.rotation.set(o ? 0.1 : -0.02, 1.75, o ? -0.1 : 0.05);
  B._rg.sn.visible = false;
};
POSE6.reef_spitd = (B, t, f, o) => {
  const i = Math.round(t * 6), q = i >= 5;
  POSE6.reef_duck(B, i % 3 / 3, f, o);
  gear(B, q ? 1 : i / 4 * 0.999);
  B.torso.rotation.y = 0.18;
  B.head.rotation.set(q ? -0.8 : -0.94, 2, q ? -0.1 : 0.05);
  B._rg.sn.visible = false;
};
POSE6.reef_spitu = (B, t, f, o) => {
  const i = Math.round(t * 6), q = i >= 5;
  POSE6.reef_up(B, 0.45, f, o);
  gear(B, q ? 1 : i / 4 * 0.999);
  B.torso.rotation.y = 0.45;
  B.head.rotation.set(q ? 0.02 : -0.12, 1.75, q ? -0.1 : 0.05);
  B._rg.sn.visible = false;
};
POSE6.reef_hitd = (B, t, f, o) => {
  POSE6.reef_duck(B, t, f, o);
  const w = S(t * 2 * PI);
  B.hips.position.y = B.hy + 0.16;
  B.torso.rotation.set(0.92, 0.3, 0.2 * w);
  B.head.rotation.set(-1.05, 0.25, -0.25 * w);
  for (const s of [-1, 1]) o.arm(s, [-1.5, 0, s * (1.5 + 0.25 * w * s)], s * 0.4, 0, [0, 0, s * 0.3], 1.5);
};
POSE6.reef_win = (B, t, f, o) => {
  gear(B);
  const a = t * 2 * PI;
  B.hips.position.y = B.hy + 0.1 + 0.22 * A(S(a));
  B.torso.rotation.set(0, 0.25 * S(a), 0.14 * S(a));
  B.head.rotation.set(-0.05, 0, -0.16 * S(a));
  for (const s of [-1, 1]) {
    leg(B, s, -0.25 - 0.45 * Math.max(0, S(a) * s), 0.35 + 0.7 * Math.max(0, S(a) * s), 0.15, 0.22);
    o.arm(s, [-0.4, 0, s * (2.55 + 0.35 * S(a * 2 + s))], s * 0.4, 0, [0, 0, s * 0.3 * S(a * 2)], 1.5);
  }
  B.tail.rotation.set(-0.4, 0.4, 0.5 * S(a));
};

// ../../home/user/f6/n3/poses/rhythm.js
import { T as T7, ITEM as ITEM4, put as put4, G as G2 } from "../monkey.js";
import { POSE as POSE7 } from "../m16.js";
import { cap as cap3, ell as ell4, box as box2, U as U4, smin, cl as cl2, chain as chain2, sph } from "../sdf.js";
var S2 = Math.sin;
var C2 = Math.cos;
var PI2 = Math.PI;
var V = (a, b, c) => new T7.Vector3(a, b, c);
var L2 = Math.hypot;
var A2 = Math.abs;
var smax = (a, b, k) => -smin(-a, -b, k);
var pg = (P) => (x, y) => {
  let d = 1e9, s = 1;
  const n = P.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const a = P[i], b = P[j], ex = b[0] - a[0], ey = b[1] - a[1], wx = x - a[0], wy = y - a[1], q = cl2((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9)), X = wx - ex * q, Y = wy - ey * q;
    d = Math.min(d, X * X + Y * Y);
    const c1 = y >= a[1], c2 = y < b[1], c3 = ex * wy > ey * wx;
    if (c1 && c2 && c3 || !c1 && !c2 && !c3) s = -s;
  }
  return s * Math.sqrt(d);
};
var slab = (P, h, k, z0 = 0) => {
  const f = pg(P);
  return (x, y, z) => smax(f(x, y), A2(z - z0) - h, k);
};
var Y0 = -1.5;
var gtr = (id, body, c, neck, head, ex) => {
  ITEM4[id] = (B) => {
    const h = G2(B.grip, 0, 0, 0);
    h.scale.x = B.side;
    body(h, id);
    put4(h, id + "N", box2([0, -0.15, 0.02], [0.085, 1, 0.06], 0.04), [-0.15, -1.3, -0.12, 0.15, 1, 0.14], 0.036, neck);
    put4(h, id + "H", box2([0, 0.95, 0.02], [0.17, 0.22, 0.07], 0.05), [-0.26, 0.65, -0.12, 0.26, 1.25, 0.16], 0.04, head, { o: 0.03 });
    for (const s of [-1, 1]) for (const y of [0.86, 1.05]) put4(h, id + "K" + s + y, sph([s * 0.22, y, 0.02], 0.065), [s * 0.22 - 0.1, y - 0.1, -0.1, s * 0.22 + 0.1, y + 0.1, 0.14], 0.034, "#f4f0e0", { no: 1, g: 0.6, m: 0.2 });
    put4(h, id + "P", box2([0, Y0 + 0.14, 0.24], [0.2, 0.07, 0.06], 0.03), [-0.3, Y0, 0.1, 0.3, Y0 + 0.3, 0.34], 0.034, ex, { no: 1 });
    put4(h, id + "Q", box2([0, Y0 - 0.2, 0.24], [0.24, 0.06, 0.06], 0.03), [-0.35, Y0 - 0.35, 0.1, 0.35, Y0 - 0.05, 0.34], 0.034, ex, { no: 1 });
  };
};
var two = (h, k, c, c2) => {
  put4(h, k + "B", U4(0.16, ell4([0, Y0 - 0.22, 0], [0.66, 0.5, 0.24]), ell4([0, Y0 + 0.28, 0], [0.48, 0.38, 0.22]), cap3([-0.34, Y0 + 0.35, 0], [-0.4, Y0 + 0.66, 0], 0.16, 0.12), cap3([0.3, Y0 + 0.35, 0], [0.4, Y0 + 0.58, 0], 0.15, 0.11)), [-0.8, Y0 - 0.85, -0.35, 0.8, Y0 + 0.95, 0.35], 0.045, c, { o: 0.05, g: 0.5, m: 0.01 });
  if (c2) put4(h, k + "W", (x, y, z) => Math.max(ell4([0.04, Y0 - 0.02, 0.18], [0.34, 0.46, 0.1])(x, y, z), -0.9), [-0.4, Y0 - 0.55, 0, 0.5, Y0 + 0.5, 0.34], 0.04, c2, { no: 1 });
};
gtr("rh_ban", (h, k) => {
  const P = [[0.3, -0.62], [-0.08, -1.02], [-0.24, -1.52], [-0.1, -2.02], [0.3, -2.4]];
  put4(h, k + "B", (x, y, z) => chain2(P.map(([a, b]) => [a, b, 0]), (t) => 0.15 + 0.3 * Math.pow(S2(cl2(0.06 + t * 0.88) * PI2), 0.7))(x, y, z * 1.35) * 0.85, [-0.8, -2.75, -0.45, 0.6, -0.4, 0.45], 0.04, "#ffd21f", { o: 0.05, g: 0.35, m: 0.01 });
  put4(h, k + "T", sph([0.38, -2.47, 0], 0.14), [0.15, -2.7, -0.2, 0.6, -2.25, 0.2], 0.036, "#5a3a1a", { o: 0.03 });
}, 0, "#8a4f26", "#ffd21f", "#5a3214");
gtr("rh_bas", (h, k) => two(h, k, "#8a3cf0", "#f6eaff"), 0, "#4a2a1a", "#8a3cf0", "#241536");
gtr("rh_cool", (h, k) => {
  two(h, k, "#ff56b4", "#ffffff");
  put4(h, k + "C", U4(0.16, ell4([-0.3, Y0 - 0.22, 0.03], [0.44, 0.5, 0.24]), ell4([-0.24, Y0 + 0.28, 0.03], [0.27, 0.36, 0.22])), [-0.85, Y0 - 0.85, -0.3, 0.3, Y0 + 0.8, 0.38], 0.045, "#22c4ff", { no: 1, g: 0.5, m: 0.01 });
}, 0, "#3a2a8a", "#ffcf3e", "#ffcf3e");
gtr("rh_rock", (h, k) => {
  const V8 = [[-0.1, 0.62], [0.1, 0.62], [0.26, 0.1], [0.86, -0.78], [0.4, -0.52], [0, -0.16], [-0.4, -0.52], [-0.86, -0.78], [-0.26, 0.1]].map(([a, b]) => [a, b + Y0]);
  put4(h, k + "B", slab(V8, 0.14, 0.06), [-1, Y0 - 0.95, -0.25, 1, Y0 + 0.8, 0.25], 0.045, "#1c1822", { o: 0.055, g: 0.5, m: 0.01 });
  for (const [c, q, z] of [["#ff5a1f", 0.62, 0.15], ["#ffd63a", 0.34, 0.19]]) for (const s of [-1, 1]) put4(h, k + c + s, slab([[0.8, -0.72], [0.4, -0.48], [0.52 - 0.3 * q, -0.12 + 0.1 * q], [0.5, -0.3]].map(([a, b]) => [s * (0.6 + (a - 0.6) * (q + 0.38)), -0.52 + (b + 0.52) * (q + 0.38) + Y0]), 0.03, 0.02, z), [Math.min(0, s), Y0 - 0.9, z - 0.1, Math.max(0, s), Y0 + 0.1, z + 0.1], 0.04, c, { no: 1 });
}, 0, "#2a2430", "#c3121c", "#d9e0ee");
ITEM4.rh_rec = (B) => {
  const h = G2(B.grip, 0, 0, 0);
  put4(h, "rhRb", U4(0.03, cap3([0, -1.25, 0], [0, 0.86, 0], 0.135, 0.125), cap3([0, 0.86, 0], [0, 1.16, 0], 0.12, 0.06)), [-0.2, -1.45, -0.2, 0.2, 1.3, 0.2], 0.04, "#fbf6e8", { o: 0.04, g: 0.3, m: 0.01 });
  for (const y of [-1.22, -0.92, 0.62]) put4(h, "rhRg" + y, (x, Y, z) => smax(L2(x, z) - 0.18, A2(Y - y) - 0.06, 0.03), [-0.25, y - 0.12, -0.25, 0.25, y + 0.12, 0.25], 0.036, "#ffc53a", { no: 1, g: 0.7, m: 0.3 });
};
ITEM4.rh_glo = (B) => {
  const h = G2(B.grip, 0, 0, 0);
  put4(h, "rhGl", chain2([[0, -0.3, 0], [0.03, 0.3, 0], [0.14, 0.8, 0], [0.36, 1.2, 0]], (t) => 0.1 + 0.1 * S2(cl2(0.1 + t * 0.85) * PI2)), [-0.25, -0.5, -0.25, 0.6, 1.4, 0.25], 0.045, "#fff27a", { o: 0.05, g: 0.3, m: 0.01 });
};
var legs = (B, k, w = 0) => {
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-0.06 - k * 0.25, 0, s * 0.24);
    B["shin" + s].rotation.set(0.12 + k * 0.5, 0, -s * 0.12);
    B["foot" + s].rotation.set(-0.06 - k * 0.25, s * 0.35, -s * 0.1);
  }
};
var play = (B, reach, a, X, Y, Z, u, tx = -0.1) => {
  const H = B.held || [];
  let o = H.find((q) => q.w1 && (ITEM_OF(B, q) || "").startsWith("rh_")), e = H.find((q) => q !== o);
  if (!o) return;
  const s = o.sd;
  o.position.set(s * X, Y, Z);
  o.rotation.order = "ZYX";
  o.rotation.set(tx, 0, -s * (PI2 / 2 - a));
  B.root.updateMatrixWorld(true);
  reach(s, o.w1.getWorldPosition(V()));
  if (!e) return;
  const p = o.localToWorld(V(0.1 * s + u * 0.24, -1.34, 0.34));
  B.torso.worldToLocal(p);
  e.position.copy(p);
  e.rotation.order = "ZYX";
  e.rotation.set(0.9, -s * 0.6, -s * (PI2 / 2 - a) + s * 2.4);
  B.root.updateMatrixWorld(true);
  reach(e.sd, e.w1.getWorldPosition(V()));
};
var ITEM_OF = (B, o) => B.q[o.sd > 0 ? "hand" : "hand2"];
POSE7.rhythm_play = (B, t, f, { reach }) => {
  const w = S2(t * 2 * PI2), n = Math.pow(1 - t, 2), s = B.held && B.held[0] && (B.q.hand || "").startsWith("rh_") ? 1 : -1;
  legs(B, 0.25 + 0.6 * n);
  B.hips.position.y = B.hy - 0.05 - 0.13 * n;
  B.torso.rotation.set(0.04 + 0.06 * n, 0, 0.05 * w);
  B.head.rotation.set(-0.12 + 0.34 * n, 0.1 * s, -0.06 * w);
  play(B, reach, 0.42 + 0.05 * w, 0.98, 0.98, 0.72, C2(t * 2 * PI2));
  B.tail.rotation.set(0, 0.42, 0.25 * w);
};
POSE7.rhythm_play.held = 1;
POSE7.rhythm_wild = (B, t, f, { reach }) => {
  const w = S2(t * 2 * PI2), c = C2(t * 2 * PI2), s = (B.q.hand || "").startsWith("rh_") ? 1 : -1;
  B.hips.position.y = B.hy + 0.05;
  B.torso.rotation.set(-0.24 + 0.07 * w, 0, -s * 0.1 + 0.06 * w);
  B.head.rotation.set(-0.3 - 0.16 * w, 0.12 * s, 0.3 * c);
  for (const e of [-1, 1]) {
    const k = e === s ? 1 : 0;
    B["leg" + e].rotation.set(k ? -1.05 - 0.35 * w : 0.04, 0, e * (k ? 0.3 : 0.2));
    B["shin" + e].rotation.set(k ? 0.55 - 0.45 * w : 0.1, 0, 0);
    B["foot" + e].rotation.set(k ? -0.3 : -0.04, e * 0.3, 0);
  }
  play(B, reach, 0.8 + 0.08 * w, 0.8, 1.26, 0.74, C2(t * 4 * PI2));
  B.tail.rotation.set(-0.3, 0.42, 0.55 * w);
};
POSE7.rhythm_wild.held = 1;
var rec = (B, t, reach, q) => {
  const w = S2(t * 2 * PI2), n = Math.pow(1 - t, 2), s = (B.q.hand || "") === "rh_rec" ? 1 : -1;
  legs(B, 0.2 + 0.4 * n);
  B.hips.position.y = B.hy - 0.04 - 0.08 * n + q * 0.05;
  B.torso.rotation.set(-0.04 - 0.14 * q, 0, 0.08 * w);
  B.head.rotation.set(-0.02 - 0.12 * q + 0.1 * n, 0, 0.08 * w);
  B.root.updateMatrixWorld(true);
  const o = (B.held || []).find((x) => x.sd === s), e = (B.held || []).find((x) => x !== o);
  if (!o) return;
  const m = B.head.localToWorld(V(0, -0.56, 1.12)), d = V(0, -0.8 + q * 0.45 + 0.05 * w, 0.62 + q * 0.1).normalize(), place = (h, k) => {
    const p = m.clone().addScaledVector(d, k);
    B.torso.worldToLocal(p);
    h.position.copy(p);
    h.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().negate());
    B.root.updateMatrixWorld(true);
    reach(h.sd, h.w1.getWorldPosition(V()));
  };
  place(o, 1.28);
  if (e) place(e, 0.72);
  B.tail.rotation.set(0, 0.42, 0.25 * w);
};
POSE7.rhythm_rec = (B, t, f, { reach }) => rec(B, t, reach, 0);
POSE7.rhythm_rec.held = 1;
POSE7.rhythm_recw = (B, t, f, { reach }) => rec(B, t, reach, 1);
POSE7.rhythm_recw.held = 1;
var hold2 = (B, s, w, reach, hr) => {
  const a = B["arm" + s], h = B["hand" + s], Le = a.L;
  reach(s, w);
  const l = Math.max(1, a.parent.worldToLocal(w.clone()).sub(a.position).length() / Le);
  if (l > 1) a.scale.set(1, l, 1);
  const b = a.bd.x, k = b / Le;
  h.scale.set(1, 1 / a.scale.y, 1);
  h.position.set((1 - C2(b)) / k, -S2(b) / k, 0);
  h.quaternion.setFromAxisAngle(V(0, 0, 1), b).multiply(new T7.Quaternion().setFromEuler(new T7.Euler(...hr)));
};
POSE7.rhythm_drum = (B, t, f, { reach }) => {
  const k = Math.round(t * 4) & 3, d = { 1: k === 1 || k === 3 ? 1 : 0, "-1": k === 2 || k === 3 ? 1 : 0 };
  legs(B, 0.2 + 0.3 * (k ? 1 : 0));
  B.hips.position.y = B.hy - 0.05 * (k ? 1 : 0);
  B.torso.rotation.set(0.1 + 0.06 * (k ? 1 : 0), 0, (d[-1] - d[1]) * 0.08);
  B.head.rotation.set(0.04 + 0.1 * (k ? 1 : 0), (d[1] - d[-1]) * 0.14, (d[-1] - d[1]) * 0.08);
  B.root.updateMatrixWorld(true);
  for (const s of [-1, 1]) hold2(B, s, B.root.localToWorld(V(s * 0.72, 0.98 + (d[s] ? 0 : 0.85), 1.1)), reach, [-0.5, 0, 0]);
  B.tail.rotation.set(0, 0.42, 0.2 * (k - 1.5));
};
POSE7.rhythm_fan = (B, t, f, { arm, reach }) => {
  const a = t * 2 * PI2, u = Math.max(0, S2(a)), w = S2(a);
  B.hips.position.y = B.hy + 0.3 * u - 0.08 * (1 - u);
  legs(B, 0.5 * (1 - u));
  B.torso.rotation.set(-0.08 * u, 0, 0.1 * C2(a));
  B.head.rotation.set(-0.22, 0, 0.12 * C2(a));
  for (const s of [-1, 1]) {
    const o = (B.held || []).find((x) => x.sd === s);
    if (o) {
      o.position.set(s * (1.42 + 0.1 * w), 2.55 + 0.25 * u, 0.3);
      o.rotation.set(-0.1, 0, -s * (0.35 + 0.3 * w));
      B.root.updateMatrixWorld(true);
      const w1 = o.w1.getWorldPosition(V());
      reach(s, w1);
      const r = B["arm" + s];
      r.scale.y = Math.max(1, r.parent.worldToLocal(w1.clone()).sub(r.position).length() / r.L * 0.95);
    } else arm(s, [-0.25, 0, s * (2.2 + 0.4 * u)], s * 0.4, 0, [0, 0, 0], 1.35);
  }
  B.tail.rotation.set(0, 0.42, 0.2 + 0.4 * u);
};
POSE7.rhythm_fan.held = 1;

// ../../home/user/f6/n3/poses/parkour.js
import { T as T8 } from "../monkey.js";
import { POSE as POSE8 } from "../m16.js";
var S3 = Math.sin;
var legs2 = (B, s, a, b, c, z = 0.1) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(b, 0, 0);
  B["foot" + s].rotation.set(c, s * 0.2, 0);
};
POSE8.parkour_up = (B, t, f, { arm }) => {
  const u = 1 - t;
  B.hips.position.y = B.hy + 0.06;
  B.hips.scale.set(1 - 0.07 * u, 1 + 0.12 * u, 1 - 0.07 * u);
  B.torso.rotation.set(0.2 - 0.06 * t, 0.1, 0);
  B.head.rotation.set(-0.3 + 0.18 * t, -0.1, 0);
  arm(1, [-2.75 + 0.5 * t, 0, 0.55 + 0.45 * t], 0.35, 0, [0, 0, 0], 1.95 - 0.35 * t);
  arm(-1, [-0.9 - 0.3 * t, 0, -1.15 - 0.25 * t], -0.55, 0, [0, 0, 0], 1.45);
  legs2(B, 1, -1.15 - 0.15 * t, 1.35 + 0.35 * t, 0.35);
  legs2(B, -1, 0.62 - 1.35 * t, 0.45 + 1.05 * t, 0.65);
  B.tail.rotation.set(0, 0.42, -0.35 + 0.35 * t);
};
POSE8.parkour_down = (B, t, f, { arm }) => {
  B.hips.position.y = B.hy + 0.05;
  B.hips.scale.set(1 - 0.04 * t, 1 + 0.06 * t, 1 - 0.04 * t);
  B.torso.rotation.set(0.02 + 0.1 * t, 0.06, 0);
  B.head.rotation.set(0.1 + 0.12 * t, -0.08, 0);
  for (const s of [-1, 1]) arm(s, [-0.55, 0, s * (1.62 + 0.45 * t)], s * 0.75, 0, [0, 0, s * 0.2], 1.55);
  legs2(B, 1, -0.75 + 0.3 * t, 0.8 - 0.45 * t, -0.05, 0.2);
  legs2(B, -1, 0.1 - 0.25 * t, 0.6 - 0.3 * t, 0.15, 0.2);
  B.tail.rotation.set(0, 0.42, 0.55);
};
POSE8.parkour_flat = (B, t, f, { arm }) => {
  B.hips.position.y = B.hy * 0.42;
  B.hips.scale.set(1.26 + 0.06 * t, 0.5 - 0.06 * t, 1.15);
  B.torso.rotation.set(0, -0.35, 0);
  B.head.rotation.set(-0.1, 0, 0.03);
  for (const s of [-1, 1]) {
    arm(s, [-0.15, 0, s * (1.5 + 0.12 * t)], -s * 0.25, 0, [0, s * 0.3, 0], 1);
    B["leg" + s].rotation.set(-0.3, 0, s * 1.25);
    B["shin" + s].rotation.set(0.2, 0, -s * 0.2);
    B["foot" + s].rotation.set(-0.1, s * 0.9, 0);
  }
  B.tail.rotation.set(0, 0.42, -0.3);
};
POSE8.parkour_boing = (B, t, f, { arm }) => {
  B.hips.position.y = B.hy + 0.1;
  B.hips.scale.set(0.84, 1.26, 0.84);
  B.torso.rotation.set(-0.04, -0.25, 0);
  B.head.rotation.set(-0.12, 0, 0);
  for (const s of [-1, 1]) {
    arm(s, [-0.2, 0, s * 2.45], s * 0.5, 0, [0, 0, 0], 1.8);
    legs2(B, s, -0.05, 0.1, -0.05, 0.16);
  }
  B.tail.rotation.set(0, 0.42, 0.6);
};
POSE8.parkour_out = (B, t, f, { arm }) => {
  const w = S3(t * 6.2832);
  B.hips.position.y = B.hy + 0.1;
  B.torso.rotation.set(-0.25, 0, 0.12 * w);
  B.head.rotation.set(-0.15, 0, -0.12 * w);
  for (const s of [-1, 1]) {
    arm(s, [-0.5 + 0.5 * w * s, 0, s * (2.05 + 0.35 * w * s)], s * 0.8, 0, [0, 0, 0], 1.6);
    legs2(B, s, -0.75 + 0.55 * w * s, 0.95 - 0.4 * w * s, 0.1, 0.3);
  }
  B.tail.rotation.set(0, 0.42, 0.4 * w);
};

// ../../home/user/f6/n3/poses/race.js
import { T as T10, ITEM as ITEM5, put as put6, G as G4 } from "../monkey.js";
import { POSE as POSE10, SK as SK2 } from "../m16.js";
import { sph as sph3, ell as ell6, cap as cap5, box as box3, tor as tor3, U as U6, SUB, INT as INT2, OFF, MIR as MIR2, chain as chain4, cl as cl3 } from "../sdf.js";

// ../../home/user/f6/n3/poses/race-fun.js
import { T as T9, put as put5, G as G3 } from "../monkey.js";
import { POSE as POSE9, SK } from "../m16.js";
import { sph as sph2, ell as ell5, cap as cap4, tor as tor2, U as U5, INT, chain as chain3 } from "../sdf.js";
var FHIDE = { e: /* @__PURE__ */ new Set([]), m: /* @__PURE__ */ new Set(["nk_galband", "nk_surgical", "nk_skull", "bd_thor", "sm_menpo", "fs_mask", "wz_beard", "uqc_mask"]) };
var Q0 = { teeth: 0, mis: [0, 0, 0, 0] };
var FUN = {
  cross: { own: 1, need: "em", f: { ...Q0, smile: -0.4, brow: 0.05 } },
  scream: { own: 1, need: "em", f: { ...Q0, smile: -3.5, brow: 0.13 } },
  pop: { own: 1, need: "em", f: { ...Q0, smile: -3.5, brow: 0.02, lid: 0 } },
  puff: { own: 1, need: "em", f: { ...Q0, smile: -3.5, brow: 0.06 } },
  lick: { need: "m", f: { smile: 0.9, teeth: 0, lid: 0.42, mis: [0.9, 0.8, 0, 0] } },
  grin: { need: "m", f: { smile: 1, teeth: 0.3, lid: 1, brow: 0.1 } },
  yell: { need: "m", f: { ...Q0, smile: -3.5, brow: 0.1, lid: 1 } },
  dizzy: { own: 1, need: "e", f: { ...Q0, smile: -0.7, brow: 0.05 } },
  side: { own: 1, need: "e", f: { ...Q0, smile: -3.5, brow: 0.1 } },
  flail: { need: "", f: { smile: 0.9, teeth: 0.3, brow: 0.1 } },
  tongue: { own: 1, need: "m", f: { ...Q0, smile: -3.5, brow: 0.08, lid: 1 } },
  lips: { need: "m", f: { ...Q0, smile: -3.5, lid: 0.22, brow: 0.04 } }
};
var INK = "#1d1230";
var TNG = "#ff5f86";
var DARK = "#5a0a1c";
var funParts = (B, q) => {
  const n = q.fun, H = B.head, N = { ...SK[q.kind] || SK[""] || {}, ...q.col || {} }, skin = N.skin || "#f3c391", bc = N.brow || "#" + new T9.Color(N.fur || "#6b4326").multiplyScalar(0.42).getHexString(), E = !q.eyes && !FHIDE.e.has(q.hat), MZ_ = N.mz && !FHIDE.m.has(q.neck) ? G3(H, 0, 0, N.mz) : null, P = (k, f, b, s, c, o) => put5(MZ_ && (n === "tongue" && /^[lud]/.test(k) || n === "cross" && k === "l") ? MZ_ : H, "fn" + n + k, f, b, s, c, o);
  if (!FUN[n]) return;
  const eye = (s, x, y, z, r, dx, dy, pr) => {
    P("e" + s, ell5([x, y, z], [r, r * 1.08, r * 0.92]), [x - r - 0.05, y - r - 0.06, z - r, x + r + 0.05, y + r + 0.06, z + r + 0.05], 0.028, "#ffffff", { g: 0.5, m: 0.01, o: 0.03 });
    const k = Math.sqrt(Math.max(0.05, 1 - dx * dx - dy * dy));
    P("p" + s, ell5([x + dx * r * 0.93, y + dy * r, z + k * r * 0.9], [pr, pr * 1.1, pr * 0.55]), [x + dx * r - pr * 1.3, y + dy * r - pr * 1.4, z + k * r * 0.9 - pr, x + dx * r + pr * 1.3, y + dy * r + pr * 1.4, z + k * r * 0.9 + pr], 0.014, INK, { no: 1, g: 0.6, m: 0.01 });
  }, brow = (dy, tilt, gap = 0) => {
    for (const s of [-1, 1]) P("b" + s, chain3([[s * (0.09 + gap), 0.26 + dy - tilt, 0.7], [s * (0.24 + gap), 0.33 + dy, 0.66], [s * (0.42 + gap), 0.25 + dy + tilt * 0.6, 0.52]], (i) => 0.036), [-0.62, 0.05 + dy - Math.abs(tilt), 0.4, 0.62, 0.5 + dy + Math.abs(tilt), 0.8].map((v, i) => i === 0 ? s < 0 ? -0.62 : 0 : i === 3 ? s < 0 ? 0 : 0.62 : v), 0.022, bc, { o: 0.022 });
  }, eyes = (r, a, b, pr = 0.055, up = 0, bd = 0, bt = 0) => {
    if (E) {
      brow(bd, bt);
      eye(-1, -0.245, 0 + up, 0.64, r, ...a, pr);
      eye(1, 0.245, 0 + up, 0.64, r, ...b, pr);
    }
  }, mouth2 = (rx, ry, y = -0.5, tn = 1) => {
    const M_ = N.mz && !FHIDE.m.has(q.neck) ? G3(H, 0, 0, N.mz) : H, P2 = (k, f, b, s, c, o) => put5(M_, "fn" + n + k, f, b, s, c, o);
    P2("m", ell5([0, y, 0.775], [rx, ry, 0.18]), [-rx - 0.06, y - ry - 0.06, 0.45, rx + 0.06, y + ry + 0.06, 1.05], 0.026, DARK, { no: 0, o: 0.032 });
    P2("t", INT(0.03, ell5([0, y + 0.02, 0.8], [rx * 0.9, ry * 0.92, 0.2]), (a, b) => y + ry * 0.45 - b), [-rx, y, 0.45, rx, y + ry + 0.05, 1.08], 0.022, "#ffffff", { no: 1, g: 0.4, m: 0.01 });
    if (tn) P2("g", ell5([0, y - ry * 0.52, 0.835], [rx * 0.66, ry * 0.42, 0.15]), [-rx, y - ry * 1.1, 0.5, rx, y, 1.06], 0.024, TNG, { no: 1, g: 0.45, m: 0.01 });
  }, tongue = (C7, r, k = "l") => {
    const X = C7.map((p) => p[0]), Y = C7.map((p) => p[1]), Z = C7.map((p) => p[2]), e = r * 1.7;
    P(k, chain3(C7, () => r), [Math.min(...X) - e, Math.min(...Y) - e, Math.min(...Z) - e, Math.max(...X) + e, Math.max(...Y) + e, Math.max(...Z) + e], 0.03, TNG, { g: 0.5, m: 0.01, o: 0.032 });
  }, drop = (x, y, z, r, k) => P("d" + k, U5(0.05, sph2([x, y, z], r), cap4([x, y, z], [x - 0.02, y + r * 2.1, z], r * 0.75, 0.012)), [x - r * 1.5, y - r * 1.5, z - r * 1.5, x + r * 1.5, y + r * 2.6, z + r * 1.5], 0.022, "#8fdcff", { g: 0.52, m: 0.01, o: 0.022 });
  if (n === "cross") {
    eyes(0.235, [0.62, -0.28], [-0.62, -0.28], 0.075, 0, 0.02);
    tongue([[0.02, -0.5, 0.8], [0.05, -0.6, 0.97], [0.08, -0.78, 1], [0.1, -0.93, 0.95]], 0.115);
  }
  if (n === "scream") {
    eyes(0.26, [0.05, 0], [-0.05, 0], 0.04, 0.03, 0.1, -0.09);
    mouth2(0.26, 0.3, -0.6);
  }
  if (n === "yell") mouth2(0.26, 0.3, -0.6);
  if (n === "pop") {
    if (E) brow(0.2, -0.06, 0.03);
    if (E) for (const s of [-1, 1]) {
      const x = s * 0.26, a = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40, w = t * 6.283 * 3.5;
        a.push([x + s * t * 0.16 + Math.cos(w) * 0.085, 0.02 + t * 0.16 + Math.sin(w) * 0.085, 0.62 + t * 0.62]);
      }
      P("h" + s, ell5([x, 0.01, 0.6], [0.18, 0.2, 0.1]), [x - 0.25, -0.25, 0.4, x + 0.25, 0.27, 0.8], 0.024, "#7a2a3a", { o: 0.026 });
      P("s" + s, chain3(a, () => 0.026), [x - 0.35, -0.2, 0.5, x + 0.35, 0.42, 1.35], 0.022, "#aab2c8", { g: 0.55, o: 0.02 });
      eye(s, x + s * 0.18, 0.2, 1.36, 0.235, s * 0.15, -0.1, 0.06);
    }
    mouth2(0.18, 0.17, -0.52);
  }
  if (n === "puff") {
    eyes(0.215, [0, 0.62], [0, 0.62], 0.07, 0, 0.07, -0.05);
    for (const s of [-1, 1]) P("c" + s, ell5([s * 0.47, -0.4, 0.42], [0.34, 0.3, 0.36]), [s * 0.47 - 0.4, -0.76, 0, s * 0.47 + 0.4, -0.04, 0.85], 0.034, skin, { o: 0.03 });
    const g = G3(H, 0, -0.46, 0.93 + (N.mz || 0));
    g.rotation.x = 1.45;
    put5(g, "fnpuffo", tor2([0, 0, 0], 0.075, 0.05), [-0.16, -0.08, -0.16, 0.16, 0.08, 0.16], 0.022, "#e2607a", { o: 0.026 });
    drop(-0.72, 0.42, 0.42, 0.085, 1);
    drop(0.78, 0.3, 0.38, 0.075, 2);
  }
  if (n === "lick") tongue([[0.1, -0.44, 0.86], [0.3, -0.42, 0.96], [0.48, -0.3, 0.88], [0.56, -0.12, 0.74]], 0.105);
  if (n === "grin") drop(0.74, 0.34, 0.4, 0.085, 1);
  if (n === "dizzy" && E) for (const s of [-1, 1]) {
    eye(s, s * 0.245, 0, 0.64, 0.235, 0, 0, 0.02);
    const a = [];
    for (let i = 0; i <= 46; i++) {
      const t = i / 46, w = s * t * 6.283 * 2.6, R = 0.02 + t * 0.165, X = Math.cos(w) * R, Y = Math.sin(w) * R * 1.05;
      a.push([s * 0.245 + X, Y, 0.64 + 0.216 * Math.sqrt(Math.max(0, 1 - (X * X + Y * Y) / 0.0552)) + 8e-3]);
    }
    P("w" + s, chain3(a, () => 0.017), [s * 0.245 - 0.25, -0.25, 0.6, s * 0.245 + 0.25, 0.25, 0.92], 0.014, INK, { no: 1 });
  }
  if (n === "side") {
    eyes(0.245, [-0.75, 0], [-0.75, 0], 0.075, 0, 0.04, -0.07);
    if (!FHIDE.m.has(q.neck) && !FHIDE.m.has(q.hat)) mouth2(0.12, 0.13, -0.5, 0);
    drop(0.74, 0.36, 0.4, 0.085, 1);
  }
  if (n === "tongue") {
    eyes(0.235, [-0.35, 0.05], [-0.35, 0.05], 0.075, 0, 0.06, 0);
    mouth2(0.21, 0.16, -0.5, 0);
    const a = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      a.push([0, -0.5 + Math.sin(t * 3.14) * 0.1 + t * 0.1 + Math.sin(t * 11) * 0.03, 0.76 + t * (q.funL || 1.6)]);
    }
    tongue(a, 0.115);
    const e = a[14];
    P("u", ell5([0, e[1] + 0.02, e[2] + 0.02], [0.17, 0.11, 0.17]), [-0.22, e[1] - 0.16, e[2] - 0.22, 0.22, e[1] + 0.2, e[2] + 0.24], 0.028, TNG, { g: 0.5, m: 0.01, o: 0.032 });
    drop(0, a[8][1] - 0.26, a[8][2], 0.05, 1);
  }
  if (n === "lips") {
    const L22 = q.funL || 1.3;
    P("k", U5(0.05, cap4([0, -0.48, 0.72], [0, -0.4, 0.72 + L22], 0.11, 0.17)), [-0.24, -0.75, 0.55, 0.24, -0.1, 0.95 + L22], 0.03, "#ff3d5e", { g: 0.5, m: 0.01, o: 0.032 });
    const g = G3(H, 0, -0.4, 0.8 + L22);
    g.rotation.x = 1.52;
    put5(g, "fnlipR", tor2([0, 0, 0], 0.15, 0.085), [-0.27, -0.12, -0.27, 0.27, 0.12, 0.27], 0.026, "#ff5a78", { g: 0.5, m: 0.01, o: 0.032 });
    put5(g, "fnlipD", ell5([0, 0, 0], [0.12, 0.03, 0.12]), [-0.15, -0.06, -0.15, 0.15, 0.06, 0.15], 0.026, DARK, { no: 1 });
  }
};
var add = (B) => {
  if (!B.fnD) {
    B.fnD = 1;
    const q = B.q;
    funParts(B, q);
    if (FUN[q.fun].own && !q.eyes && !FHIDE.e.has(q.hat)) B.q = { ...q, eyes: "fun_none" };
  }
};
POSE9.fun_stand = (B, t, f, { arm }) => {
  add(B);
  const n = B.q.fun, A3 = (s, r, b, d) => arm(s, r, b, d);
  B.head.rotation.set(-0.04, 0, n === "flail" ? 0.22 : -0.09);
  const up = n === "scream" || n === "flail" || n === "yell" || n === "pop";
  for (const s of [-1, 1]) if (up) A3(s, [-0.3, 0, s * 2.25], -s * 0.9, 0);
  if (n === "flail") {
    B["leg-1"].rotation.set(-0.9, 0, -0.3);
    B.hips.position.y += 0.3;
  }
};
POSE9.fun_stand.held = 1;
POSE9.fun_drive = (B, t, f, h) => {
  add(B);
  POSE9.race_drive(B, t, f, h);
  if (f.hy) B.head.rotateY(f.hy);
};
POSE9.fun_drive.held = 1;
POSE9.fun_run = (B, t, f, { arm }) => {
  add(B);
  B.torso.rotation.set(0.2, 0, 0);
  B.head.rotation.set(-0.14, 0, 0);
  B.hips.position.y += 0.2;
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-s * 1.05, 0, s * 0.1);
    B["shin" + s].rotation.set(s < 0 ? 1 : 0.15, 0, 0);
    B["foot" + s].rotation.set(s < 0 ? 0.3 : -0.25, s * 0.15, 0);
    arm(s, [s * 1.1, 0, s * 0.55], -s * 0.9, -s * 0.6);
  }
};
POSE9.fun_run.held = 1;

// ../../home/user/f6/n3/poses/race.js
var L3 = Math.hypot;
var wheel = (r, w) => (x, y, z) => {
  const a = L3(y, z) - r + 0.1, b = Math.abs(x) - w + 0.1;
  return L3(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 0.1;
};
var hull0 = U6(0.3, box3([0, 0.62, -0.75], [0.98, 0.3, 1.35], 0.26), cap5([0, 0.62, 0.5], [0, 0.5, 1.95], 0.62, 0.34), MIR2(box3([1.02, 0.5, -0.3], [0.28, 0.24, 0.85], 0.2)));
var pit = U6(0.1, ell6([0, 1.08, -0.42], [0.74, 0.78, 0.98]), box3([0, 1.05, 0.3], [0.52, 0.42, 0.4], 0.2));
var hull = SUB(0.07, hull0, pit);
var kart = (p, c, k = "rcK") => {
  const D2 = "#23202f", W = "#fff3df", Y = "#ffbf1f";
  put6(p, k + "hull", hull, [-1.45, 0.12, -2.3, 1.45, 1.35, 2.45], 0.055, c, { g: 0.42, o: 0.05 });
  put6(p, k + "seat", INT2(0.04, OFF(pit, 0.02), OFF(hull0, -0.1)), [-0.95, 0.2, -1.55, 0.95, 1.02, 0.85], 0.06, "#3a2430", { no: 1 });
  put6(p, k + "strp", INT2(0.02, OFF(hull, 0.035), (x, y, z) => Math.max(Math.abs(x) - 0.2, 0.75 - z, z - 2.05, 0.55 - y)), [-0.3, 0.4, 0.6, 0.3, 1.35, 2.2], 0.04, W, { no: 1, g: 0.3 });
  for (const s of [-1, 1]) {
    put6(p, k + "pod" + s, INT2(0.02, OFF(hull, 0.04), (x, y, z) => Math.max(Math.abs(z + 0.3) - 0.42, 0.9 - Math.abs(x), x * s < 0 ? 1 : -1, 0.4 - y)), [s * 1.05 - 0.5, 0.3, -0.85, s * 1.05 + 0.5, 1, 0.25], 0.045, W, { no: 1, g: 0.3 });
    for (const [z, r, w, x] of [[1.42, 0.46, 0.21, 1.13], [-1.5, 0.6, 0.28, 1.22]]) {
      const g2 = G4(p, s * x, r, z);
      put6(g2, k + "wh" + r, wheel(r, w), [-0.45, -0.75, -0.75, 0.45, 0.75, 0.75], 0.06, D2, { o: 0.045, g: 0.1 });
      const h = G4(g2, s * w, 0, 0);
      put6(h, k + "hb" + r, (x2, y, z2) => {
        const a = Math.atan2(y, z2), q = L3(y, z2) - r * (0.52 + 0.1 * Math.cos(a * 5));
        return Math.max(q, Math.abs(x2) - 0.05) * 0.8;
      }, [-0.12, -0.5, -0.5, 0.12, 0.5, 0.5], 0.045, Y, { g: 0.5, m: 0.4, o: 0.025 });
    }
    put6(p, k + "li" + s, ell6([s * 0.34, 0.6, 2.06], [0.17, 0.19, 0.14]), [s * 0.34 - 0.25, 0.35, 1.85, s * 0.34 + 0.25, 0.85, 2.3], 0.035, "#fff6b8", { g: 0.6, m: 0.01, o: 0.03 });
    put6(p, k + "ex" + s, U6(0.02, cap5([s * 0.62, 0.72, -1.95], [s * 0.66, 0.8, -2.62], 0.14, 0.19)), [s * 0.65 - 0.35, 0.45, -2.95, s * 0.65 + 0.35, 1.1, -1.7], 0.045, "#aeb6cc", { g: 0.6, o: 0.035 });
    put6(p, k + "st" + s, cap5([s * 0.72, 0.75, -1.85], [s * 0.78, 1.42, -2.15], 0.075), [s * 0.75 - 0.2, 0.6, -2.35, s * 0.75 + 0.2, 1.6, -1.7], 0.04, D2, { o: 0.03 });
  }
  put6(p, k + "bump", U6(0.05, chain4([[-1.05, 0.36, 1.85], [-0.62, 0.34, 2.32], [0, 0.34, 2.48], [0.62, 0.34, 2.32], [1.05, 0.36, 1.85]], () => 0.12)), [-1.25, 0.15, 1.65, 1.25, 0.55, 2.7], 0.05, Y, { g: 0.55, m: 0.3, o: 0.04 });
  put6(p, k + "wing", box3([0, 1.5, -2.22], [1.3, 0.075, 0.36], 0.06), [-1.42, 1.35, -2.68, 1.42, 1.66, -1.8], 0.05, c, { g: 0.4, o: 0.05 });
  for (const s of [-1, 1]) put6(p, k + "we" + s, box3([s * 1.3, 1.48, -2.22], [0.07, 0.26, 0.42], 0.05), [s * 1.3 - 0.2, 1.15, -2.75, s * 1.3 + 0.2, 1.85, -1.7], 0.045, W, { g: 0.3, o: 0.045 });
  const g = G4(p, 0, 1.18, 0.56);
  g.rotation.x = -1.05;
  put6(g, k + "sw", U6(0.03, tor3([0, 0, 0], 0.36, 0.07), box3([0, 0, 0], [0.33, 0.04, 0.06], 0.03)), [-0.5, -0.12, -0.5, 0.5, 0.12, 0.5], 0.035, D2, { o: 0.03 });
  put6(p, k + "ws", chain4([[-0.66, 0.98, 0.62], [-0.5, 1.18, 0.86], [0, 1.27, 0.98], [0.5, 1.18, 0.86], [0.66, 0.98, 0.62]], () => 0.075), [-0.85, 0.8, 0.45, 0.85, 1.42, 1.15], 0.04, "#8fe3ff", { g: 0.6, m: 0.01, o: 0.035 });
};
ITEM5.rc_car = (B, q) => {
  if (B.side !== 1) return;
  const o = G4(B.root, 0, 0, 0);
  o.scale.setScalar(1 / ((SK2[q.kind] || {}).size || 1));
  kart(o, q.car || "#e2453c");
};
var pos = (B, f, { reach }) => {
  const k = 1 / B.root.scale.x, h = f.honk || 0, d = f.dizzy || 0, sd = f.sd || 1, th = f.th || 0, cx = -Math.sin(th), cz = Math.cos(th);
  B.hips.position.set(h * sd * 0.42, 0.62 * k - 0.1, -0.52 * k);
  for (const s of [-1, 1]) B["leg" + s].visible = false;
  B.tail.rotation.set(-0.7, 0.42, 0.1);
  const up = (o, a, yaw = 0, z = 0) => {
    const q = new T10.Quaternion().setFromUnitVectors(new T10.Vector3(0, 1, 0), new T10.Vector3(-a * cx, 1, -a * cz).normalize());
    o.quaternion.copy(q).multiply(new T10.Quaternion().setFromEuler(new T10.Euler(0, yaw, z)));
  };
  up(B.torso, 0.1, 0, -h * sd * 0.3 + d * 0.12 * Math.sin(th * 3));
  up(B.head, 0.42, h * sd * 0.25, -h * sd * 0.12 + d * 0.28 * Math.cos(th * 2));
  for (const o of B.held || []) {
    const s = o.sd, w = new T10.Vector3(s * 0.4 * k, 1.36 * k, 0.52 * k);
    if (h && s === -sd) w.set(0, 1.42 * k, 0.6 * k);
    if (d) w.set(s * 1.35 * k, (1.9 + 0.2 * s) * k, 0.1 * k);
    B.root.updateMatrixWorld(true);
    o.position.copy(B.torso.worldToLocal(B.root.localToWorld(w)));
    o.rotation.set(-0.5, s * 0.5, -s * 0.55);
    B.root.updateMatrixWorld(true);
    reach(s, o.w1.getWorldPosition(new T10.Vector3()));
  }
};
POSE10.race_drive = (B, t, f, h) => pos(B, f, h);
POSE10.race_drive.held = 1;

// ../../home/user/f6/n3/poses/swing.js
import { T as T11, ITEM as ITEM6 } from "../monkey.js";
import { POSE as POSE11 } from "../m16.js";
ITEM6.sw_grip = () => {
};
POSE11.swing_hang = (B, t, f, { reach }) => {
  const w = t * 2 - 1;
  B.torso.rotation.set(-0.16 * w, 0, 0);
  B.head.rotation.set(-0.2 + 0.12 * w, -0.12, 0);
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-0.35 - 0.75 * w - 0.16 * s, 0, s * 0.12);
    B["shin" + s].rotation.set(0.75 - 0.45 * w + 0.12 * s, 0, 0);
    B["foot" + s].rotation.set(0.3, 0, 0);
  }
  B.tail.rotation.set(-0.5 + 0.35 * w, 0.42, 0.3 * w);
  for (const o of B.held || []) {
    const s = o.sd;
    o.position.set(s > 0 ? -0.75 : -1.3, s > 0 ? 3.3 : 2.72, s > 0 ? 0.88 : 1.1);
    o.rotation.set(0.16 * w, s > 0 ? -0.5 : 0.5, 0);
    B.root.updateMatrixWorld(true);
    const w1 = o.w1.getWorldPosition(new T11.Vector3()), a = B["arm" + s];
    reach(s, w1);
    a.scale.y = Math.max(1, a.parent.worldToLocal(w1.clone()).sub(a.position).length() / a.L * 0.93);
  }
};
POSE11.swing_hang.held = 1;
POSE11.swing_fly = (B, t, f, { arm }) => {
  const u = 1 - t;
  B.torso.rotation.set(0.34 * u - 0.1 * t, 0, 0);
  B.head.rotation.set(-0.34 * u + 0.05, -0.1, 0);
  for (const s of [-1, 1]) {
    arm(s, s > 0 ? [-2.5 + 0.5 * t, 0, 0.25 + 0.55 * t] : [-1.5 * u - 2.2 * t, 0, -0.45 - 0.45 * t], s * 0.35, 0, [0, 0, 0], 2.1);
    B["leg" + s].rotation.set(s > 0 ? -1.05 + 0.2 * t : 0.35 - 0.5 * t, 0, s * (0.12 + 0.26 * t));
    B["shin" + s].rotation.set(s > 0 ? 1.15 - 0.5 * t : 0.8, 0, 0);
    B["foot" + s].rotation.set(0.35, 0, 0);
  }
  B.tail.rotation.set(-0.8, 0.42, 0.25);
};

// ../../home/user/f6/n3/poses/ship.js
import { T as T12, ITEM as ITEM7, put as put7, G as G5 } from "../monkey.js";
import { POSE as POSE12, SK as SK3 } from "../m16.js";
import { sph as sph4, box as box4, tor as tor4 } from "../sdf.js";
import { lathe as lathe2 } from "../lib.js";
POSE12.ship_float = (B, t, f, { arm }) => {
  B.torso.rotation.set(0.06, 0, 0.04);
  B.head.rotation.set(0.1, 0, -0.05);
  for (const s of [-1, 1]) {
    arm(s, [-0.35, 0, s * 1.05], s * 0.55, 0, [0, 0, 0], 1.7);
    B["leg" + s].rotation.set(-0.75 + (s > 0 ? 0.2 : 0), 0, s * 0.42);
  }
};
POSE12.ship_throw = (B, t, f, { arm }) => {
  B.torso.rotation.set(0.12, 0, -0.12);
  B.head.rotation.set(0.14, 0, 0.12);
  arm(-1, [-0.45, 0, -2.15], -0.55, 0, [0, 0, 0], 1.7);
  arm(1, [-0.9, 0, 0.75], 0.9, 0, [0, 0, 0], 1.7);
  for (const s of [-1, 1]) B["leg" + s].rotation.set(-0.6 + s * 0.25, 0, s * 0.5);
};
ITEM7.ship_wc = (B, q) => {
  if (B.side !== 1) return;
  const o = G5(B.root, 0, 0, 0);
  o.scale.setScalar(1 / ((SK3[q.kind] || {}).size || 1));
  const W = "#dfe6f2", L5 = Math.hypot;
  put7(o, "wcF", lathe2([[0.72, -0.05], [0.78, 0.12], [0.5, 0.42], [0.52, 0.75], [0.98, 1.2], [1.08, 1.45]]), [-1.3, -0.2, -1.3, 1.3, 1.6, 1.3], 0.055, W, { g: 0.5, m: 0.01, o: 0.055 });
  put7(o, "wcS", tor4([0, 1.5, 0], 0.86, 0.17), [-1.15, 1.25, -1.15, 1.15, 1.75, 1.15], 0.055, "#ffb52e", { g: 0.5, m: 0.01, o: 0.05 });
  put7(o, "wcT", box4([0, 2.05, -1.22], [1.05, 0.78, 0.34], 0.12), [-1.25, 1.1, -1.75, 1.25, 3, -0.7], 0.06, W, { g: 0.5, m: 0.01, o: 0.055 });
  put7(o, "wcL", box4([0, 2.9, -1.22], [1.16, 0.11, 0.42], 0.08), [-1.35, 2.7, -1.8, 1.35, 3.12, -0.6], 0.055, "#ffffff", { g: 0.5, m: 0.01, o: 0.05 });
  put7(o, "wcB", sph4([0.55, 3.06, -1.2], 0.15), [0.3, 2.85, -1.45, 0.8, 3.3, -0.95], 0.04, "#ff4a5a", { g: 0.5, m: 0.01, o: 0.035 });
  const r = G5(o, -1.55, 1.75, -0.35);
  r.rotation.z = 0.1;
  put7(r, "wcR", (x, y, z) => {
    const d = L5(y, z);
    return Math.max(d - 0.42, 0.13 - d, Math.abs(x) - 0.3) - 0.03;
  }, [-0.45, -0.55, -0.55, 0.45, 0.55, 0.55], 0.045, "#ffffff", { g: 0.1, o: 0.045 });
  put7(r, "wcP", (x, y, z) => Math.max(Math.abs(y + 0.36 - 0.22 * Math.sin((z + 0.3) * 2.6) * Math.min(1, Math.max(0, -z))) - 0.035, Math.abs(x) - 0.27, z - 0.1, -3.3 - z) * 0.7, [-0.4, -0.9, -3.45, 0.4, 0.2, 0.2], 0.05, "#ffffff", { g: 0.1, o: 0.04 });
  const n = G5(o, 0, 2.55, 1.78);
  n.rotation.x = -0.3;
  for (const s of [-1, 1]) {
    const h = G5(n, 0, 0, 0);
    h.rotation.y = -s * 0.3;
    put7(h, "wcN" + s, box4([s * 0.66, 0, 0], [0.66, 0.62, 0.05], 0.03), [s * 0.66 - 0.8, -0.75, -0.14, s * 0.66 + 0.8, 0.75, 0.14], 0.035, "#f3ecd6", { g: 0.05, o: 0.035 });
    for (const z of [-1, 1]) {
      put7(h, "wcNh" + s + z, box4([s * 0.62, 0.42, z * 0.075], [0.46, 0.075, 0.012], 0.01), [s * 0.62 - 0.55, 0.3, z * 0.075 - 0.06, s * 0.62 + 0.55, 0.55, z * 0.075 + 0.06], 0.024, "#3a3450", { no: 1 });
      for (let i = 0; i < 4; i++) put7(h, "wcNl" + s + z + i, box4([s * (i > 1 && s > 0 ? 0.4 : 0.62), 0.2 - i * 0.17, z * 0.075], [i > 1 && s > 0 ? 0.22 : 0.44, 0.028, 0.012], 0.01), [s * 0.62 - 0.55, 0.1 - i * 0.17, z * 0.075 - 0.06, s * 0.62 + 0.55, 0.3 - i * 0.17, z * 0.075 + 0.06], 0.022, "#9a93a4", { no: 1 });
    }
  }
  put7(n, "wcNb", box4([0.86, -0.24, 0.085], [0.2, 0.18, 0.012], 0.01), [0.6, -0.5, 0, 1.1, 0, 0.16], 0.024, "#ffbe2e", { no: 1 });
};
POSE12.ship_wc = (B, t, f, { reach }) => {
  const k = 1 / B.root.scale.x;
  B.hips.position.set(0, 1.92 * k, 0.28);
  B.torso.rotation.set(0.1, 0, 0);
  B.head.rotation.set(-0.02, 0, 0.1);
  B.tail && B.tail.rotation.set(-0.5, 0.5, 0);
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-1.25, s * 0.35, s * 0.3);
    B["shin" + s] && B["shin" + s].rotation.set(0.95, 0, 0);
  }
  for (const o of B.held || []) {
    const s = o.sd;
    B.root.updateMatrixWorld(true);
    o.position.copy(B.torso.worldToLocal(B.root.localToWorld(new T12.Vector3(s * 1.22 * k, 2.38 * k, 1.52 * k))));
    o.rotation.set(-0.3, s * 0.4, 0);
    B.root.updateMatrixWorld(true);
    reach(s, o.w1.getWorldPosition(new T12.Vector3()));
  }
};
POSE12.ship_wc.held = 1;

// ../../home/user/f6/n3/poses/socc.js
import { T as T13, ITEM as ITEM8, put as put8, G as G6 } from "../monkey.js";
import { POSE as POSE13, SK as SK4 } from "../m16.js";
import { sph as sph5, ell as ell7, cap as cap6, box as box5, tor as tor5, U as U7, SUB as SUB2, INT as INT3, OFF as OFF2, MIR as MIR3, chain as chain5 } from "../sdf.js";
var L4 = Math.hypot;
var wheel2 = (r, w) => (x, y, z) => {
  const n = 0.045 * Math.max(0, Math.cos(Math.atan2(y, z) * 11)), a = L4(y, z) - r + 0.12 - n, b = Math.abs(x) - w + 0.12;
  return (L4(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 0.12) * 0.9;
};
var pit2 = box5([0, 1.42, -0.45], [0.8, 0.92, 1.02], 0.25);
var jeep = (p, c, k = "scJ") => {
  const D2 = "#23202f", W = "#fff3df", Y = "#ffbf1f", S12 = "#aeb6cc";
  put8(p, k + "b", SUB2(0.06, U7(0.1, box5([0, 0.98, -0.35], [1.12, 0.46, 1.72], 0.2), box5([0, 0.92, 1.45], [1, 0.4, 0.8], 0.22)), pit2), [-1.3, 0.35, -2.25, 1.3, 1.65, 2.4], 0.055, c, { g: 0.42, o: 0.055 });
  put8(p, k + "s", INT3(0.04, OFF2(pit2, 0.02), box5([0, 0.95, -0.45], [0.95, 0.3, 1.2], 0.1)), [-0.98, 0.5, -1.7, 0.98, 1.2, 0.8], 0.06, "#3a2430", { no: 1 });
  put8(p, k + "h", box5([0, 1.3, 1.45], [0.42, 0.1, 0.72], 0.06), [-0.6, 1.1, 0.6, 0.6, 1.5, 2.3], 0.05, W, { no: 1, g: 0.3 });
  for (const s of [-1, 1]) {
    for (const z of [1.35, -1.35]) {
      const g2 = G6(p, s * 1.28, 0.68, z);
      put8(g2, k + "w", wheel2(0.7, 0.32), [-0.45, -0.82, -0.82, 0.45, 0.82, 0.82], 0.06, D2, { o: 0.05, g: 0.1 });
      const h = G6(g2, s * 0.31, 0, 0);
      put8(h, k + "u", (x, y, z2) => Math.max(L4(y, z2) - 0.34, Math.abs(x) - 0.06) * 0.8, [-0.12, -0.45, -0.45, 0.12, 0.45, 0.45], 0.05, S12, { g: 0.55, o: 0.03 });
      put8(p, k + "f" + s + z, INT3(0.05, OFF2((x, y, q) => L4(y - 0.68, q - z) - 0.92, 0), (x, y, q) => 0.62 - L4(y - 0.68, q - z) + 0.16, (x, y) => Math.max(1.02 - y, Math.abs(x - s * 1.24) - 0.36)), [s * 1.24 - 0.5, 0.9, z - 1.1, s * 1.24 + 0.5, 1.75, z + 1.1], 0.055, W, { g: 0.3, o: 0.045 });
    }
    put8(p, k + "l" + s, ell7([s * 0.62, 1.02, 2.24], [0.21, 0.21, 0.12]), [s * 0.62 - 0.3, 0.7, 2.05, s * 0.62 + 0.3, 1.35, 2.45], 0.04, "#fff6b8", { g: 0.6, m: 0.01, o: 0.035 });
  }
  put8(p, k + "r", chain5([[-0.98, 1.1, -1.62], [-0.92, 2.25, -1.74], [-0.55, 2.5, -1.76], [0.55, 2.5, -1.76], [0.92, 2.25, -1.74], [0.98, 1.1, -1.62]], () => 0.12), [-1.2, 0.9, -2, 1.2, 2.75, -1.4], 0.05, S12, { g: 0.55, o: 0.045 });
  const t = G6(p, 0, 1.05, -2.28);
  t.rotation.y = Math.PI / 2;
  put8(t, k + "x", wheel2(0.58, 0.24), [-0.4, -0.72, -0.72, 0.4, 0.72, 0.72], 0.06, D2, { o: 0.05 });
  put8(p, k + "y", ell7([0, 1.05, -2.54], [0.3, 0.3, 0.1]), [-0.45, 0.7, -2.75, 0.45, 1.4, -2.35], 0.05, Y, { g: 0.4, o: 0.03 });
  put8(p, k + "g", U7(0.03, chain5([[-1, 0.62, 2.42], [1, 0.62, 2.42]], () => 0.13), chain5([[-0.55, 0.5, 2.5], [-0.5, 1.25, 2.45], [0.5, 1.25, 2.45], [0.55, 0.5, 2.5]], () => 0.09)), [-1.2, 0.35, 2.2, 1.2, 1.5, 2.75], 0.05, Y, { g: 0.55, m: 0.3, o: 0.045 });
  const g = G6(p, 0, 1.3, 0.56);
  g.rotation.x = -1.05;
  put8(g, k + "q", U7(0.03, tor5([0, 0, 0], 0.36, 0.07), box5([0, 0, 0], [0.33, 0.04, 0.06], 0.03)), [-0.5, -0.12, -0.5, 0.5, 0.12, 0.5], 0.035, D2, { o: 0.03 });
  put8(p, k + "z", chain5([[-0.86, 1.32, 0.72], [-0.8, 1.78, 0.62], [0.8, 1.78, 0.62], [0.86, 1.32, 0.72]], () => 0.075), [-1, 1.15, 0.45, 1, 1.95, 0.9], 0.045, "#8fe3ff", { g: 0.6, m: 0.01, o: 0.035 });
};
ITEM8.sc_car = (B, q) => {
  if (B.side !== 1) return;
  const o = G6(B.root, 0, 0, 0);
  o.scale.setScalar(1 / ((SK4[q.kind] || {}).size || 1));
  q.jeep ? jeep(o, q.car) : kart(o, q.car);
};
POSE13.socc_drive = (B, t, f, h) => {
  POSE13.race_drive(B, t, f, h);
  if (!f.gas) return;
  const y = Math.atan2(Math.sin(-(f.th || 0)), Math.cos(-(f.th || 0))), v = Math.max(-2.3, Math.min(2.3, y));
  B.head.quaternion.multiply(new T13.Quaternion().setFromAxisAngle(new T13.Vector3(0, 1, 0), v));
};
POSE13.socc_drive.held = 1;

// ../../home/user/f6/n3/poses/dash.js
import { T as T14 } from "../monkey.js";
import { POSE as POSE14 } from "../m16.js";
var S4 = Math.sin;
var C3 = Math.cos;
var PI3 = Math.PI;
var one = (B, s, a, b, c, z = 0.08) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(b, 0, 0);
  B["foot" + s].rotation.set(c, s * 0.1, 0);
};
var norm = (B) => {
  B.torso.scale.set(1, 1, 1);
  B.head.scale.set(1, 1, 1);
  if (B.hy0 != null) B.head.position.y = B.hy0;
  for (const s of [-1, 1]) {
    B["arm" + s].scale.set(1, 1, 1);
    B["hand" + s].scale.set(1, 1, 1);
  }
};
POSE14.dash_run = (B, t, f, { arm }) => {
  norm(B);
  const a = t * 2 * PI3;
  B.hips.position.y = B.hy + 0.1 + 0.13 * Math.abs(S4(a));
  B.torso.rotation.set(0.34 + 0.04 * S4(a * 2), S4(a) * 0.2, 0);
  B.head.rotation.set(-0.3 + 0.04 * S4(a * 2 + 0.6), -S4(a) * 0.16 - 0.08, 0);
  for (const s of [-1, 1]) {
    const w = S4(a + (s > 0 ? 0 : PI3)), k = Math.max(0, C3(a + (s > 0 ? 0 : PI3)));
    one(B, s, -0.18 - 1.02 * w, 0.28 + 1.25 * k + 0.25 * Math.max(0, -w), -0.1 + 0.45 * Math.max(0, -w));
    arm(s, [-0.15 + 0.95 * w, 0, s * 0.42], -s * 0.2, 0, [-0.9 - 0.3 * Math.max(0, -w), 0, 0], 1 + 0.08 * Math.abs(w));
  }
  B.tail.rotation.set(-0.35 + 0.12 * S4(a * 2), 0.35, 0.25 * S4(a));
  if (B.cape) B.cape.rotation.x = 0.95 + 0.14 * S4(a * 2);
};
POSE14.dash_duck = (B, t, f, { arm }) => {
  norm(B);
  const a = t * 2 * PI3;
  B.hips.position.y = B.hy * 0.66 + 0.04 * S4(a * 2);
  B.hips.scale.set(1.05, 0.9, 1.05);
  B.torso.rotation.set(0.88, S4(a) * 0.1, 0);
  B.head.rotation.set(-0.74, -0.05, 0);
  for (const s of [-1, 1]) {
    const w = S4(a + (s > 0 ? 0 : PI3)), k = Math.max(0, C3(a + (s > 0 ? 0 : PI3)));
    one(B, s, -1.15 - 0.55 * w, 1.45 + 0.55 * k, -0.25, 0.16);
    arm(s, [0.95 + 0.25 * w, 0, s * 0.55], -s * 0.3, 0, [-0.2, 0, 0], 1.1);
  }
  B.tail.rotation.set(-0.2, 0.35, 0.3 * S4(a));
  if (B.cape) B.cape.rotation.x = 0.5;
};
POSE14.dash_drag = (B, t, f, { arm }) => {
  norm(B);
  const w = S4(t * 2 * PI3);
  B.hips.position.y = B.hy + 0.05;
  B.torso.rotation.set(-0.1, -0.1, 0.06 * w);
  B.head.rotation.set(-0.2, -0.1, -0.08 * w);
  for (const s of [-1, 1]) {
    arm(s, [-0.35 + 0.2 * w * s, 0, s * (2.55 + 0.15 * w * s)], s * 0.4, 0, [0, 0, s * 0.3 * w], 1.55);
    one(B, s, -0.15 + 0.6 * w * s, 0.35 - 0.3 * w * s, 0.5, 0.16);
  }
  B.tail.rotation.set(-0.4, 0.4, 0.4 * w);
};
var fat0 = (B, t, f, o) => {
  const a = t * 2 * PI3, k = 1.62;
  B.hips.position.y = B.hy + 0.05 * Math.abs(S4(a));
  B.torso.rotation.set(-0.08, S4(a) * 0.1, S4(a) * 0.1);
  B.torso.scale.set(k, 1.12, k * 1.04);
  B.head.scale.set(1.06 / k, 0.95, 1.02 / k);
  if (B.hy0 == null) B.hy0 = B.head.position.y;
  B.head.position.y = B.hy0 - 0.14;
  B.head.rotation.set(0, -0.2, -S4(a) * 0.1);
  for (const s of [-1, 1]) {
    const w = S4(a + (s > 0 ? 0 : PI3));
    one(B, s, -0.1 - 0.65 * w, 0.3 + 0.6 * Math.max(0, -w), 0, 0.18);
    o.arm(s, [-0.3 + 0.35 * w, 0, s * 1.25], -s * 0.35, 0);
    B["arm" + s].scale.set(1 / k, 0.9, 1 / k);
    B["hand" + s].scale.set(1 / k, 1.05, 1 / k);
  }
};
POSE14.dash_fat = fat0;
POSE14.dash_big = (B, t, f, o) => {
  POSE14.dash_run(B, t, f, o);
  B.head.scale.set(1.62, 1.62, 1.62);
  B.head.rotation.x += 0.1;
};

// ../../home/user/f6/n3/poses/tag.js
import { T as T15 } from "../monkey.js";
import { POSE as POSE15 } from "../m16.js";
var S5 = Math.sin;
var legs3 = (B, a, k = 1) => {
  const h = Math.abs(S5(a + 0.5));
  B.hips.position.y = B.hy - 0.03 + h * 0.24 * k;
  B.hips.scale.set(1.04 - h * 0.08, 0.94 + h * 0.11, 1.04 - h * 0.08);
  for (const s of [-1, 1]) {
    const v = S5(a) * s, l = Math.max(0, S5(a + (s > 0 ? -1.25 : 1.89)));
    B["leg" + s].rotation.set(-v * 1.35 * k - 0.25, 0, s * 0.08);
    B["shin" + s].rotation.set(0.22 + l * 1.7, 0, 0);
    B["foot" + s].rotation.set(-0.05 + l * 0.55, 0, 0);
  }
  B.tail.rotation.set(-0.35 + 0.15 * S5(a * 2), 0.42 + 0.3 * S5(a + 0.8), 0.25 + 0.2 * S5(a * 2 - 0.8));
};
POSE15.tag_chase = (B, t, f, { arm }) => {
  const a = t * 6.2832;
  legs3(B, a);
  B.torso.rotation.set(0.42 + 0.05 * S5(a * 2), S5(a) * 0.1, 0);
  B.head.rotation.set(-0.36 + 0.06 * S5(a * 2 + 0.6), -0.1, -S5(a) * 0.06);
  for (const s of [-1, 1]) {
    const g = 0.5 + 0.5 * S5(a * 2 + (s > 0 ? 0 : 1.6));
    arm(s, [-1.72 - 0.28 * g, s * 0.05, s * (0.1 + 0.18 * g)], -s * (0.3 + 0.35 * (1 - g)), 0, [-0.5 - 0.5 * g, 0, 0], 1.12 + 0.14 * g);
  }
  if (B.cape) B.cape.rotation.x = 0.75 + 0.12 * S5(a * 2);
};
POSE15.tag_flee = (B, t, f, { arm }) => {
  const a = t * 6.2832;
  legs3(B, a, 1.12);
  B.torso.rotation.set(-0.02 + 0.07 * S5(a * 2), S5(a) * 0.12, S5(a) * 0.06);
  B.head.rotation.set(-0.05 + 0.1 * S5(a * 2 + 0.6), -0.32, -S5(a) * 0.13);
  for (const s of [-1, 1]) {
    const w = S5(a * 2 + (s > 0 ? 0 : 2.2));
    arm(s, [-0.35 - 0.25 * w, 0, s * (2.35 + 0.28 * w)], s * (0.35 + 0.75 * w), 0, [0, 0, s * 0.4 * w], 1.42);
  }
  if (B.cape) B.cape.rotation.x = 0.75 + 0.12 * S5(a * 2);
};
POSE15.tag_leap = (B, t, f, { arm }) => {
  const u = 1 - t;
  B.torso.rotation.set(0.3 * u + 0.12 * t, 0, 0);
  B.head.rotation.set(-0.4 * u + 0.22 * t, -0.1, 0);
  arm(1, [-2.2 * u - 1.75 * t, 0, 0.35], -0.2, 0, [-0.6, 0, 0], 1.45);
  arm(-1, [0.75 * u - 2.2 * t, 0, -0.45], 0.45, 0, [0, 0, 0], 1.05);
  B.leg1.rotation.set(-1.25 * u - 0.55 * t, 0, 0.1);
  B.shin1.rotation.set(1.5 * u + 0.75 * t, 0, 0);
  B["leg-1"].rotation.set(0.65 * u - 1 * t, 0, -0.1);
  B["shin-1"].rotation.set(0.75 * u + 1.25 * t, 0, 0);
  for (const s of [-1, 1]) B["foot" + s].rotation.set(0.45 * u, 0, 0);
  B.tail.rotation.set(-0.8 * u + 0.3 * t, 0.42, 0.3);
  if (B.cape) B.cape.rotation.x = 0.25 * u + 1.2 * t;
};
POSE15.tag_fly = (B, t, f, { arm }) => {
  const u = 1 - t;
  B.torso.rotation.set(0.1 * u - 0.16 * t, 0, 0.06);
  B.head.rotation.set(-0.3 * u + 0.28 * t, -0.25, 0.08);
  for (const s of [-1, 1]) {
    arm(s, [-0.3, 0, s * (2 * u + 2.6 * t)], s * (0.4 + 0.5 * t), 0, [0, 0, s * 0.4], 1.42);
    B["leg" + s].rotation.set(s > 0 ? -1 : -0.05 - 0.55 * t, 0, s * (0.18 + 0.35 * t));
    B["shin" + s].rotation.set(s > 0 ? 1.3 : 0.9, 0, 0);
    B["foot" + s].rotation.set(0.3, 0, 0);
  }
  B.tail.rotation.set(-0.6, 0.42, 0.3);
  if (B.cape) B.cape.rotation.x = 0.25 * u + 1.2 * t;
};
POSE15.tag_wait = (B, t, f, { arm }) => {
  const b = S5(t * 6.2832);
  B.torso.rotation.set(0.12, -0.12, 0.03 * b);
  B.head.rotation.set(-0.14, 0.05, -0.05);
  for (const s of [-1, 1]) arm(s, [-1.05 - 0.1 * b * s, 0, s * 0.55], -s * 1.25, 0, [-0.3, 0, 0]);
};
POSE15.tag_dizzy = (B, t, f, { arm }) => {
  const a = t * 6.2832;
  B.hips.position.y = B.hy - 0.12;
  B.torso.rotation.set(0.1 * Math.cos(a), 0, 0.22 * S5(a));
  B.head.rotation.set(0.1 + 0.12 * Math.cos(a), 0, 0.3 * S5(a + 0.6));
  for (const s of [-1, 1]) {
    arm(s, [-0.25 + 0.2 * Math.cos(a), 0, s * 0.55 + 0.15 * S5(a)], -s * 0.25, 0);
    B["leg" + s].rotation.set(-0.15, 0, s * 0.3);
    B["shin" + s].rotation.set(0.35, 0, -s * 0.2);
    B["foot" + s].rotation.set(-0.2, 0, -s * 0.1);
  }
};
POSE15.tag_fat = (B, t, f, o) => {
  const a = t * 6.2832;
  legs3(B, a, 0.7);
  const k = 1.55 + 0.04 * S5(a * 2);
  B.torso.rotation.set(-0.12, S5(a) * 0.12, S5(a) * 0.12);
  B.torso.scale.set(k, 1.1, k * 1.05);
  B.head.scale.set(1 / k * 1.06, 1 / 1.1 * 1, 1 / k / 1.05 * 1.06);
  B.head.rotation.set(0, -0.25, -S5(a) * 0.1);
  if (B.hy0 == null) B.hy0 = B.head.position.y;
  B.head.position.y = B.hy0 - 0.16;
  for (const s of [-1, 1]) {
    o.arm(s, [-0.35 + 0.4 * S5(a) * s, 0, s * 1.25], -s * 0.35, 0);
    B["arm" + s].scale.set(1 / k, 0.9, 1 / k);
    B["hand" + s].scale.set(1 / k, 1.05, 1 / k);
  }
};
POSE15.tag_unfat = (B, t, f, o) => {
  B.head.scale.set(1, 1, 1);
  if (B.hy0 != null) B.head.position.y = B.hy0;
  for (const s of [-1, 1]) {
    B["arm" + s].scale.set(1, 1, 1);
    B["hand" + s].scale.set(1, 1, 1);
  }
};

// ../../home/user/f6/n3/poses/drill.js
import { T as T16 } from "../monkey.js";
import { POSE as POSE16 } from "../m16.js";
var S6 = Math.sin;
var PI22 = 6.2832;
var leg2 = (B, s, a, k, f, z = 0.06) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(k, 0, 0);
  B["foot" + s].rotation.set(f, 0, 0);
};
var noArms = (B) => {
  B.arm1.visible = B["arm-1"].visible = false;
  B.held = [B["arm-1"]];
};
POSE16.drill_run = (B, t) => {
  noArms(B);
  const a = t * PI22;
  B.hips.position.y = B.hy - 0.1 + Math.abs(S6(a + 0.5)) * 0.2;
  for (const s of [-1, 1]) {
    const v = S6(a) * s, l = Math.max(0, S6(a + (s > 0 ? -1.25 : 1.89)));
    leg2(B, s, -v * 1.15 - 0.2, 0.2 + l * 1.5, -0.05 + l * 0.5);
  }
  B.torso.rotation.set(0.16, S6(a) * 0.12, S6(a) * 0.04);
  B.head.rotation.set(-0.14 + 0.06 * S6(a * 2 + 0.6), -0.12, -S6(a) * 0.05);
  B.tail.rotation.set(-0.3 + 0.2 * S6(a * 2), 0.42 + 0.25 * S6(a + 0.8), 0.2);
  if (B.cape) B.cape.rotation.x = 0.55 + 0.12 * S6(a * 2);
};
POSE16.drill_stand = (B, t) => {
  noArms(B);
  const w = S6(t * PI22);
  B.hips.position.y = B.hy - 0.12 + 0.03 * w;
  leg2(B, 1, -0.42, 0.55, -0.1, 0.14);
  leg2(B, -1, 0.18, 0.35, -0.1, 0.14);
  B.torso.rotation.set(0.08, 0.1, 0);
  B.head.rotation.set(-0.08 + 0.03 * w, -0.2, 0);
  B.tail.rotation.set(-0.2, 0.42 + 0.12 * w, 0.25);
  if (B.cape) B.cape.rotation.x = 0.22;
};
POSE16.drill_air = (B, t) => {
  noArms(B);
  leg2(B, 1, t ? -0.55 : -1.15, t ? 0.35 : 1.35, 0.25, 0.14);
  leg2(B, -1, t ? 0.1 : 0.45, t ? 0.45 : 0.75, 0.5, 0.14);
  B.torso.rotation.set(t ? -0.04 : 0.16, 0, 0);
  B.head.rotation.set(t ? 0.1 : -0.28, -0.12, 0);
  B.tail.rotation.set(t ? -1.1 : 0.35, 0.42, 0.2);
  if (B.cape) B.cape.rotation.x = t ? 0.9 : 0.15;
};
POSE16.drill_hit = (B, t) => {
  noArms(B);
  const w = S6(t * PI22);
  leg2(B, 1, -1.35 + 0.25 * w, 0.35, -0.3, 0.24);
  leg2(B, -1, -0.95 - 0.25 * w, 0.55, -0.3, 0.24);
  B.torso.rotation.set(-0.34, 0, 0.05);
  B.head.rotation.set(0.22, -0.25, 0.1);
  B.tail.rotation.set(0.4, 0.42, 0.4);
  if (B.cape) B.cape.rotation.x = 0.1;
};
POSE16.drill_fall = (B, t, f, { arm }) => {
  B.arm1.visible = B["arm-1"].visible = true;
  const w = S6(t * PI22);
  B.torso.rotation.set(-0.05, 0, 0.06 * w);
  B.head.rotation.set(0.16, -0.2, 0.06 * w);
  for (const s of [-1, 1]) {
    arm(s, [-0.2 + 0.2 * w * s, 0, s * (2.35 + 0.22 * w * s)], s * 0.4, 0, [0, 0, s * 0.3], 1.12);
    leg2(B, s, -0.3 + 0.45 * w * s, 0.55 - 0.25 * w * s, 0.3, 0.42);
  }
  B.tail.rotation.set(-1.4, 0.42 + 0.3 * w, 0.2);
  if (B.cape) B.cape.rotation.x = 1.5;
};
var only = (B, k) => {
  const a = B["arm" + k], in_ = (o) => {
    for (; o; o = o.parent) if (o === a) return 1;
    return 0;
  };
  B.root.traverse((o) => {
    if (o.isMesh) o.visible = !!in_(o);
  });
  a.visible = true;
  B.held = [a];
};
POSE16.drill_near = (B, t, f, { arm }) => {
  only(B, -1);
  B.torso.rotation.set(0, 0, 0);
  arm(-1, [-1.05, 0, 0], -0.02, -0.75, [-0.2, 0, 0], 0.9);
  B.arm1.visible = false;
};
POSE16.drill_far = (B, t, f, { arm }) => {
  only(B, 1);
  B.torso.rotation.set(0, 0, 0);
  arm(1, [-1.38, 0, 0], 0, -0.3, [-0.2, 0, 0], 1.15);
  B["arm-1"].visible = false;
};
for (const n of ["run", "stand", "air", "hit", "fall", "near", "far"]) POSE16["drill_" + n].held = 1;

// ../../home/user/f6/n3/poses/capt.js
import { T as T17 } from "../monkey.js";
import { POSE as POSE17 } from "../m16.js";
var S7 = Math.sin;
var PI23 = 6.2832;
var leg3 = (B, s, a, k, f, z = 0.08) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(k, 0, 0);
  B["foot" + s].rotation.set(f, 0, 0);
};
POSE17.capt_run = (B, t, f, { arm }) => {
  const a = t * PI23;
  B.hips.position.y = B.hy - 0.08 + Math.abs(S7(a + 0.5)) * 0.22;
  for (const s of [-1, 1]) {
    const v = S7(a) * s, l = Math.max(0, S7(a + (s > 0 ? -1.25 : 1.89)));
    leg3(B, s, -v * 1.2 - 0.2, 0.2 + l * 1.55, -0.05 + l * 0.5);
    arm(s, [v * 1.25 - 0.25, 0, s * 0.3], -s * 0.5, -0.95, [-0.3, 0, 0]);
  }
  B.torso.rotation.set(0.24, S7(a) * 0.16, S7(a) * 0.05);
  B.head.rotation.set(-0.24 + 0.06 * S7(a * 2 + 0.6), -0.14, -S7(a) * 0.06);
  B.tail.rotation.set(-0.35 + 0.2 * S7(a * 2), 0.42 + 0.25 * S7(a + 0.8), 0.2);
  if (B.cape) B.cape.rotation.x = 0.6 + 0.12 * S7(a * 2);
};
POSE17.capt_stand = (B, t, f, { arm }) => {
  const w = S7(t * PI23);
  B.hips.position.y = B.hy - 0.06 + 0.03 * w;
  leg3(B, 1, -0.25, 0.32, -0.06, 0.13);
  leg3(B, -1, 0.12, 0.22, -0.06, 0.13);
  for (const s of [-1, 1]) arm(s, [-0.15 + 0.05 * w, 0, s * 0.42], -s * 0.3, -0.35, [-0.2, 0, 0]);
  B.torso.rotation.set(0.05, 0.08, 0);
  B.head.rotation.set(-0.1 + 0.03 * w, -0.18, 0.03 * w);
  B.tail.rotation.set(-0.2, 0.42 + 0.12 * w, 0.25);
  if (B.cape) B.cape.rotation.x = 0.2;
};
POSE17.capt_air = (B, t, f, { arm }) => {
  leg3(B, 1, t ? -0.6 : -1.25, t ? 0.4 : 1.45, 0.25, 0.14);
  leg3(B, -1, t ? 0.15 : 0.5, t ? 0.5 : 0.75, 0.5, 0.14);
  for (const s of [-1, 1]) t ? arm(s, [-0.4, 0, s * 1.65], s * 0.3, 0, [0, 0, s * 0.3], 1.1) : arm(s, [-2.55, 0, s * 0.3], 0, -0.2, [-0.2, 0, 0], 1.12);
  B.torso.rotation.set(t ? -0.04 : 0.14, 0, 0);
  B.head.rotation.set(t ? 0.1 : -0.34, -0.12, 0);
  B.tail.rotation.set(t ? -1.1 : 0.35, 0.42, 0.2);
  if (B.cape) B.cape.rotation.x = t ? 0.95 : 0.15;
};
POSE17.capt_hit = (B, t, f, { arm }) => {
  const w = S7(t * PI23);
  leg3(B, 1, -1.4 + 0.3 * w, 0.35, -0.3, 0.26);
  leg3(B, -1, -0.95 - 0.3 * w, 0.55, -0.3, 0.26);
  for (const s of [-1, 1]) arm(s, [-1.4 + 0.35 * w * s, 0, s * 1.05], s * 0.3, -0.1, [-0.3, 0, s * 0.3], 1.1);
  B.torso.rotation.set(-0.4, 0, 0.05);
  B.head.rotation.set(0.26, -0.25, 0.12);
  B.tail.rotation.set(0.4, 0.42, 0.4);
  if (B.cape) B.cape.rotation.x = 0.1;
};
POSE17.capt_sick = (B, t, f, { arm }) => {
  B.hips.position.y = B.hy - 0.16;
  leg3(B, 1, -0.55, 0.75, -0.15, 0.16);
  leg3(B, -1, -0.05, 0.55, -0.3, 0.16);
  B.torso.rotation.set(t ? 0.62 : 0.18, 0, 0);
  B.head.rotation.set(t ? -0.12 : -0.05, -0.1, t ? 0 : 0.1);
  arm(1, [-0.55, 0, 0.18], -1, -1.35, [-0.2, 0, 0], 0.9);
  arm(-1, [t ? -0.9 : -0.6, 0, -0.25], 0.9, t ? -0.6 : -1.3, [-0.2, 0, 0], 0.9);
  B.tail.rotation.set(-1, 0.42, 0.1);
  if (B.cape) B.cape.rotation.x = 0.45;
};
POSE17.capt_wheel = (B, t, f, { arm }) => {
  const w = (t - 0.5) * 2;
  B.hips.position.y = B.hy - 0.02;
  for (const s of [-1, 1]) {
    leg3(B, s, -0.12, 0.2, -0.05, 0.2);
    arm(s, [-1.28 - 0.28 * w * s, 0, s * 0.5], -s * 0.35, -0.3, [-0.3, 0, 0], 1.05);
  }
  B.torso.rotation.set(-0.04, -0.1 * w, -0.1 * w);
  B.head.rotation.set(-0.12, 0.22 * w, -0.13 * w);
  B.tail.rotation.set(-0.3, 1.1, 0.3);
  if (B.cape) B.cape.rotation.x = 0.25;
};

// ../../home/user/f6/n3/poses/logs.js
import { T as T18 } from "../monkey.js";
import { POSE as POSE18 } from "../m16.js";
var S8 = Math.sin;
var C4 = Math.cos;
var PI4 = Math.PI;
var leg4 = (B, s, a, b, c, z = 0.12) => {
  B["leg" + s].rotation.set(a, 0, s * z);
  B["shin" + s].rotation.set(b, 0, 0);
  B["foot" + s].rotation.set(c, s * 0.2, 0);
};
POSE18.logs_wave = (B, t, f, { arm }) => {
  const w = S8(t * 2 * PI4);
  B.hips.position.y = B.hy;
  B.torso.rotation.set(-0.08, 0.08 * w, -0.04 * w);
  B.head.rotation.set(-0.3, 0.1 * w, 0.05 * w);
  arm(1, [-0.35, 0, 2.35 + 0.42 * w], 0.35 * w, 0, [0, 0, 0.4 * w], 1.55);
  arm(-1, [0.15, 0, -0.95], 1.25, 0, [0, 0, 0], 1.15);
  for (const s of [-1, 1]) leg4(B, s, -0.04, 0.08, -0.04, 0.13);
  B.tail.rotation.set(0, 0.42, 0.25 * w);
};
POSE18.logs_cheer = (B, t, f, { arm }) => {
  const a = t * 2 * PI4, u = Math.max(0, S8(a));
  B.hips.position.y = B.hy + 0.42 * u - 0.1 * (1 - u);
  B.hips.scale.set(1 - 0.05 * u, 1 + 0.08 * u, 1 - 0.05 * u);
  B.torso.rotation.set(-0.1 * u, 0.1 * C4(a), 0);
  B.head.rotation.set(-0.16 * u, 0, 0.08 * C4(a));
  for (const s of [-1, 1]) {
    arm(s, [-0.25, 0, s * (2.05 + 0.55 * u)], s * (0.7 - 0.4 * u), 0, [0, 0, 0], 1.5);
    leg4(B, s, -0.25 - 0.25 * u, 0.45 + 0.35 * u, 0.1 + 0.3 * u, 0.2);
  }
  B.tail.rotation.set(0, 0.42, 0.2 + 0.4 * u);
};
var hold3 = (B, s, w, reach, hr) => {
  const a = B["arm" + s], h = B["hand" + s], L5 = a.L;
  reach(s, w);
  const l = Math.max(1, a.parent.worldToLocal(w.clone()).sub(a.position).length() / L5);
  if (l > 1) a.scale.set(1, l, 1);
  const b = a.bd.x, k = b / L5;
  h.scale.set(1, 1 / a.scale.y, 1);
  h.position.set((1 - C4(b)) / k, -S8(b) / k, 0);
  h.quaternion.setFromAxisAngle(new T18.Vector3(0, 0, 1), b).multiply(new T18.Quaternion().setFromEuler(new T18.Euler(...hr)));
};
var NV = (B, t, reach, P, hr) => {
  const w = t < 0.5 ? -1 : 1;
  B.hips.position.y = B.hy - 0.12;
  B.hips.scale.set(1.04, 0.94, 1.04);
  B.torso.rotation.set(0.12, 0, 0.03 * w);
  B.head.rotation.set(0.04, 0.03 * w, -0.03 * w);
  B.root.updateMatrixWorld(true);
  for (const s of [-1, 1]) {
    hold3(B, s, B.head.localToWorld(new T18.Vector3(s * P[0], P[1] + 0.03 * w * s, P[2])), reach, [hr[0], s * hr[1], s * hr[2]]);
    leg4(B, s, -0.12, 0.26, -0.14, -0.1);
    B["foot" + s].rotation.y = -s * 0.3;
  }
  B.tail.rotation.set(0, 0.42, -0.5 + 0.06 * w);
};
POSE18.logs_nerve = (B, t, f, { reach }) => NV(B, t, reach, [0.24, -0.42, 0.98], [0, PI4, 0]);
POSE18.logs_hang = (B, t, f, { arm }) => {
  const w = S8(t * 2 * PI4);
  B.hips.position.y = B.hy + 0.1;
  B.torso.rotation.set(0.05, 0, 0.05 * w);
  B.head.rotation.set(-0.12, 0, -0.05 * w);
  for (const s of [-1, 1]) {
    arm(s, [-0.18, 0, s * 2.78], s * 0.1, 0, [0, 0, 0], 1.95);
    leg4(B, s, -0.35 - 0.65 * w * s, 0.75 - 0.35 * w * s, 0.25, 0.12);
  }
  B.tail.rotation.set(0, 0.42, 0.35 * w);
};
POSE18.logs_run = (B, t, f, { arm }) => {
  const a = t * 2 * PI4;
  B.hips.position.y = B.hy + 0.08 + 0.14 * Math.abs(S8(a));
  B.torso.rotation.set(0.38, S8(a) * 0.18, 0);
  B.head.rotation.set(-0.32, -S8(a) * 0.14, 0);
  for (const s of [-1, 1]) {
    const w = S8(a) * s;
    B["leg" + s].rotation.set(-0.15 - 1.05 * w, 0, s * 0.08);
    B["shin" + s].rotation.set(0.55 - 0.55 * w, 0, 0);
    B["foot" + s].rotation.set(0.15 * w, 0, 0);
    arm(s, [1.1 * w - 0.1, 0, s * 0.45], -s * 0.9, -s * 0.6, [0, 0, 0], 1.15);
  }
  B.tail.rotation.set(0, 0.42, 0.3 * S8(a));
};
var grip = (B, s, x, y, z, reach) => hold3(B, s, B.root.localToWorld(new T18.Vector3(x, y, z)), reach, [-0.35, 0, 0]);
var step = (B, s, y) => {
  const u = y / 1.3;
  B["leg" + s].position.y = 0.02 + 0.42 * u;
  B["leg" + s].rotation.set(-0.3 - 1.25 * u, 0, s * (0.35 + 0.62 * u));
  B["shin" + s].rotation.set(0.5 + 0.55 * u, 0, -s * (0.15 + 0.35 * u));
  B["foot" + s].rotation.set(-0.1 + 0.35 * u, s * 0.4, 0);
};
POSE18.logs_climb = (B, t, f, { reach }) => {
  const D2 = 1.21, h = (q, lo) => {
    q = (q % 1 + 1) % 1;
    return q < 0.5 ? lo + D2 - 2 * q * D2 : lo + (q - 0.5) * 2 * D2 + 0.35 * S8((q - 0.5) * 2 * PI4) * 0.4;
  }, w = S8(t * 2 * PI4);
  B.hips.position.y = B.hy + 0.22;
  B.torso.rotation.set(0.2, 0.1 * w, -0.09 * w);
  B.head.rotation.set(-0.42, -0.12 * w, 0.06 * w);
  B.root.updateMatrixWorld(true);
  for (const [s, o] of [[-1, 0], [1, 0.5]]) {
    const q = ((t + o) % 1 + 1) % 1;
    grip(B, s, s * (1.2 + (q > 0.5 ? 0.14 * S8((q - 0.5) * 2 * PI4) : 0)), h(q, 2.62), 0.85, reach);
    step(B, s, h(t + o + 0.5, 0));
  }
  B.tail.rotation.set(0, 0.42, -0.4 * w);
};
POSE18.logs_pull = (B, t, f, { reach }) => {
  const y = 3.4 - 3 * t, k = S8(t * PI4);
  B.hips.position.y = B.hy + 0.15 - 0.35 * t * t;
  B.torso.rotation.set(0.15 + 0.45 * k, 0, 0);
  B.head.rotation.set(-0.3 - 0.1 * k, 0, 0);
  B.root.updateMatrixWorld(true);
  for (const s of [-1, 1]) {
    grip(B, s, s * 1.18, Math.max(0.55, y), 0.95, reach);
    step(B, s, s > 0 ? 0.25 + 0.9 * t : 0.1 + 0.5 * t);
  }
  B.tail.rotation.set(0, 0.42, 0.5 * k);
};

// ../../home/user/f6/n3/poses/match3.js
import { T as T19 } from "../monkey.js";
import { POSE as POSE19 } from "../m16.js";

// ../../home/user/f6/n3/poses/cannon.js
import { T as T20 } from "../monkey.js";
import { POSE as POSE20 } from "../m16.js";
var S9 = Math.sin;
var C5 = Math.cos;
var PI24 = 6.2832;
var legs4 = (B, a, k = 1) => {
  for (const s of [-1, 1]) {
    const v = S9(a) * s, l = Math.max(0, S9(a + (s > 0 ? -1.25 : 1.89)));
    B["leg" + s].rotation.set(-v * 1 * k - 0.15, 0, s * 0.08);
    B["shin" + s].rotation.set(0.18 + l * 1.3, 0, 0);
    B["foot" + s].rotation.set(-0.05 + l * 0.45, 0, 0);
  }
};
var keep = (B) => {
  if (B.hy0 == null) {
    B.hy0 = B.head.position.y;
    B.hs0 = B.head.scale.x;
  }
};
var one2 = (B, o) => {
  keep(B);
  B.head.scale.setScalar(B.hs0);
  B.head.position.y = B.hy0;
  B.torso.scale.set(1, 1, 1);
  if (B.cape) B.cape.scale.set(1, 1, 1);
  for (const s of [-1, 1]) {
    B["arm" + s].scale.set(1, 1, 1);
    B["hand" + s].scale.set(1, 1, 1);
  }
};
POSE20.cannon_walk = (B, t, f, { arm }) => {
  const a = t * PI24;
  B.hips.position.y = B.hy - 0.03 + Math.abs(S9(a + 0.5)) * 0.16;
  legs4(B, a, 1.15);
  B.torso.rotation.set(-0.1, S9(a) * 0.14, S9(a) * 0.06);
  B.head.rotation.set(-0.12 + 0.07 * S9(a * 2 + 0.6), -0.15, -S9(a) * 0.08);
  B.tail.rotation.set(-0.2, 0.42 + 0.25 * S9(a + 0.8), 0.2);
  for (const s of [-1, 1]) arm(s, [S9(a) * s * 1.1 - 0.2, 0, s * 0.35], -s * 0.5, 0, [-0.5, 0, 0]);
  if (B.cape) B.cape.rotation.x = 0.35;
};
POSE20.cannon_dive = (B, t, f, { arm }) => {
  B.torso.rotation.set(0.15, 0, 0);
  B.head.rotation.set(-0.45, 0, 0);
  for (const s of [-1, 1]) {
    arm(s, [-2.9, 0, s * 0.25], 0, 0, [0, 0, 0], 1.15);
    B["leg" + s].rotation.set(0.25 + 0.35 * s * (t - 0.5), 0, s * 0.16);
    B["shin" + s].rotation.set(0.5 + 0.3 * s, 0, 0);
    B["foot" + s].rotation.set(0.8, 0, 0);
  }
  B.tail.rotation.set(-0.8, 0.42, 0.3);
};
POSE20.cannon_peek = (B, t, f, { arm }) => {
  B.torso.rotation.set(0, (t - 0.5) * 0.2, 0);
  B.head.rotation.set(-0.1 + 0.1 * t, 0.12 - 0.3 * t, (t - 0.5) * 0.16);
  for (const s of [-1, 1]) {
    arm(s, [-0.95, 0, s * 1.05], -s * 0.9, 0, [-0.4, 0, 0], 1);
    B["leg" + s].rotation.set(0, 0, 0);
  }
  B.tail.rotation.set(0, 3, 0);
};
POSE20.cannon_fly = (B, t, f, { arm }) => {
  one2(B);
  const a = t * PI24, w = S9(a);
  B.torso.rotation.set(0.1, 0.1 * w, 0.04 * w);
  B.head.rotation.set(-0.42 + 0.05 * w, -0.12, 0.05 * w);
  arm(1, [-2.75 + 0.1 * w, 0, 0.28], 0, 0, [-0.3, 0, 0], 1.42);
  arm(-1, [0.55 + 0.12 * w, 0, -0.42], 0.25, 0, [0, 0, 0], 1.05);
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(0.22 + 0.34 * w * s, 0, s * 0.13);
    B["shin" + s].rotation.set(0.3 + 0.28 * Math.max(0, w * s), 0, 0);
    B["foot" + s].rotation.set(0.75, 0, 0);
  }
  B.tail.rotation.set(-0.9 + 0.25 * w, 0.42 + 0.3 * C5(a), 0.3);
  if (B.cape) B.cape.rotation.x = 0.15 + 0.1 * w;
};
POSE20.cannon_burp = (B, t, f, { arm }) => {
  one2(B);
  const w = S9(t * PI24);
  B.torso.rotation.set(-0.18, 0, 0.06 * w);
  B.head.rotation.set(-0.5, -0.25, 0.08 * w);
  for (const s of [-1, 1]) {
    arm(s, [-0.2, 0, s * (1.75 + 0.2 * w)], s * 0.4, 0, [0, 0, s * 0.3], 1.2);
    B["leg" + s].rotation.set(-0.3 + 0.2 * w * s, 0, s * 0.55);
    B["shin" + s].rotation.set(0.6, 0, 0);
    B["foot" + s].rotation.set(0.3, 0, 0);
  }
  B.tail.rotation.set(-0.6, 0.42, 0.5);
};
var swell = (B, o, k, h, arms, leg5) => {
  B.torso.rotation.set(-0.06, 0, 0);
  B.torso.scale.set(k, h, k * 1.04);
  keep(B);
  const q = B.hs0;
  B.head.scale.set(1.08 * q / k, 1.04 * q / h, 1.04 * q / k);
  B.head.position.y = 1.05 + (B.hy0 - 1.05) / h - 0.1 * (k - 1);
  if (B.cape) B.cape.scale.set(1.15 / k, 1 / h, 1.15 / k);
  B.head.rotation.set(-0.12, -0.2, 0);
  for (const s of [-1, 1]) {
    o.arm(s, [-0.3, 0, s * arms], -s * 0.2, 0);
    B["arm" + s].scale.set(1 / k, 0.95 / k, 1 / k);
    B["hand" + s].scale.set(1 / k * 1.1, 1 / h * 1.05, 1 / k * 1.1);
    B["leg" + s].rotation.set(-0.15, 0, s * leg5);
    B["shin" + s].rotation.set(0.2, 0, 0);
    B["foot" + s].rotation.set(0.1, s * 0.3, 0);
  }
  B.tail.rotation.set(-0.4, 0.42, 0.4);
};
POSE20.cannon_fat = (B, t, f, o) => swell(B, o, 1 + 0.75 * t, 1 + 0.22 * t, 0.9 + 0.55 * t, 0.25 + 0.2 * t);
POSE20.cannon_ball = (B, t, f, o) => swell(B, o, 1 + 1.25 * t, 1 + 0.75 * t, 1 + 0.65 * t, 0.3 + 0.45 * t);

// ../../home/user/f6/n3/poses/golf.js
import { T as T21 } from "../monkey.js";
import { POSE as POSE21 } from "../m16.js";
import { ITEM as ITEM9, put as put9, G as G7 } from "../monkey.js";
import { cap as cap7, ell as ell8, U as U8 } from "../sdf.js";
var S10 = Math.sin;
var C6 = Math.cos;
var V2 = () => new T21.Vector3();
ITEM9.gf_club = (B) => {
  const h = G7(B.grip, 0, 0, 0);
  h.scale.x = B.side;
  put9(h, "gfClA", cap7([0, -0.1, 0], [0, 1.35, 0], 0.085), [-0.15, -0.25, -0.15, 0.15, 1.5, 0.15], 0.04, "#c3cfe6", { g: 0.9, m: 0.3 });
  put9(h, "gfClB", cap7([0, -0.55, 0], [0, 0.3, 0], 0.115), [-0.2, -0.75, -0.2, 0.2, 0.5, 0.2], 0.04, "#e2342c", { g: 0.3 });
  put9(h, "gfClC", U8(0.06, cap7([0, 1.4, 0], [0.24, 1.42, 0.02], 0.13, 0.17), ell8([0.36, 1.46, 0.03], [0.32, 0.28, 0.17])), [-0.25, 1.1, -0.28, 0.78, 1.85, 0.28], 0.045, "#ffb21c", { g: 0.8, m: 0.3 });
};
var club = (B, reach, X, Y, Z, a, both = 1, tz = 0) => {
  const o = B.held && B.held[0];
  if (!o) return;
  o.position.set(X, Y, Z);
  o.rotation.order = "ZYX";
  o.rotation.set(tz, -1.2, Math.PI + a);
  B.root.updateMatrixWorld(true);
  reach(1, o.w1.getWorldPosition(V2()));
  if (both) {
    const p = V2().set(0, 0.34, 0);
    o.localToWorld(p);
    reach(-1, p);
  }
};
var stand = (B, w = 0, k = 0) => {
  B.hips.position.y = B.hy - 0.1 - k * 0.08;
  B.hips.position.x = w;
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-0.1 - k * 0.2, 0, s * 0.34 - w * 0.5);
    B["shin" + s].rotation.set(0.18 + k * 0.4, 0, -s * 0.22);
    B["foot" + s].rotation.set(-0.08, s * 0.5, -s * 0.12);
  }
};
POSE21.golf_aim = (B, t, f, { reach }) => {
  const a = 0.42 - 3 * t;
  stand(B, -0.1 * t, 0.3 + 0.4 * t);
  B.torso.rotation.set(0.12 - 0.06 * t, -0.55 * t, 0.03 - 0.08 * t);
  B.head.rotation.set(-0.08, 0.1 + 0.75 * t, 0.05);
  club(B, reach, S10(a * 0.72) * 0.95 + 0.1, 0.74 - C6(a * 0.72) * 0.42 + 0.02 * t, 0.92 - 0.18 * t, a);
};
POSE21.golf_aim.held = 1;
POSE21.golf_swing = (B, t, f, { reach }) => {
  const a = -2.1 + 4.9 * Math.min(1, t * 1.05);
  stand(B, -0.1 + 0.28 * t, 0.5 - 0.4 * t);
  B["leg-1"].rotation.z -= 0.3 * t;
  B["foot-1"].rotation.x = 0.7 * t;
  B.torso.rotation.set(0.12, -0.45 + 0.85 * t, -0.1 * t);
  B.head.rotation.set(-0.12, 0.35 - 0.35 * t, -0.06);
  B.tail.rotation.set(0, 0.42 - 0.7 * t, 0.3);
  club(B, reach, S10(a * 0.72) * 1 + 0.06, 0.74 - C6(a * 0.72) * 0.44, 0.92 - 0.12 * Math.abs(a) / 2.8, a);
  if (B.cape) B.cape.rotation.x = 0.4 * t;
};
POSE21.golf_swing.held = 1;
POSE21.golf_walk = (B, t, f, { arm, reach }) => {
  const a = t * 6.2832, h = Math.abs(S10(a + 0.5));
  B.hips.position.x = 0;
  B.hips.position.y = B.hy - 0.04 + h * 0.16;
  for (const s of [-1, 1]) {
    const v = S10(a) * s, l = Math.max(0, S10(a + (s > 0 ? -1.25 : 1.89)));
    B["leg" + s].rotation.set(-v * 1.1 - 0.18, 0, s * 0.08);
    B["shin" + s].rotation.set(0.18 + l * 1.4, 0, 0);
    B["foot" + s].rotation.set(-0.05 + l * 0.4, 0, 0);
  }
  B.torso.rotation.set(0.12, S10(a) * 0.12, S10(a) * 0.05);
  B.head.rotation.set(-0.1 + 0.06 * S10(a * 2 + 0.6), -0.15, -S10(a) * 0.07);
  B.tail.rotation.set(-0.2, 0.42 + 0.25 * S10(a + 0.8), 0.2);
  club(B, reach, 0.82, 0.62 + 0.05 * S10(a * 2), 0.55, 3.75 + 0.08 * S10(a * 2), 0, -0.75);
  arm(-1, [S10(a) * 0.9 - 0.1, 0, -0.75], 0.8, 0);
};
POSE21.golf_walk.held = 1;
POSE21.golf_rage = (B, t, f, { reach }) => {
  stand(B, 0, 0.2 + t * 0.5);
  const o = B.held && B.held[0];
  B.torso.rotation.set(-0.12 + 0.5 * t, 0, 0);
  B.head.rotation.set(-0.1 - 0.15 * t, 0, 0);
  B.leg1.rotation.set(-0.2 - 1.35 * t, 0, 0.12);
  B.shin1.rotation.set(0.2 + 1.2 * t, 0, 0);
  if (o) {
    o.position.set(0.72, 1.3 - 0.95 * t, 0.95 + 0.2 * t);
    o.rotation.order = "ZYX";
    o.rotation.set(0, -1.2, Math.PI / 2);
    B.root.updateMatrixWorld(true);
    reach(1, o.w1.getWorldPosition(V2()));
    const p = V2().set(0, 1.4, 0);
    o.localToWorld(p);
    reach(-1, p);
  }
};
POSE21.golf_rage.held = 1;
POSE21.golf_cry = (B, t, f, { arm }) => {
  const w = S10(t * 6.2832);
  stand(B, 0, 0.9);
  B.hips.position.y -= 0.05 * w;
  B.torso.rotation.set(0.1, 0, 0.08 * w);
  B.head.rotation.set(-0.42, 0, -0.12 * w);
  for (const s of [-1, 1]) arm(s, [-0.5 - 0.2 * w * s, 0, s * (1 + 0.2 * w)], -s * 1.3, 0);
};

// ../../home/user/f6/n3/poses/dance.js
import { T as T22, ITEM as ITEM10 } from "../monkey.js";
import { POSE as POSE22, BODY as BODY2 } from "../m16.js";
import { G as G9 } from "../monkey.js";

// ../../home/user/f6/n3/poses/pants.js
import { put as put10, G as G8 } from "../monkey.js";
import { ell as ell9, cap as cap8, box as box6, U as U9, INT as INT4, MIR as MIR4 } from "../sdf.js";
import { BODY, BODYF } from "../m16.js";
var HRT = MIR4(U9(0.012, cap8([0, -0.08, 0], [0.05, 0.03, 0], 0.012, 0.052)));
var surf = (a, y, o) => {
  let r = 0.2;
  const s = Math.sin(a), c = Math.cos(a);
  while (BODYF(s * r, y, c * r) < o && r < 1) r += 6e-3;
  return [s * r, y, c * r];
};
var pantsOf = (B, k) => {
  const jeans = k === "jeans", L5 = [], body = B.torso.children.find((m) => m.isMesh), g = G8(B.torso, 0, 0, 0);
  g.scale.copy(body.scale);
  L5.push(g);
  const c = jeans ? "#3560b4" : "#dfe3f2", W = jeans ? 0.27 : 0.25;
  put10(g, "pn_" + k, INT4(0.02, (x, y, z) => BODYF(x, y, z) - 0.05, (x, y) => y - W), [-0.78, -0.4, -0.72, 0.78, W + 0.06, 0.72], 0.04, c, { o: 0.03 });
  put10(g, "pnb_" + k, INT4(0.012, INT4(0.01, (x, y, z) => BODYF(x, y, z) - 0.075, (x, y) => y - W - 0.03), (x, y) => W - 0.055 - y), [-0.8, W - 0.12, -0.75, 0.8, W + 0.08, 0.75], 0.03, jeans ? "#5a3216" : "#e8305e", { no: 1 });
  if (jeans) {
    const [X, Y, Z] = surf(0, W - 0.012, 0.085);
    put10(g, "pnk", box6([X, Y, Z], [0.085, 0.058, 0.03], 0.015), [-0.13, Y - 0.1, Z - 0.07, 0.13, Y + 0.1, Z + 0.07], 0.018, "#ffc23a", { g: 0.7 });
    for (const a of [2.55, -2.55]) {
      const p = surf(a, 0.02, 0.055), m = G8(g, ...p);
      m.rotation.y = a;
      put10(m, "pnp", box6([0, 0, 0], [0.115, 0.105, 0.02], 0.02), [-0.16, -0.15, -0.06, 0.16, 0.15, 0.06], 0.022, "#4f7ed0", { o: 0.022 });
    }
  } else for (let i = 0; i < 13; i++) {
    const a = (i + 0.5) / 13 * 6.283, y = [0.08, -0.1][i % 2], m = G8(g, ...surf(a, y, 0.052));
    m.rotation.y = a;
    m.rotation.z = (i % 3 - 1) * 0.2;
    put10(m, "pnh", (x, y2, z) => Math.max(HRT(x, y2, 0), Math.abs(z) - 0.022), [-0.13, -0.12, -0.05, 0.13, 0.12, 0.05], 0.013, "#f2305f", { no: 1 });
  }
  for (const s of [-1, 1]) {
    const l = G8(B["leg" + s], 0, 0, 0);
    l.scale.set(...BODY.leg);
    L5.push(l);
    const e = jeans ? -0.24 : -0.2, r = jeans ? 0.225 : 0.262;
    put10(l, "pnl_" + k, INT4(0.015, cap8([0, 0, 0], [0, -0.4, 0], 0.262, r), (x, y) => e - y), [-0.36, -0.3, -0.36, 0.36, 0.34, 0.36], 0.036, c, { o: 0.03 });
    if (!jeans) {
      put10(l, "pnm", INT4(0.012, INT4(0.01, cap8([0, 0, 0], [0, -0.4, 0], 0.29, 0.29), (x, y) => -0.215 - y), (x, y) => y + 0.155), [-0.36, -0.26, -0.36, 0.36, -0.1, 0.36], 0.028, "#e8305e", { no: 1 });
    } else {
      const n = G8(B["shin" + s], 0, 0, 0);
      n.scale.set(...BODY.leg);
      L5.push(n);
      put10(n, "pns", INT4(0.015, cap8([0, 0.02, 0], [0, -0.3, 0], 0.235, 0.262), (x, y) => -0.22 - y), [-0.36, -0.28, -0.36, 0.36, 0.32, 0.36], 0.036, c, { o: 0.03 });
      put10(n, "pnf", INT4(0.012, INT4(0.01, cap8([0, 0.02, 0], [0, -0.3, 0], 0.262, 0.288), (x, y) => -0.235 - y), (x, y) => y + 0.15), [-0.38, -0.28, -0.38, 0.38, -0.1, 0.38], 0.028, "#8db4ee", { no: 1 });
    }
  }
  return L5;
};

// ../../home/user/f6/n3/poses/dance.js
import { put as put11 } from "../monkey.js";
import { ell as ell10 } from "../sdf.js";
globalThis.n3Has = (id) => !!ITEM10[id];
var D = Math.PI / 180;
var V3 = (x, y, z) => new T22.Vector3(x, y, z);
var Q = () => new T22.Quaternion();
var X_ = V3(1, 0, 0);
var Y_ = V3(0, 1, 0);
var Z_ = V3(0, 0, 1);
var cl4 = (v, a, b) => Math.max(a, Math.min(b, v));
var dir = (s, e, a) => V3(s * Math.sin(e * D) * Math.cos(a * D), -Math.cos(e * D), Math.sin(e * D) * Math.sin(a * D));
var arc = (u, w, L5) => {
  const c = cl4(u.dot(w), -1, 1), b = Math.max(0.02, Math.min(2.75, Math.acos(c))), p = w.clone().addScaledVector(u, -c);
  if (p.lengthSq() < 1e-5) p.set(u.y, -u.x, 0).addScaledVector(Z_, 0.01);
  p.normalize();
  const k = b / L5, x = (1 - Math.cos(b)) / k, y = Math.sin(b) / k;
  return { b, p, x, y, end: p.clone().multiplyScalar(x).addScaledVector(u, y) };
};
var face = (B, f) => {
  const q0 = B.q0_ = B.q0_ || B.q, A3 = B.fun_ = B.fun_ || {};
  for (const k in A3) A3[k].visible = k === f.fun;
  if (f.fun && !A3[f.fun]) {
    const g = A3[f.fun] = G9(B.head, 0, 0, 0);
    if (f.fun === "blush") for (const s of [-1, 1]) put11(g, "blush" + s, ell10([s * 0.5, -0.24, 0.52], [0.13, 0.085, 0.1]), [s * 0.5 - 0.2, -0.36, 0.38, s * 0.5 + 0.2, -0.12, 0.68], 0.022, "#ff5a6e", { no: 1 });
    else funParts({ head: g }, { ...q0, fun: f.fun });
  }
  const P = B.pants_ = B.pants_ || {};
  for (const k in P) for (const m of P[k]) m.visible = k === f.pants;
  if (f.pants && !P[f.pants]) P[f.pants] = pantsOf(B, f.pants);
  B.q = f.blank && (!f.fun || !q0.eyes) ? { ...q0, eyes: "fun_none" } : q0;
};
POSE22.dance_rig = (B, t, f) => {
  const p = f.p || {}, yaw = (p.yaw || 0) * D, big = BODY2.head, scr = Q().setFromAxisAngle(Y_, -yaw), ax = Z_.clone().applyQuaternion(scr), sx = X_.clone().applyQuaternion(scr), bk = B.N_ = B.N_ || 0, blank = face(B, f), no = p.no === 1 || p.no === true ? "LR" : p.no || "";
  const b = p.b || [0, 0, 0], h = p.h || [0, 0, 0, 1], bs = p.bs ? [Math.min(1.45, p.bs[0]), Math.min(1.2, p.bs[1])] : [1, 1];
  B.hips.position.set(0, B.hy, 0);
  B.hips.rotation.set(0, 0, 0);
  B.hips.scale.set(1, 1, 1);
  B.torso.quaternion.setFromAxisAngle(ax, -(b[0] || 0) * D).multiply(Q().setFromAxisAngle(X_, (p.bz || 0) * D));
  B.torso.position.copy(sx).multiplyScalar((b[1] || 0) / 30).addScaledVector(Y_, -(b[2] || 0) / 30);
  B.torso.scale.set(bs[0], bs[1], bs[0]);
  const hy = cl4(p.hy || 0, -82, 82) * D, ti = B.torso.quaternion.clone().invert(), ax2 = ax.clone().applyQuaternion(ti);
  B.head.quaternion.setFromAxisAngle(ax2, -(h[0] || 0) * D).multiply(Q().setFromAxisAngle(Y_, hy)).multiply(Q().setFromAxisAngle(X_, -(p.bz || 0) * 0.75 * D - 0.05));
  const hs = big * (h[3] || 1);
  B.head.position.set(0, BODY2.headAt[0] - (h[2] || 0) / 38 * (h[2] < -6 ? 0.3 : 1) / bs[1], BODY2.headAt[1]).addScaledVector(sx, (h[1] || 0) / 30);
  B.head.scale.set(hs / bs[0], hs / bs[1], hs / bs[0]);
  let low = 9;
  for (const s of [-1, 1]) {
    const q = (s > 0 ? p.lr : p.ll) || [0, 0, 0], fw = (q[0] || 0) * D, out = (q[1] || 0) * D, up = cl4((q[2] || 0) + (q[3] != null ? (1 - q[3]) * 26 : 0), 0, 17), k = Math.acos(cl4(1 - up / 15.5, 0, 1)), L5 = B["leg" + s], S12 = B["shin" + s], F = B["foot" + s];
    L5.rotation.set(-fw - k * 0.95 - 0.04, 0, s * (out + 0.1));
    S12.rotation.set(k * 1.55 + Math.max(0, -fw) * 0.35 + 0.06, 0, -s * Math.min(0.1, Math.max(0, out) * 0.3));
    const g = Math.abs(fw) + Math.abs(out) < 0.5 ? 1 : 0.35;
    F.rotation.set(-(L5.rotation.x + S12.rotation.x) * g, s * 0.62, -s * out * g);
    {
      const g2 = p.lg || 1;
      L5.scale.set(1, g2, 1);
      F.scale.set(1, 1 / g2, 1);
    }
    L5.position.set(s * 0.27 * (L5.k0 || (L5.k0 = Math.abs(L5.position.x) / 0.27)), 0.02, 0);
  }
  const HC = V3(B.head.position.x, B.head.position.y + 0.02, B.head.position.z);
  B.root.updateMatrixWorld(true);
  const rootQ = B.root.getWorldQuaternion(Q());
  for (const s of [-1, 1]) {
    const q = (s > 0 ? p.R : p.L) || [20, 10, 16, 30], a = B["arm" + s], H = B["hand" + s], beh = (p.bh || "").includes(s > 0 ? "R" : "L"), inv = p.inv ? 1 : 0;
    a.scale.set(1, 1, 1);
    const Lb = a.L, len = Lb * 1.18 * cl4(p.as || 1, 1, p.asm || 1.9) + inv * 0.25;
    let u = dir(s, q[0], q[1]), w = dir(s, q[2], q[3]);
    for (const v of [u, w]) {
      const n = Math.max(0, -v.x * s);
      v.z += (beh ? -1 : 1) * (n * 1.1);
      if (!beh && v === w) v.z += 0.12;
      v.normalize();
    }
    let A3;
    const S0 = a.position;
    for (let i = 0; i < 9; i++) {
      A3 = arc(u, w, len);
      const e = S0.clone().add(A3.end), d = e.clone().sub(HC);
      d.y *= 1;
      const inH = d.length() < 1.16 * (h[3] || 1) && !inv, bx = e.x / 0.66, bz = e.z / 0.72, by = (e.y - 0.35) / 0.72, inB = Math.hypot(bx, by, bz) < 1;
      if (!inH && !inB) break;
      const z = beh ? -1 : 1;
      w.z += 0.3 * z;
      u.z += 0.14 * z;
      w.normalize();
      u.normalize();
    }
    const Yl = u.clone().negate(), Zl = A3.p.clone().cross(Yl).normalize(), aq = Q().setFromRotationMatrix(new T22.Matrix4().makeBasis(A3.p, Yl, Zl)), st = len / Lb;
    a.quaternion.copy(aq);
    a.scale.set(1, st, 1);
    a.bd.set(A3.b, Lb, 0, a.bd.w);
    const kk = A3.b / Lb, hx = (1 - Math.cos(A3.b)) / kk, hy_ = -Math.sin(A3.b) / kk;
    H.scale.set(1, 1 / st, 1);
    H.position.set(hx, hy_, 0);
    const got = V3(hx, hy_ * st, 0).applyQuaternion(aq), fix = Q().setFromUnitVectors(got.clone().normalize(), A3.end.clone().normalize());
    a.quaternion.premultiply(fix);
    const hq = Q().setFromAxisAngle(Y_, -s * q[3] * D).multiply(Q().setFromAxisAngle(Z_, s * q[2] * D));
    H.quaternion.copy(a.quaternion.clone().invert().multiply(hq));
    const o = (B.held || []).find((o2) => o2.sd === s);
    if (o) {
      const on = !no.includes(s > 0 ? "R" : "L");
      o.visible = on;
      H.visible = !on;
      if (on) {
        const e = got.applyQuaternion(fix), m = len * 1.02;
        if (e.length() > m) e.setLength(m);
        o.position.copy(S0).add(e);
        const roll = ((s > 0 ? p.iR : p.iL) || 0) * D;
        o.quaternion.copy(ti).multiply(Q().setFromAxisAngle(ax, -roll)).multiply(Q().setFromAxisAngle(X_, 0.14));
        B.root.updateMatrixWorld(true);
        f.reach_(s, o);
      }
    }
  }
  if (!p.fly) {
    B.root.updateMatrixWorld(true);
    const v = V3(0, 0, 0);
    for (const s of [-1, 1]) {
      B["foot" + s].getWorldPosition(v);
      low = Math.min(low, v.y / (B.root.scale.y || 1));
    }
    B.hips.position.y += 0.135 - low;
  }
  const K = (p.bk || 0) * D;
  B.tail.rotation.set(Math.abs(K) * 0.4, 0.42 + K * 1.2, 0.1 - K * 1.4 + (b[0] || 0) * D * 0.5);
  if (B.cape) B.cape.rotation.x = 0.08 + Math.min(0.7, Math.abs(K) * 2 + (p.bz || 0) * D * 0.35);
};
var old = POSE22.dance_rig;
POSE22.dance_rig = (B, t, f, o) => old(B, t, { ...f, reach_: (s, g) => o.reach(s, g.w1.getWorldPosition(new T22.Vector3())) });
POSE22.dance_rig.held = 1;

// ../../home/user/f6/n3/poses/night.js
import { T as T23, put as put12, G as G10, ITEM as ITEM11 } from "../monkey.js";
import { POSE as POSE23, BODY as BODY3 } from "../m16.js";
import { ell as ell11, cap as cap9, U as U10, chain as chain6 } from "../sdf.js";
var V32 = T23.Vector3;
var PT = Math.atan(3.37 / 28);
var flat = (o, p) => {
  o.updateWorldMatrix(true, false);
  const v = new V32(...p).applyMatrix4(o.matrixWorld);
  return [v.x, (v.y - 2.42) * Math.cos(PT) - v.z * Math.sin(PT)];
};
globalThis.NIGHT = {};
var mouth = (B, k, rx, ry, y) => {
  const M = B.mo_ = B.mo_ || {};
  for (const i in M) M[i].visible = i === k;
  if (k && !M[k]) {
    const g = M[k] = G10(B.head, 0, 0, 0);
    if (k === "b") {
      const a = [];
      for (let i = 0; i <= 8; i++) {
        const u = i / 4 - 1;
        a.push([u * 0.23 + 0.03, y - u * u * 0.075 + u * 0.03, 0.945 - u * u * 0.075]);
      }
      put12(g, "nmb", chain6(a, () => 0.0165), [-0.3, y - 0.16, 0.76, 0.34, y + 0.09, 1], 0.01, "#2a1418", { no: 1 });
      return;
    }
    put12(g, "nm" + k, ell11([0, y, 0.8], [rx, ry, 0.15]), [-rx - 0.06, y - ry - 0.06, 0.5, rx + 0.06, y + ry + 0.06, 1.02], 0.02, "#5a0a1c", { o: 0.03 });
    if (k === "z") put12(g, "nmd", U10(0.03, ell11([0.085, y - ry - 0.03, 0.93], [0.03, 0.038, 0.03]), cap9([0.075, y - ry + 0.03, 0.92], [0.082, y - ry - 0.02, 0.93], 0.012, 0.02)), [0, y - ry - 0.12, 0.85, 0.17, y - ry + 0.08, 1], 0.012, "#9fe0ff", { no: 0, o: 0.014, m: 0.01 });
    if (k === "y") put12(g, "nmt", ell11([0, y - ry * 0.52, 0.865], [rx * 0.66, ry * 0.42, 0.13]), [-rx, y - ry * 1.1, 0.6, rx, y, 1.06], 0.024, "#ff5f86", { no: 1 });
  }
};
var show = (o, n, v) => o.traverse((c) => {
  if (c.name === n) c.visible = v;
});
POSE23.night = (B, t, f, o) => {
  const k = f.k || 0, up = !!f.up;
  POSE23.dance_rig(B, t, { ...f, p: { L: [46, 30, 122, 120], R: [46, 30, 122, 120], as: 1.12, ll: [78, 52, 0], lr: [78, 52, 0], fly: 1, bz: up ? -3 : 7 - 3 * k, h: up ? [f.roll || 0, 0, 0, 1] : [8 - 3 * k, 0, 1.2 - 1.4 * k, 1], hy: up ? f.hy || 0 : 4 } }, o);
  B.torso.scale.set(1 + 0.035 * k, 1 + 0.02 * k, 1 + 0.05 * k);
  B.hips.position.y = 0.34;
  for (const s of [-1, 1]) {
    B["leg" + s].position.set(s * 0.5, -0.06, 0.42);
    B["leg" + s].rotation.set(-1.25, 0, s * 0.62);
    B["shin" + s].rotation.set(0.1, 0, 0);
    B["foot" + s].rotation.set(0.78, s * 0.15, -s * 0.45);
  }
  show(B.head, "sl_tipA", !up);
  show(B.head, "sl_tipB", up);
  mouth(B, up ? "o" : "z", up ? 0.15 : 0.085, up ? 0.17 : 0.075, up ? -0.52 : -0.5);
  NIGHT.nose = flat(B.head, [0.06, -0.27, 0.92]);
};
POSE23.night.held = 1;
POSE23.bored = (B, t, f, o) => {
  const q = f.fist;
  POSE23.dance_rig(B, t, f, o);
  if (f.yawn) {
    mouth(B, "y", 0.22, 0.24, -0.55);
    const v = f.yawn, g = B.mo_.y;
    g.scale.set(0.55 + 0.45 * v, v, 1);
    g.position.set(0, -0.47 * (1 - v), 0);
  } else mouth(B, f.sulk ? "b" : "", 0.1, 0.1, -0.47);
  const H = B["hand-1"];
  if (q != null) {
    B.root.updateMatrixWorld(true);
    const a = B.kn_ || (B.kn_ = knock(B)), v = B.root.worldToLocal(H.localToWorld(new V32(0, -0.1, 0)));
    a.visible = true;
    H.visible = false;
    a.position.set(v.x - 0.04, v.y + 0.06 + 0.05 * q, v.z + 0.18 + 0.35 * q);
    a.scale.setScalar(1.05 + 0.6 * q);
    a.rotation.set(-0.1 + 0.1 * q, 0.14, 0.12 - 0.08 * q);
    NIGHT.fist = flat(a, [0, 0, 0.2]);
  } else if (B.kn_) {
    B.kn_.visible = false;
    H.visible = true;
  }
};
POSE23.bored.held = 1;
var knock = (B) => {
  const g = G10(B.root, 0, 0, 0), h = B.hand_1c || (() => {
    let c2 = null;
    B["hand-1"].traverse((m) => {
      if (!c2 && m.isMesh && m.M && m.M.uniforms && m.M.uniforms.uC) c2 = m;
    });
    return c2;
  })(), c = h ? "#" + h.M.uniforms.uC.value.getHexString() : "#f3c391";
  put12(g, "kn_p", U10(0.05, ell11([0, -0.04, -0.02], [0.27, 0.25, 0.17])), [-0.36, -0.36, -0.26, 0.36, 0.3, 0.24], 0.03, c);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.135;
    put12(g, "kn_f" + i, U10(0.03, cap9([x, 0.17, 0.02], [x, 0.13, 0.15], 0.078, 0.08), cap9([x, 0.13, 0.15], [x, -0.07, 0.17], 0.08, 0.07)), [x - 0.12, -0.2, -0.1, x + 0.12, 0.3, 0.3], 0.022, c, { o: 0.026 });
  }
  put12(g, "kn_t", cap9([-0.27, -0.1, 0.1], [0.06, -0.17, 0.23], 0.075, 0.066), [-0.38, -0.28, -0.02, 0.16, -0.02, 0.34], 0.022, c, { o: 0.026 });
  return g;
};

// ../../home/user/f6/n3/poses/troom.js
import { POSE as POSE24 } from "../m16.js";
var PI5 = Math.PI;
var S11 = Math.sin;
POSE24.tr_walk = (B, t, f, { arm }) => {
  const a = t * 2 * PI5;
  B.hips.position.y = B.hy + 0.02 + 0.07 * Math.abs(S11(a));
  B.torso.rotation.set(0.07, S11(a) * 0.12, S11(a) * 0.03);
  B.head.rotation.set(-0.05, -S11(a) * 0.1, -S11(a) * 0.03);
  for (const s of [-1, 1]) {
    const w = S11(a) * s, l = Math.max(0, S11(a + (s > 0 ? -1.25 : 1.89)));
    B["leg" + s].rotation.set(-w * 0.62 - 0.06, 0, s * 0.07);
    B["shin" + s].rotation.set(0.14 + l * 0.85, 0, 0);
    B["foot" + s].rotation.set(-0.05 + l * 0.25, s * 0.25, 0);
    arm(s, [w * 0.6 + 0.05, 0, s * 0.62], -s * 0.62, -s * 0.4, [0, s * 0.1, 0]);
  }
  B.tail.rotation.set(0, 0.42 + 0.12 * S11(a), 0.1 * S11(a * 2));
};
POSE24.tr_sit = (B, t, f, { arm }) => {
  const b = S11(t * 2 * PI5);
  B.hips.position.y = 0.22;
  B.torso.rotation.set(0.02, 0, 0);
  B.head.rotation.set(-0.04 + 0.02 * b, 0, 0.02 * b);
  for (const s of [-1, 1]) {
    B["leg" + s].rotation.set(-1.3, 0, s * 0.2);
    B["shin" + s].rotation.set(1.15, 0, -s * 0.05);
    B["foot" + s].rotation.set(0.1, s * 0.2, 0);
    arm(s, [-0.55, 0, s * 0.62], -s * 0.75, -s * 0.3, [0, s * 0.1, 0]);
  }
  B.tail.rotation.set(0, 0.42, 0.55 + 0.06 * b);
};
import{T as cv_T,ITEM as cv_ITEM,put as cv_put,G as cv_G}from"../monkey.js";import{POSE as cv_POSE}from"../m16.js";import{cap as cv_cap,tor as cv_tor,U as cv_U}from"../sdf.js";
{const T=cv_T,ITEM=cv_ITEM,put=cv_put,G=cv_G,POSE=cv_POSE,cap=cv_cap,tor=cv_tor,U=cv_U;
/* poses of the mini-game balloons (the monkeys' carnival): only its thread writes here. POSE.carn_name=(B,t,f,{arm,reach})=>{...} ; t = 0..1 */

/* the great mallet of the strong man: handle along y, the head strikes to the front (z) */
ITEM.carn_mallet=({grip})=>{put(grip,'cmH',cap([0,-.75,0],[0,2.0,0],.12,.10),[-.25,-1,-.25,.25,2.2,.25],.045,'#c98a44',{o:.05,t:{k:'wood',on:'round',x:.4,y:.6,c:'#8a4a1c'}});put(grip,'cmE',cap([0,-.80,0],[0,-.70,0],.17),[-.3,-1.1,-.3,.3,-.4,.3],.04,'#ffbe2e',{g:.6,o:.045});
 const g=G(grip,0,2.0,0);g.rotation.x=Math.PI/2;put(g,'cmA',cyl(.56,.62,.10),[-.75,-.85,-.75,.75,.85,.75],.05,'#e8323f',{g:.4,m:.01,o:.06});for(const s of[-1,1]){put(G(g,0,s*.52,0),'cmB',cyl(.62,.10,.05),[-.8,-.3,-.8,.8,.3,.8],.045,'#ffc62e',{g:.6,o:.05});put(G(g,0,s*.70,0),'cmC',cyl(.50,.05,.04),[-.7,-.25,-.7,.7,.25,.7],.045,'#fff3dc',{no:1})}};
const cyl=(r,h,k)=>(x,y,z)=>{const a=Math.hypot(x,z)-r+k,b=Math.abs(y)-h+k;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-k};
const V=(...a)=>new T.Vector3(...a),mix=(a,b,t)=>a+(b-a)*t;
/* both hands on the handle: p = place of the upper hand, rx = lean of the mallet (0 up, 1.57 to the front) */
const two=(B,reach,p,rx,rz=0,one)=>{for(const o of B.held||[]){o.position.set(...p);o.rotation.set(rx,0,rz);B.root.updateMatrixWorld(true);reach(o.sd,o.w1.getWorldPosition(V()));if(!one)reach(-o.sd,o.localToWorld(V(-.02,-.46,0)))}};
const legs=(B,L)=>{for(const s of[-1,1]){const q=L[s>0?1:0];B['leg'+s].rotation.set(q[0],0,s*q[2]);B['shin'+s].rotation.set(q[1],0,0);B['foot'+s].rotation.set(q[3]||0,s*.3,0)}};
const held=(n,f)=>{POSE[n]=f;f.held=1};
held('carn_walk',(B,t,f,{arm,reach})=>{const a=t*6.2832,S=Math.sin;B.hips.position.y=B.hy+.05*Math.abs(S(a));B.torso.rotation.set(.06,0,S(a)*.07);B.head.rotation.set(-.08,.0,-S(a)*.06);legs(B,[-1,1].map(s=>{const v=S(a)*s;return[-v*.62-.05,.15+.8*Math.max(0,S(a+(s>0?-1.25:1.89))),.1,-.05]}));arm(-1,[-S(a)*.6,0,-.55],.5,0);two(B,reach,[.88,1.55,.80],-.95+S(a*2)*.05,-.12,1);B.tail.rotation.set(0,.42+S(a)*.2,.2)});
/* 0 = the mallet in front, 1 = far behind the head */
held('carn_up',(B,t,f,{reach})=>{B.hips.position.y=B.hy-.05+.12*t;B.torso.rotation.set(mix(.12,-.22,t),0,0);B.head.rotation.set(mix(.05,-.18,t),0,0);legs(B,[[mix(-.35,.25,t),mix(.4,.3,t),.22],[mix(-.25,-.75,t),mix(.3,.7,t),.22]]);two(B,reach,[.12,mix(1.45,3.10,t),mix(1.0,.25,t)],mix(.25,-1.15,t));B.tail.rotation.set(-.2*t,.42,.3)});
/* 0 = coming down, 1 = on the pad */
held('carn_hit',(B,t,f,{reach})=>{B.hips.position.y=B.hy-.05-.16*t;B.torso.rotation.set(mix(.15,.62,t),0,0);B.head.rotation.set(mix(0,-.35,t),0,0);legs(B,[[mix(-.1,.35,t),mix(.2,.35,t),.24],[mix(-.8,-1.0,t),mix(.6,1.0,t),.24]]);two(B,reach,[.10,mix(2.65,1.42,t),mix(1.05,1.30,t)],mix(.45,1.02,t));B.tail.rotation.set(-.5*t,.42,.4)});
held('carn_yes',(B,t,f,{arm,reach})=>{const w=t*2-1;B.hips.position.y=B.hy+.12;B.torso.rotation.set(-.08,0,w*.14);B.head.rotation.set(-.16,0,-w*.12);arm(-1,[-.3,0,-2.45],-.4,0,[0,0,0],1.4);two(B,reach,[1.25,2.75,.45],-.1,-.30+w*.25,1);legs(B,[[-.5+.4*w,.9,.3],[-.5-.4*w,.9,.3]])});
/* it hit its own foot: it hops on the other one */
held('carn_ouch',(B,t,f,{arm,reach})=>{B.hips.position.y=B.hy+.15+.45*Math.sin(t*3.14159);B.torso.rotation.set(-.12,0,.12);B.head.rotation.set(-.30,-.35,.10);legs(B,[[-.05,.15,.10],[-1.25,.55,.30]]);arm(-1,[-.5,0,-2.35],1.5,0,[0,0,0],1.25);two(B,reach,[.95,1.15,1.15],1.25,-.2,1);B.tail.rotation.set(0,.42,.5)});
/* the host behind his counter: one hand waves, the other lies on the counter */
POSE.carn_wave=(B,t,f,{arm})=>{const w=Math.sin(t*6.2832);B.torso.rotation.set(-.03,.10,.05+.03*w);B.head.rotation.set(-.08,.06,-.12-.05*w);arm(1,[-.35,0,2.35+.28*w],-.35,0,[0,0,w*.3],1.45);arm(-1,[-.55,0,-.95],1.2,0,[0,0,0],1.1)};
/* out of the barrel: both hands up, making fun */
POSE.carn_pop=(B,t,f,{arm})=>{const w=t*2-1;B.torso.rotation.set(0,0,w*.08);B.head.rotation.set(-.05,0,-w*.14);for(const s of[-1,1])arm(s,[-.3,0,s*(1.95+.25*w*s)],-s*.5,0,[0,0,0],1.12)};
/* hit on the head: squashed, arms thrown aside */
POSE.carn_bonk=(B,t,f,{arm})=>{B.torso.scale.y=.86;B.torso.rotation.set(.05,0,.10);B.head.rotation.set(.10,0,.20);for(const s of[-1,1])arm(s,[-.2,0,s*1.45],s*.7,0,[0,0,0],1.05)};
/* a villain out of the barrel: leans forward, claws up */
POSE.carn_evil=(B,t,f,{arm})=>{const w=t*2-1;B.torso.rotation.set(.14,0,w*.07);B.head.rotation.set(.04,w*.08,-w*.10);for(const s of[-1,1])arm(s,[-.75,0,s*(1.80+.2*w*s)],-s*.95,0,[0,0,0],1.12)};
}
;{const S=Math.sin,C=Math.cos,PI2=6.2832;const one=B=>{if(B.hy0==null){B.hy0=B.head.position.y;B.hs0=B.head.scale.x}B.head.scale.setScalar(B.hs0);B.head.position.y=B.hy0;B.torso.scale.set(1,1,1);if(B.cape)B.cape.scale.set(1,1,1);for(const s of[-1,1]){B['arm'+s].scale.set(1,1,1);B['hand'+s].scale.set(1,1,1)}};
/* the second build (sun). shake = both hands shake a can in front of the chest; rope = one arm twirls the lasso, the other leads; hang = lies under the hang glider, both hands on its bar */
POSE.cannon_shake=(B,t,f,{arm})=>{one(B);const w=t*2-1;B.torso.rotation.set(-.05,.12*w,.10*w);B.head.rotation.set(-.10,-.25,-.12*w);for(const s of[-1,1]){arm(s,[-1.45-.55*w,0,s*-.26],s*.2,0,[-.3,0,0],1.3);B['leg'+s].rotation.set(-.55+.25*w*s,0,s*.32);B['shin'+s].rotation.set(1.0-.25*w*s,0,0);B['foot'+s].rotation.set(.35,0,0)}B.tail.rotation.set(-.6,.42+.2*w,.4)};
POSE.cannon_rope=(B,t,f,{arm})=>{one(B);const w=S(t*PI2);B.torso.rotation.set(-.02,-.18,.06*w);B.head.rotation.set(-.22,-.1,0);arm(-1,[-2.3,0,-.75-.2*w],0,0,[-.2,0,.3*w],1.75);arm(1,[-1.3,0,.2],0,0,[0,0,0],1.2);for(const s of[-1,1]){B['leg'+s].rotation.set(-.35+.4*s,0,s*.25);B['shin'+s].rotation.set(.75+.2*w*s,0,0);B['foot'+s].rotation.set(.4,0,0)}B.tail.rotation.set(-.6,.42,.5)};
POSE.cannon_hang=(B,t,f,{arm})=>{one(B);const w=S(t*PI2);B.torso.rotation.set(.06,0,.03*w);B.head.rotation.set(-.62,-.1,0);for(const s of[-1,1]){arm(s,[-2.55,0,s*.35],0,0,[-.4,0,0],1.75);B['leg'+s].rotation.set(.25+.10*w*s,0,s*.10);B['shin'+s].rotation.set(.22+.12*w*s,0,0);B['foot'+s].rotation.set(.8,0,0)}B.tail.rotation.set(-.9,.42+.2*w,.3)};
}
