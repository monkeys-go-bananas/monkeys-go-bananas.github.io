// ../../home/user/f6/n3/items/b1-medals-necks.js
import { T, put, G, ITEM as I } from "../monkey.js";
import { sph, ell, cap, box, tor, U, SUB, INT, OFF, SHELL, MIR, TR, chain, smin, cl } from "../sdf.js";
import { ban, dome, lathe, ring, gold } from "../lib.js";
import { coat, skull, ANCH, BODY, BODYF } from "../m16.js";
import { banF, poly } from "../guns.js";
var A = Math.abs;
var S = Math.sin;
var C = Math.cos;
var H = Math.hypot;
var mx = Math.max;
var PI = Math.PI;
var flat = (f, t = 0.03) => (x, y, z) => mx(f(x, y, 0), A(z) - t) - 8e-3;
var star = (cx, cy, r) => (x, y) => {
  x -= cx;
  y -= cy;
  const w = 2 * PI / 5, a = (Math.atan2(x, y) % w + w * 1.5) % w - w / 2, d = H(x, y), X = A(S(a)) * d, Y2 = C(a) * d;
  const ax = 0, ay = r, bx = S(w / 2) * r * 0.5, by = C(w / 2) * r * 0.5, ex = bx - ax, ey = by - ay;
  return ((X - ax) * -ey + (Y2 - ay) * ex) / H(ex, ey);
};
var MC = { gold: ["#f5ab12", "#b86a04", "#a8122a", "#f5ab12", 10, 0.375, 0.235], silver: ["#8f9dbd", "#4c597a", "#143a9c", "#8f9dbd", 8, 0.365, 0.225], bronze: ["#c2622a", "#74330f", "#8a1424", "#c2622a", 6, 0.36, 0.24], brown: ["#7a4522", "#40210f", "#4a2f1c", "#9a6a3a", 8, 0.335, 0.3095] };
var burst = (n, R, r, t) => {
  const w = 2 * PI / n, bx = S(w / 2) * r, by = C(w / 2) * r, ey = by - R, l = H(bx, ey);
  return (x, y, z) => {
    const a = (Math.atan2(x, y) % w + w * 1.5) % w - w / 2, d = H(x, y), X = A(S(a)) * d, Y2 = C(a) * d, q = (X * -ey + (Y2 - R) * bx) / l;
    const T15 = A(z) - t * cl(-q / 0.08, 0.45, 1);
    return (H(mx(q + 0.012, 0), mx(T15, 0)) + Math.min(mx(q + 0.012, T15), 0)) * 0.85 - 0.013;
  };
};
var man = (hx, hy, ...L2) => U(0.01, sph([hx, hy, 0], 0.042), ...L2.map(([a, b, c, d, r]) => cap([a, b, 0], [c, d, 0], r || 0.017)));
var bb = (r = 0.21) => [-r, -r, -0.07, r, r, 0.07];
var s1 = (m, k, f, c, z = 0, g = 0.3, h = 0.017) => {
  const p = G(m, 0, 0, z);
  put(p, "mdS_" + k, f, bb(), h, c, { g, o: 9e-3, no: z > 0.03 ? 1 : 0 });
  return p;
};
var SIGN = {
  slice: ["#0c4254", (m) => {
    s1(m, "slG", flat(INT(4e-3, sph([0, 0.05, 0], 0.15), (x, y) => y - 0.05 + 0.25 * x)), "#1f8f3c");
    s1(m, "slR", flat(INT(4e-3, sph([0, 0.056, 0], 0.112), (x, y) => y - 0.05 + 0.25 * x)), "#e0203a", 0.022);
    const g = G(m, 0, 0, 0.045);
    g.rotation.z = 0.8;
    s1(g, "slK", (x, y, z) => mx(A(y + 0.9 * x * x) * 1 + A(z) * 1.1 - 0.034 * cl((0.185 - x) / 0.1) - 4e-3, -0.1 - x, x - 0.19) * 0.75, "#dbe6f5", 4e-3, 0.8);
    s1(g, "slH", flat(U(4e-3, box([-0.135, -0.012, 0], [0.04, 0.014, 0.05], 6e-3), box([-0.098, -8e-3, 0], [0.01, 0.036, 0.05], 4e-3)), 0.032), "#2a1420", 2e-3);
  }],
  cats: ["#1f4fae", (m) => {
    s1(m, "caH", flat(U(0.012, sph([0, 0.02, 0], 0.108), MIR(sph([0.118, 0.025, 0], 0.046)), cap([0, 0.1, 0], [0.03, 0.155, 0], 0.04, 6e-3), cap([-0.03, 0.1, 0], [-0.045, 0.145, 0], 0.03, 5e-3))), "#5a2f18");
    s1(m, "caF", flat(U(0.02, MIR(sph([0.038, 0.03, 0], 0.044)), ell([0, -0.035, 0], [0.074, 0.048, 0.06]))), "#f0b57e", 0.025);
    s1(m, "caE", U(2e-3, MIR(cap([0.016, 0.03, 0], [0.062, 0.052, 0], 0.012, 0.019)), chain([[-0.045, -0.03, 0], [0, -0.048, 0], [0.052, -0.022, 0]], () => 0.01)), "#1c0c08", 0.058);
  }],
  balloons: ["#1579b8", (m) => {
    s1(m, "baB", U(0.01, ell([0, 0.03, 0], [0.1, 0.112, 0.045]), cap([0, -0.085, 0], [0, -0.11, 0], 6e-3, 0.028)), "#d3182f", 0, 0.8);
    s1(m, "baE", flat(U(2e-3, MIR(cap([0.022, 0.03, 0], [0.06, 0.056, 0], 0.01, 0.015)), chain([[-0.045, -0.018, 0], [-0.02, -0.034, 0], [0, -0.016, 0], [0.02, -0.034, 0], [0.045, -0.018, 0]], () => 9e-3)), 0.02), "#2a0410", 0.046);
    s1(m, "baX", U(2e-3, ...[0, 1, 2, 3].map((i) => {
      const a = i * PI / 2 + PI / 4;
      return cap([C(a) * 0.115, S(a) * 0.115 + 0.015, 0], [C(a) * 0.175, S(a) * 0.175 + 0.015, 0], 0.01, 0.018);
    })), "#ffd23a", 0.02, 0.7);
  }],
  rhythm: ["#4a129a", (m) => {
    const g = G(m, 0, 0, 0);
    g.rotation.z = 0.7;
    s1(g, "rhN", flat(U(3e-3, cap([0, -0.03, 0], [0, 0.13, 0], 0.015), cap([-0.016, 0.135, 0], [0.03, 0.17, 0], 0.018, 8e-3))), "#e8c078");
    s1(g, "rhB", flat(U(4e-3, sph([0, -0.02, 0], 0.036), MIR(cap([0.01, -0.015, 0], [0.105, -0.145, 0], 0.046, 0.012)))), "#d3142a", 0.012, 0.6);
    s1(g, "rhO", flat(U(2e-3, box([0, -0.022, 0], [0.024, 8e-3, 0.05], 3e-3), box([0, -0.048, 0], [0.024, 8e-3, 0.05], 3e-3)), 0.03), "#f4f0ff", 0.028);
  }],
  parkour: ["#2a1a66", (m) => {
    s1(m, "paP", flat(U(1e-3, box([-0.08, -0.125, 0], [0.07, 0.018, 0.05], 0.01), box([0.09, -0.06, 0], [0.06, 0.018, 0.05], 0.01))), "#4fe0e8");
    s1(m, "paM", man(-0.01, 0.105, [-0.012, 0.055, -0.02, -5e-3, 0.026], [-0.02, -5e-3, 0.045, -0.01], [0.045, -0.01, 0.07, -0.035 + 0.03], [-0.02, -0.01, -0.065, -0.045], [-0.065, -0.045, -0.115, -0.03], [-0.012, 0.05, 0.06, 0.085], [0.06, 0.085, 0.095, 0.125], [-0.012, 0.05, -0.075, 0.055], [-0.075, 0.055, -0.11, 0.1]), "#ff9a2a", 0.01, 0.4, 0.014);
  }],
  race: ["#17652a", (m) => {
    s1(m, "raB", (x, y, z) => mx(Math.min(mx(y + 0.012 - 0.03 * cl((0.1 - x) / 0.2), -0.066 - y, A(x) - 0.15, x * 0.55 + y - 0.062), mx(y - 0.046, -0.03 - y, x * 0.95 + y - 0.058, -x * 0.75 + y - 0.092)), A(z) - 0.036) * 0.8 - 6e-3, "#d3142a", 0, 0.8);
    s1(m, "raG", flat((x, y) => mx(y - 0.036, -2e-3 - y, x * 0.95 + y - 0.04, -x * 0.75 + y - 0.072), 0.034), "#9fe0f5", 0.012, 0.8);
    s1(m, "raS", flat(U(2e-3, box([-0.122, 0.044, 0], [0.032, 8e-3, 0.05], 3e-3), box([-0.12, 0.022, 0], [8e-3, 0.022, 0.05], 3e-3))), "#1b1d28", 4e-3);
    s1(m, "raW", U(2e-3, MIR(tor([0, 0, 0], 1, 1)).length && ((x, y, z) => H(H(A(x) - 0.082, y + 0.07) - 0.026, z) - 0.016)), "#1b1d28", 0.026);
  }],
  swing: ["#2a86c4", (m) => {
    s1(m, "swR", chain([[-0.03, 0.165, 0], [-0.015, 0.06, 0], [0.03, -0.06, 0], [0.045, -0.13, 0]], () => 0.013), "#3f8f3a");
    s1(m, "swM", man(-0.06, 0.03, [-0.045, -0.015, -0.05, -0.075, 0.028], [-0.045, -0.012, -0.01, 0.07], [-0.045, -0.012, 0.01, 0], [-0.05, -0.08, -5e-3, -0.095], [-5e-3, -0.095, 0.04, -0.07], [-0.055, -0.085, -0.03, -0.135], [-0.03, -0.135, 0.015, -0.14], [-0.065, -0.08, -0.11, -0.07], [-0.11, -0.07, -0.13, -0.03]), "#7a4426", 0.012, 0.3, 0.014);
  }],
  dash: ["#17652a", (m) => {
    s1(m, "daS", flat(U(0.012, ell([0.03, -0.04, 0], [0.115, 0.044, 0.06]), box([-0.055, 5e-3, 0], [0.04, 0.06, 0.06], 0.012))), "#e85a10");
    s1(m, "daW", flat((x, y) => mx(A(y + 0.088) - 0.018 - 4e-3 * S(x * 90), -x - 0.1, x - 0.145 + 0.6 * (y + 0.088))), "#e6ecf6", 0.012);
    s1(m, "daF", flat(U(4e-3, cap([-0.06, 0.045, 0], [-0.165, 0.135, 0], 0.03, 4e-3), cap([-0.06, 0.02, 0], [-0.18, 0.07, 0], 0.028, 4e-3), cap([-0.06, -5e-3, 0], [-0.165, 0.012, 0], 0.024, 4e-3))), "#ffd23a", 0.02);
    s1(m, "daL", flat(U(2e-3, cap([0, 0.012, 0], [0.03, -0.034, 0], 9e-3), cap([0.036, -2e-3, 0], [0.064, -0.04, 0], 9e-3)), 0.035), "#ffffff", 0.012, 0.3, 0.014);
  }],
  tag: ["#a8174c", (m) => {
    s1(m, "taH", U(0.01, ell([0, -0.065, 0], [0.068, 0.066, 0.035]), ...[[-0.045, -0.04, -0.088, 0.05], [-0.016, -0.02, -0.032, 0.098], [0.016, -0.02, 0.03, 0.1], [0.045, -0.04, 0.084, 0.058], [0.04, -0.09, 0.12, -0.05]].map(([a, b, c, d]) => cap([a, b, 0], [c, d, 0], 0.019, 0.022))), "#ffc02a", 0, 0.5, 0.014);
  }],
  drill: ["#5a35a8", (m) => {
    s1(m, "kgT", flat(cap([0, -0.05, 0], [0, -0.165, 0], 0.02, 0.026)), "#8a4a1c");
    s1(m, "kgL", U(0.012, ...[[-0.085, -0.055, 0.052], [0.085, -0.055, 0.052], [-0.045, -0.015, 0.056], [0.045, -0.015, 0.056], [0, -0.065, 0.062]].map(([x, y, r]) => ell([x, y, 0], [r, r, 0.04]))), "#43b04a", 4e-3);
    s1(m, "kgC", flat((x, y) => mx(0.022 - y, y - 0.066 - 0.062 * (1 - A((A(x) + 0.0375) % 0.075 / 0.0375 - 1) * 1) - 0.18 * A(x), A(x) - 0.078 - 0.16 * (y - 0.04)), 0.036), "#ffc62a", 0.022, 0.8, 0.013);
  }],
  capt: ["#0f4a8a", (m) => {
    s1(m, "cpX", flat(U(2e-3, ...[1, -1].flatMap((s) => [cap([-s * 0.135, -0.135, 0], [s * 0.15, 0.15, 0], 0.02, 6e-3), cap([-s * 0.125, -0.065, 0], [-s * 0.065, -0.125, 0], 0.011)]))), "#ffc42e", 0, 0.8);
    s1(m, "cpS", flat(SUB(4e-3, U(0.012, ell([0, 0.03, 0], [0.088, 0.076, 0.06]), box([0, -0.05, 0], [0.044, 0.036, 0.05], 8e-3)), U(2e-3, MIR(cap([0.022, 4e-3, 0], [0.05, 0.022, 0], 0.013, 0.018)), cap([0, -0.018, 0], [0, -0.03, 0], 4e-3, 0.011), MIR(cap([0.016, -0.062, 0], [0.016, -0.1, 0], 5e-3)))), 0.034), "#eef2fb", 0.022);
  }],
  match3: ["#321a72", (m) => {
    s1(m, "m3F", flat(SUB(1e-3, box([0, 0, 0], [0.172, 0.074, 0.05], 0.04), box([0, 0, 0], [0.15, 0.052, 0.09], 0.03)), 0.03), "#ffd23a");
    s1(m, "m3A", U(1e-3, sph([0, -4e-3, 0], 0.042), MIR(sph([0.096, -4e-3, 0], 0.042))), "#ff3b3b", 8e-3, 0.7);
    s1(m, "m3L", flat(U(1e-3, cap([0, 0.045, 0], [0.018, 0.06, 0], 0.01), MIR(cap([0.096, 0.045, 0], [0.112, 0.06, 0], 0.01))), 0.03), "#5fe06a", 0.02);
  }],
  cannon: ["#a8480c", (m) => {
    const g = G(m, 0, 0.01, 0);
    g.rotation.z = 0.55;
    s1(g, "coF", flat(U(3e-3, ...[[0.175, 0], [0.15, 0.055], [0.15, -0.055], [0.115, 0.075]].map(([x, y]) => cap([0.1, y * 0.2, 0], [x, y, 0], 0.028, 3e-3))), 0.02), "#ffd23a", -4e-3);
    s1(g, "coB", flat(U(4e-3, cap([-0.08, 0, 0], [0.06, 0, 0], 0.06, 0.044), box([0.08, 0, 0], [0.018, 0.06, 0.05], 6e-3), box([-0.02, 0, 0], [0.01, 0.064, 0.05], 4e-3), sph([-0.15, 0, 0], 0.018)), 0.035), "#262e46", 0, 0.8);
    s1(m, "coW", (x, y, z) => {
      const X = x + 0.03, Y2 = y + 0.075, r = H(X, Y2);
      return mx(Math.min(H(r - 0.052, z) - 0.016, mx(r - 0.05, Math.min(A(X), A(Y2)) - 0.01, A(z) - 0.014), mx(r - 0.018, A(z) - 0.022)), -9);
    }, "#e0a040", 0.036);
  }]
};
var N0 = (B) => {
  const h = G(B.torso.parent, 0, 0, 0);
  h.scale.set(...BODY.torso);
  return h;
};
var strapV = (o, t, w) => (x, y, z) => {
  const q = z > -0.06 ? A(x) * 0.86 - (y - 0.55) * 0.5 - 0.02 : (y - 1.05) * 0.9, a = mx(A(q) - w, 0), b = mx(A(BODYF(x, y, z) - o) - t, 0), c = mx(0.5 - y, z < -0.06 ? -9 : y - 1.16, 0);
  return H(a, b, c) * 0.85 - 0.02;
};
var VB = [-0.62, 0.44, -0.62, 0.62, 1.24, 0.66];
var medal = (game, metal) => (B) => {
  const [c, d, rb, st2, n, R, r] = MC[metal], h = N0(B), [en, sg] = SIGN[game];
  put(h, "mdR", strapV(0.05, 0.02, 0.066), VB, 0.03, st2, { g: 0.5, o: 0.014 });
  put(h, "mdW", strapV(0.07, 0.016, 0.026), VB, 0.026, rb, { no: 1 });
  let z = 1;
  while (BODYF(0, 0.47, z) > 0.075) z -= 0.01;
  const m = G(h, 0, 0.45, z + 0.03);
  m.scale.set(1.13 / BODY.torso[0], 1.13 / BODY.torso[1], 1.13 / BODY.torso[2]);
  m.rotation.x = -0.02;
  put(m, "mdK", (x, y, z2) => mx(A(x) * 0.8 + A(y - 0.3) * 0.6 - 0.062, A(z2 - 0.02) - 0.04) * 0.9 - 8e-3, [-0.16, 0.14, -0.1, 0.16, 0.46, 0.14], 0.024, c, { g: 0.8, m: 0.4, o: 0.012 });
  put(m, "mdB_" + metal, burst(n, R, r, 0.045), [-R - 0.05, -R - 0.05, -0.12, R + 0.05, R + 0.05, 0.12], 0.022, d, { g: 0.8, m: 0.3, o: 0.015 });
  put(m, "mdE", (x, y, z2) => mx((A(H(x, y) - 0.208) + A(z2 - 0.045) * 0.8 - 0.048) * 0.78, -0.02 - z2) - 6e-3, [-0.32, -0.32, -0.08, 0.32, 0.32, 0.16], 0.022, c, { g: 0.9, m: 0.4, o: 0.01 });
  put(m, "mdF", (x, y, z2) => mx(H(x, y) - 0.196, A(z2 - 0.04) - 0.022), [-0.25, -0.25, -0.04, 0.25, 0.25, 0.12], 0.028, en, { no: 1, g: 0.5 });
  const s = G(m, 0, 0, 0.078);
  s.scale.setScalar(1.04);
  sg(s);
};
for (const g in SIGN) for (const m in MC) I["md_" + g + "_" + m] = medal(g, m);
var Y = (z) => 1.03 - 0.5 * mx(0, z);
var off = (y, z) => (y - Y(z)) * 0.9;
var cord = (o, r, d = 0) => (x, y, z) => H(BODYF(x, y, z) - o, off(y + d, z)) * 0.85 - r;
var sash = (o, hh, t, d = 0) => (x, y, z) => smin(9, H(mx(A(off(y + d, z)) - hh, 0), mx(A(BODYF(x, y, z) - o) - t, 0)) * 0.85 - 0.025, 0.01);
var pt = (a, o, d = 0) => {
  let r = 0.2;
  for (let i = 0; i < 60; i++) {
    const z = C(a) * r, x = S(a) * r;
    const q = BODYF(x, Y(z) - d, z) - o;
    if (q > -1e-3) break;
    r += mx(4e-3, -q * 0.6);
  }
  return [S(a) * r, Y(C(a) * r) - d, C(a) * r];
};
var front = (f, x, y, o) => {
  let z = 1.6;
  for (let i = 0; i < 70; i++) {
    const q = f(x, y, z) - o;
    if (q < 1e-3) break;
    z -= mx(3e-3, q * 0.6);
  }
  return [x, y, z];
};
var face = (p, f, [x, y, z], sc = 1) => {
  const e = 0.01, n = new T.Vector3(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(), g = G(p, x, y, z);
  g.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), n);
  g.scale.setScalar(sc);
  return g;
};
var BN = [-0.72, 0.5, -0.62, 0.72, 1.26, 0.72];
var shard = (a, b, r0, r1, n = [0, 0, 1], k = 1.5) => {
  const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length();
  d.divideScalar(l);
  const v = new T.Vector3(...n);
  v.addScaledVector(d, -v.dot(d)).normalize();
  const u = new T.Vector3().crossVectors(d, v);
  return (x, y, z) => {
    x -= a[0];
    y -= a[1];
    z -= a[2];
    const h = x * d.x + y * d.y + z * d.z, q = A(x * u.x + y * u.y + z * u.z) + A(x * v.x + y * v.y + z * v.z) * k, t = cl(h / l);
    return mx((q - (r0 + (r1 - r0) * t)) * 0.62, h - l, -h - r0 * 0.5) - 8e-3;
  };
};
var shards = (P, r, n, k) => P.slice(1).map((p, i) => shard(P[i], p, r[i], r[i + 1], n, k));
var MN = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) {
    const v = g(x, y, z);
    if (v < d) d = v;
  }
  return d;
};
I.nk_neon = (B) => {
  const h = N0(B);
  put(h, "neA", sash(0.045, 0.06, 0.022), BN, 0.036, "#1d1a2c", { g: 0.5 });
  put(h, "neB", MN(cord(0.088, 0.022, -0.06), cord(0.092, 0.022, 0.066)), BN, 0.024, "#ff1f9e", { no: 1 });
  const K4 = [];
  for (const a of [-1.75, -1.3, -0.88, -0.48, 0.48, 0.88, 1.3, 1.75, 2.5, 3.14, -2.5]) {
    const p3 = pt(a, 0.075), q = pt(a, 0.215);
    K4.push(cap(p3, [q[0], q[1] - 0.01, q[2]], 0.046, 6e-3));
  }
  put(h, "neS", MN(...K4), [-0.86, 0.44, -0.8, 0.86, 1.3, 0.86], 0.024, "#8f9dbd", { g: 0.9, m: 0.4, o: 0.012 });
  const p = pt(0, 0.09, 0.03), g = G(h, p[0], p[1] - 0.05, p[2] + 0.03);
  g.scale.y = 1.4;
  put(g, "neF", (x, y, z) => mx(A(x) * 0.8 + A(y) * 0.62 - 0.112, A(z) - 0.03) * 0.85 - 8e-3, [-0.24, -0.28, -0.1, 0.24, 0.28, 0.1], 0.024, "#8f9dbd", { g: 0.9, m: 0.4, o: 0.012 });
  put(g, "neG", (x, y, z) => (A(x) * 0.8 + A(y) * 0.62 + A(z) * 0.9 - 0.098) * 0.75, [-0.2, -0.24, -0.18, 0.2, 0.24, 0.18], 0.022, "#10c8d8", { g: 0.9, no: 1 });
};
I.nk_crysban = (B) => {
  const h = N0(B);
  put(h, "cbC", links(18, 0.052, 0.048, 0.028), BN, 0.022, "#7c89a8", { g: 0.8, m: 0.5, o: 0.012 });
  const p = pt(0, 0.06), o = G(h, 0, p[1] - 0.02, p[2] + 0.085);
  o.scale.set(0.92, 1.31, 0.95);
  put(o, "cbR", (x, y, z) => mx(A(x) * 0.9 + A(y + 0.02) * 0.7 - 0.066, A(z) - 0.045) * 0.85 - 8e-3, [-0.16, -0.18, -0.12, 0.16, 0.14, 0.12], 0.022, "#7c89a8", { g: 0.8, m: 0.5, o: 0.011 });
  const g = G(o, -0.095, -0.3, 0.02);
  g.rotation.z = 0.95;
  const ba = (x, y, z) => {
    const r = A(H(x, y - 0.16) - 0.385), a = A(Math.atan2(x, 0.16 - y)), w = 0.112 * Math.sqrt(cl(1 - a / 1.24)), q = A(z);
    return mx(mx(r - w, q - w * 0.95, (r + q) * 0.72 - w * 0.96), a * 0.38 - 0.462) * 0.85 - 8e-3;
  };
  put(g, "cbB", ba, [-0.5, -0.36, -0.18, 0.5, 0.26, 0.18], 0.022, "#1793cf", { g: 0.5, m: 0.01, o: 0.016 });
  put(g, "cbH", (x, y, z) => mx(ba(x, y, z) - 0.01, A(H(x, y - 0.16) - 0.405) - 0.022, 0.02 - z, A(Math.atan2(x, 0.16 - y) + 0.1) - 0.62), [-0.36, -0.34, -0.02, 0.36, 0.1, 0.2], 0.019, "#a6e6f8", { no: 1, g: 0.5, m: 0.01 });
  const K4 = [];
  for (const a of [-1, -0.55, 0.55, 1]) {
    const q = pt(a, 0.075, 0.04), l = A(a) < 0.8 ? 0.24 : 0.17;
    K4.push(shard([q[0], q[1] - l * 0.25, q[2]], [q[0] * 0.99, q[1] - l, q[2] + 0.02], 0.046, 4e-3, [S(a), 0, C(a)], 1));
  }
  put(h, "cbS", MN(...K4), [-0.62, 0.4, -0.05, 0.62, 1.08, 0.7], 0.022, "#45b8e2", { g: 0.5, m: 0.01, o: 0.012 });
};
var links = (n, L2, W, t) => {
  const K4 = [];
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * 2 * PI, p = pt(a, 0.062), q = pt(a + 0.05, 0.062), r = pt(a - 0.05, 0.062), v = new T.Vector3(q[0] - r[0], q[1] - r[1], q[2] - r[2]).normalize(), o = new T.Vector3(p[0], 0.15, p[2]).normalize();
    o.addScaledVector(v, -o.dot(v)).normalize();
    const u = new T.Vector3().crossVectors(v, o), c = C(0.6), e = S(0.6) * (i & 1 ? 1 : -1), u22 = u.clone().multiplyScalar(c).addScaledVector(o, e), o22 = o.clone().multiplyScalar(c).addScaledVector(u, -e);
    K4.push([p, v, u22, o22]);
  }
  return (x, y, z) => {
    let d = 9;
    for (const [p, v, u, w] of K4) {
      const X = x - p[0], Y2 = y - p[1], Z2 = z - p[2];
      if (X * X + Y2 * Y2 + Z2 * Z2 > 0.06) continue;
      const a = X * v.x + Y2 * v.y + Z2 * v.z, b = X * u.x + Y2 * u.y + Z2 * u.z, c = X * w.x + Y2 * w.y + Z2 * w.z, q = H(mx(A(a) - L2 * 0.8, 0), b) - W;
      d = Math.min(d, H(q, c) - t);
    }
    return d > 8 ? 0.1 : d * 0.9;
  };
};
var TX = 0.27;
var on1 = (y, z, x, o) => A(BODYF(x, mx(y, 0.42), z) - o);
var tails = (e = 0, hem = 9) => (x, y, z) => {
  if (z < 0) return 0.3;
  const one = (cx, sl, w, y0, o) => {
    const X = x - cx - sl * (0.85 - y);
    const E4 = y0 + A(X - 0.03) * 1.1;
    return mx(H(mx(mx(A(X) - w * (1 + 0.35 * (0.85 - y)), E4 - y, y - 0.86) * 0.9, 0), mx(on1(y, z, x, o) - 0.012, 0)) * 0.8 - 0.022 - e, (y - E4 - hem) * 0.7);
  };
  return Math.min(one(TX + 0.03, 0.26, 0.07, 0.2, 0.085), one(TX - 0.09, -0.1, 0.06, 0.34, 0.115));
};
var BT = [-0.02, 0.1, 0, 0.74, 0.98, 0.86];
var kn = () => front(BODYF, TX - 0.015, 0.835, 0.1);
var scarfs = (B, c, ck, pb = {}, pt_ = {}) => {
  const h = N0(B);
  put(h, "scB", sash(0.075, 0.085, 0.035), [-0.78, 0.5, -0.68, 0.78, 1.3, 0.78], 0.04, c, pb);
  put(h, "scT", tails(), BT, 0.03, c, pt_);
  const k = kn();
  put(h, "scK", box([k[0], k[1], k[2]], [0.105, 0.095, 0.07], 0.03), [k[0] - 0.2, k[1] - 0.2, k[2] - 0.16, k[0] + 0.2, k[1] + 0.2, k[2] + 0.16], 0.034, ck);
  return h;
};
I.scarf = (B) => {
  scarfs(B, "#d3d9e8", "#d3d9e8", { t: { k: "stripe", on: "round", x: 0.3927, y: 0.55, c: "#123a9e" } }, { t: { k: "stripe", on: "flat", turn: 1, x: 0.17, y: -0.35, c: "#123a9e" } });
};
I.nk_starscarf = (B) => {
  const h = scarfs(B, "#141c5e", "#1c2674");
  put(h, "ssE", tails(0.022, 0.055), BT, 0.024, "#f0a818", { no: 1, g: 0.5 });
  const st2 = (p, s) => put(face(h, BODYF, p, s), "ssS", (x, y, z) => mx(star(0, 0, 0.125)(x, y), A(z) - 0.045 * cl(-star(0, 0, 0.125)(x, y) / 0.05, 0.3, 1)) * 0.85 - 6e-3, [-0.18, -0.18, -0.08, 0.18, 0.18, 0.08], 0.02, "#f0a818", { no: 1, g: 0.6 });
  for (const a of [-1, -0.42, 0.16, 2.5, 3.14, -2.5]) st2(pt(a, 0.14), a === -0.42 ? 1.15 : 0.85);
  st2(front(BODYF, TX + 0.1, 0.6, 0.12), 0.8);
};
I.bow = (B) => {
  const h = N0(B);
  put(h, "boN", sash(0.035, 0.032, 0.018), BN, 0.034, "#6e0f20");
  const p = pt(0, 0.05), g = G(h, 0, p[1] - 0.09, p[2] + 0.085);
  g.rotation.x = -0.1;
  g.scale.y = 1.25;
  const wg = (P, t) => MIR((x, y, z) => {
    const q = poly(P, x, y);
    return mx(q, A(z - 0.1 * x * (1 - x)) - t * cl(-q / 0.07, 0.35, 1)) * 0.85 - 0.01;
  });
  put(g, "boX", wg([[0.02, 0.03], [0.3, 0.1], [0.5, 0.06], [0.4, -0.06], [0.52, -0.25], [0.3, -0.17], [0.02, -0.03]], 0.04), [-0.6, -0.33, -0.12, 0.6, 0.2, 0.14], 0.028, "#5a0a1a", { o: 0.014 }).position.z = -0.045;
  put(g, "boW", wg([[0.03, 0.05], [0.38, 0.22], [0.33, 0.06], [0.45, 0], [0.33, -0.06], [0.36, -0.19], [0.03, -0.05]], 0.07), [-0.53, -0.27, -0.14, 0.53, 0.3, 0.18], 0.026, "#b0122c", { g: 0.4, o: 0.015 });
  put(g, "boD", MIR(MN(...[[0.17, 0.045], [0.27, 0.115], [0.32, 0], [0.2, -0.045], [0.29, -0.105]].map(([x, y]) => sph([x, y, 0.09], 0.024)))), [-0.4, -0.2, 0.03, 0.4, 0.2, 0.16], 0.02, "#e6ebf6", { no: 1 });
  put(g, "boK", (x, y, z) => mx(A(x) * 0.75 + A(y) * 0.62 + A(z - 0.05) * 0.7 - 0.105, -0.06 - z) * 0.85 - 8e-3, [-0.2, -0.24, -0.12, 0.2, 0.24, 0.24], 0.024, "#7c89a8", { g: 0.9, m: 0.4, o: 0.013 });
};
I.chain = (B) => {
  const h = N0(B);
  put(h, "cnL", links(15, 0.066, 0.064, 0.037), BN, 0.023, "#e09a10", { g: 0.9, m: 0.5, o: 0.013 });
};
var E0 = (B) => {
  const h = G(B.head, ...ANCH.eyes.slice(0, 3));
  h.scale.setScalar(ANCH.eyes[3]);
  return h;
};
var K0 = skull(0, "eyes");
var K = (x, y, z) => K0(x, y, z) - (y < -0.05 && z > 0.3 ? 0.085 * mx(0, 1 - A(x) / 0.42) * cl((-0.05 - y) / 0.1) : 0);
var BF = [-0.86, -0.86, 0.05, 0.86, 0.12, 1.12];
var cover = (o, t, bk = 0.2, top2 = -0.135) => (x, y, z) => {
  const e = top2 + 0.075 * Math.exp(-x * x / 0.022) + 0.1 * mx(0, A(x) - 0.42);
  return H(mx(A(K(x, y, z) - o) - t, 0), mx(y - e, bk - z + 0.35 * mx(0, -0.2 - y) * (y < -0.2 ? -1 : 0), 0)) * 0.85 - 0.024;
};
var top = (x) => -0.135 + 0.075 * Math.exp(-x * x / 0.022) + 0.1 * mx(0, A(x) - 0.42);
var edge = (o, r, bk) => (x, y, z) => mx(H(K(x, y, z) - o, (y - top(x) + 0.018) * 0.9) * 0.85 - r, bk - z);
var strap = (y0, hh, o = 0.022) => (x, y, z) => H(mx(A(K(x, y, z) - o) - 0.02, 0), mx(A(y - y0 - 0.1 * cl(-z)) - hh, z - 0.3, 0)) * 0.85 - 0.024;
var BS = [-0.92, -0.3, -0.9, 0.92, 0.24, 0.42];
var knot = (h, k, c) => {
  const g = G(h, 0, -0.02, -0.8);
  g.rotation.set(0, PI, 0);
  put(g, k + "K", MN(ell([0, 0, 0], [0.1, 0.085, 0.07]), ...shards([[0, 0, 0], [0.16, -0.13, 0.05], [0.27, -0.4, 0.03], [0.36, -0.62, 0.09]], [0.05, 0.095, 0.085, 6e-3], [0, 0, 1], 1.5), ...shards([[0, 0, 0], [-0.09, -0.18, 0.05], [-0.1, -0.46, 0.02], [-0.2, -0.76, 0.07]], [0.05, 0.09, 0.09, 6e-3], [0, 0, 1], 1.5)), [-0.34, -0.84, -0.14, 0.46, 0.16, 0.18], 0.032, c);
};
var lay = (h, x, y, o, s = 1) => face(h, K, front(K, x, y, o), s);
var fold = (o, ys, r = 0.016, w = 0.55) => (x, y, z) => {
  let d = 9;
  for (const v of ys) d = Math.min(d, H(K(x, y, z) - o, y - v - 0.1 * x * x));
  return mx(d * 0.85 - r, A(x) - w, 0.3 - z);
};
I.nk_surgical = (B) => {
  const h = E0(B);
  put(h, "suM", cover(0.044, 0.03, 0.3), BF, 0.034, "#3a8fcf");
  put(h, "suF", fold(0.092, [-0.27, -0.38, -0.49], 0.02), BF, 0.022, "#17599a", { no: 1 });
  put(h, "suT", edge(0.08, 0.032, 0.3), BF, 0.024, "#d3d9e8", { no: 1 });
  put(h, "suS", strap(-0.1, 0.026), BS, 0.034, "#d3d9e8");
  put(h, "suN", (x, y, z) => mx(H(K(x, y, z) - 0.108, (y - top(x) + 0.055) * 0.9) * 0.85 - 0.022, A(x) - 0.2, 0.3 - z), [-0.28, -0.32, 0.5, 0.28, 0.06, 1.24], 0.022, "#7c89a8", { no: 1, g: 0.9, m: 0.4 });
  const g = lay(h, -0.4, -0.42, 0.085);
  put(g, "suV", (x, y, z) => mx(A(x), A(x) * 0.5 + A(y) * 0.866) * 1 < 9 ? mx(mx(A(y), A(y) * 0.5 + A(x) * 0.866) - 0.105, A(z) - 0.045) * 0.85 - 0.012 : 9, [-0.2, -0.2, -0.1, 0.2, 0.2, 0.1], 0.022, "#4c5a78", { g: 0.8, m: 0.4, o: 0.012 });
  put(g, "suW", (x, y, z) => mx(MN(...[-1, 0, 1].map((i) => box([0, i * 0.048, 0.055], [0.075 - 0.018 * i * i, 0.012, 0.018], 6e-3)))(x, y, z), -9), [-0.14, -0.12, 0, 0.14, 0.12, 0.12], 0.018, "#10c8d8", { no: 1 });
};
I.nk_ninja = (B) => {
  const h = E0(B);
  put(h, "njM", cover(0.044, 0.03, 0.18), BF, 0.034, "#171a26");
  put(h, "njL", (x, y, z) => {
    const e = -0.2 - 0.42 * (x + 0.45);
    return mx(H(mx(A(K(x, y, z) - 0.07) - 0.022, 0), mx(y - e, 0.24 - z, 0)) * 0.85 - 0.02, -0.8 - y);
  }, [-0.86, -0.86, 0.15, 0.86, 0.12, 1.2], 0.034, "#2a2f45");
  put(h, "njR", (x, y, z) => {
    const e = -0.2 - 0.42 * (x + 0.45);
    return mx(H(K(x, y, z) - 0.108, (y - e) * 0.9) * 0.85 - 0.018, 0.3 - z, -0.62 - y);
  }, [-0.86, -0.8, 0.2, 0.86, 0.12, 1.24], 0.022, "#9a1226", { no: 1 });
  put(h, "njS", strap(-0.1, 0.045), BS, 0.034, "#171a26");
  knot(h, "nj", "#171a26");
  const g = lay(h, 0.34, -0.33, 0.1);
  g.rotateZ(-0.42);
  put(g, "njP", (x, y, z) => mx(A(x) * 0.55 + A(y) * 0.85 - 0.115, A(x) - 0.165, A(y) - 0.085, A(z) - 0.026) * 0.85 - 8e-3, [-0.25, -0.16, -0.09, 0.25, 0.16, 0.09], 0.022, "#7c89a8", { g: 0.9, m: 0.4, o: 0.012 });
  put(g, "njC", MN(...[-1, 0, 1].map((i) => shard([i * 0.055 + 0.028, 0.06, 0.034], [i * 0.055 - 0.028, -0.066, 0.034], 0.016, 4e-3, [0, 0, 1], 1))), [-0.14, -0.12, -0.02, 0.14, 0.12, 0.1], 0.016, "#0d0f18", { no: 1 });
};
I.nk_galband = (B) => {
  const h = E0(B), p = front(K, 0, -0.42, 0.06), bg = [-0.86, -1.24, 0.05, 0.86, 0.12, 1.24];
  const M7 = U(0.05, cover(0.044, 0.03, 0.18), (x, y, z) => {
    const w = 0.5 * (y + 1.12) / 0.65, j = 0.045 * A((x * 7.5 % 1 + 1) % 1 - 0.5);
    return mx(A(z - p[2] + 0.02 + 0.32 * mx(0, -0.45 - y) + 0.8 * x * x) - 0.03, (A(x) - w) * 0.75 + j * 1.6, y + 0.44) * 0.85 - 0.026;
  });
  put(h, "gaM", M7, bg, 0.032, "#24105e");
  put(h, "gaP", (x, y, z) => mx(M7(x, y, z) - 0.016, (A(y + 0.42 - 0.62 * x - 0.05 * S(x * 9)) - 0.06 - 0.045 * S(x * 6 + 1)) * 0.75, 0.4 - z), bg, 0.026, "#8a1cc4", { no: 1 });
  put(h, "gaT2", edge(0.086, 0.026, 0.22), BF, 0.024, "#c03bf0", { no: 1 });
  put(h, "gaS", strap(-0.1, 0.045), BS, 0.034, "#24105e");
  knot(h, "ga", "#24105e");
  [[-0.4, -0.3, 1.25], [0.08, -0.27, 0.8], [0.44, -0.4, 1], [-0.17, -0.56, 1.45], [0.17, -0.55, 0.85], [0.02, -0.84, 1]].forEach(([x, y, s]) => put(face(h, M7, front(M7, x, y, 0.018), s), "gaT", (x2, y2, z) => {
    const q = Math.min(A(x2) * 0.97 + A(y2) * 0.24 - 0.03, A(y2) * 0.97 + A(x2) * 0.24 - 0.03);
    return mx(q, A(z) - 0.03) * 0.9 - 4e-3;
  }, [-0.16, -0.16, -0.06, 0.16, 0.16, 0.06], 0.017, "#eef0ff", { no: 1 }));
};
I.nk_skull = (B) => {
  const h = E0(B);
  put(h, "skM", cover(0.046, 0.036, 0.24), BF, 0.034, "#5a6684", { g: 0.8, m: 0.3 });
  put(h, "skS", strap(-0.1, 0.045), BS, 0.034, "#23283a");
  put(h, "skG", (x, y, z) => mx(A(K(x, y, z) - 0.098) - 0.02, A(x) * 0.55 + A(y + 0.43 - 0.3 * x * x) * 1.9 - 0.245, A(x) - 0.4) * 0.8 - 6e-3, BF, 0.026, "#0f1220", { no: 1 });
  const F = [];
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.092, y = -0.43 + 0.3 * x * x, l = 0.125 - 0.02 * A(i), big = A(i) === 2 ? 0.05 : 0, a = front(K, x, y + l, 0.11), b = front(K, x * 0.98, y + l - 0.115 - big, 0.13);
    F.push(shard(a, b, 0.04, 4e-3, [0, 0, 1], 1));
  }
  for (let i = -3; i < 3; i++) {
    const x = (i + 0.5) * 0.092, y = -0.43 + 0.3 * x * x, l = 0.125 - 0.02 * A(i + 0.5), a = front(K, x, y - l, 0.11), b = front(K, x * 0.98, y - l + 0.105, 0.13);
    F.push(shard(a, b, 0.038, 4e-3, [0, 0, 1], 1));
  }
  put(h, "skT", MN(...F), [-0.48, -0.68, 0.5, 0.48, -0.18, 1.3], 0.019, "#dfe4f0", { no: 1, g: 0.3 });
  put(lay(h, 0, -0.185, 0.11), "skN", MIR(shard([0.022, 0.055, 0], [0.052, -0.055, 0], 0.012, 0.03, [0, 0, 1], 1)), [-0.13, -0.13, -0.06, 0.13, 0.13, 0.06], 0.018, "#0f1220", { no: 1 });
  for (const s of [-1, 1]) {
    const P = [[0.36, -0.2], [0.56, -0.17], [0.66, -0.09]].map(([x, y]) => front(K, x * s, y, 0.1));
    put(h, "skB" + s, MN(...shards(P, [0.012, 0.07, 0.03], [s * 0.6, 0, 1], 1.1)), [mx(-0.86, s > 0 ? 0.25 : -0.86), -0.34, 0.2, s > 0 ? 0.86 : -0.25, 0.06, 1.2], 0.024, "#8f9dbd", { g: 0.9, m: 0.4, o: 0.012 });
    const g = lay(h, s * 0.545, -0.4, 0.095);
    put(g, "skV" + s, MN(...[-1, 0, 1].map((i) => shard([-s * 0.055, i * 0.062 - 0.02, 0], [s * 0.065, i * 0.062 + 0.03, 0], 0.022, 6e-3, [0, 0, 1], 0.8))), [-0.14, -0.14, -0.07, 0.14, 0.14, 0.09], 0.018, "#10d8e8", { no: 1, g: 0.6 });
  }
  put(h, "skE", edge(0.092, 0.024, 0.26), BF, 0.024, "#7a22d6", { no: 1 });
};
var hang = (x, y, o) => front(K, x, y, o);
I.nk_stache = (B) => {
  const h = E0(B), q = (P, o) => P.map(([x, y], i) => hang(x, y, o + (i > 3 ? 0.05 : 0))), tube2 = (P, r) => U(0.01, ...P.slice(1).map((p, i) => cap(P[i], p, r[i], r[i + 1])));
  const up = q([[0.015, -0.19], [0.14, -0.185], [0.29, -0.232], [0.43, -0.21], [0.53, -0.11], [0.52, 5e-3], [0.43, 0.04]], 0.06), lo = q([[0.015, -0.235], [0.13, -0.262], [0.27, -0.305], [0.4, -0.292], [0.56, -0.215]], 0.055);
  put(h, "stM", MIR(tube2(up, [0.034, 0.06, 0.056, 0.044, 0.034, 0.026, 7e-3])), [-0.68, -0.4, 0.3, 0.68, 0.14, 1.26], 0.022, "#15121f", { g: 0.3, o: 0.015 });
  put(h, "stL", MIR(tube2(lo, [0.026, 0.046, 0.044, 0.03, 5e-3])), [-0.7, -0.42, 0.3, 0.7, -0.06, 1.24], 0.022, "#2f2a44", { g: 0.3, o: 0.013 });
};
var beard = (B, k, c, c22) => {
  const h = E0(B), J = [], L2 = [], RJ = (i) => 0.11 - 0.014 * mx(0, A(i - 6) - 3);
  for (let i = -6; i <= 6; i++) {
    const u = i / 6, a = u * 1.42;
    const x = 0.62 * S(a), y = -0.5 + 0.46 * A(u) ** 2.2, z0 = i * i > 25 ? 0.24 : 0;
    const p = z0 ? [S(a) * 0.66, y, 0.26] : hang(x, y, 0.02);
    J.push(p);
  }
  for (let i = 1; i < J.length; i++) L2.push(cap(J[i - 1], J[i], RJ(i - 1), RJ(i)));
  J.forEach((p, i) => {
    const u = (i - 6) / 6, l = 0.4 - 0.16 * A(u);
    if (i % 2 === 0 || A(i - 6) > 3) L2.push(cap([p[0] * 1.02, p[1] - 0.02, p[2] + 0.02], [p[0] * 1.16 + u * 0.06, p[1] - l, p[2] * 0.86], 0.15 - 0.016 * mx(0, A(i - 6) - 2), 0.018));
  });
  for (let i = 0; i < 4; i++) {
    const u = (i - 1.5) / 1.5, p = hang(u * 0.36, -0.56, 0.05);
    L2.push(cap([p[0], p[1], p[2] - 0.02], [p[0] * 0.95, p[1] - 0.36 + 0.1 * A(u), p[2] * 0.8], 0.155, 0.02));
  }
  put(h, k + "B", U(0.03, ...L2), [-0.98, -1.18, -0.05, 0.98, 0.12, 1.16], 0.042, c);
  const M7 = [[0.03, -0.205], [0.17, -0.215], [0.33, -0.265], [0.47, -0.235], [0.56, -0.17]].map(([x, y]) => hang(x, y, 0.05)), r = [0.042, 0.07, 0.062, 0.042, 0.014];
  put(h, k + "M", MIR(U(0.02, ...M7.slice(1).map((p, i) => cap(M7[i], p, r[i], r[i + 1])))), [-0.7, -0.38, 0.3, 0.7, -0.02, 1.16], 0.028, c22, { o: 0.018 });
  return h;
};
I.pirbeard = (B) => {
  const h = beard(B, "pb", "#35313f", "#4a4558");
  for (const s of [-1, 0, 1]) {
    const g = G(h, s * 0.25, -0.9 + 0.06 * A(s), 0.66);
    g.rotation.set(0.25, 0, s * 0.14);
    put(g, "pbT", U(0.03, cap([0, 0.22, 0], [0, -0.02, 0], 0.085, 0.06), cap([0, -0.06, 0], [0, -0.17, 0], 0.055, 0.012)), [-0.15, -0.25, -0.15, 0.15, 0.35, 0.15], 0.032, "#35313f", { o: 0.018 });
    put(g, "pbG", ring(-0.02, 0.05, 0.034), [-0.14, -0.1, -0.14, 0.14, 0.06, 0.14], 0.024, gold, { g: 0.8, m: 0.4, o: 0.012 });
  }
};
I.bd_thor = (B) => {
  const h = beard(B, "bt", "#ffc02e", "#ffd45a"), g = G(h, 0, -0.88, 0.68);
  g.rotation.x = 0.22;
  put(g, "btT", U(0.02, cap([0, 0.2, 0], [0, 0.02, 0], 0.13, 0.095), sph([0, -0.12, 0], 0.085), cap([0, -0.2, 0], [0, -0.36, 0], 0.07, 0.012)), [-0.2, -0.44, -0.2, 0.2, 0.38, 0.2], 0.034, "#ffc02e");
  put(g, "btC", (x, y, z) => mx(A(H(x, z) - 0.095) - 0.028, A(y + 0.015) - 0.05) * 0.9 - 0.014, [-0.2, -0.13, -0.2, 0.2, 0.1, 0.2], 0.028, "#c9d3e6", { g: 0.8, m: 0.4 });
};

// ../../home/user/f6/n3/items/b2-shirts.js
import { T as T3, put as put3, G as G3, ITEM as I2 } from "../monkey.js";
import { sph as sph2, ell as ell2, cap as cap2, box as box2, tor as tor2, U as U2, SUB as SUB2, INT as INT2, OFF as OFF2, SHELL as SHELL2, MIR as MIR2, TR as TR2, chain as chain2, smin as smin2, cl as cl3 } from "../sdf.js";
import { ban as ban2, dome as dome2, lathe as lathe2, ring as ring2, gold as gold2 } from "../lib.js";
import { coat as coat2, skull as skull2, mt, ANCH as ANCH2, BODY as BODY2, OL } from "../m16.js";
import { poly as poly2 } from "../guns.js";

// ../../home/user/f6/n3/items/cloth.js
import { T as T2, geo, put as put2, G as G2 } from "../monkey.js";
var C2 = Math.cos;
var S_ = Math.sin;
var PI2 = Math.PI;
var A2 = Math.abs;
var H2 = Math.hypot;
var cl2 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm = (x) => {
  x = cl2(x);
  return x * x * (3 - 2 * x);
};
var TH = 9e-3;
var tuck = (B) => {
  const v = new T2.Vector3();
  for (const s of [-1, 1]) {
    const F = B["foot" + s];
    if (!F) continue;
    F.updateMatrixWorld(true);
    const I0 = F.matrixWorld.clone().invert();
    F.traverse((m) => {
      if (!m.isMesh || m.geometry.tk) return;
      const g = m.geometry, X = I0.clone().multiply(m.matrixWorld), Y2 = X.clone().invert(), key = "tuck" + g.uuid + X.elements.map((e) => e.toFixed(2)).join();
      let n = geo.get(key);
      if (!n) {
        const p = g.attributes.position, P = new Float32Array(p.array);
        let ch = 0;
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i).applyMatrix4(X);
          const r = H2(v.x, v.z), q = sm((v.y - 0.13) / 0.12) * (1 - sm((r - 0.42) / 0.12)), R = r > 0.17 ? 0.17 + (r - 0.17) * 0.32 : r;
          if (q <= 0 || R === r) continue;
          const k = 1 + (R / r - 1) * q;
          v.x *= k;
          v.z *= k;
          v.applyMatrix4(Y2);
          v.toArray(P, i * 3);
          ch = 1;
        }
        if (ch) {
          n = new T2.BufferGeometry();
          n.setAttribute("position", new T2.BufferAttribute(P, 3));
          for (const a of ["normal", "ao"]) n.setAttribute(a, g.attributes[a]);
          n.setIndex(g.index);
          n.n = g.n;
          n.tk = 1;
        } else n = g;
        geo.set(key, n);
      }
      m.geometry = n;
    });
  }
};
var capeS = (o = {}) => {
  const w0 = o.w0 || 0.4, w1 = o.w1 || 0.66, l = o.l || 1.34, hem = o.hem || ((u) => 0.045 * C2(u * PI2 * 5));
  return (u, t) => {
    const W = w0 + w1 * Math.pow(t, 0.88), k = sm(t / 0.34), q = 0.35 + 0.65 * sm(A2(u) / 0.55), am = 0.082 * sm(t * 1.25) * q, a = u * PI2 * 5 + 0.35 * S_(u * 4), x = u * W - am * 0.55 * S_(a) * S_(PI2 * cl2(A2(u))) * 0.6, X = u * W;
    const low = -0.25 - 0.3 * t + 0.05 * S_(t * PI2) + 0.4 * X * X * (1 - t * 0.52) + am * C2(a) + am * 0.28 * S_(u * 17 + 2), top2 = 0.13 - Math.sqrt(Math.max(0.15 - X * X, 0.012));
    return [x, 0.03 - l * t + hem(u) * t * t + 0.02 * A2(u) * (1 - t), low * k + top2 * (1 - k)];
  };
};
var nrm = (S7, u, t) => {
  const e = 6e-3, a = S7(u + e, t), b = S7(u - e, t), c = S7(u, t + e), d = S7(u, Math.max(0, t - e)), p = a.map((v, i) => v - b[i]), q = c.map((v, i) => v - d[i]), n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], L2 = H2(...n) || 1;
  return n.map((v) => v / L2);
};
var fin = (key, P, N, O, I14) => {
  const g = new T2.BufferGeometry();
  g.setAttribute("position", new T2.BufferAttribute(new Float32Array(P), 3));
  g.setAttribute("normal", new T2.BufferAttribute(new Float32Array(N), 3));
  g.setAttribute("ao", new T2.BufferAttribute(new Float32Array(O), 1));
  g.setIndex(new T2.BufferAttribute(new Uint16Array(I14), 1));
  g.n = I14.length / 3;
  geo.set(key, g);
};
var lay2 = (bone2, key, make, c, o) => {
  const k = key + "@" + (globalThis.HQ || 1);
  if (!geo.has(k) && globalThis.BAKED) {
    const g = globalThis.BAKED(k, T2);
    if (g) geo.set(k, g);
  }
  if (!geo.has(k)) make(k, Math.min(2.2, globalThis.HQ || 1));
  return put2(bone2, key, null, null, 1, c, o);
};
var sheet = (bone2, key, S7, c, o = {}, [u0, u1, t0, t1] = [-1, 1, 0, 1], r = TH) => lay2(bone2, key, (k, h) => {
  const fu = typeof u0 === "function" ? u0 : () => u0, gu = typeof u1 === "function" ? u1 : () => u1, ft = typeof t0 === "function" ? t0 : () => t0, wide = A2(gu(0.5) - fu(0.5)), nu = Math.max(2, Math.round(44 * wide / 2 / Math.pow(h, 0.6))), nt = Math.max(2, Math.round(22 * (t1 - ft(0)) / Math.pow(h, 0.6))), P = [], N = [], O = [], I14 = [], R = nu + 1;
  for (const s of [1, -1]) for (let j = 0; j <= nt; j++) for (let i = 0; i <= nu; i++) {
    const a = i / nu, b = j / nt;
    let t = b, u = fu(t) + (gu(t) - fu(t)) * a;
    t = ft(u) + (t1 - ft(u)) * b;
    u = fu(t) + (gu(t) - fu(t)) * a;
    const p = S7(u, t), n = nrm(S7, u, t);
    P.push(p[0] + n[0] * r * s, p[1] + n[1] * r * s, p[2] + n[2] * r * s);
    const ex = i === 0 ? -1 : i === nu ? 1 : 0, ey = j === nt ? -1 : j === 0 ? 1 : 0, m = ex || ey ? [n[0] * s * 0.55 + ex * 0.8, n[1] * s * 0.55 + ey * 0.8, n[2] * s * 0.55] : n.map((v) => v * s), L2 = H2(...m);
    N.push(...m.map((v) => v / L2));
    const f = S7(u + 0.1, t)[2] + S7(u - 0.1, t)[2] - 2 * p[2];
    O.push(cl2(0.86 - s * f * 3.2, 0.42, 1));
  }
  const q = (a, b, c3, d) => I14.push(a, b, c3, a, c3, d), F = R * (nt + 1);
  for (let j = 0; j < nt; j++) for (let i = 0; i < nu; i++) {
    const a = j * R + i, b = a + 1, c3 = b + R, d = a + R;
    q(a, b, c3, d);
    q(F + a, F + d, F + c3, F + b);
  }
  for (let i = 0; i < nu; i++) {
    q(i, F + i, F + i + 1, i + 1);
    const a = nt * R + i;
    q(a, a + 1, F + a + 1, F + a);
  }
  for (let j = 0; j < nt; j++) {
    const a = j * R, b = a + nu;
    q(a, a + R, F + a + R, F + a);
    q(b, F + b, F + b + R, b + R);
  }
  fin(k, P, N, O, I14);
}, c, o);
var trim = (bone2, key, S7, c, o = {}, w = 0.085, r = TH + 7e-3) => {
  const wd = (t) => A2(S7(1, t)[0]) || 0.4;
  sheet(bone2, key + "l", S7, c, o, [-1.014, (t) => -1 + w / wd(t), 0.02, 1.01], r);
  sheet(bone2, key + "r", S7, c, o, [(t) => 1 - w / wd(t), 1.014, 0.02, 1.01], r);
  sheet(bone2, key + "h", S7, c, o, [-1.014, 1.014, 1 - w / 1.25, 1.01], r);
};
var lines = (bone2, key, S7, L2, c, o = {}, w = 0.016, D = [], r = TH + 6e-3) => lay2(bone2, key, (k, h) => {
  const P = [], N = [], O = [], I14 = [], add2 = (u, t, x, y) => {
    const n = nrm(S7, u, t), W = A2(S7(1, t)[0]), p = S7(u + x / W, cl2(t - y / 1.34));
    P.push(...p.map((v, i) => v + n[i] * r));
    N.push(...n);
    O.push(1);
    return O.length - 1;
  };
  for (const l of L2) for (let i = 1; i < l.length; i++) {
    const [a, b] = l[i - 1], [c_, d] = l[i], W = A2(S7(1, (b + d) / 2)[0]), X = (c_ - a) * W, Y2 = -(d - b) * 1.34, m = H2(X, Y2) || 1, nx = -Y2 / m * w, ny = X / m * w, ex = X / m * w * 0.6, ey = Y2 / m * w * 0.6, n = Math.max(1, Math.ceil(m / (0.07 * h)));
    let q = null;
    for (let j = 0; j <= n; j++) {
      const f = j / n, e = j === 0 ? -1 : j === n ? 1 : 0, u = a + (c_ - a) * f, t = b + (d - b) * f, A_ = add2(u, t, nx + ex * e, ny + ey * e), B_ = add2(u, t, -nx + ex * e, -ny + ey * e);
      if (q) I14.push(q[0], B_, q[1], q[0], A_, B_);
      q = [A_, B_];
    }
  }
  for (const [u, t, R] of D) {
    const m = add2(u, t, 0, 0), e = [];
    for (let i = 0; i < 9; i++) e.push(add2(u, t, C2(i / 9 * 2 * PI2) * R, S_(i / 9 * 2 * PI2) * R));
    for (let i = 0; i < 9; i++) I14.push(m, e[(i + 1) % 9], e[i]);
  }
  fin(k, P, N, O, I14);
}, c, { no: 1, ...o });
var onS = (h, S7, x, y, s = 1, off2 = 0.034) => {
  let t = cl2((0.03 - y) / 1.34), u = x / A2(S7(1, t)[0]);
  const p = S7(u, t), a = S7(u * 0.6, Math.min(1, t + 0.12)), b = S7(u * 0.6, Math.max(0, t - 0.12)), g = G2(h, p[0], y, Math.min(p[2], -0.25 - 0.3 * t + 0.4 * x * x * (1 - t * 0.52)) - off2 * 1);
  g.rotation.order = "YXZ";
  g.rotation.y = PI2;
  g.rotation.x = Math.atan2(a[2] - b[2], b[1] - a[1]) * 0.95;
  g.scale.setScalar(s);
  return g;
};
var plates = (bone2, key, L2, th, c, o = {}, bend = (x, y, z) => [x, y, z]) => lay2(bone2, key, (k, h) => {
  const P = [], N = [], O = [], I14 = [], o0 = bend(0, 0, 0), [ex, ey, ez] = [[0.01, 0, 0], [0, 0.01, 0], [0, 0, 0.01]].map((e) => bend(...e).map((v, i) => v - o0[i])), mir = ex[0] * (ey[1] * ez[2] - ey[2] * ez[1]) - ex[1] * (ey[0] * ez[2] - ey[2] * ez[0]) + ex[2] * (ey[0] * ez[1] - ey[1] * ez[0]) < 0, tri2 = (a, b, c_) => {
    if (mir) [b, c_] = [c_, b];
    const u = b.map((v, i) => v - a[i]), w = c_.map((v, i) => v - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = H2(...n) || 1;
    for (const p of [a, b, c_]) {
      I14.push(O.length);
      P.push(...p);
      N.push(...n.map((v) => v / m));
      O.push(1);
    }
  };
  for (const l of L2) {
    let a2 = 0;
    for (let i = 0; i < l.length; i++) {
      const p = l[i], q = l[(i + 1) % l.length];
      a2 += p[0] * q[1] - p[1] * q[0];
    }
    const l_ = a2 < 0 ? [...l].reverse() : l, n = l_.length, mx_ = l_.reduce((s, p) => s + p[0] / n, 0), my = l_.reduce((s, p) => s + p[1] / n, 0);
    for (let i = 0; i < n; i++) {
      const p = l_[i], q = l_[(i + 1) % n], a = bend(p[0], p[1], 0), b = bend(q[0], q[1], 0);
      tri2(a, b, bend(mx_, my, th));
      tri2(b, a, bend(mx_, my, -th));
    }
  }
  fin(k, P, N, O, I14);
}, c, o);
var cords = (bone2, key, L2, r, c, o = {}, closed = 0, fl2 = 1) => lay2(bone2, key, (k, h) => {
  const P = [], N = [], O = [], I14 = [], m = h > 1.5 ? 6 : 9;
  for (const l of L2) {
    const n = l.length, b0 = O.length;
    for (let i = 0; i < n; i++) {
      const a = l[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = l[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], d = new T2.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), s = new T2.Vector3(0, 1, 0);
      if (A2(d.y) > 0.85) s.set(0, 0, 1);
      s.addScaledVector(d, -s.dot(d)).normalize();
      const e = new T2.Vector3().crossVectors(d, s);
      for (let j = 0; j < m; j++) {
        const q = j / m * 2 * PI2, v = s.clone().multiplyScalar(S_(q) * fl2).addScaledVector(e, C2(q));
        P.push(l[i][0] + v.x * r, l[i][1] + v.y * r, l[i][2] + v.z * r);
        v.normalize();
        N.push(v.x, v.y, v.z);
        O.push(1);
      }
    }
    for (let i = 0; i < (closed ? n : n - 1); i++) for (let j = 0; j < m; j++) {
      const a = b0 + i * m + j, b = b0 + i * m + (j + 1) % m, c_ = b0 + (i + 1) % n * m + (j + 1) % m, d = b0 + (i + 1) % n * m + j;
      I14.push(a, c_, b, a, d, c_);
    }
    if (!closed) for (const [i, f] of [[0, 1], [n - 1, 0]]) {
      const a = O.length;
      P.push(...l[i]);
      N.push(0, 0, 1);
      O.push(1);
      for (let j = 0; j < m; j++) {
        const x = b0 + i * m + j, y = b0 + i * m + (j + 1) % m;
        f ? I14.push(a, x, y) : I14.push(a, y, x);
      }
    }
  }
  fin(k, P, N, O, I14);
}, c, o);

// ../../home/user/f6/n3/items/b2-shirts.js
var Q = Math.PI / 2;
var H3 = Math.hypot;
var red = "#e8322f";
var white = "#fff8ec";
var brown = "#7a4526";
var yellow = "#ffd02e";
var M = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) d = Math.min(d, g(x, y, z));
  return d;
};
var c2 = (X, Y2, r) => (x, y) => H3(x - X, y - Y2) - r;
var r2 = (X, Y2, w, h, r = 0.01) => (x, y) => {
  const a = Math.abs(x - X) - w + r, b = Math.abs(y - Y2) - h + r;
  return H3(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r;
};
var p2 = (P, r = 0) => (x, y) => poly2(P, x, y) - r;
var o2 = (f, t) => (x, y) => Math.abs(f(x, y)) - t;
var l2 = (P, t) => (x, y) => {
  let d = 9;
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], X = b[0] - a[0], Y2 = b[1] - a[1], h = cl3(((x - a[0]) * X + (y - a[1]) * Y2) / (X * X + Y2 * Y2 || 1e-9));
    d = Math.min(d, H3(x - a[0] - X * h, y - a[1] - Y2 * h));
  }
  return d - t;
};
var t2 = (f, X, Y2, a = 0, s = 1) => (x, y) => {
  x -= X;
  y -= Y2;
  const c = Math.cos(a), n = Math.sin(a);
  return f((x * c + y * n) / s, (y * c - x * n) / s) * s;
};
var m2 = (f) => (x, y) => f(Math.abs(x), y);
var u2 = (...f) => (x, y) => {
  let d = 9;
  for (const g of f) d = Math.min(d, g(x, y));
  return d;
};
var star2 = (R, r, n = 5) => p2(Array.from({ length: 2 * n }, (_, i) => {
  const a = i * Math.PI / n, q = i & 1 ? r : R;
  return [Math.sin(a) * q, Math.cos(a) * q];
}), 0.012);
var bolt2 = p2([[0.05, 0.24], [-0.15, -0.03], [-0.02, -0.03], [-0.07, -0.24], [0.15, 0.06], [0.02, 0.06], [0.13, 0.24]], 0.012);
var ban22 = (x, y) => {
  const a = Math.atan2(x, 0.14 - y), r = H3(x, y - 0.14);
  return H3(Math.max(0, Math.abs(a) - 1.05) * 0.2, r - 0.2) - 0.062 * Math.sqrt(Math.max(0.12, 1 - (a / 1.25) ** 2));
};
var DG = { 0: l2([[0, 0.17], [0.09, 0.12], [0.1, 0], [0.09, -0.12], [0, -0.17], [-0.09, -0.12], [-0.1, 0], [-0.09, 0.12], [0, 0.17]], 0.04), 1: l2([[-0.07, 0.09], [0.02, 0.17], [0.02, -0.17]], 0.04), 2: l2([[-0.1, 0.09], [-0.04, 0.17], [0.05, 0.17], [0.1, 0.09], [0.06, 0], [-0.1, -0.17], [0.1, -0.17]], 0.04), 3: l2([[-0.09, 0.14], [0, 0.17], [0.09, 0.11], [0.06, 0.02], [-0.02, 0.01], [0.07, -0.01], [0.1, -0.1], [0.02, -0.17], [-0.09, -0.14]], 0.04), 4: l2([[0.05, -0.17], [0.05, 0.17], [-0.11, -0.06], [0.11, -0.06]], 0.04), 7: l2([[-0.1, 0.17], [0.1, 0.17], [-0.02, -0.17]], 0.04), 5: l2([[0.1, 0.17], [-0.08, 0.17], [-0.09, 0.02], [0.02, 0.05], [0.1, -0.05], [0.05, -0.16], [-0.09, -0.15]], 0.04) };
var num = (n, Y2 = 0.4, s = 1.15) => {
  const D = String(n).split("");
  return u2(...D.map((d, i) => t2(DG[d], (i - (D.length - 1) / 2) * 0.27 * s, Y2, 0, s)));
};
var C0 = coat2(0, -9, 9);
var RX = (a, b, r = 0.03) => Math.min(Math.max(a, b) + r, 0) + H3(Math.max(a + r, 0), Math.max(b + r, 0)) - r;
var E = (h, f, o = 0.05) => (x, y, z) => {
  const c = C0(x, y, z);
  return Math.max(RX(c - o - h, f(x, y, z)), o - 0.055 - c) * 0.9;
};
var BB = [-0.78, -0.32, -0.72, 0.78, 1.08, 0.72];
var body = (B, c, o = {}, k = "b2_tee", y0 = 0.03, y1 = 0.93, t = 0.05) => put3(B.torso, k, coat2(t, y0, y1), [-0.75, y0 - 0.1, -0.7, 0.75, 1.08, 0.7], 0.046, c, o);
var band = (B, k, c, y0, y1, h = 0.03, o = {}, t = 0.05) => put3(B.torso, k, E(h, (x, y, z) => Math.max(y0 - y, y - y1), t), [-0.8, y0 - 0.09, -0.74, 0.8, y1 + 0.09, 0.74], 0.036, c, { no: 1, ...o });
var collar = (B, c, k = "b2_col", r = 0.055) => put3(B.torso, k, (x, y, z) => H3(H3(x / 1.12, z) - 0.255, y - 0.9) - r, [-0.5, 0.76, -0.45, 0.5, 1.04, 0.45], 0.036, c, { no: 1 });
var print = (B, k, f, b, c, side2 = 1, o = {}) => put3(B.torso, k, E(o.h || 0.03, (x, y, z) => Math.max(f(x * side2, y), 0.06 - z * side2), o.t ?? 0.05), side2 > 0 ? [b[0] - 0.06, b[1] - 0.06, 0.05, b[2] + 0.06, b[3] + 0.06, 0.78] : [-b[2] - 0.06, b[1] - 0.06, -0.78, -b[0] + 0.06, b[3] + 0.06, -0.05], o.st || 0.026, c, { no: 1, ...o });
var both = (B, k, f, b, c, o = {}) => put3(B.torso, k, E(o.h || 0.03, (x, y, z) => Math.max(f(z < 0 ? -x : x, y), 0.06 - Math.abs(z)), o.t ?? 0.05), [Math.min(b[0], -b[2]) - 0.06, b[1] - 0.06, -0.78, Math.max(b[2], -b[0]) + 0.06, b[3] + 0.06, 0.78], o.st || 0.028, c, { no: 1, ...o });
var shorts = (B, c, o = {}) => body(B, c, o, "b2_sho", -0.3, 0.12, 0.035);
var AR = (y) => 0.153 + 0.082 * cl3(-y / 0.88);
var arms = (B, k, f, b, h, c, o = {}) => {
  for (const s of [1, -1]) {
    const a = B["arm" + s], u = a.children[0].M.uniforms.uBd, m = mt(c, 0, { g: o.g || 0, t: o.t, it: 1, m: o.m || ((o.g || 0) >= 0.55 ? 0.85 : 0) });
    m.uniforms.uBd = u;
    const p = put3(a, k, f, b, h, c, { mat: m, no: 1 });
    if (!o.no) {
      const n = mt(c, o.o || OL, {});
      n.uniforms.uBd = u;
      a.add(new T3.Mesh(p.geometry, n));
    }
  }
};
var tube = (y0, y1, o) => (x, y, z) => RX((y > 0 ? H3(x, y, z) : H3(x, z)) - AR(y) - o, Math.max(y0 - y, y - y1), 0.02) * 0.95;
var sleeve = (B, k, c, y0 = -0.36, o = 0.05, p = {}) => arms(B, k, tube(y0, 9, o), [-0.34, y0 - 0.08, -0.34, 0.34, 0.28, 0.34], 0.04, c, p);
var cuff = (B, k, c, y0, y1, o = 0.075, p = {}) => arms(B, k, tube(y0, y1, o), [-0.38, y0 - 0.08, -0.38, 0.38, y1 + 0.08, 0.38], 0.036, c, { o: 0.028, ...p });
var tee = (B, c, trim2) => {
  sleeve(B, "b2_slv", c);
  cuff(B, "b2_slt", trim2, -0.4, -0.31, 0.07, { no: 1 });
};
var long = (B, c, k = "b2_cuf") => cuff(B, k, c, -0.88, -0.64, 0.055);
var skirt = (B, k, c, o = {}) => {
  const { y0 = 0.22, y1 = -0.06, r0 = 0.5, r1 = 0.56, fold: fold2 = 0.012, n = 12, bot, cut: cut3, h = 0.042, ...p } = o;
  return put3(B.torso, k, (x, y, z) => {
    const a = Math.atan2(x, z * 1.12), t = cl3((y0 - y) / (y0 - y1)), r = H3(x, z * 1.12);
    return RX(Math.max((r - r0 - (r1 - r0) * t - fold2 * Math.cos(a * n) * t) * 0.9, y - y0), Math.max(y1 + (bot ? bot(a) : 0) - y, cut3 ? cut3(x, y, z) : -9), 0.045) * 0.92;
  }, [-r1 - 0.12, y1 - 0.08, -r1 - 0.06, r1 + 0.12, y0 + 0.08, r1 + 0.06], h, c, p);
};
var PY = -0.1;
var pad = (B, k, c, o = {}) => {
  const { r = [0.29, 0.27, 0.31], y = -0.27, ...p } = o;
  arms(B, k, INT2(0.03, ell2([0, PY, 0], r), (X, Y2) => y - Y2), [-r[0] - 0.07, y - 0.08, -r[2] - 0.07, r[0] + 0.07, r[1] + PY + 0.08, r[2] + 0.07], 0.036, c, p);
};
var padrim = (B, k, c, o = {}) => {
  const { r = [0.29, 0.27, 0.31], y = -0.27, t = 0.045, ...p } = o, q = Math.sqrt(1 - ((y - PY) / r[1]) ** 2);
  arms(B, k, (X, Y2, Z2) => {
    const u = H3(X / r[0], Z2 / r[2]) - q;
    return H3(u * r[0], Y2 - y) - t;
  }, [-r[0] - 0.09, y - 0.1, -r[2] - 0.09, r[0] + 0.09, y + 0.1, r[2] + 0.09], 0.032, c, { no: 1, ...p });
};
var belt = (B, k, c, b = gold2, y = 0.17, w = 0.065) => {
  band(B, k + "E", c, y - w, y + w, 0.05, { no: 0, o: 0.018 });
  if (b) print(B, k + "U", o2(r2(0, y, 0.105, 0.085, 0.03), 0.03), [-0.15, y - 0.13, 0.15, y + 0.13], b, 1, { h: 0.085, g: 0.7 });
};
var hood = (B, k, c) => put3(B.torso, k, U2(0.08, SUB2(0.05, ell2([0, 0.8, -0.38], [0.4, 0.25, 0.22]), ell2([0, 0.98, -0.34], [0.26, 0.18, 0.14])), (x, y, z) => H3(H3(x / 1.15, z) - 0.3, y - 0.9) - 0.075), [-0.55, 0.45, -0.68, 0.55, 1.12, 0.5], 0.042, c);
var tri = (a) => Math.abs((a % 1 + 1) % 1 - 0.5) * 2;
var DK = "#20212f";
var WH = "#d3d9e8";
var CR = "#a5122a";
var GO = "#e09c1c";
var ST = "#7485ab";
var slant = (f, Y2 = 0.42, q = 0.22) => (x, y) => f(x - q * (y - Y2), y) * 0.96;
var num2 = (B, k, n, c, e = DK, Y2 = 0.42, s = 1.2) => {
  const f = slant(num(n, Y2, s), Y2), b = [-0.42, Y2 - 0.32, 0.42, Y2 + 0.32];
  both(B, k + "e", (x, y) => f(x, y) - 0.038, b, e, { h: 0.028, st: 0.032 });
  both(B, k + "n", f, b, c, { h: 0.056, st: 0.026 });
};
var flank = (B, k, c, o = {}) => {
  const { y = 0.34, x0 = 0.3, q = 0.55, ...p } = o;
  put3(B.torso, k, E(0.018, (x, Y2, z) => Math.max((x0 + q * Math.abs(Y2 - y) - Math.abs(x)) * 0.85, 0.04 - Y2)), BB, 0.032, c, { no: 1, ...p });
};
var chev = (B, k, c, y = 0.4, w = 0.04, o = {}) => both(B, k, (x, Y2) => Math.max(Math.abs(Y2 - y - Math.abs(x) * 0.75) * 0.8 - w * (0.5 + 1.1 * Math.abs(x)), Math.abs(x) - 0.5), [-0.5, y - 0.12, 0.5, 0.86], c, { h: 0.03, st: 0.03, ...o });
var claws = (X, Y2, s = 1, a = 0) => t2(u2(...[-1, 0, 1].map((i) => p2([[i * 0.13 + 0.1, 0.24 - Math.abs(i) * 0.05], [i * 0.13 + 0.052, 0.02], [i * 0.13 - 0.09, -0.24 + Math.abs(i) * 0.05], [i * 0.13 - 0.045, -0.01]], 4e-3))), X, Y2, a, s);
var pcol = (B, k, c, o = {}) => print(B, k, m2(p2([[0, 0.7], [0.1, 0.95], [0.36, 0.92], [0.31, 0.54], [0.17, 0.68]], 4e-3)), [-0.42, 0.46, 0.42, 1], c, 1, { h: 0.06, st: 0.03, ...o });
var pauld = (B, k, c, e, o = {}) => {
  const { y = -0.24, g = 0.5, n = 5, ...p } = o, f = (r, Y2, d) => (x, z, q) => 0, S7 = (R, Y2) => {
    const D = ell2([0, PY, 0], R);
    return (x, y1, z) => RX(D(x, y1, z), Y2 - 0.13 * tri(Math.atan2(x, z) / 6.2832 * n) - y1, 0.018) * 0.9;
  };
  arms(B, k + "b", S7([0.3, 0.24, 0.32], y - 0.05), [-0.38, y - 0.27, -0.4, 0.38, 0.2, 0.4], 0.034, e, { g });
  arms(B, k + "a", S7([0.335, 0.285, 0.355], y + 0.09), [-0.42, y - 0.14, -0.44, 0.42, 0.26, 0.44], 0.034, c, { g, ...p });
};
var spikes = (B, k, c, o = {}) => {
  const { r = 0.075, l = 0.25, g = 0.8 } = o, C8 = [0.44, 0.84, -0.02], R = 0.16;
  put3(B.torso, k, MIR2(M(...[[-0.8, 0.34], [0, 0.55], [0.8, 0.34]].map(([z, y]) => {
    const n = H3(1, y, z), d = [1 / n, y / n, z / n];
    return cap2(C8.map((v, i) => v + d[i] * R), C8.map((v, i) => v + d[i] * (R + l)), r, 0.012);
  }))), [-0.98, 0.66, -0.52, 0.98, 1.24, 0.48], 0.03, c, { g, o: 0.016 });
};
var straps = (B, k, c, o = {}) => {
  const { n = 12, d = 0.12, ...p } = o;
  return skirt(B, k, c, { y0: 0.22, y1: -0.16, r0: 0.49, r1: 0.495, fold: 0, bot: (a) => d * (1 - tri(a / 6.2832 * n)), h: 0.034, ...p });
};
var jag = (n, d) => (a) => d * (1 - tri(a / 6.2832 * n));
var tank = (B, c) => put3(B.torso, "b2_tank", INT2(0.04, coat2(0.05, 0.03, 0.93), (x, y, z) => (Math.abs(x) - 0.34 - 1.8 * Math.max(0, 0.72 - y) ** 1.6) * 0.6), [-0.75, -0.07, -0.7, 0.75, 1.05, 0.7], 0.044, c);
var tankrim = (B, c) => put3(B.torso, "b2_tkr", E(0.025, (x, y, z) => Math.max(Math.abs((Math.abs(x) - 0.34 - 1.8 * Math.max(0, 0.72 - y) ** 1.6) * 0.6 + 0.012) - 0.03, 0.45 - y)), [-0.6, 0.35, -0.7, 0.6, 1.02, 0.7], 0.032, c, { no: 1 });
var shellF = (X, Y2, s) => t2((x, y) => {
  const a = Math.atan2(x, y + 0.12), r = H3(x, y + 0.12);
  return Math.max((r - 0.27 - 0.022 * Math.cos(a * 9)) * 0.85, (Math.abs(a) - 1.05) * Math.max(r, 0.04));
}, X, Y2, 0, s);
I2["tee_red"] = (B) => {
  body(B, CR);
  flank(B, "x2_flk", DK);
  both(B, "x2_redC", claws(0, 0.42, 1.15, -0.1), [-0.34, 0.12, 0.34, 0.74], DK, { h: 0.03, st: 0.024 });
  collar(B, DK);
  tee(B, DK, CR);
};
I2["tee_stripes"] = (B) => {
  body(B, WH);
  put3(B.torso, "x2_strS", E(0.022, (x, y) => Math.max(Math.abs(((y + 0.02 - 0.42 * Math.abs(x)) / 0.19 % 1 + 1) % 1 - 0.5) * 0.175 - 0.048, 0.05 - y)), BB, 0.032, "#17295f", { no: 1 });
  flank(B, "x2_flk", "#17295f");
  collar(B, CR);
  tee(B, "#17295f", CR);
};
I2["tee_banana"] = (B) => {
  const L2 = [[-0.25, 0.56, 0.5, 1], [0.24, 0.5, -0.6, 1], [-0.02, 0.21, 0.2, 1.1], [-0.44, 0.27, -0.7, 0.8], [0.42, 0.24, 0.8, 0.8]], f = u2(...L2.map(([x, y, a, s]) => t2(ban22, x, y, a, s))), e = u2(...L2.map(([x, y, a, s]) => t2((x2, y2) => Math.max(ban22(x2, y2), 0.155 - Math.abs(x2)), x, y, a, s)));
  body(B, "#2a2438");
  both(B, "x2_banP", f, [-0.6, 0, 0.6, 0.78], "#f0a010", { st: 0.024, h: 0.04 });
  both(B, "x2_banE", e, [-0.6, 0, 0.6, 0.78], "#5a2d12", { st: 0.02, h: 0.055 });
  collar(B, GO);
  tee(B, "#2a2438", GO);
};
I2["tee_soccer"] = (B) => {
  body(B, "#e8ab0c");
  shorts(B, "#17318a");
  flank(B, "x2_flk", "#0a5a34");
  chev(B, "x2_chv", "#0a5a34", 0.52, 0.035);
  num2(B, "x2_n10", 10, "#0a5a34", "#fff3c4", 0.34, 1.1);
  collar(B, "#0a5a34", "b2_cob", 0.065);
  tee(B, "#0a5a34", "#e8ab0c");
};
var petal = (X, Y2, s) => t2((x, y) => {
  const a = Math.atan2(x, y) / 6.2832 * 5, r = H3(x, y);
  return (r - 0.075 - 0.105 * (1 - tri(a + 0.5))) * 0.6;
}, X, Y2, 0.3, s);
I2["tee_hawaii"] = (B) => {
  const F = [[-0.26, 0.46, 1.15], [0.24, 0.28, 1.2], [-0.16, 0.12, 0.8], [0.26, 0.62, 0.8]];
  body(B, "#0c3f52");
  both(B, "x2_hawL", u2(...[[-0.05, 0.36, 0.9], [0.44, 0.48, -0.5], [-0.46, 0.28, 0.4], [0.05, 0.1, -0.9], [-0.05, 0.66, -0.6], [-0.4, 0.64, -0.7]].map(([x, y, a]) => t2(p2([[0, 0.17], [0.05, 0.05], [0.02, 0.03], [0.045, -0.05], [0, -0.17], [-0.045, -0.05], [-0.02, 0.03], [-0.05, 0.05]]), x, y, a, 1.05))), [-0.65, -0.05, 0.65, 0.9], "#1c9a6a", { st: 0.026 });
  both(B, "x2_hawF", u2(...F.map((a) => petal(...a))), [-0.52, 0, 0.52, 0.84], "#d81e63", { h: 0.045, st: 0.026 });
  both(B, "x2_hawC", u2(...F.map(([x, y, s]) => c2(x, y, 0.042 * s))), [-0.4, 0, 0.4, 0.8], GO, { h: 0.062, st: 0.022 });
  pcol(B, "x2_col", "#d81e63");
  tee(B, "#0c3f52", "#d81e63");
};
I2["tee_tank"] = (B) => {
  tank(B, "#173c9c");
  tankrim(B, DK);
  put3(B.torso, "x2_tnkP", E(0.018, (x, y, z) => Math.max((0.26 + 0.5 * Math.abs(y - 0.3) - Math.abs(x)) * 0.85, 0.05 - y, y - 0.62)), BB, 0.032, DK, { no: 1 });
  print(B, "x2_tnkD", t2(m2(u2(r2(0, 0, 0.18, 0.03, 4e-3), p2([[0.1, 0.15], [0.17, 0.15], [0.17, -0.15], [0.1, -0.15]]), p2([[0.19, 0.11], [0.25, 0.08], [0.25, -0.08], [0.19, -0.11]]))), 0, 0.4, 0.28), [-0.3, 0.2, 0.3, 0.6], "#a9b8d8", 1, { h: 0.055, g: 0.8 });
  print(B, "x2_bolt", t2(bolt2, 0, 0.42, 0, 1.25), [-0.24, 0.1, 0.24, 0.76], GO, -1, { h: 0.04 });
  band(B, "b2_hem", GO, 0.03, 0.11);
};
var apeH = u2(p2([[-0.17, 0.1], [-0.11, 0.19], [0, 0.16], [0.11, 0.19], [0.17, 0.1], [0.16, -0.06], [0.07, -0.19], [-0.07, -0.19], [-0.16, -0.06]], 0.01), m2(c2(0.205, 0.03, 0.062)));
var apeF = u2(m2(p2([[0.012, 0.03], [0.1, 0.11], [0.135, 0.04], [0.1, -0.03], [0.012, -0.03]], 0.012)), p2([[-0.09, -0.04], [0.09, -0.04], [0.06, -0.15], [-0.06, -0.15]], 0.02));
var apeE = u2(m2(p2([[0.022, 0.018], [0.115, 0.072], [0.1, 0.012]], 5e-3)), l2([[-0.065, -0.115], [-0.02, -0.095], [0.03, -0.1], [0.07, -0.075]], 0.012));
I2["tee_hood"] = (B) => {
  const c = "#454c63";
  body(B, c);
  hood(B, "b2_hoo", "#2c3144");
  print(B, "x2_poc", p2([[-0.17, 0.32], [0.17, 0.32], [0.33, 0.07], [-0.33, 0.07]]), [-0.36, 0.03, 0.36, 0.36], "#2c3144", 1, { h: 0.045, st: 0.03 });
  print(B, "x2_hodC", m2(p2([[0.12, 0.62], [0.42, 0.8], [0.44, 0.7], [0.16, 0.5]])), [-0.46, 0.46, 0.46, 0.84], CR, 1, { h: 0.035 });
  print(B, "b2_str", m2(l2([[0.1, 0.84], [0.115, 0.52]], 0.026)), [-0.16, 0.46, 0.16, 0.88], WH, 1, { h: 0.06 });
  print(B, "x2_apeH", t2(apeH, 0, 0.42, 0, 1.3), [-0.38, 0.14, 0.38, 0.72], DK, -1);
  print(B, "x2_apeF", t2(apeF, 0, 0.42, 0, 1.3), [-0.24, 0.18, 0.24, 0.62], "#c98d5a", -1, { h: 0.055 });
  print(B, "x2_apeE", t2(apeE, 0, 0.42, 0, 1.3), [-0.2, 0.2, 0.2, 0.6], CR, -1, { h: 0.08, st: 0.018 });
  band(B, "b2_hem", "#2c3144", 0.03, 0.11);
  long(B, "#2c3144");
};
I2["tee_hood"].sleeve = "#454c63";
I2["tee_plaid"] = (B) => {
  const c = "#a81624";
  body(B, c);
  put3(B.torso, "tee_plaidH", E(0.018, (x, y) => Math.max(Math.abs(((y + 0.03) / 0.24 % 1 + 1) % 1 - 0.5) * 0.24 - 0.048, 0.05 - y)), BB, 0.036, "#2a1520", { no: 1 });
  put3(B.torso, "tee_plaidV", E(0.026, (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 12;
    return Math.max(Math.abs(a - Math.floor(a) - 0.5) * 0.27 - 0.045, 0.05 - y);
  }), BB, 0.036, "#5c0f1c", { no: 1 });
  print(B, "x2_plaV", p2([[-0.17, 0.98], [0.17, 0.98], [0.12, 0.4], [0.16, 0.02], [-0.16, 0.02], [-0.12, 0.4]]), [-0.18, 0, 0.18, 0.98], DK, 1, { h: 0.045, st: 0.032 });
  print(B, "x2_plaS", claws(0, 0.32, 0.72, -0.1), [-0.16, 0.1, 0.16, 0.54], WH, 1, { h: 0.065, st: 0.02 });
  pcol(B, "x2_col", "#7d0f1b", { h: 0.075 });
  tee(B, c, "#2a1520");
};
I2["tee_tiedye"] = (B) => {
  const D = ["#e05a0c", "#e8a90c", "#0f8f56", "#1565c8", "#5a22b8"];
  body(B, "#c01468");
  D.forEach((c, i) => both(B, "x2_tieS" + i, (x, y) => {
    const r = H3(x, y - 0.42), w = (Math.atan2(x, y - 0.42) + r * 9) / 6.2832 * 6 - i;
    return Math.max((Math.abs(w - Math.round(w / 6) * 6) - 0.5) * Math.max(0.02, r) * 0.45, 0.03 - r, 0.05 - y);
  }, [-0.7, 0, 0.7, 0.92], c, { h: 0.018, st: 0.032 }));
  collar(B, DK);
  tee(B, "#5a22b8", DK);
};
I2["tee_bball"] = (B) => {
  tank(B, "#4a1c9c");
  shorts(B, "#35127a");
  tankrim(B, GO);
  put3(B.torso, "x2_tnkP", E(0.018, (x, y, z) => Math.max((0.26 + 0.5 * Math.abs(y - 0.3) - Math.abs(x)) * 0.85, 0.05 - y, y - 0.62)), BB, 0.032, DK, { no: 1 });
  num2(B, "x2_n23", 23, "#f0b01c", DK, 0.42, 1.12);
  band(B, "b2_hem", GO, 0.03, 0.09);
};
var fir = (X, Y2, s) => t2(p2([[0, 0.2], [-0.08, 0.05], [-0.035, 0.06], [-0.13, -0.08], [-0.025, -0.06], [-0.025, -0.14], [0.025, -0.14], [0.025, -0.06], [0.13, -0.08], [0.035, 0.06], [0.08, 0.05]]), X, Y2, 0, s);
I2["tee_xmas"] = (B) => {
  const g = "#0d4f2b";
  body(B, g);
  band(B, "tee_xmasW", WH, 0.27, 0.58, 0.02);
  put3(B.torso, "x2_xmaZ", E(0.034, (x, y, z) => {
    const a = Math.atan2(x, z) * 3.18;
    return Math.min(...[[0.6, 0.09], [0.24, -0.09]].map(([Y2, d]) => Math.abs(y - Y2 - d * tri(a)) * 0.6 - 0.026));
  }), [-0.8, 0, -0.74, 0.8, 0.84, 0.74], 0.028, CR, { no: 1 });
  both(B, "x2_xmaT", u2(fir(-0.31, 0.42, 0.95), fir(0.31, 0.42, 0.95)), [-0.48, 0.26, 0.48, 0.62], g, { h: 0.045 });
  both(B, "tee_xmasB", t2(ban22, 0, 0.42, 0.15, 1.1), [-0.26, 0.28, 0.26, 0.6], "#f0a010", { h: 0.05 });
  band(B, "b2_hem", CR, 0.03, 0.11);
  collar(B, CR, "b2_cob", 0.065);
  long(B, CR);
};
I2["tee_xmas"].sleeve = "#0d4f2b";
var vee = (B, k, c, a, y, o = {}) => print(B, k, p2([[-a, 1], [a, 1], [a * 0.75, 0.6], [0.02, y], [-0.02, y], [-a * 0.75, 0.6]]), [-a, y, a, 1], c, 1, { h: 0.02, st: 0.032, ...o });
var lapel = (B, k, c, a, y, o = {}) => print(B, k, m2(p2([[a - 0.05, 1], [a + 0.14, 0.86], [a + 0.13, 0.6], [a + 0.06, 0.62], [0.06, y - 0.02], [0, y + 0.02], [a * 0.62, 0.6]], 0.01)), [-a - 0.18, y - 0.06, a + 0.18, 1.02], c, 1, { h: 0.05, ...o });
var peak = (B, k, c, a, y, o = {}) => print(B, k, m2(p2([[a - 0.05, 1], [a + 0.1, 0.86], [a + 0.08, 0.66], [a + 0.24, 0.7], [a + 0.1, 0.48], [0.05, y - 0.02], [0, y + 0.03], [a * 0.62, 0.58]])), [-a - 0.28, y - 0.06, a + 0.28, 1.02], c, 1, { h: 0.055, st: 0.028, ...o });
I2["tee_tux"] = (B) => {
  const c = "#1f2030";
  body(B, c, { g: 0.2 });
  skirt(B, "x2_tuxS", c, { y0: 0.14, y1: -0.15, r0: 0.47, r1: 0.475, fold: 0, bot: (a) => 0.13 * (1 - Math.abs(Math.sin(a / 2)) ** 1.5) * 0 + 0.12 * Math.abs(Math.sin(a)), cut: (x, y, z) => z > 0 ? (0.06 + Math.max(0, 0.12 - y) * 1.6 - Math.abs(x)) * 0.7 : -9 });
  vee(B, "tee_tuxV", WH, 0.24, 0.2);
  peak(B, "x2_tuxL", "#7a0f26", 0.2, 0.18, { g: 0.4 });
  print(B, "x2_tuxB", m2(p2([[0, 0.035], [0.04, 0.05], [0.2, 0.11], [0.17, 0], [0.2, -0.11], [0.04, -0.05], [0, -0.035]].map(([x, y]) => [x, y + 0.7]))), [-0.22, 0.56, 0.22, 0.84], DK, 1, { h: 0.14, st: 0.026, no: 0, o: 0.016 });
  print(B, "tee_tuxN", u2(c2(0, 0.46, 0.03), c2(0, 0.33, 0.03)), [-0.04, 0.28, 0.04, 0.5], DK, 1, { h: 0.05, st: 0.022 });
  print(B, "x2_tuxG", u2(m2(c2(0.1, 0.13, 0.036)), l2([[-0.1, 0.13], [-0.05, 0.07], [0.05, 0.07], [0.1, 0.13]], 0.016), t2(p2([[-0.07, 0], [-0.06, 0.08], [-0.01, 0.03], [0.04, 0.1], [0.07, 0]]), 0.33, 0.54, 0.1)), [-0.14, 0.02, 0.44, 0.68], GO, 1, { h: 0.075, g: 0.7, st: 0.022 });
  cuff(B, "tee_tuxC", WH, -0.88, -0.72, 0.055);
};
I2["tee_tux"].sleeve = "#1b1c3e";
var drake = (X, Y2, s) => t2((x, y) => {
  const a = Math.abs(x);
  return Math.max(p2([[0, 0.13], [0.04, 0.1], [0.09, 0.13], [0.15, 0.27], [0.24, 0.31], [0.2, 0.17], [0.17, 0.09], [0.3, 0.1], [0.22, 0], [0.27, -0.04], [0.15, -0.06], [0.1, -0.13], [0.075, -0.23], [0.05, -0.17], [0, -0.19], [-0.01, -0.19], [-0.01, 0.13]], 4e-3)(a, y), -p2([[0.04, 0], [0.135, 0.065], [0.115, -5e-3], [0.07, -0.03]])(a, y), -p2([[0.022, -0.1], [0.05, -0.085], [0.045, -0.125]])(a, y));
}, X, Y2, 0, s);
I2["tee_kimono"] = (B) => {
  const c = "#6e0f24";
  body(B, c);
  skirt(B, "x2_kimS", c, { t: { k: "fold", on: "round", x: 0.16, c: "#a81f38" }, y1: -0.14, r0: 0.47, r1: 0.475, fold: 0, bot: jag(8, 0.06) });
  print(B, "tee_kimonoV", u2(l2([[-0.27, 0.98], [0.1, 0.34]], 0.075), l2([[0.27, 0.98], [0.09, 0.66]], 0.085)), [-0.38, 0.22, 0.38, 1.02], DK, 1, { h: 0.045, st: 0.032 });
  print(B, "tee_kimonoW", u2(l2([[-0.33, 0.98], [0.02, 0.34]], 0.022), l2([[0.33, 0.98], [0.15, 0.62]], 0.022)), [-0.38, 0.24, 0.38, 1.02], GO, 1, { h: 0.07, st: 0.022, g: 0.5 });
  band(B, "tee_kimonoO", DK, 0.08, 0.36, 0.055, { no: 0, o: 0.018 });
  put3(B.torso, "tee_kimonoG", E(0.07, (x, y) => Math.min(Math.abs(y - 0.1) - 0.028, Math.abs(y - 0.34) - 0.028)), [-0.84, -0.02, -0.78, 0.84, 0.46, 0.78], 0.03, GO, { no: 1, g: 0.5 });
  print(B, "x2_kimK", p2([[0, 0.12], [0.1, 0.06], [0.1, -0.06], [0, -0.12], [-0.1, -0.06], [-0.1, 0.06]].map(([x, y]) => [x, y + 0.22])), [-0.12, 0.08, 0.12, 0.36], "#d8480f", 1, { h: 0.11, g: 0.4 });
  print(B, "x2_kimD", u2(flame2(0, 0.4, 0.95), flame2(-0.34, 0.36, 0.72), flame2(0.34, 0.36, 0.72)), [-0.58, 0.12, 0.58, 0.8], "#d8480f", -1, { h: 0.035, st: 0.026 });
  print(B, "x2_kimF", drake(0, 0.485, 1), [-0.36, 0.24, 0.36, 0.8], GO, -1, { h: 0.065, st: 0.018, g: 0.4 });
  arms(B, "x2_kimC", (x, y, z) => RX(H3(x, z) - AR(y) - 0.03 - 0.14 * cl3((-0.3 - y) / 0.5), Math.max(-0.82 - y + 0.07 * tri(Math.atan2(x, z) / 6.2832 * 7), y + 0.3), 0.02) * 0.8, [-0.5, -0.9, -0.5, 0.5, -0.22, 0.5], 0.04, c);
  cuff(B, "x2_kimA", DK, -0.4, -0.31, 0.07, { no: 1 });
};
I2["tee_kimono"].sleeve = "#6e0f24";
I2["sh_thor"] = (B) => {
  tuck(B);
  body(B, "#4a5880", { g: 0.6, t: { k: "plates", on: "round", x: 0.24, y: 0.17, c: "#6f80b0", a: 0.8 } }, "b2_vst", 0.24, 0.93, 0.06);
  straps(B, "x2_stp", "#4a2a1a", { t: { k: "fold", on: "round", x: 0.13, c: "#7a4a2a" } });
  put3(B.torso, "x2_stn", beads2(12, 0.508, 0.05, 0.036), [-0.66, -0.02, -0.62, 0.66, 0.14, 0.62], 0.026, GO, { no: 1, g: 0.7 });
  belt(B, "sh_thorB", "#2c1a14", null, 0.2, 0.06);
  both(B, "x2_thoM", (x, y) => {
    const X = Math.abs(x);
    return Math.max(p2([[-0.42, 0.9], [0.42, 0.9], [0.46, 0.6], [0.22, 0.42], [0, 0.2], [-0.22, 0.42], [-0.46, 0.6]])(x, y), -p2([[-0.3, 0.8], [0.3, 0.8], [0.34, 0.62], [0.15, 0.48], [0, 0.33], [-0.15, 0.48], [-0.34, 0.62]])(x, y));
  }, [-0.48, 0.16, 0.48, 0.94], GO, { h: 0.055, g: 0.7, st: 0.03 });
  both(B, "x2_thoL", t2(bolt2, 0, 0.58, 0, 1.05), [-0.2, 0.3, 0.2, 0.86], "#4fd0ff", { h: 0.09, st: 0.022, g: 0.6 });
  pauld(B, "x2_pau", "#8a9cc6", DK, { g: 0.7, t: { k: "braid", on: "round", x: 0.25, y0: -0.3, y1: -0.12, c: GO } });
  spikes(B, "x2_spk", GO, {});
};
var beads2 = (n, R, y, r) => (x, y1, z) => {
  const a = (Math.floor(Math.atan2(x, z * 1.12) / 6.2832 * n) + 0.5) / n * 6.2832;
  return H3(x - Math.sin(a) * R, y1 - y, z - Math.cos(a) * R / 1.12) - r;
};
var skull3 = (X, Y2, s) => t2((x, y) => {
  const X2 = Math.abs(x);
  return Math.max(u2(p2([[-0.1, 0.2], [0.1, 0.2], [0.18, 0.1], [0.17, -0.03], [0.09, -0.09], [0.08, -0.2], [-0.08, -0.2], [-0.09, -0.09], [-0.17, -0.03], [-0.18, 0.1]], 4e-3))(x, y), -p2([[0.025, 0], [0.045, 0.05], [0.14, 0.09], [0.12, -0.01], [0.06, -0.03]])(X2, y), -p2([[0, -0.02], [-0.03, -0.075], [0.03, -0.075]])(x, y), -Math.max(Math.min(Math.abs(x), Math.abs(X2 - 0.045)) - 0.01, y + 0.12));
}, X, Y2, 0, s);
var flame2 = (X, Y2, s) => t2(p2([[-0.2, -0.1], [-0.28, 0.12], [-0.18, 0.06], [-0.17, 0.27], [-0.07, 0.13], [0, 0.38], [0.07, 0.13], [0.17, 0.27], [0.18, 0.06], [0.28, 0.12], [0.2, -0.1], [0, -0.25]]), X, Y2, 0, s);
I2["sh_rocker"] = (B) => {
  const c = "#23243a";
  body(B, c, { g: 0.5 });
  vee(B, "x2_rocV", CR, 0.27, 0.06, {});
  print(B, "x2_rocS", skull3(0, 0.4, 0.95), [-0.18, 0.18, 0.18, 0.62], WH, 1, { h: 0.045, st: 0.016 });
  peak(B, "x2_rocL", "#3c3f5e", 0.24, 0.1, { g: 0.4, h: 0.06 });
  band(B, "sh_rockerB", "#15161f", 0.03, 0.12, 0.045);
  put3(B.torso, "sh_rockerN", (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 16, i = (Math.floor(a) + 0.5) / 16 * 6.2832, r = H3(x, z), t = Math.atan2(x, z) - i, C8 = C0(x, y, z) - 0.1;
    return H3(t * r, y - 0.075, C8) - 0.034;
  }, [-0.72, -0.02, -0.66, 0.72, 0.18, 0.66], 0.026, "#a9b8d8", { no: 1, g: 0.8 });
  print(B, "x2_rocF", flame2(0, 0.38, 1.15), [-0.36, 0.08, 0.36, 0.84], "#d8480f", -1, { h: 0.03 });
  print(B, "x2_rocK", skull3(0, 0.38, 0.95), [-0.2, 0.16, 0.2, 0.6], WH, -1, { h: 0.055, st: 0.018 });
  cuff(B, "b2_cuf", "#15161f", -0.88, -0.64, 0.055, { g: 0.4 });
  pauld(B, "x2_pau", "#3c3f5e", "#15161f", { g: 0.4 });
  spikes(B, "x2_spk", "#a9b8d8", { g: 0.9 });
};
I2["sh_rocker"].sleeve = "#1f2044";
I2["sh_gamer"] = (B) => {
  const c = "#1d1e30", n = "#12cfe6";
  body(B, c);
  hood(B, "b2_hoo", "#2c2e48");
  put3(B.torso, "x2_gamL", E(0.026, (x, y, z) => {
    const X = Math.abs(x);
    return Math.max(Math.min(Math.abs(y - 0.08) - 0.024, l2([[0.5, 0.16], [0.34, 0.3], [0.34, 0.46], [0.46, 0.58], [0.4, 0.8]], 0.022)(X, y)), 0.05 - y, y - 0.8);
  }), BB, 0.028, n, { no: 1 });
  print(B, "x2_gamP", m2(p2([[0, 0.52], [0.2, 0.55], [0.27, 0.46], [0.29, 0.26], [0.2, 0.24], [0.11, 0.34], [0, 0.34]])), [-0.31, 0.2, 0.31, 0.6], n, 1, { h: 0.05 });
  print(B, "x2_gamQ", m2(p2([[0, 0.485], [0.185, 0.51], [0.235, 0.44], [0.25, 0.3], [0.215, 0.285], [0.125, 0.375], [0, 0.375]])), [-0.27, 0.26, 0.27, 0.54], c, 1, { h: 0.075, st: 0.022 });
  print(B, "x2_gamC", m2(p2([[0.035, 0.415], [0.16, 0.475], [0.13, 0.405]], 6e-3)), [-0.18, 0.38, 0.18, 0.5], "#e01e8c", 1, { h: 0.1, st: 0.018 });
  print(B, "b2_str", m2(l2([[0.1, 0.84], [0.115, 0.52]], 0.026)), [-0.16, 0.46, 0.16, 0.88], "#e01e8c", 1, { h: 0.05 });
  print(B, "x2_gamG", skull3(0, 0.4, 1.15), [-0.24, 0.12, 0.24, 0.68], n, -1, { st: 0.02 });
  cuff(B, "b2_cuf", n, -0.88, -0.78, 0.055, { no: 1 });
  pauld(B, "x2_pau", "#2c2e48", n, { g: 0.5 });
};
I2["sh_gamer"].sleeve = "#1a1b3c";
I2["sh_banana"] = (B) => {
  body(B, "#fff6dc");
  band(B, "b2_hem", yellow, 0.03, 0.11);
  both(B, "sh_bananaC", c2(0, 0.44, 0.28), [-0.28, 0.16, 0.28, 0.74], "#35a0ff");
  both(B, "sh_bananaB", t2(ban22, 0, 0.42, 0.25, 1.35), [-0.32, 0.24, 0.32, 0.66], yellow, { h: 0.06 });
  both(B, "sh_bananaE", t2((x, y) => Math.max(ban22(x, y), -Math.abs(x) + 0.172), 0, 0.42, 0.25, 1.35), [-0.36, 0.36, 0.36, 0.72], brown, { h: 0.075, st: 0.018 });
  collar(B, yellow);
  tee(B, "#fff6dc", yellow);
};
I2["sh_prison"] = (B) => {
  body(B, WH);
  put3(B.torso, "tee_stripesS", E(0.022, (x, y) => Math.max(Math.abs(((y + 0.02) / 0.19 % 1 + 1) % 1 - 0.5) * 0.19 - 0.05, 0.05 - y)), BB, 0.034, DK, { no: 1 });
  print(B, "x2_priT", p2([[-0.29, 0.38], [-0.25, 0.34], [0.25, 0.34], [0.29, 0.38], [0.29, 0.62], [0.25, 0.66], [-0.25, 0.66], [-0.29, 0.62]]), [-0.3, 0.32, 0.3, 0.68], "#d8680c", 1, { h: 0.06 });
  print(B, "x2_priO", slant(t2(num(724, 0, 0.62), 0, 0.5), 0.5), [-0.28, 0.36, 0.28, 0.64], DK, 1, { h: 0.09, st: 0.018 });
  print(B, "x2_priC", claws(0, 0.4, 1.2, -0.1), [-0.34, 0.1, 0.34, 0.72], DK, -1, { h: 0.045 });
  collar(B, DK);
  tee(B, WH, DK);
  arms(B, "x2_cufA", M(ring2(-0.8, 0.27, 0.055), ring2(-0.69, 0.262, 0.04)), [-0.4, -0.92, -0.4, 0.4, -0.58, 0.4], 0.032, ST, { g: 0.9, o: 0.02 });
  arms(B, "x2_cufB", M(...[0, 1, 2].map((i) => TR2(tor2([0, 0, 0], 0.058, 0.02), [0, -0.86 - 0.1 * i, 0.33 + 0.01 * i], [Q, 0, i & 1 ? Q : 0]))), [-0.12, -1.18, 0.2, 0.12, -0.74, 0.48], 0.022, "#a9b8d8", { g: 0.9, no: 1 });
};
var coatS = (B, k, c, o = {}) => skirt(B, k, c, { y0: 0.28, r0: 0.46, y1: -0.1, r1: 0.49, n: 8, fold: 8e-3, ...o });
I2["sh_labcoat"] = (B) => {
  const c = "#f4f7ff";
  body(B, c);
  coatS(B, "sh_labcoatS", c);
  vee(B, "sh_labcoatV", "#9fd0ff", 0.2, 0.34);
  print(B, "sh_labcoatT", p2([[-0.045, 0.92], [0.045, 0.92], [0.035, 0.74], [0.085, 0.5], [0, 0.4], [-0.085, 0.5], [-0.035, 0.74]], 8e-3), [-0.1, 0.38, 0.1, 0.96], "#2c50c8", 1, { h: 0.05 });
  lapel(B, "sh_labcoatL", "#d4def2", 0.17, 0.3, { h: 0.055 });
  put3(B.torso, "sh_labcoatK", (x, y, z) => Math.max(Math.abs(x) - 0.012, 0.06 - z, H3(x, z * 1.12) - 0.525, C0(x, y, z) - 0.13, y - 0.3, -0.09 - y), [-0.07, -0.32, 0.05, 0.07, 0.36, 0.72], 0.024, "#8ea2c8", { no: 1 });
  print(B, "sh_labcoatN", u2(c2(0.08, 0.27, 0.036), c2(0.08, 0.14, 0.036)), [0.02, 0.05, 0.13, 0.33], "#8ea2c8", 1, { h: 0.065, st: 0.022 });
  print(B, "sh_labcoatP", r2(0.29, 0.47, 0.095, 0.075, 0.02), [0.18, 0.38, 0.4, 0.56], "#d4def2", 1, { h: 0.05 });
  print(B, "sh_labcoatQ", l2([[0.25, 0.52], [0.25, 0.63]], 0.028), [0.2, 0.48, 0.3, 0.67], red, 1, { h: 0.05, st: 0.022 });
  print(B, "sh_labcoatR", l2([[0.33, 0.52], [0.33, 0.62]], 0.028), [0.28, 0.48, 0.38, 0.66], "#2f9a5a", 1, { h: 0.05, st: 0.022 });
  print(B, "sh_labcoatB", r2(0, 0.24, 0.24, 0.045, 0.02), [-0.26, 0.18, 0.26, 0.3], "#d4def2", -1, { h: 0.05 });
  cuff(B, "b2_cuf", "#e2e9f8", -0.88, -0.64, 0.055);
};
I2["sh_labcoat"].sleeve = "#f4f7ff";
I2["sh_raincoat"] = (B) => {
  const c = "#ffcf1f", d = "#e8a50e";
  body(B, c, { g: 0.5 });
  coatS(B, "sh_raincoatS", c, { g: 0.5 });
  hood(B, "b2_hoo", c);
  print(B, "sh_raincoatF", r2(0, 0.4, 0.05, 0.4), [-0.06, 0, 0.06, 0.82], d, 1, { h: 0.045, st: 0.03 });
  print(B, "sh_raincoatT", u2(...[0.18, 0.4, 0.62].map((y) => l2([[-0.13, y], [0.13, y]], 0.038))), [-0.18, 0.12, 0.18, 0.68], "#5a3424", 1, { h: 0.09, st: 0.026 });
  print(B, "sh_raincoatP", m2(r2(0.31, 0.2, 0.1, 0.05, 0.02)), [-0.43, 0.13, 0.43, 0.27], d, 1, { h: 0.05 });
  put3(B.torso, "sh_raincoatH", (x, y, z) => H3(H3(x, z * 1.12) - 0.488, y + 0.07) - 0.035, [-0.75, -0.17, -0.7, 0.75, 0.07, 0.7], 0.034, d, { no: 1 });
  cuff(B, "b2_cuf", d, -0.88, -0.64, 0.055, { g: 0.4 });
};
I2["sh_raincoat"].sleeve = "#ffcf1f";
I2["sh_gladiator"] = (B) => {
  tuck(B);
  const c = "#8a4a1c", d = "#3a1f14";
  put3(B.torso, "sh_gladiatorA", (x, y, z) => coat2(0.05, 0.18, 0.93)(x, y, z) - (z > 0.1 ? 0.045 * Math.max(0, 1 - H3(Math.abs(x) - 0.19, (y - 0.62) * 1.15) / 0.24) : 0), [-0.75, 0.1, -0.7, 0.75, 1.08, 0.72], 0.042, c, { g: 0.6 });
  straps(B, "x2_stp", "#5a2f18", { t: { k: "fold", on: "round", x: 0.13, c: "#8a4f28" } });
  put3(B.torso, "x2_stn", beads2(12, 0.508, 0.05, 0.036), [-0.66, -0.02, -0.62, 0.66, 0.14, 0.62], 0.026, GO, { no: 1, g: 0.7 });
  both(B, "x2_glaT", m2(l2([[0.42, 0.88], [0, 0.42]], 0.045)), [-0.5, 0.36, 0.5, 0.94], d, { h: 0.07, st: 0.03 });
  belt(B, "sh_gladiatorB", d, GO, 0.18);
  print(B, "x2_glaM", t2(star2(0.2, 0.1, 8), 0, 0.52), [-0.22, 0.3, 0.22, 0.74], GO, 1, { h: 0.1, g: 0.7 });
  print(B, "x2_glaR", p2([[0, 0.62], [0.07, 0.52], [0, 0.42], [-0.07, 0.52]]), [-0.1, 0.4, 0.1, 0.64], "#d0142c", 1, { h: 0.14, g: 1, st: 0.02 });
  pauld(B, "x2_pau", "#a8661f", d, { g: 0.7 });
  spikes(B, "x2_spk", GO, {});
};
I2["catsuit"] = (B) => {
  const D = ["#8f6bf0", "#5fd0b8", "#ffc36b"];
  put3(B.torso, "catsuitA", coat2(0.05, -0.3, 0.93), [-0.75, -0.35, -0.7, 0.75, 1.08, 0.7], 0.046, "#ff9ccb");
  D.forEach((c, i) => put3(B.torso, "catsuitP" + i, E(0.02, (x, y, z) => {
    const u = (Math.atan2(x, z) / 6.2832 + 0.5) * 10, v = (y + 0.35) / 0.235, a = Math.floor(u), b = Math.floor(v);
    let d = 9;
    for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) if ((((a + p) % 10 + 10) % 10 + (b + q) * 2 + 16) % 4 === i) d = Math.min(d, Math.max(Math.abs(u - a - p - 0.5) * 0.3 - 0.15, Math.abs(v - b - q - 0.5) * 0.235 - 0.1175));
    return d;
  }), BB, 0.036, c, { no: 1 }));
  print(B, "catsuitM", u2(c2(0, 0.42, 0.165), m2(c2(0.185, 0.45, 0.072))), [-0.27, 0.24, 0.27, 0.6], "#7a4526", 1, { h: 0.055 });
  print(B, "catsuitF", u2(m2(c2(0.055, 0.455, 0.078)), (x, y) => H3(x * 0.8, y - 0.355) - 0.092), [-0.17, 0.24, 0.17, 0.56], "#ffd3a6", 1, { h: 0.08 });
  print(B, "catsuitE", u2(m2(c2(0.055, 0.46, 0.028)), (x, y) => Math.max(Math.abs(H3(x, y - 0.4) - 0.07) - 0.013, y - 0.375)), [-0.1, 0.3, 0.1, 0.5], "#2a1a1a", 1, { h: 0.105, st: 0.017 });
  collar(B, "#ff5da2");
  tee(B, "#c9a2ff", "#ff5da2");
};
I2["socjersey"] = (B) => {
  body(B, "#2f66e8");
  put3(B.torso, "socjerseyG", E(0.016, (x, y, z) => Math.max(z > 0 ? -x : x, 0.03 - y)), BB, 0.042, "#17a55a", { no: 1 });
  shorts(B, "#eef3ff");
  both(B, "socjerseyN", num(5, 0.42, 1.5), [-0.2, 0.1, 0.2, 0.76], white, { h: 0.05 });
  print(B, "socjerseyS", t2(star2(0.085, 0.04), -0.26, 0.64), [-0.36, 0.54, -0.16, 0.74], yellow, 1, { h: 0.05, st: 0.02 });
  collar(B, white, "b2_cob", 0.065);
  tee(B, "#2f66e8", white);
};
I2["battlevest"] = (B) => {
  const c = "#6f7a3a", d = "#4c5628";
  body(B, "#59642e", {});
  put3(B.torso, "battlevestV", INT2(0.05, coat2(0.1, 0.26, 0.93), (x, y, z) => Math.max((Math.abs(x) - 0.35 - 1.8 * Math.max(0, 0.72 - y) ** 1.6) * 0.6, z > 0 ? (y - 0.8 - Math.abs(x) * 0.4) * 0.8 : -9)), [-0.8, 0.18, -0.76, 0.8, 1.06, 0.76], 0.044, c);
  put3(B.torso, "battlevestW", E(0.018, (x, y, z) => Math.max(Math.min(Math.abs(y - 0.44) - 0.026, Math.abs(y - 0.6) - 0.026), Math.abs(x) - 0.4), 0.1), [-0.62, 0.3, -0.76, 0.62, 0.74, 0.76], 0.032, d, { no: 1 });
  belt(B, "battlevestB", "#3a2a20", gold2, 0.15);
  put3(B.torso, "battlevestP", MIR2(box2([0.23, 0.36, 0.5], [0.095, 0.1, 0.07], 0.04)), [-0.38, 0.2, 0.36, 0.38, 0.52, 0.64], 0.034, "#b8a765", { o: 0.02 });
  put3(B.torso, "battlevestF", MIR2(box2([0.23, 0.44, 0.52], [0.105, 0.035, 0.075], 0.025)), [-0.39, 0.35, 0.38, 0.39, 0.53, 0.66], 0.028, d, { no: 1 });
  print(B, "battlevestL", t2(bolt2, -0.2, 0.66, 0, 0.5), [-0.32, 0.52, -0.08, 0.8], yellow, 1, { h: 0.11, st: 0.02 });
  put3(B.torso, "battlevestR", box2([0, 0.5, -0.46], [0.24, 0.2, 0.09], 0.05), [-0.32, 0.24, -0.62, 0.32, 0.76, -0.3], 0.04, "#b8a765", { o: 0.024 });
  cuff(B, "b2_cuf", d, -0.88, -0.64, 0.055);
};
I2["battlevest"].sleeve = "#a59a5c";
I2["argyle"] = (B) => {
  const cu = (x, y) => (Math.abs(x) - 0.29 - 1.8 * Math.max(0, 0.72 - y) ** 1.6) * 0.6, dia4 = (p, q) => (x, y, z) => {
    const u = Math.atan2(x, z) / 6.2832 * 10, v = (y - 0.45) / 0.62;
    let d = 9;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      const a = Math.round((u - p) / 2) * 2 + p + i * 2, b = Math.round(v - q) + q + j;
      d = Math.min(d, (Math.abs(u - a) + Math.abs(v - b) * 2 - 1 + 0.1) * 0.19);
    }
    return d;
  };
  tank(B, "#1b2036");
  put3(B.torso, "x2_argY", E(0.018, (x, y, z) => Math.max(dia4(0, 0)(x, y, z), 0.05 - y, y - 0.84, cu(x, y))), BB, 0.032, GO, { no: 1 });
  put3(B.torso, "x2_argG", E(0.018, (x, y, z) => Math.max(dia4(1, 0.5)(x, y, z), 0.05 - y, y - 0.84, cu(x, y))), BB, 0.032, "#5d6c94", { no: 1 });
  put3(B.torso, "x2_argL", E(0.034, (x, y, z) => {
    const u = Math.atan2(x, z) / 6.2832 * 10, v = (y - 0.45) / 0.62 * 2, q = (a) => Math.abs((a % 2 + 2) % 2 - 1);
    return Math.max(Math.min(q(u + v), q(u - v)) * 0.14 - 0.013, 0.06 - y, y - 0.84, cu(x, y));
  }), BB, 0.028, WH, { no: 1 });
  band(B, "b2_hem", CR, 0.03, 0.11);
  tankrim(B, CR);
  print(B, "argyleW", p2([[-0.15, 1], [0.15, 1], [0, 0.6]]), [-0.16, 0.58, 0.16, 1], DK, 1, { h: 0.03, st: 0.03 });
  print(B, "x2_argV", m2(l2([[0, 0.56], [0.17, 1]], 0.034)), [-0.24, 0.5, 0.24, 1.02], CR, 1, { h: 0.055 });
};
I2["nepscale"] = (B) => {
  tuck(B);
  body(B, "#0a3a52", { g: 0.5 });
  put3(B.torso, "x2_nepS", coat2(0.085, 0.19, 0.93), [-0.8, 0.08, -0.76, 0.8, 1.06, 0.76], 0.042, "#128298", { g: 0.5, m: 0.35, t: { k: "scale", on: "round", x: 0.196, y: 0.13, c: "#6fe6ea" } });
  straps(B, "x2_stp", "#0a5a58", { g: 0.4 });
  belt(B, "nepscaleB", GO, null, 0.19);
  print(B, "x2_nepT", u2(l2([[0, 0.1], [0, 0.74]], 0.026), l2([[-0.17, 0.6], [-0.15, 0.46], [0, 0.4], [0.15, 0.46], [0.17, 0.6]], 0.026), p2([[0, 0.86], [-0.07, 0.7], [0.07, 0.7]]), m2(p2([[0.17, 0.76], [0.1, 0.58], [0.24, 0.58]]))), [-0.26, 0.06, 0.26, 0.9], GO, 1, { h: 0.11, g: 0.8, st: 0.024 });
  print(B, "x2_nepG", p2([[0, 0.5], [-0.07, 0.4], [0, 0.3], [0.07, 0.4]]), [-0.1, 0.28, 0.1, 0.52], "#7ff0ff", 1, { h: 0.15, g: 1, st: 0.022 });
  both(B, "x2_nepH", shellF(0, 0.2, 0.85), [-0.24, 0.04, 0.24, 0.36], GO, { h: 0.1, g: 0.5 });
  pauld(B, "x2_pau", "#12808e", GO, { g: 0.7, t: { k: "scale", on: "round", x: 0.25, y: 0.12, c: "#6fe6ea" } });
  spikes(B, "x2_spk", "#7fd8e6", { l: 0.24 });
};
I2["cl_shirt"] = (B) => {
  const c = CR, d = "#43197e";
  body(B, c);
  put3(B.torso, "cl_shirtH", E(0.018, (x, y, z) => Math.max(z > 0 ? -x : x, 0.03 - y)), BB, 0.042, d, { no: 1 });
  straps(B, "x2_cloS", d, { t: { k: "fold", on: "round", x: 0.125, c: "#7a3cc8" }, n: 8, d: 0.15, y1: -0.18 });
  put3(B.torso, "x2_cloJ", (x, y, z) => {
    const a = Math.atan2(x, z * 1.12) / 6.2832 * 8, b = Math.round(a) / 8 * 6.2832, q = 0.505;
    return sph2([Math.sin(b) * q, -0.18, Math.cos(b) * q / 1.12], 0.05)(x, y, z);
  }, [-0.75, -0.28, -0.68, 0.75, -0.07, 0.68], 0.03, GO, { g: 0.8, o: 0.016 });
  belt(B, "cl_shirtB", DK, GO, 0.16);
  both(B, "x2_cloD", m2(p2([[0.2, 0.74], [0.11, 0.51], [0.2, 0.28], [0.29, 0.51]])), [-0.32, 0.24, 0.32, 0.78], GO, { h: 0.045 });
  put3(B.torso, "x2_cloR", (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 10, r = H3(x / 1.12, z), t = tri(a + 0.5);
    const e = 0.3 + 0.26 * (1 - t);
    return RX(Math.abs(y - 0.9 + (r - 0.26) * 0.62) - 0.03, Math.max(r - e, 0.18 - r) * 0.6, 0.012) * 0.8;
  }, [-0.74, 0.6, -0.68, 0.74, 1.02, 0.68], 0.03, DK, { o: 0.016 });
  sleeve(B, "x2_cloP", d, -0.42, 0.09);
  cuff(B, "cl_shirtQ", GO, -0.47, -0.38, 0.07, { no: 1 });
};
I2["pol_shirt"] = (B) => {
  const c = "#1b2a5e", d = "#11152c";
  body(B, c);
  both(B, "x2_polV", p2([[-0.36, 0.8], [-0.2, 0.88], [0.2, 0.88], [0.36, 0.8], [0.42, 0.52], [0.36, 0.24], [-0.36, 0.24], [-0.42, 0.52]]), [-0.44, 0.2, 0.44, 0.9], d, { h: 0.045, st: 0.034 });
  print(B, "x2_polP", m2(p2([[0.05, 0.46], [0.17, 0.46], [0.17, 0.28], [0.05, 0.28]], 4e-3)), [-0.2, 0.24, 0.2, 0.5], "#2f3a66", 1, { h: 0.1, st: 0.026 });
  pcol(B, "x2_col", "#2a3f86", { h: 0.075 });
  belt(B, "pol_shirtB", "#0d0f1a", ST, 0.12);
  print(B, "x2_polS", t2(u2(star2(0.14, 0.055), c2(0, 0, 0.075)), -0.24, 0.62), [-0.4, 0.46, -0.08, 0.78], GO, 1, { h: 0.09, g: 0.8, st: 0.02 });
  print(B, "pol_shirtK", r2(0, 0.42, 0.4, 0.05, 4e-3), [-0.44, 0.34, 0.44, 0.5], WH, -1, { h: 0.075 });
  sleeve(B, "b2_slv", c);
  cuff(B, "b2_slt", d, -0.4, -0.31, 0.07, { no: 1 });
  print(B, "x2_polB", m2(p2([[0.18, 0.24], [0.36, 0.24], [0.36, 0.17], [0.18, 0.17]].map(([x, y]) => [x, y + 0.02]))), [-0.4, 0.14, 0.4, 0.3], "#a9b8d8", 1, { h: 0.11, g: 0.8, st: 0.022 });
};
var FO = (w, l, z0) => (x, z) => {
  const t = cl3((z - z0) / (l - z0));
  return ell2([0, 0, 0], [1, 1, 1]).length && H3(x / (1 + 0.12 * t), z - z0 - cl3(z - z0, 0, l - z0)) - w;
};
var upper = (o = 0, l = 0.36, w = 0.2, h = 0.2) => {
  const f = U2(0.1, ell2([0, 0, l - 0.13], [w + 0.015, h * 0.8, 0.27]), ell2([0, 0.05, -0.02], [w - 0.02, h, 0.21]));
  return (x, y, z) => Math.max(f(x, y, z) - o, -0.125 - y);
};
var shoe = (t, k, c, o = {}) => {
  const { l = 0.36, w = 0.2, h = 0.2, ...p } = o;
  put3(t, k, upper(0, l, w, h), [-w - 0.1, -0.19, -0.3, w + 0.1, h + 0.12, l + 0.22], 0.034, c, p);
};
var sole = (t, k, c, o = {}) => {
  const { l = 0.36, w = 0.2, y0 = -0.15, y1 = -0.05, e = 0.03, ...p } = o, f = FO(w + e, l - 0.06, -0.02);
  put3(t, k, (x, y, z) => RX(f(x, z), Math.max(y0 - y, y - y1), 0.03), [-w - 0.14, y0 - 0.07, -w - 0.14, w + 0.14, y1 + 0.07, l + w + 0.1], 0.034, c, p);
};
var onshoe = (t, k, f, b, c, o = {}) => {
  const { l = 0.36, w = 0.2, h = 0.2, up = 0.022, st: st2 = 0.024, ...p } = o, F = upper(0, l, w, h);
  put3(t, k, (x, y, z) => {
    const d = F(x, y, z);
    return Math.max(RX(d - up, f(x, y, z), 0.018), -0.05 - d) * 0.9;
  }, b, st2, c, { no: 1, ...p });
};
var shaft = (t, k, c, y0, y1, r0 = 0.19, r1 = 0.21, o = {}) => put3(t, k, (x, y, z) => RX(H3(x, z) - r0 - (r1 - r0) * cl3((y - y0) / (y1 - y0)), Math.max(y0 - y, y - y1), 0.03), [-r1 - 0.08, y0 - 0.07, -r1 - 0.08, r1 + 0.08, y1 + 0.07, r1 + 0.08], 0.034, c, o);
var cuffS = (t, k, c, y, r = 0.205, q = 0.045, o = {}) => put3(t, k, ring2(y, r, q), [-r - q - 0.06, y - q - 0.06, -r - q - 0.06, r + q + 0.06, y + q + 0.06, r + q + 0.06], 0.032, c, { o: 0.02, ...o });
var fin2 = (t, k, P, c, o = {}) => {
  const { x = 0.2, th = 0.034, st: st2 = 0.024, lean = 0.25, ...p } = o, Z2 = P.map((a) => a[0]), Y2 = P.map((a) => a[1]);
  put3(t, k, MIR2((X, y, z) => RX(poly2(P, z, y) - 4e-3, Math.abs(X - x - lean * (y - 0.05)) - th, 0.016) * 0.9), [-x - 0.3 * lean - 0.16, Math.min(...Y2) - 0.08, Math.min(...Z2) - 0.08, x + 0.3 * lean + 0.16, Math.max(...Y2) + 0.08, Math.max(...Z2) + 0.08], st2, c, p);
};
var tooth = (t, k, c, o = {}) => {
  const { l = 0.36, w = 0.2, y0 = -0.2, y1 = -0.05, e = 0.03, n = 7, d = 0.075, ...p } = o, f = FO(w + e, l - 0.06, -0.02);
  put3(t, k, (x, y, z) => RX(f(x, z), Math.max(y0 + d * (1 - tri(z * n)) - y, y - y1 - 0.1 * cl3(z - 0.22, 0, 0.4)), 0.018) * 0.8, [-w - 0.14, y0 - 0.07, -w - 0.14, w + 0.14, y1 + 0.14, l + w + 0.1], 0.03, c, p);
};
var toe = (t, k, c, z0 = 0.3, o = {}) => onshoe(t, k, (x, y, z) => (z0 + 1.1 * Math.abs(x) - z) * 0.7, [-0.32, -0.16, z0 - 0.1, 0.32, 0.24, 0.62], c, { up: 0.032, ...o });
var shin = (t, k, c, o = {}) => {
  const { y1 = 0.36, p = 0.14, w = 0.2, r = 0.245, ...q } = o;
  put3(t, k, (x, y, z) => {
    const a = Math.abs(Math.atan2(x, z)) * 0.25;
    return RX(Math.abs(H3(x, z) - r + 0.12 * a) - 0.026, Math.max(a - w, 0.02 + 0.25 * a - y, y - y1 - p + 0.9 * a) * 0.75, 0.02);
  }, [-0.34, -0.06, -0.1, 0.34, y1 + p + 0.08, 0.36], 0.03, c, q);
};
I2["cl_nose"] = (B) => {
  const h = G3(B.head, 0, 0, 0);
  put3(h, "cl_noseA", sph2([0, -0.225, 0.92], 0.175), [-0.24, -0.46, 0.7, 0.24, 0.02, 1.2], 0.034, "#c00c1e", { g: 1 });
  put3(h, "x2_nosS", (x, y, z) => Math.max(t2(star2(0.085, 0.035), 0, -0.21, 0.2)(x, y), Math.abs(H3(x, y + 0.225, z - 0.92) - 0.18) - 0.016, 0.95 - z), [-0.14, -0.36, 0.92, 0.14, -0.06, 1.16], 0.018, "#f5b01c", { no: 1, g: 0.6 });
};
I2["cl_shoes"] = (t, s) => {
  const c = s > 0 ? CR : "#43197e", d = s > 0 ? "#43197e" : CR, L2 = 0.56;
  shoe(t, "cl_shoesA2", c, { l: L2, w: 0.225, h: 0.2, g: 0.4 });
  tooth(t, "x2_clsS", GO, { l: L2 - 0.02, w: 0.235, e: 0.02, n: 6 });
  put3(t, "x2_clsT", chain2([[0, 0.02, L2 + 0.08], [0, 0.08, L2 + 0.22], [0, 0.24, L2 + 0.27], [0, 0.38, L2 + 0.17]], (t3) => 0.125 - 0.095 * t3), [-0.2, -0.18, L2 - 0.12, 0.2, 0.5, L2 + 0.45], 0.034, d, { g: 0.5 });
  put3(t, "x2_clsB", sph2([0, 0.41, L2 + 0.13], 0.075), [-0.15, 0.27, L2 - 0.03, 0.15, 0.55, L2 + 0.27], 0.03, GO, { g: 0.9 });
  shaft(t, "cl_shoesH", d, 0.02, 0.27, 0.2, 0.22);
  put3(t, "x2_clsC", (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 7, r = H3(x, z);
    return RX(Math.abs(y - 0.3 + (r - 0.2) * 0.75) - 0.04, Math.max(r - 0.25 - 0.13 * (1 - tri(a)), 0.17 - r) * 0.6, 0.012) * 0.8;
  }, [-0.46, 0.03, -0.46, 0.46, 0.42, 0.46], 0.026, DK, { o: 0.016 });
  onshoe(t, "x2_clsD", (x, y, z) => dia3(x, z - 0.34), [-0.2, 0, 0.14, 0.2, 0.34, 0.56], GO, { l: L2, w: 0.225, h: 0.2, up: 0.03 });
};
var dia3 = (x, z) => (Math.abs(x) * 1.7 + Math.abs(z) - 0.16) * 0.5;
I2["pol_hat"] = (B) => {
  const h = G3(B.head, 0, 0.4, -0.03);
  h.rotation.set(-0.1, 0, -0.05);
  const c = "#1b2a5e";
  put3(h, "pol_hatB", lathe2([[0.8, -0.06], [0.83, 0], [0.83, 0.2], [0.8, 0.24]]), [-0.95, -0.16, -0.95, 0.95, 0.34, 0.95], 0.045, "#0f1122");
  put3(h, "pol_hatC", (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 14;
    return RX(Math.abs(H3(x, z) - 0.835) - 0.04, Math.max((Math.abs(a - Math.round(a)) - 0.25) * 0.375, Math.abs(y - 0.09) - 0.09), 0.025);
  }, [-0.95, -0.08, -0.95, 0.95, 0.26, 0.95], 0.034, WH, { no: 1 });
  put3(h, "x2_phtT", U2(0.05, (x, y, z) => ell2([0, 0.42 + 0.3 * z, 0.02], [1.08, 0.15, 1.04])(x, y, z) * 0.82, ell2([0, 0.32, 0.05], [0.84, 0.18, 0.82])), [-1.22, -0.05, -1.15, 1.22, 1, 1.2], 0.046, c, { g: 0.3 });
  put3(h, "pol_hatV", INT2(0.03, (x, y, z) => Math.abs(y + 0.07 + 0.2 * x * x + 0.3 * (z - 0.6)) - 0.036, (x, y, z) => H3(x * 0.92, z - 0.55) - 0.62), [-0.8, -0.55, 0.3, 0.8, 0.25, 1.3], 0.036, "#0f1122", { g: 1 });
  const l = G3(h, 0, 0.44, 0.99);
  l.rotation.x = -0.05;
  const P = [[0, 0.24], [-0.1, 0.17], [-0.2, 0.2], [-0.18, -0.02], [0, -0.24], [0.18, -0.02], [0.2, 0.2], [0.1, 0.17]];
  put3(l, "pol_hatS", (x, y, z) => RX(poly2(P, x, y) - 0.01, Math.abs(z) - 0.06, 0.02), [-0.28, -0.32, -0.13, 0.28, 0.32, 0.13], 0.028, GO, { g: 0.9, o: 0.014 });
  put3(l, "pol_hatR", (x, y, z) => RX(star2(0.125, 0.05)(x, y), Math.abs(z) - 0.095, 0.015), [-0.18, -0.18, -0.15, 0.18, 0.18, 0.15], 0.022, "#1b2a5e", { no: 1, g: 0.5 });
  put3(l, "x2_phtW", MIR2((x, y, z) => RX(p2([[0.19, 0.1], [0.56, 0.2], [0.44, 0.09], [0.5, 0.06], [0.36, -0.01], [0.4, -0.05], [0.2, -0.08]])(x, y), Math.abs(z + 0.45 * x * x) - 0.045, 0.015) * 0.85), [-0.66, -0.16, -0.3, 0.66, 0.28, 0.12], 0.026, GO, { g: 0.8, o: 0.014 });
};
var calm = /* @__PURE__ */ new WeakMap();
var same = (m) => {
  let c = calm.get(m);
  if (!c) {
    c = m.clone();
    for (const k in m.uniforms) if (k !== "uIt") c.uniforms[k] = m.uniforms[k];
    c.uniforms.uIt.value.set(0, 0);
    calm.set(m, c);
  }
  return c;
};
var keep = (ids) => {
  for (const id of ids) {
    const f = I2[id], w = (...a) => {
      const R = [a[0] && a[0].root || a[0], ...a.slice(2)].map((n) => n && n.root || n).filter((n) => n && n.traverse), old = /* @__PURE__ */ new Set();
      for (const n of R) n.traverse((o) => old.add(o));
      const r = f(...a);
      for (const n of R) n.traverse((o) => {
        if (!old.has(o) && o.material && o.material.uniforms && o.material.uniforms.uIt.value.x > 0) o.material = same(o.material);
      });
      return r;
    };
    I2[id] = Object.assign(w, f);
  }
};
keep(["sh_raincoat", "sh_labcoat", "sh_banana", "socjersey", "battlevest", "catsuit"]);

// ../../home/user/f6/n3/items/b3-hats-eyes.js
import { T as T4, put as put4, G as G4, ITEM as I3 } from "../monkey.js";
import { sph as sph3, ell as ell3, cap as cap3, box as box3, tor as tor3, U as U3, SUB as SUB3, INT as INT3, OFF as OFF3, SHELL as SHELL3, MIR as MIR3, TR as TR3, chain as chain3, smin as smin3, cl as cl4 } from "../sdf.js";
import { ban as ban3, dome as dome3, lathe as lathe3, ring as ring3, gold as gold3 } from "../lib.js";
import { coat as coat3, skull as skull4 } from "../m16.js";
var S2 = Math.sin;
var C3 = Math.cos;
var H4 = Math.hypot;
var PI3 = Math.PI;
var bb2 = (y0, y1, e = 1.02) => [-e, y0, -e, e, y1, e + 0.03];
var RY = 0.2;
var RA = 0.1;
var rim = (z) => RY + RA * z;
var bowl = (o, d = 0) => INT3(0.03, skull4(o), (x, y, z) => rim(z) + d - y);
var hol = (f) => {
  const k = skull4(-0.06);
  return (x, y, z) => Math.max(f(x, y, z), -k(x, y, z));
};
var belt2 = (o, d, h) => hol(INT3(0.03, skull4(o), (x, y, z) => Math.abs(y - rim(z) - d) - h));
var over = (o, w, turn = 0, d = 0) => {
  const c = C3(turn), s = S2(turn);
  return hol(INT3(0.025, bowl(o, d), (x, y, z) => Math.abs(x * c - z * s) - w));
};
var on = (p, a, e, o) => {
  const f = skull4(o), d = [S2(a) * C3(e), S2(e), C3(a) * C3(e)];
  let lo = 0.2, hi = 1.8;
  for (let i = 0; i < 26; i++) {
    const m = (lo + hi) / 2;
    f(d[0] * m, d[1] * m, d[2] * m) < 0 ? lo = m : hi = m;
  }
  const q = d.map((v) => v * lo), E4 = 0.01, n = [0, 1, 2].map((k) => {
    const u = [...q], v = [...q];
    u[k] += E4;
    v[k] -= E4;
    return f(...u) - f(...v);
  }), l = H4(...n), g = G4(p, ...q);
  g.rotation.order = "YXZ";
  g.rotation.y = Math.atan2(n[0], n[2]);
  g.rotation.x = -Math.asin(n[1] / l);
  return g;
};
var onRim = (p, a, d, o) => {
  let lo = -0.6, hi = 1.2;
  const y = rim(C3(a) * 0.8) + d;
  let g;
  for (let i = 0; i < 14; i++) {
    const m = (lo + hi) / 2;
    g = on(p, a, m, o);
    p.remove(g);
    g.position.y < y ? lo = m : hi = m;
  }
  return on(p, a, lo, o);
};
var flat2 = (f, t, r = 0.012) => (x, y, z) => {
  const a = f(x, y) + r, b = Math.abs(z) - t + r;
  return H4(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r;
};
var pol = (P) => (x, y) => {
  let d = 1e9, s = 1;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j], ex = b[0] - a[0], ey = b[1] - a[1], wx = x - a[0], wy = y - a[1], t = cl4((wx * ex + wy * ey) / (ex * ex + ey * ey)), qx = wx - ex * t, qy = wy - ey * t;
    d = Math.min(d, qx * qx + qy * qy);
    const c1 = y >= a[1], c22 = y < b[1], c3 = ex * wy > ey * wx;
    if (c1 && c22 && c3 || !c1 && !c22 && !c3) s = -s;
  }
  return s * Math.sqrt(d);
};
var starP = (R, r, n = 5) => pol(Array.from({ length: n * 2 }, (_, i) => {
  const a = i * PI3 / n, q = i & 1 ? r : R;
  return [S2(a) * q, C3(a) * q];
}));
var stud = (p, k, r, c, o = {}) => put4(p, k, ell3([0, 0, 0], [r, r, r * 0.7]), [-r - 0.05, -r - 0.05, -r - 0.05, r + 0.05, r + 0.05, r + 0.05], 0.024, c, { g: 0.7, o: 0.012, ...o });
var gem = (p, k, w, h, c) => put4(p, k, (x, y, z) => (Math.abs(x) / w + Math.abs(y) / h + Math.abs(z) / (w * 0.8) - 1) * Math.min(w, h) * 0.55 - 8e-3, [-w - 0.06, -h - 0.06, -w - 0.06, w + 0.06, h + 0.06, w + 0.06], 0.022, c, { g: 0.9, o: 0.012 });
var strap2 = (p, k, c) => put4(p, k, hol(INT3(0.02, INT3(0.02, skull4(0.035), (x, y, z) => Math.abs(z - 0.3 + 0.1 * y) - 0.045), (x, y, z) => y - rim(z) - 0.03)), [-1, -1.2, -0.1, 1, 0.36, 0.75], 0.034, c, { o: 0.018 });
var horn = (P, r0, r1) => {
  const o = [];
  const n = P.length;
  for (let i = 0; i <= 20; i++) {
    const t = i / 20 * (n - 1), k = Math.min(n - 2, Math.floor(t)), u = t - k, a = P[Math.max(0, k - 1)], b = P[k], c = P[k + 1], d = P[Math.min(n - 1, k + 2)];
    o.push([0, 1, 2].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u * u * u)));
  }
  return chain3(o, (t) => r0 + (r1 - r0) * t);
};
var A3 = Math.abs;
var mx2 = Math.max;
var mn = Math.min;
var M2 = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) {
    const v = g(x, y, z);
    if (v < d) d = v;
  }
  return d;
};
var crease = (n, amp) => (x, z) => {
  const r = H4(x, z), v = Math.atan2(x, z) / 6.2832 * n;
  return amp * (1 - 2 * A3(v - Math.round(v))) * cl4((r - 0.08) * 3);
};
var fbowl = (o, n, amp) => {
  const c = crease(n, amp), k = skull4(0);
  return (x, y, z) => mx2(k(x, y, z) - o - c(x, z), rim(z) - y) * 0.9;
};
var bl = (a, b, w, th = 0.06, m = 0.32) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L2 = H4(dx, dy), ux = dx / L2, uy = dy / L2, z0 = a[2] || 0, z1 = b[2] || 0;
  return (x, y, z) => {
    const X = x - a[0], Y2 = y - a[1], s = (X * ux + Y2 * uy) / L2, v = A3(X * uy - Y2 * ux), t = cl4(s), p = t < m ? 0.55 + 0.45 * t / m : (1 - t) / (1 - m), W = w * p, Z2 = A3(z - z0 - (z1 - z0) * t);
    return mx2((v - W) * 0.86, (Z2 - th * (0.3 + 0.7 * p) * (1 - 0.75 * v / mx2(W, 0.02))) * 0.8, (s - 1) * L2, -s * L2) - 0.012;
  };
};
var spike = (p, k, h, w, c, o = {}) => put4(p, k, (x, y, z) => mx2((mx2(A3(x), A3(z)) * 0.55 + (A3(x) + A3(z)) * 0.42 - w * (1 - y / h)) * 0.8, -0.06 - y) - 6e-3, [-w - 0.06, -0.13, -w - 0.06, w + 0.06, h + 0.07, w + 0.06], o.h || 0.03, c, { g: 0.7, o: 0.022, ...o });
var brow = (h, k, c, o = {}) => {
  const s = skull4(o.o || 0.125), P = pol([[0, o.d ?? -0.1], [0.075, 0], [0.13, 0.17], [0.4, 0.27], [0.72, o.e ?? 0.33], [0.72, 0.44], [0.3, 0.42], [0, 0.52]]);
  return put4(h, k, (x, y, z) => mx2(s(x, y, z), -s(x, y, z) - 0.13, P(A3(x), y), 0.1 - z) * 0.9, [-0.86, -0.22, 0.02, 0.86, 0.62, 1.2], 0.03, c, { g: 0.7, o: 0.024, ...o.p });
};
var fwing = (p, k, L2) => L2.forEach(([q, z0, c], j) => {
  const F = [[0.16, 1.16], [0.4, 0.98], [0.58, 0.74], [0.66, 0.48], [0.62, 0.24]].map(([x, y], i) => bl([0.02 + 0.02 * i, 0.04 - 0.03 * i, z0], [x * q, y * q, z0 + (i & 1 ? 0.015 : -0.015)], 0.115, 0.06, 0.55));
  put4(p, k + j, M2(...F), [-0.16, -0.22, z0 - 0.14, 0.8, 1.26, z0 + 0.14], 0.03, c, { o: 0.018 });
});
var horn2 = (p, k, P, r0, r1, c, c22, B, t0 = 0.62) => {
  put4(p, k, horn(P, r0, r1), B, 0.04, c, { g: 0.35 });
  const n = P.length - 1, cut3 = Math.floor(t0 * n), Q7 = P.slice(cut3), t = cut3 / n;
  put4(p, k + "t", horn(Q7, r0 + (r1 - r0) * t + 0.03, r1 + 0.014), B, 0.034, c22, { g: 0.5, no: 1 });
};
var cutG = (p, k, w, h, c, rimc) => {
  if (rimc) put4(p, k + "r", flat2(pol([[0, h * 1.32], [w * 1.4, h * 0.35], [w * 1.4, -h * 0.35], [0, -h * 1.32], [-w * 1.4, -h * 0.35], [-w * 1.4, h * 0.35]]), 0.05), [-w * 1.4 - 0.06, -h * 1.32 - 0.06, -0.12, w * 1.4 + 0.06, h * 1.32 + 0.06, 0.12], 0.026, rimc, { g: 0.8, o: 0.018 });
  const g = G4(p, 0, 0, rimc ? 0.035 : 0);
  put4(g, k, (x, y, z) => mx2(A3(x) * 0.75 / w + A3(y) * 0.75 / h + A3(z) / (w * 0.75) - 1, A3(x) / w - 0.92, A3(y) / h - 0.92) * mn(w, h) * 0.55 - 6e-3, [-w - 0.05, -h - 0.05, -w - 0.05, w + 0.05, h + 0.05, w + 0.05], 0.024, c, { g: 1, no: rimc ? 1 : 0, o: 0.016 });
};
I3["hat_bandana"] = (B) => {
  const h = B.head;
  put4(h, "hat_bandana1", fbowl(0.045, 7, 0.03), bb2(0, 1), 0.044, "#b00d1c", { g: 0.1 });
  put4(h, "hat_bandana2", belt2(0.085, 0.04, 0.055), bb2(0, 0.48), 0.036, "#5f0b18", { no: 1 });
  const D = [], q = G4(h, 0, 0, 0);
  for (const [a, e] of [[0, 0.78], [0.7, 0.66], [-0.7, 0.66], [1.35, 0.74], [-1.35, 0.74], [2.05, 0.62], [-2.05, 0.62], [2.75, 0.74], [-2.75, 0.74], [0.4, 1.16], [-1.7, 1.14], [2.5, 1.18]]) {
    const g = on(q, a, e, 0.06), c = g.position.toArray(), X = new T4.Vector3(1, 0, 0).applyQuaternion(g.quaternion).toArray(), Y2 = new T4.Vector3(0, 1, 0).applyQuaternion(g.quaternion).toArray(), w = [0, 1, 2];
    D.push((x, y, z) => {
      const d = [x - c[0], y - c[1], z - c[2]], u = A3(w.reduce((n, i) => n + d[i] * X[i], 0)), v = A3(w.reduce((n, i) => n + d[i] * Y2[i], 0));
      return mx2((u / 0.085 + v / 0.115 - 1) * 0.066, H4(...d) - 0.2);
    });
  }
  h.remove(q);
  put4(h, "hat_bandana3", hol(INT3(6e-3, /* @__PURE__ */ ((f) => (x, y, z) => f(x, y, z) - 0.014)(fbowl(0.045, 7, 0.03)), M2(...D))), bb2(0.2, 1), 0.026, "#e6e4ee", { no: 1 });
  const k = G4(h, 0.06, 0.12, -0.95);
  put4(k, "hat_bandana4", M2(ell3([0, 0, 0], [0.13, 0.11, 0.11]), bl([0, 0, 0], [-0.62, -0.34, -0.1], 0.15, 0.055, 0.45), bl([0, 0, 0.02], [-0.44, -0.78, -0.02], 0.15, 0.055, 0.45), bl([0, 0, 0], [0.34, -0.5, -0.06], 0.12, 0.05, 0.4)), [-0.75, -0.9, -0.24, 0.48, 0.2, 0.2], 0.03, "#c3101f");
};
I3["hat_chef"] = (B) => {
  const h = G4(B.head, 0, 0.3, -0.02);
  h.rotation.set(-0.08, 0, -0.07);
  const pl = (R, n, a) => (x, z) => {
    const v = Math.atan2(x, z) / 6.2832 * n;
    return R + a * (1 - 2 * A3(v - Math.round(v)));
  };
  const b = pl(0.78, 14, 0.045);
  put4(h, "hat_chef1", (x, y, z) => mx2((H4(x, z) - b(x, z) - 0.03 * y) * 0.85, -y, y - 0.5), [-0.98, -0.08, -0.98, 0.98, 0.58, 0.98], 0.04, "#d3d9e8");
  put4(h, "hat_chef2", (x, y, z) => mx2(A3(H4(x, z) - 0.835) - 0.045, A3(y - 0.05) - 0.075), [-1, -0.1, -1, 1, 0.2, 1], 0.034, "#b3121f", { no: 1 });
  const f = pl(1, 9, 0.1);
  put4(h, "hat_chef3", (x, y, z) => {
    const r = H4(x, z), v = f(x, z), Y2 = y - 0.76 - 0.05 * x;
    return (H4(r / (0.9 * v), Y2 / 0.36) - 1) * 0.32;
  }, [-1.12, 0.3, -1.12, 1.12, 1.24, 1.12], 0.05, "#d9deeb");
  const g = G4(h, 0, 0.235, 0.9);
  g.rotation.x = -0.05;
  for (const s of [-1, 1]) {
    const n = G4(g, 0, 0, 0.02 * s);
    n.rotation.z = s * 1.08;
    put4(n, "hat_chef5", bl([0, -0.06, 0], [0, 0.46, -0.08], 0.1, 0.05, 0.45), [-0.18, -0.16, -0.18, 0.18, 0.54, 0.1], 0.024, "#6f7f9e", { g: 0.7, o: 0.014 });
    put4(n, "hat_chef6", cap3([0, -0.1, 0], [0, -0.26, 0], 0.036), [-0.1, -0.36, -0.1, 0.1, 0, 0.1], 0.022, "#3a2320", { o: 0.012 });
  }
  ban3(G4(g, 0, 0, 0.07), "hat_chef4", 0.24, 0.022);
};
var flower = (p, s, c, m) => {
  const g = G4(p, 0, 0, 0.06);
  g.scale.setScalar(s);
  put4(g, "hat_flowers2", M2(...[0, 1, 2, 3, 4, 5].map((i) => {
    const a = i * PI3 / 3;
    return bl([0, 0, 0], [S2(a) * 0.3, C3(a) * 0.3, 0.05], 0.092, 0.06, 0.5);
  })), [-0.36, -0.36, -0.12, 0.36, 0.36, 0.14], 0.028, c, { o: 0.022 });
  put4(g, "hat_flowers3", ell3([0, 0, 0.055], [0.08, 0.08, 0.06]), [-0.14, -0.14, -0.06, 0.14, 0.14, 0.17], 0.026, m, { no: 1, g: 0.5 });
};
I3["hat_flowers"] = (B) => {
  const h = B.head;
  put4(h, "hat_flowers1", hol(U3(0.02, INT3(0.02, skull4(0.095), (x, y, z) => A3(y - 0.36 - 0.05 * z + 0.05 * S2(Math.atan2(x, z) * 7)) - 0.045), INT3(0.02, skull4(0.095), (x, y, z) => A3(y - 0.36 - 0.05 * z - 0.05 * S2(Math.atan2(x, z) * 7)) - 0.045))), bb2(0.15, 0.6), 0.034, "#4a2e22");
  const L2 = [["#e01055", "#ffd23f", 1.12], ["#ff7a12", "#5a1c08", 0.95], ["#f4f1ff", "#ffb81c", 0.9], ["#6f2be0", "#ffe27a", 1.05], ["#ffc61a", "#b8380f", 0.95]];
  for (let i = 0; i < 12; i++) {
    const a = i * PI3 / 6, [c, m, s] = L2[[0, 1, 2, 3, 4, 0, 2, 1, 0, 3, 4, 2][i]];
    const g = onRim(h, a, 0.13 + 0.06 * (i & 1), 0.07);
    const l = G4(g, 0, 0, 0);
    l.rotation.z = i & 1 ? 0.5 : -0.5;
    put4(l, "hat_flowers4", M2(bl([0, 0, 0], [0.12, 0.46, 0.04], 0.08, 0.045, 0.4), bl([0, 0, 0], [-0.16, -0.34, 0.05], 0.07, 0.045, 0.4)), [-0.28, -0.42, -0.1, 0.24, 0.54, 0.14], 0.03, "#1e7a34", { o: 0.018 });
    flower(g, s, c, m);
  }
};
I3["hat_viking"] = (B) => {
  const h = B.head, St = "#8593b0", D = "#4a2a1c";
  put4(h, "hat_viking1", fbowl(0.055, 8, 0.04), bb2(0, 1.02), 0.046, St, { g: 0.7 });
  put4(h, "hat_viking2", belt2(0.115, 0.05, 0.085), bb2(-0.05, 0.48, 1.06), 0.038, D, { g: 0.2 });
  put4(h, "hat_viking3", over(0.135, 0.06), [-0.2, 0.1, -1.1, 0.2, 1.08, 1.1], 0.034, "#5c6886", { g: 0.7 });
  brow(h, "hat_viking4", "#a9b6d0", { d: -0.13 });
  for (const e of [0.72, 1.05, 1.4, 1.8]) spike(rotX(on(h, 0, e, 0.12)), "hat_viking8", 0.17, 0.065, "#c9d4ea");
  for (let i = 1; i < 8; i++) stud(onRim(h, i * PI3 / 4, 0.05, 0.12), "hat_viking5", 0.05, "#d8962a", { no: 1 });
  for (const s of [-1, 1]) {
    const g = G4(h, s * 0.84, 0.32, -0.02);
    g.scale.x = s * 0.95;
    horn2(g, "hat_viking6", [[-0.08, -0.02, 0], [0.24, -0.03, 0.02], [0.52, 0.16, 0.05], [0.62, 0.52, 0.05], [0.46, 0.98, 0]], 0.215, 0.012, "#e9d6ac", "#3a2620", [-0.35, -0.34, -0.32, 0.92, 1.1, 0.36], 0.7);
    put4(g, "hat_viking7", M2(TR3(tor3([0, 0, 0], 0.205, 0.06), [0.1, -0.02, 0], [0, 0, -1.5]), TR3(tor3([0, 0, 0], 0.185, 0.04), [0.24, 0, 0.02], [0, 0, -1.25])), [-0.05, -0.32, -0.32, 0.42, 0.32, 0.32], 0.032, "#c07c1a", { g: 0.8 });
  }
};
function rotX(g) {
  const n = G4(g, 0, 0, 0);
  n.rotation.x = PI3 / 2;
  return n;
}
I3["hat_jester"] = (B) => {
  const h = B.head, R = "#c20f2a", V2 = "#4a1aa0", Y2 = "#f0a818";
  for (const s of [-1, 1]) put4(h, "hat_jester1" + s, INT3(8e-3, bowl(0.06), (x) => -s * x), bb2(0, 1), 0.048, s < 0 ? R : V2);
  put4(h, "hat_jester2", hol((x, y, z) => {
    const v = Math.atan2(x, z) / 6.2832 * 12, t = 1 - 2 * A3(v - Math.round(v));
    return mx2(skull4(0.12)(x, y, z), y - rim(z) - 0.1 - 0.17 * t, rim(z) - 0.03 - 0.07 * t - y) * 0.8;
  }), bb2(-0.06, 0.62, 1.07), 0.034, Y2, { g: 0.8, o: 0.022 });
  for (let i = 0; i < 6; i++) cutG(onRim(h, i * PI3 / 3, 0.07, 0.12), "hat_jester3", 0.07, 0.1, i & 1 ? "#12b8ff" : "#ff2d4a");
  const bell = (g, x, y, z) => {
    const b = G4(g, x, y, z);
    put4(b, "hat_jester6", (x2, y2, z2) => mx2(A3(x2) + A3(y2) * 0.8 + A3(z2), H4(x2, y2, z2) * 1.25) * 0.62 - 0.105, [-0.24, -0.27, -0.24, 0.24, 0.27, 0.24], 0.03, Y2, { g: 0.8 });
    put4(b, "hat_jester7", box3([0, -0.03, 0], [0.152, 0.02, 0.152], 0.01), [-0.21, -0.1, -0.21, 0.21, 0.04, 0.21], 0.024, "#4a1d08", { no: 1 });
  };
  for (const s of [-1, 1]) {
    const g = G4(h, 0, 0, 0);
    g.scale.x = s;
    const P = [[0.26, 0.58, 0], [0.6, 1.02, 0], [1.06, 1.06, 0], [1.34, 0.66, 0], [1.32, 0.28, 0.02]], f2 = horn(P, 0.36, 0.035);
    put4(g, "hat_jester4", (x, y, z) => f2(x, y, z * 1) + 0.05 * cl4(A3(z) * 3) - 0.02, [-0.2, 0.1, -0.45, 1.6, 1.5, 0.45], 0.044, s < 0 ? R : V2);
    put4(g, "hat_jester8", (x, y, z) => mx2(f2(x, y, z) - 0.03, A3(z) - 0.03), [-0.2, 0.1, -0.12, 1.62, 1.52, 0.12], 0.03, Y2, { g: 0.6, no: 1 });
    bell(g, 1.31, 0.12, 0.02);
  }
  const f = horn([[0, 0.6, -0.08], [-0.04, 1.12, -0.1], [0.1, 1.42, -0.04], [0.42, 1.36, 0.06]], 0.38, 0.035);
  put4(h, "hat_jester5", f, [-0.5, 0.3, -0.55, 0.62, 1.62, 0.42], 0.046, V2);
  bell(h, 0.5, 1.26, 0.08);
};
I3["hat_samurai"] = (B) => {
  const h = B.head, K4 = "#1b1a26", R = "#b80f1d", Y2 = "#f2ac1c";
  put4(h, "hat_samurai1", fbowl(0.055, 12, 0.04), bb2(0, 1.02), 0.042, K4, { g: 0.5 });
  put4(h, "hat_samurai4", belt2(0.12, 0.06, 0.095), bb2(-0.02, 0.5, 1.08), 0.04, R, { g: 0.5 });
  brow(h, "hat_samurai2", R, { d: -0.02, e: 0.36, o: 0.14 });
  spike(rotX(on(h, 0, PI3 / 2, 0.09)), "hat_samurai3", 0.26, 0.11, Y2);
  const pl = (i, e, y1, y2) => (x, y, z) => {
    const r = H4(x, z + 0.05), a = A3(Math.atan2(x, -(z + 0.05))), y0 = 0.13 - 0.21 * i, t = (y0 - y) / 0.24, lift = 0.16 * mx2(0, a - 0.62);
    return mx2(A3(r - 0.96 - 0.1 * i - 0.2 * t) - 0.04 - e, y - y0 + y1, y0 - 0.25 + y2 - y + lift, (a - 1.16) * r) * 0.78;
  };
  put4(h, "hat_samurai5", M2(pl(0, 0, 0, 0), pl(1, 0, 0, 0), pl(2, 0, 0, 0)), [-1.55, -0.68, -1.6, 1.55, 0.22, 0.12], 0.04, K4, { g: 0.45, t: { k: "plates", on: "round", x: 0.2, y: 0.21, c: "#c8162a" } });
  put4(h, "hat_samurai6", M2(pl(0, 0.016, 0.185, -0.012), pl(1, 0.016, 0.185, -0.012), pl(2, 0.016, 0.185, -0.012)), [-1.56, -0.7, -1.62, 1.56, 0.05, 0.12], 0.032, R, { no: 1, g: 0.4 });
  for (const s of [-1, 1]) {
    const g = G4(h, s * 1.02, 0.24, 0.4);
    g.scale.x = s;
    g.rotation.set(-0.05, s * 0.55, -s * 0.18);
    const P = [[-0.18, -0.2], [-0.2, 0.22], [0.1, 0.26], [0.46, 0.44], [0.32, 0.04], [0.2, -0.24]];
    put4(g, "hat_samurai7", flat2(pol(P), 0.05), [-0.3, -0.34, -0.12, 0.56, 0.54, 0.12], 0.03, R, { g: 0.5 });
    put4(g, "hat_samurai8", flat2(pol(P.map(([a, b]) => [a * 0.66 + 0.02, b * 0.66])), 0.075), [-0.24, -0.26, -0.14, 0.42, 0.4, 0.14], 0.028, K4, { no: 1, g: 0.5 });
    cutG(G4(g, 0.02, 0, 0.09), "hat_samurai9", 0.065, 0.09, Y2);
  }
  const c = G4(h, 0, 0.4, 0.97);
  c.rotation.x = -0.16;
  for (const s of [-1, 1]) {
    const g = G4(c, 0, 0, 0);
    g.scale.x = s;
    put4(g, "hat_samuraiA", M2(bl([0, 0, 0], [0.46, 0.36, 0], 0.115, 0.065, 0.55), bl([0.34, 0.2, 0], [0.62, 1.02, -0.1], 0.125, 0.065, 0.22)), [-0.12, -0.14, -0.22, 0.74, 1.1, 0.12], 0.03, Y2, { g: 0.8, o: 0.02 });
  }
  cutG(G4(c, 0, 0.02, 0.06), "hat_samuraiB", 0.115, 0.15, "#ff1f35", Y2);
};
I3["hat_thor"] = (B) => {
  const h = B.head, Y2 = "#f5b92e", St = "#8d9dbd", Go = "#f0a81c";
  const L2 = [];
  for (let i = 0; i < 11; i++) {
    const a = PI3 + (i - 5) * 0.235, l = i & 1 ? 0.78 : 1.1;
    L2.push(horn([[S2(a) * 0.72, 0.12, C3(a) * 0.72], [S2(a) * 0.95, -0.3, C3(a) * 0.92], [S2(a) * 1.05, -l, C3(a) * 1.02]], 0.17, 0.012));
  }
  put4(h, "hat_thor1", U3(0.02, ...L2), [-1.3, -1.2, -1.3, 1.3, 0.35, 0.3], 0.044, Y2);
  const br = [0, 1, 2].map((j) => chain3(Array.from({ length: 15 }, (_, i) => {
    const t = i * 0.55 + j * 2.094;
    return [S2(t) * 0.095, 0.04 - 0.071 * i, S2(t * 2) * 0.045];
  }), (u) => 0.088 - 0.018 * u));
  br.push(cap3([0, -0.94, 0], [0, -1.26, 0], 0.09, 0.012));
  for (const s of [-1, 1]) {
    const g = G4(h, s * 0.82, 0.02, 0.42);
    g.rotation.z = s * 0.06;
    put4(g, "hat_thor2", M2(...br), [-0.25, -1.36, -0.24, 0.25, 0.2, 0.24], 0.032, Y2);
    put4(g, "hat_thor3", M2(ring3(-0.94, 0.075, 0.05), ring3(-0.12, 0.105, 0.045)), [-0.2, -1.04, -0.2, 0.2, 0, 0.2], 0.028, "#7d8db0", { g: 0.7, no: 1 });
  }
  put4(h, "hat_thor4", fbowl(0.06, 8, 0.045), bb2(0, 1.02), 0.044, St, { g: 0.8 });
  put4(h, "hat_thor5", over(0.135, 0.06), [-0.2, 0.1, -1.1, 0.2, 1.07, 1.1], 0.034, Go, { g: 0.8 });
  put4(h, "hat_thor7", belt2(0.115, 0.06, 0.085), bb2(-0.02, 0.5, 1.08), 0.04, "#1d3a78", { g: 0.5 });
  brow(h, "hat_thor9", Go, { d: -0.13, o: 0.135 });
  for (let i = 1; i < 6; i++) cutG(onRim(h, i * PI3 / 3, 0.06, 0.13), "hat_thor8", 0.045, 0.075, "#6fe0ff");
  for (const s of [-1, 1]) {
    const g = G4(h, s * 0.86, 0.32, -0.02);
    g.scale.set(s * 0.86, 0.88, 1);
    g.rotation.y = s * 0.14;
    fwing(g, "hat_thorA", [[1, -0.05, "#7f97cc"], [0.76, 0.06, "#ffffff"]]);
    cutG(G4(g, 0.05, 0.03, 0.13), "hat_thorB", 0.085, 0.11, "#6fe0ff", Go);
  }
};
I3["cap"] = (B) => {
  const h = B.head, R = "#c3101f", K4 = "#1b1c28";
  put4(h, "cap1", fbowl(0.055, 6, 0.035), bb2(0, 1.02), 0.044, R);
  put4(h, "cap2", INT3(0.02, (x, y, z) => A3(y - rim(0.8) - 0 + 0.1 * x * x + 0.05 * (z - 0.8)) - 0.04, (x, y, z) => mx2(H4(x * 1, z - 0.55) - 0.86, z - 1.36, A3(x) - 0.78)), [-0.9, 0, 0.2, 0.9, 0.42, 1.48], 0.034, K4, { g: 0.3 });
  put4(h, "cap3", belt2(0.082, 0.03, 0.035), bb2(0, 0.42), 0.032, K4, { no: 1 });
  stud(on(h, 0, PI3 / 2, 0.07), "cap4", 0.1, K4);
  const g = on(h, 0, 0.62, 0.075);
  const P = [[-0.3, 0.2], [-0.12, 0.17], [0, 0.27], [0.12, 0.17], [0.3, 0.2], [0.24, -0.1], [0, -0.26], [-0.24, -0.1]];
  put4(g, "cap5", flat2(pol(P), 0.05), [-0.37, -0.33, -0.12, 0.37, 0.34, 0.12], 0.028, "#f0a41a", { g: 0.8, o: 0.016 });
  put4(g, "cap7", flat2(pol(P.map(([x, y]) => [x * 0.82, y * 0.8])), 0.065), [-0.31, -0.28, -0.13, 0.31, 0.29, 0.13], 0.026, K4, { no: 1 });
  ban3(G4(g, 0, -0.03, 0.14), "cap6", 0.36, 0.026);
};
I3["party"] = (B) => {
  const h = G4(B.head, 0.04, 0.48, -0.02);
  h.rotation.set(-0.08, 0, -0.12);
  const V2 = "#43129c", R = (y) => 0.62 - 0.52 * y, nn = 8, zz = (x, z) => {
    const v = Math.atan2(x, z) / 6.2832 * nn;
    return A3(v - Math.round(v)) * 2;
  };
  const cone3 = (o) => (x, y, z) => mx2((H4(x, z) * (1 - 0.05 * zz(x, z)) - R(y) - o) * 0.86, -y, y - 1.12);
  put4(h, "party1", cone3(0), [-0.76, -0.08, -0.76, 0.76, 1.2, 0.76], 0.042, V2, { g: 0.3 });
  put4(h, "party2", (x, y, z) => {
    const t = 0.13 * zz(x, z) * cl4(1.2 - y), q = (y - t + 0.04) / 0.27;
    return mx2(cone3(0.026)(x, y, z), (A3(q - Math.round(q)) * 0.27 - 0.058) * 0.8, 0.04 - y);
  }, [-0.78, -0.02, -0.78, 0.78, 1.2, 0.78], 0.032, "#ffc61a", { no: 1, g: 0.6 });
  put4(h, "party3", M2(...Array.from({ length: 12 }, (_, i) => {
    const a = i * PI3 / 6;
    return cap3([S2(a) * 0.58, 0.02, C3(a) * 0.58], [S2(a) * 0.84, -0.1, C3(a) * 0.84], 0.105, 0.012);
  })), [-0.95, -0.24, -0.95, 0.95, 0.2, 0.95], 0.034, "#d3107a");
  put4(G4(h, 0, 1.16, 0), "party4", M2(...Array.from({ length: 14 }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / 14, r = Math.sqrt(1 - y * y), a = i * 2.4;
    return cap3([0, 0, 0], [S2(a) * r * 0.27, y * 0.27, C3(a) * r * 0.27], 0.085, 0.01);
  })), [-0.34, -0.34, -0.34, 0.34, 0.34, 0.34], 0.03, "#d3107a");
};
I3["cowboy"] = (B) => {
  const h = G4(B.head, 0, 0.38, -0.03);
  h.rotation.set(-0.08, 0, -0.05);
  const D = "#5a2c14", L2 = "#7a3f1c", w = (f) => (x, y, z) => f(x, y - 0.44 * x * x * (1 - 0.12 * x * x) + 0.16 * z * z * (z > 0 ? 1 : 0.6), z) * 0.68;
  put4(h, "cowboy1", w((x, y, z) => H4(mx2(H4(x, z * (z > 0 ? 1.02 : 1.22)) - 1.12, 0), y) - 0.055), [-1.25, -0.32, -1.1, 1.25, 0.72, 1.25], 0.038, L2);
  const fr2 = (x, y, z) => (H4(x / (0.8 - 0.1 * cl4(y)), z / (0.76 - 0.14 * cl4(y))) - 1) * 0.7;
  const so = (a, b, k) => {
    const q = mx2(k - A3(a - b), 0) / k;
    return mx2(a, b) + q * q * k * 0.25;
  };
  put4(h, "cowboy2", (x, y, z) => mx2(-0.05 - y, so(so(fr2(x, y, z), (y - 0.88 - 0.06 * z + 0.3 * Math.exp(-(x * x) / 0.03) * cl4(1.2 - z * 0.6)) * 0.72, 0.13), A3(x) * 0.55 + z * 0.75 + y * 0.42 - 0.86, 0.1)), [-0.95, -0.12, -0.9, 0.95, 1.02, 0.9], 0.042, "#8f4d22");
  put4(h, "cowboy3", (x, y, z) => mx2(fr2(x, y, z) - 0.035, A3(y - 0.15) - 0.085), [-0.98, 0, -0.95, 0.98, 0.32, 0.95], 0.034, "#1d1418", { no: 1 });
  for (const a of [0.75, -0.75, 1.5, -1.5, 2.3, -2.3]) put4(G4(h, S2(a) * 0.835, 0.15, C3(a) * 0.79), "cowboy5", ell3([0, 0, 0], [0.05, 0.05, 0.05]), [-0.1, -0.1, -0.1, 0.1, 0.1, 0.1], 0.022, "#cfd9ec", { g: 0.8, no: 1 });
  const g = G4(h, 0, 0.22, 0.8);
  put4(g, "cowboy4", (x, y, z) => {
    const f = starP(0.27, 0.105)(x, y);
    return mx2(f, A3(z) - 0.035 - 0.3 * mx2(0, -f)) * 0.75;
  }, [-0.32, -0.3, -0.14, 0.32, 0.33, 0.14], 0.022, "#dbe4f4", { g: 0.9, o: 0.016 });
};
I3["phones"] = (B) => {
  const h = B.head, K4 = "#1a1b27", R = "#e3142b", arc = (r, n = 20) => Array.from({ length: n + 1 }, (_, i) => {
    const a = -0.02 + (PI3 + 0.04) * i / n;
    return [C3(a) * r, S2(a) * r * 0.975 - 0.06, -0.06];
  });
  const bar2 = (r, hw, hz) => (x, y, z) => mx2(A3(H4(x, (y + 0.06) / 0.975) - r) - hw, A3(z + 0.06) - hz, -0.1 - y);
  put4(h, "phones1", bar2(1.14, 0.055, 0.12), [-1.32, -0.2, -0.3, 1.32, 1.2, 0.18], 0.038, K4, { g: 0.6 });
  put4(h, "phones2", bar2(1.185, 0.03, 0.055), [-1.34, -0.2, -0.2, 1.34, 1.24, 0.1], 0.03, R, { g: 0.5, no: 1 });
  const hex = (r, x0, x1, b) => (x, y, z) => {
    const Y2 = A3(y), Z2 = A3(z), d = mx2(Z2 * 0.866 + Y2 * 0.5, Y2);
    return mx2(d - r + b * mx2(0, x - x1 + 0.1), x - x1, x0 - x) * 0.85;
  };
  for (const s of [-1, 1]) {
    const e = G4(h, s * 1.1, -0.2, -0.06);
    e.scale.x = s;
    e.rotation.y = -s * 0.12;
    put4(e, "phones3", hex(0.42, -0.24, 0.13, 0.6), [-0.32, -0.52, -0.57, 0.24, 0.52, 0.57], 0.038, K4, { g: 0.5 });
    put4(e, "phones4", hex(0.31, 0.05, 0.24, 0.8), [-0.04, -0.42, -0.45, 0.33, 0.42, 0.45], 0.032, R, { g: 0.7 });
    put4(e, "phones5", hex(0.18, 0.1, 0.28, 0.8), [0.02, -0.27, -0.3, 0.36, 0.27, 0.3], 0.026, K4, { no: 1, g: 0.7 });
    for (const [y, z] of [[0.44, 0.02], [0.36, -0.24]]) {
      const n = G4(e, 0.05, y * 0.8, z);
      n.rotation.x = -z * 1.6;
      spike(n, "phones6", 0.34, 0.075, R);
    }
  }
};
I3["phones"].hair = 1;
var spires = (R, n, hi, lo, w = 0.055) => (x, y, z) => {
  const r = H4(x, z), v = Math.atan2(x, z) / 6.2832 * n, i = Math.round(v), t = 1 - 2 * A3(v - i), T15 = (i % 2 + 2) % 2 ? lo : hi, top2 = 0.17 + T15 * Math.pow(mx2(0, t), 1.7), k = t * 0.045;
  return mx2(A3(r - R - y * 0.16) - (w + k - 0.02) * cl4(0.22 + (0.17 + T15 - y) * 1.7), (y - top2) * 0.45, -y - 0.1) * 0.8;
};
I3["crown"] = (B) => {
  const h = G4(B.head, 0, 0.4, -0.02);
  h.rotation.set(-0.08, 0, -0.08);
  put4(h, "crown1", spires(0.79, 10, 0.66, 0.3), [-1.08, -0.18, -1.08, 1.08, 0.92, 1.08], 0.03, "#f0a41a", { g: 0.9, o: 0.022 });
  put4(h, "crown2", (x, y, z) => {
    const c = crease(10, 0.1)(x, z);
    return (H4(H4(x, z) / (0.72 + c * 0.3), y / (0.5 + c)) - 1) * 0.45;
  }, [-0.85, -0.08, -0.85, 0.85, 0.66, 0.85], 0.046, "#8f0c2c");
  put4(h, "crown3", M2(ring3(-0.06, 0.825, 0.045), ring3(0.1, 0.84, 0.03)), [-0.98, -0.15, -0.98, 0.98, 0.2, 0.98], 0.03, "#ffd564", { g: 0.8, no: 1 });
  for (let i = 0; i < 10; i++) {
    const a = i * PI3 / 5, g = G4(h, S2(a) * 0.875, i & 1 ? 0.02 : 0.24, C3(a) * 0.875);
    g.rotation.y = a;
    i & 1 ? cutG(g, "crown5", 0.05, 0.05, "#1f7bff") : cutG(g, "crown4", 0.085, 0.15, i ? "#ff1f3f" : "#ff1f3f");
  }
};
I3["explorer"] = (B) => {
  const h = B.head, L2 = "#8f6c34";
  put4(h, "explorer1", M2(fbowl(0.065, 6, 0.045), (x, y, z) => {
    const r = H4(x, z / 0.98);
    return (H4(mx2(r - 1.14, 0), y - rim(z) - 0.02 + 0.34 * mx2(0, r - 0.78) - 0.05 * x * x) - 0.052) * 0.85;
  }), [-1.27, -0.16, -1.24, 1.27, 1.04, 1.24], 0.042, L2);
  put4(h, "explorer2", belt2(0.125, 0.13, 0.08), bb2(0.1, 0.55, 1.08), 0.036, "#33190f", { no: 1, g: 0.2 });
  spike(rotX(on(h, 0, PI3 / 2, 0.09)), "explorer4", 0.15, 0.1, "#d8962a");
  for (const a of [-1.15, -0.88, -0.61, 0.61, 0.88, 1.15]) {
    const g = onRim(h, a, 0.1, 0.14);
    g.rotation.x = 0;
    const n2 = G4(g, 0, 0, 0.02);
    n2.rotation.x = PI3;
    put4(n2, "explorer3", cap3([0, -0.04, 0], [0, 0.2, -0.01], 0.058, 8e-3), [-0.12, -0.16, -0.12, 0.12, 0.27, 0.12], 0.024, "#f6ecd2", { g: 0.4, o: 0.016 });
  }
  const b = onRim(h, 0, 0.13, 0.14);
  put4(b, "explorer5", SUB3(5e-3, flat2(pol([[-0.19, 0], [-0.12, 0.14], [0.12, 0.14], [0.19, 0], [0.12, -0.14], [-0.12, -0.14]]), 0.05), box3([0, 0, 0], [0.075, 0.055, 0.2], 0.01)), [-0.26, -0.21, -0.12, 0.26, 0.21, 0.12], 0.024, "#e8a226", { g: 0.8, o: 0.016 });
  const f = onRim(h, 1.75, 0.16, 0.13);
  f.rotation.x = 0;
  const n = G4(f, 0, 0, 0.03);
  n.rotation.z = -0;
  put4(n, "explorer6", M2(bl([0, -0.05, 0], [0.3, 0.72, -0.02], 0.11, 0.045, 0.5), bl([0, -0.05, 0.03], [0.08, 0.6, 0.03], 0.09, 0.045, 0.5)), [-0.14, -0.16, -0.12, 0.42, 0.8, 0.12], 0.03, "#a3151f", { o: 0.018 });
};
I3["capthat"] = (B) => {
  const h = G4(B.head, 0, 0.32, -0.03);
  h.rotation.set(-0.12, 0, -0.05);
  const K4 = "#131c40", Go = "#f2ac1c";
  put4(h, "capthat1", lathe3([[0.83, -0.06], [0.85, 0.26]]), [-1, -0.15, -1, 1, 0.35, 1], 0.044, K4, { g: 0.3 });
  put4(h, "capthat2", (x, y, z) => {
    const r = H4(x, z), a = y - 0.42 - 0.24 * mx2(0, z) * cl4(1 - A3(x) * 0.5);
    return mx2(r * 0.8 + A3(a) * 1.05 - 0.92, A3(a) - 0.2 - 0.08 * cl4(1 - r), 0.21 - y) * 0.72;
  }, [-1.26, 0.1, -1.26, 1.26, 1, 1.26], 0.044, "#d6dcea");
  put4(h, "capthat3", M2(ring3(0.07, 0.872, 0.034), ring3(0.2, 0.88, 0.034)), [-1, -0.02, -1, 1, 0.3, 1], 0.03, Go, { g: 0.8, no: 1 });
  const vs = (o) => (x, y, z) => mx2(A3(y + 0.05 + 0.2 * x * x + 0.3 * (z - 0.75)) - 0.04 - o, H4(x * 0.95, z - 0.6) - 0.7);
  put4(h, "capthat4", vs(0), [-0.88, -0.5, 0.3, 0.88, 0.2, 1.42], 0.034, "#0f1020", { g: 0.9 });
  put4(h, "capthat7", (x, y, z) => {
    const r = H4(x * 0.95, z - 0.6);
    return mx2(vs(0.014)(x, y, z), A3(r - 0.6 + 0.045 * A3(S2(Math.atan2(x, z - 0.6) * 12))) - 0.04, A3(x) - 0.56);
  }, [-0.8, -0.45, 0.6, 0.8, 0.2, 1.42], 0.024, Go, { g: 0.8, no: 1 });
  const g = G4(h, 0, 0.44, 0.98);
  g.rotation.x = -0.14;
  for (const s of [-1, 1]) {
    const n = G4(g, 0, -0.03, 0);
    n.scale.x = s;
    put4(n, "capthat5", M2(bl([0.05, -0.1, 0], [0.52, 0.3, -0.14], 0.085, 0.045, 0.5), bl([0.05, -0.12, 0], [0.5, 0.1, -0.14], 0.08, 0.045, 0.5), bl([0.05, -0.14, 0], [0.4, -0.08, -0.1], 0.07, 0.045, 0.5)), [-0.08, -0.26, -0.24, 0.6, 0.38, 0.1], 0.026, Go, { g: 0.8, o: 0.016 });
  }
  put4(g, "capthat8", flat2(pol([[0, 0.3], [0.2, 0.18], [0.18, -0.12], [0, -0.3], [-0.18, -0.12], [-0.2, 0.18]]), 0.06), [-0.27, -0.37, -0.14, 0.27, 0.37, 0.14], 0.028, K4, { g: 0.5, o: 0.018 });
  put4(G4(g, 0, -0.01, 0.085), "capthat6", M2(bl([0, 0.14, 0], [0, -0.22, 0], 0.045, 0.04, 0.2), bl([-0.11, 0.06, 0], [0.11, 0.06, 0], 0.03, 0.04, 0.5), TR3(tor3([0, 0, 0], 0.045, 0.022), [0, 0.17, 0], [PI3 / 2, 0, 0]), bl([0, -0.17, 0], [-0.17, -0.02, 0], 0.055, 0.04, 0.3), bl([0, -0.17, 0], [0.17, -0.02, 0], 0.055, 0.04, 0.3)), [-0.24, -0.3, -0.09, 0.24, 0.28, 0.09], 0.019, "#ffd23f", { g: 0.7, no: 1 });
};
var rimB = (h, k, c) => put4(h, k, M2(belt2(0.115, 0.03, 0.055), hol(INT3(0.01, skull4(0.155), (x, y, z) => A3(y - rim(z)) - 0.026))), bb2(-0.02, 0.45, 1.1), 0.036, c, { g: 0.8 });
var crest = (h, k, c, w, H0, n) => {
  const s = skull4(0);
  return put4(h, k, (x, y, z) => {
    const a = Math.atan2(y - 0.1, z), v = a / PI3 * n + 0.5, t = 1 - 2 * A3(v - Math.round(v)), d = s(x, y, z);
    return mx2(d - 0.1 - H0 * (0.35 + 0.65 * t) * S2(cl4(a / PI3, 0, 1) * PI3), A3(x) - w * cl4(1.25 - (d - 0.05) * 2.4, 0.35, 1), -d - 0.05, rim(z) - y) * 0.62;
  }, [-w - 0.06, 0.1, -1.42, w + 0.06, 1.42, 1.42], 0.034, c, { g: 0.8, o: 0.022 });
};
I3["cannonhelmet"] = (B) => {
  const h = B.head, Go = "#f0a41a";
  put4(h, "cannonhelmet1", fbowl(0.055, 8, 0.045), bb2(0, 1.02), 0.044, "#f0a010", { g: 0.5 });
  put4(h, "cannonhelmet2", hol(INT3(6e-3, /* @__PURE__ */ ((f) => (x, y, z) => f(x, y, z) - 0.016)(fbowl(0.055, 8, 0.045)), (x, y, z) => -C3(Math.atan2(x, z) * 4) * mx2(0.05, H4(x, z)) * 0.25)), bb2(0.1, 1.05), 0.034, "#b00d1e", { g: 0.5, no: 1 });
  rimB(h, "cannonhelmet3", "#39415a");
  for (let i = 0; i < 8; i++) stud(onRim(h, i * PI3 / 4 + PI3 / 8, 0.035, 0.12), "cannonhelmet4", 0.048, "#dbe4f4", { no: 1 });
  spike(rotX(on(h, 0, PI3 / 2, 0.08)), "cannonhelmet5", 0.34, 0.12, "#39415a");
  const g = on(h, 0, 0.58, 0.12);
  put4(g, "cannonhelmet6", (x, y, z) => {
    const f = starP(0.34, 0.145)(x, y);
    return mx2(f, A3(z) - 0.035);
  }, [-0.4, -0.36, -0.1, 0.4, 0.4, 0.1], 0.026, "#1b1c28", { o: 0.014 });
  put4(G4(g, 0, 0, 0.04), "cannonhelmet7", (x, y, z) => {
    const f = starP(0.25, 0.1)(x, y);
    return mx2(f, A3(z) - 0.03 - 0.34 * mx2(0, -f)) * 0.75;
  }, [-0.3, -0.27, -0.12, 0.3, 0.3, 0.14], 0.022, "#ffffff", { no: 1, g: 0.6 });
  for (const s of [-1, 1]) {
    const n = G4(h, s * 0.88, 0.3, -0.05);
    n.scale.x = s;
    n.rotation.y = PI3 / 2 * 0;
    put4(n, "cannonhelmet9", M2(bl([0, 0, 0], [0.4, 0.42, -0.22], 0.13, 0.06, 0.3), bl([0, -0.02, 0], [0.34, 0.16, -0.26], 0.11, 0.06, 0.3)), [-0.14, -0.14, -0.38, 0.48, 0.5, 0.12], 0.03, "#c40f22", { g: 0.6, o: 0.02 });
  }
  strap2(h, "cannonhelmet8", "#3a2320");
};
I3["goldhelmet"] = (B) => {
  const h = B.head, Go = "#c97808", Li = "#f2b524";
  put4(h, "goldhelmet1", fbowl(0.055, 10, 0.045), bb2(0, 1.02), 0.042, "#f0b010", { g: 0.6, m: 0.3 });
  crest(h, "goldhelmet2", Li, 0.065, 0.36, 9);
  put4(h, "goldhelmet3", belt2(0.115, 0.05, 0.07), bb2(-0.02, 0.46, 1.08), 0.038, "#b86a08", { g: 0.8 });
  brow(h, "goldhelmet5", Li, { d: -0.13, o: 0.135 });
  for (let i = 1; i < 8; i++) cutG(onRim(h, i * PI3 / 4, 0.05, 0.13), "goldhelmet4", 0.055, 0.075, ["#ff1f3f", "#1f7bff", "#14c46a"][i % 3]);
  cutG(on(h, 0, 0.52, 0.2), "goldhelmet6", 0.13, 0.17, "#ff1230", "#b86a08");
  strap2(h, "goldhelmet7", "#5a3210");
};
I3["fruithat"] = (B) => {
  const h = B.head, St = "#b8955a";
  put4(h, "fruithat1", M2(INT3(0.03, fbowl(0.055, 12, 0.03), (x, y, z) => y - 0.8), (x, y, z) => {
    const r = H4(x, z / 0.98), v = Math.atan2(x, z) / 6.2832 * 18;
    return (H4(mx2(r - 1.1 - 0.07 * (1 - 2 * A3(v - Math.round(v))), 0), y - rim(z) - 0.02 + 0.22 * mx2(0, r - 0.78)) - 0.05) * 0.85;
  }), [-1.28, -0.12, -1.26, 1.28, 0.95, 1.26], 0.042, St);
  put4(h, "fruithat2", belt2(0.11, 0.13, 0.075), bb2(0.1, 0.55, 1.06), 0.036, "#a80f45", { no: 1, g: 0.2 });
  const lf = (x, y, z, ry, rz, s = 1) => {
    const g = G4(h, x, y, z);
    g.rotation.order = "YXZ";
    g.rotation.y = ry;
    g.rotation.z = rz;
    g.scale.setScalar(s);
    put4(g, "fruithat5", M2(bl([0, 0, 0], [0.12, 0.56, 0], 0.1, 0.05, 0.35), bl([0, 0, 0], [0.38, 0.4, 0.02], 0.1, 0.05, 0.35), bl([0, 0, 0], [-0.18, 0.42, 0.02], 0.09, 0.05, 0.35)), [-0.28, -0.1, -0.12, 0.48, 0.64, 0.12], 0.03, "#14803a", { o: 0.018 });
  };
  lf(-0.58, 0.72, 0.1, 0, 0.75);
  lf(0.58, 0.74, 0.1, PI3, 0.75);
  lf(0, 0.8, -0.5, PI3, 0, 0.95);
  lf(-0.3, 0.84, 0.4, 0.3, 0.55, 0.8);
  lf(0.32, 0.84, 0.4, PI3 + 0.3, 0.55, 0.8);
  const ap = (x, y, z, s, c) => {
    const g = G4(h, x, y, z);
    g.scale.setScalar(s);
    put4(g, "fruithat4", (x2, y2, z2) => {
      const v = Math.atan2(x2, z2) / 6.2832 * 5;
      return ell3([0, 0, 0], [0.27, 0.26, 0.27])(x2, y2, z2) + 0.035 * (1 - 2 * A3(v - Math.round(v))) + 0.05 * mx2(0, -y2) * 2;
    }, [-0.34, -0.33, -0.34, 0.34, 0.34, 0.34], 0.036, c, { g: 0.7 });
  };
  ap(-0.36, 0.9, 0.4, 1.05, "#c8101f");
  ap(0.4, 0.88, 0.34, 1, "#ff7a10");
  ap(-0.5, 0.86, -0.16, 0.95, "#6fbf14");
  ap(0.42, 0.86, -0.36, 1, "#ff7a5a");
  const k = G4(h, 0.02, 0.82, 0.66);
  k.rotation.x = -0.3;
  put4(k, "fruithat6", ell3([0, 0, 0], [0.21, 0.21, 0.08]), [-0.28, -0.28, -0.14, 0.28, 0.28, 0.14], 0.03, "#5a3418");
  put4(k, "fruithat7", ell3([0, 0, 0.035], [0.175, 0.175, 0.06]), [-0.23, -0.23, -0.05, 0.23, 0.23, 0.14], 0.026, "#7fd61e", { no: 1 });
  put4(k, "fruithat8", M2(...Array.from({ length: 8 }, (_, i) => {
    const a = i * PI3 / 4;
    return bl([S2(a) * 0.04, C3(a) * 0.04, 0.085], [S2(a) * 0.14, C3(a) * 0.14, 0.07], 0.022, 0.03, 0.4);
  })), [-0.18, -0.18, 0.02, 0.18, 0.18, 0.14], 0.018, "#1c2a10", { no: 1 });
  const b = G4(h, -0.08, 0.88, -0.46);
  b.rotation.set(0.35, PI3 / 2, 0);
  put4(b, "fruithat9", chain3(Array.from({ length: 11 }, (_, i) => {
    const a = PI3 * (1.1 + 0.8 * i / 10);
    return [0, 0.38 + S2(a) * 0.42, C3(a) * 0.56];
  }), (t) => 0.02 + 0.115 * S2(PI3 * (0.06 + 0.88 * t))), [-0.2, -0.25, -0.74, 0.2, 0.45, 0.74], 0.034, "#ffc814", { g: 0.5 });
  const gr = [];
  for (const [y, r, n] of [[1.36, 0.11, 3], [1.2, 0.2, 5], [1.03, 0.19, 5], [0.9, 0.1, 3]]) for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + y * 5;
    gr.push(sph3([S2(a) * r, y, C3(a) * r], 0.115));
  }
  put4(h, "fruithatA", M2(...gr), [-0.42, 0.75, -0.42, 0.42, 1.54, 0.42], 0.034, "#5a18b8", { g: 0.8 });
};
I3["golfcap"] = (B) => {
  const h = B.head, W = "#d6dde9", Gr = "#0b6b3a", K4 = "#10291f";
  put4(h, "golfcap1", SUB3(0.01, fbowl(0.055, 6, 0.035), ell3([0, 0.16, -0.92], [0.3, 0.3, 0.5])), bb2(0, 1.02), 0.044, W);
  put4(h, "golfcap2", INT3(0.02, (x, y, z) => A3(y - rim(0.8) - 0 + 0.15 * x * x + 0.12 * (z - 0.8)) - 0.04, (x, y, z) => mx2(H4(x, z - 0.55) - 0.86, z - 1.38, A3(x) - 0.76)), [-0.9, -0.02, 0.2, 0.9, 0.45, 1.48], 0.034, Gr, { g: 0.3 });
  put4(h, "golfcap3", belt2(0.082, 0.03, 0.04), bb2(0, 0.42), 0.032, Gr, { no: 1 });
  stud(on(h, 0, PI3 / 2, 0.07), "golfcap5", 0.1, Gr);
  const g = on(h, 0.1, 0.66, 0.085);
  put4(g, "golfcap6", M2(bl([0.02, 0.1, 0], [-0.56, 0.2, -0.1], 0.085, 0.05, 0.2), bl([0.02, 0, 0], [-0.68, 0, -0.14], 0.1, 0.05, 0.2), bl([0.02, -0.1, 0], [-0.52, -0.18, -0.1], 0.085, 0.05, 0.2)), [-0.76, -0.3, -0.24, 0.14, 0.32, 0.1], 0.026, Gr, { o: 0.012, g: 0.4 });
  put4(g, "golfcap7", ell3([0, 0, 0.03], [0.185, 0.185, 0.12]), [-0.25, -0.25, -0.12, 0.25, 0.25, 0.21], 0.03, "#ffffff", { g: 0.5, o: 0.018 });
  put4(g, "golfcap8", M2(...[[0, 0.09], [-0.09, 0], [0.09, 0], [0, -0.09], [0, 0]].map(([x, y]) => sph3([x, y, x || y ? 0.13 : 0.15], 0.028))), [-0.15, -0.15, 0.06, 0.15, 0.15, 0.2], 0.018, "#6f819c", { no: 1 });
};
I3["hardhat"] = (B) => {
  const h = B.head, Y2 = "#f5b400", K4 = "#1b1c22";
  put4(h, "hardhat1", M2(fbowl(0.065, 8, 0.035), (x, y, z) => {
    const r = H4(x, z / 0.98);
    return (H4(mx2(r - 1, 0), y - rim(z) + 0.14 * mx2(0, r - 0.8)) - 0.055) * 0.85;
  }, (x, y, z) => mx2(A3(y - rim(0.8) + 0.1 * x * x + 0.1 * (z - 0.8)) - 0.05, H4(x, z - 0.5) - 0.82, z - 1.3, A3(x) - 0.7)), [-1.15, -0.05, -1.1, 1.15, 1.04, 1.4], 0.044, Y2, { g: 0.6 });
  const ov = over(0.145, 0.135), d = (o) => (x, y, z) => {
    const a = Math.atan2(y - 0.1, z) * 1, q = (a + A3(x) * 0.9) / 0.36;
    return mx2(ov(x, y, z) - o, (A3(q - Math.round(q)) * 0.36 - 0.09) * 0.8);
  };
  put4(h, "hardhat2", ov, [-0.25, 0.15, -1.12, 0.25, 1.1, 1.12], 0.036, Y2, { g: 0.6, o: 0.02 });
  put4(h, "hardhat5", d(0.014), [-0.27, 0.13, -1.14, 0.27, 1.12, 1.14], 0.028, K4, { no: 1, g: 0.3 });
  for (const s of [-1, 1]) {
    put4(h, "hardhat6" + s, TR3(over(0.095, 0.035), [s * 0.36, -0.02, 0]), [s * 0.36 - 0.12, 0.12, -1.05, s * 0.36 + 0.12, 1.04, 1.05], 0.032, "#ffd34a", { g: 0.6, no: 1 });
  }
  const g = on(h, 0, 0.4, 0.17);
  put4(g, "hardhat3", flat2(pol([[-0.3, -0.12], [-0.36, 0], [-0.24, 0.17], [0.24, 0.17], [0.36, 0], [0.3, -0.12], [0, -0.24]]), 0.055), [-0.43, -0.31, -0.12, 0.43, 0.25, 0.12], 0.03, "#d8420c", { g: 0.5 });
  put4(G4(g, 0, -0.01, 0.065), "hardhat4", flat2(pol([[-0.25, -0.03], [-0.13, 0.11], [-0.05, 0], [0.06, 0.11], [0.12, 0], [0.25, 0.08], [0.13, -0.1], [0.05, 0], [-0.06, -0.12], [-0.13, 0]]), 0.03), [-0.32, -0.19, -0.08, 0.32, 0.18, 0.08], 0.02, "#ffffff", { no: 1 });
};
I3["nepcrown"] = (B) => {
  const h = G4(B.head, 0, 0.38, -0.03);
  h.rotation.set(-0.08, 0, -0.06);
  const Go = "#e09a1a";
  put4(h, "nepcrown1", spires(0.8, 12, 0.26, 0.14), [-1.02, -0.18, -1.02, 1.02, 0.55, 1.02], 0.03, Go, { g: 0.9, o: 0.022 });
  put4(h, "nepcrown2", M2(ring3(-0.06, 0.835, 0.045), ring3(0.09, 0.845, 0.03)), [-1, -0.15, -1, 1, 0.18, 1], 0.03, "#ffd564", { g: 0.8, no: 1 });
  put4(h, "nepcrown3", (x, y, z) => {
    const c = crease(12, 0.09)(x, z);
    return (H4(H4(x, z) / (0.74 + c * 0.3), y / (0.52 + c)) - 1) * 0.45;
  }, [-0.87, -0.08, -0.87, 0.87, 0.66, 0.87], 0.046, "#8f0c3a");
  for (let i = 0; i < 6; i++) {
    const a = i * PI3 / 3, t = G4(h, S2(a) * 0.9, 0.12, C3(a) * 0.9);
    t.rotation.order = "YXZ";
    t.rotation.y = a;
    t.rotation.x = 0.1;
    put4(t, "nepcrown6", M2(bl([0, -0.05, 0], [0, 0.6, 0], 0.055, 0.05, 0.3), bl([0, 0.18, 0], [0.2, 0.36, 0], 0.055, 0.05, 0.5), bl([0.17, 0.28, 0], [0.2, 0.62, 0], 0.05, 0.045, 0.3), bl([0, 0.18, 0], [-0.2, 0.36, 0], 0.055, 0.05, 0.5), bl([-0.17, 0.28, 0], [-0.2, 0.62, 0], 0.05, 0.045, 0.3)), [-0.3, -0.12, -0.12, 0.3, 0.7, 0.12], 0.026, "#ffc93a", { g: 0.9, o: 0.018 });
    gem(G4(t, 0, 0.66, 0), "nepcrown4", 0.115, 0.27, "#1fd6f5");
    const j = G4(h, S2(a + PI3 / 6) * 0.885, 0.05, C3(a + PI3 / 6) * 0.885);
    j.rotation.y = a + PI3 / 6;
    cutG(j, "nepcrown5", 0.075, 0.1, "#1f6bff");
  }
};
I3["ht_halo"] = (B) => {
  const h = G4(B.head, 0, 1.27, -0.02);
  h.rotation.set(0.18, 0, -0.1);
  put4(h, "ht_halo1", (x, y, z) => {
    const r = H4(x, z);
    return (A3(r - 0.56) * 0.75 + A3(y) - 0.095) * 0.75;
  }, [-0.78, -0.18, -0.78, 0.78, 0.18, 0.78], 0.03, "#ffc21a", { g: 0.9, oc: "#e07a08" });
  put4(h, "ht_halo2", M2(...Array.from({ length: 12 }, (_, i) => {
    const a = i * PI3 / 6, l = i & 1 ? 0.76 : 0.92;
    return (x, y, z) => {
      const u = x * S2(a) + z * C3(a), v = x * C3(a) - z * S2(a), t = cl4((u - 0.6) / (l - 0.6)), w = 0.085 * (1 - t);
      return mx2((A3(v) - w) * 0.85, (A3(y) - 0.055 * (1 - t * 0.6)) * 0.8, 0.6 - u, u - l) - 0.01;
    };
  })), [-1, -0.13, -1, 1, 0.13, 1], 0.028, "#ffe27a", { g: 0.8, oc: "#e07a08", o: 0.02 });
  put4(h, "ht_halo3", (x, y, z) => H4(H4(x, z) - 0.56, y - 0.085) - 0.034, [-0.68, 0, -0.68, 0.68, 0.16, 0.68], 0.026, "#fff8d8", { no: 1 });
};
I3["ht_halo"].hair = 1;
var EX = 0.3;
var EY = 0.1;
var sh = (f) => (x, y, z) => f(Math.abs(x) - EX, y - EY, z - 0.79 + 0.34 * x * x) * 0.92;
var GB = [-0.8, -0.32, 0.36, 0.8, 0.55, 0.98];
var frame = (h, k, f, w, c, o = {}) => put4(h, k, sh((x, y, z) => H4(Math.max(Math.abs(f(x, y)) - w * 0.45, 0), Math.max(Math.abs(z) - 0.035, 0)) - w * 0.55), GB, 0.034, c, { g: 0.5, ...o });
var lens = (h, k, f, c, o = {}) => put4(h, k, sh((x, y, z) => Math.max(f(x, y), Math.abs(z + 5e-3) - 0.035)), GB, 0.036, c, { g: 1, no: 1, ...o });
var shine = (h, k, f, c, x0 = -0.05, w = 0.035) => put4(h, k, (x, y, z) => {
  const X = x < 0 ? x + EX : x - EX, Y2 = y - EY;
  return Math.max(f(Math.abs(x) - EX, Y2) + 0.045, Math.abs(X - x0 - Y2 * 0.55) - w, Math.abs(z - 0.79 + 0.34 * x * x - 0.035) - 0.022) * 0.8;
}, GB, 0.024, c, { no: 1 });
var bridge = (h, k, y, r, c, o = {}) => put4(h, k, chain3([[-0.1, y, 0.8], [0, y + 0.035, 0.83], [0.1, y, 0.8]], () => r), [-0.2, y - 0.12, 0.68, 0.2, y + 0.16, 0.95], 0.03, c, { g: 0.5, ...o });
var arms2 = (h, k, x0, y, c, r = 0.04) => put4(h, k, MIR3(chain3([[x0, y, 0.79 - 0.34 * x0 * x0], [0.77, y, 0.42], [0.86, y, 0], [0.88, y - 0.02, -0.22]], () => r)), [-1, y - 0.12, -0.32, 1, y + 0.1, 0.82], 0.036, c, { g: 0.4 });
var fd = (c, y0 = -0.12, y1 = 0.3) => ({ t: { k: "fade", on: "flat", c, y0, y1 } });
var cut = (P, q = 0.02) => {
  const f = pol(P);
  return (x, y) => f(x, y) - q;
};
I3["sun"] = (B) => {
  const h = B.head, K4 = "#12131d", f = cut([[-0.23, 0.11], [-0.02, 0.16], [0.37, 0.27], [0.33, 0.02], [0.19, -0.17], [-0.12, -0.17], [-0.23, -0.03]]);
  frame(h, "sun1", f, 0.052, K4, { g: 0.5 });
  lens(h, "sun2", f, "#0d1330", fd("#3f63c8", 0.24, -0.1));
  shine(h, "sun3", f, "#8fb4ff", -0.06, 0.026);
  shine(h, "sun6", f, "#8fb4ff", 0.04, 0.011);
  put4(h, "sun4", chain3([[-0.12, 0.19, 0.82], [0, 0.16, 0.85], [0.12, 0.19, 0.82]], () => 0.046), [-0.24, 0.05, 0.68, 0.24, 0.32, 0.97], 0.03, K4, { g: 0.5 });
  arms2(h, "sun5", 0.62, 0.27, K4, 0.046);
  for (const s of [-1, 1]) {
    const g = G4(h, s * 0.63, 0.32, 0.7);
    g.rotation.y = s * 0.42;
    stud(g, "sun7", 0.04, "#cfd9ec", { no: 1 });
  }
};
I3["round"] = (B) => {
  const h = B.head, K4 = "#7a3f14", D = "#2a1d1c", f = (x, y) => H4(x, y) - 0.262;
  frame(h, "round1", f, 0.044, K4, { g: 0.8 });
  put4(h, "round4", MIR3(M2(bl([0.12, 0.3, 0.8], [0.7, 0.5, 0.55], 0.055, 0.05, 0.35))), [-0.8, 0.18, 0.44, 0.8, 0.62, 0.9], 0.028, D, { g: 0.5, o: 0.016 });
  bridge(h, "round2", 0.13, 0.038, D);
  for (const s of [-1, 1]) for (const a of [0, 2.1, -2.1]) {
    const x = s * (EX + S2(a + PI3) * 0.285), y = EY + C3(a + PI3) * 0.285;
    stud(G4(h, x, y, 0.83 - 0.34 * x * x), "round5", 0.042, "#f0b03a", { no: 1 });
  }
  arms2(h, "round3", 0.6, 0.16, D, 0.038);
};
I3["round"].see = 1;
I3["heart"] = (B) => {
  const h = B.head, f = cut([[0, -0.28], [0.27, 0.03], [0.3, 0.21], [0.14, 0.27], [0, 0.15], [-0.13, 0.25], [-0.25, 0.17], [-0.25, 0.02]], 0.012);
  frame(h, "heart1", f, 0.05, "#c4085a", { g: 0.7 });
  lens(h, "heart2", f, "#4a0636", fd("#ff2a86", 0.22, -0.14));
  shine(h, "heart3", f, "#ff9ccb", -0.09, 0.026);
  shine(h, "heart6", f, "#ff9ccb", 0, 0.011);
  bridge(h, "heart4", 0.12, 0.046, "#c4085a");
  arms2(h, "heart5", 0.6, 0.24, "#c4085a");
};
I3["star"] = (B) => {
  const h = B.head, Go = "#e8980f", f = starP(0.335, 0.15);
  frame(h, "star1", f, 0.03, Go, { g: 0.8 });
  lens(h, "star2", f, "#a81206", fd("#ffb01a", 0.24, -0.18));
  shine(h, "star3", f, "#ffe2a0", -0.03, 0.024);
  bridge(h, "star4", 0.1, 0.044, Go);
  arms2(h, "star5", 0.6, 0.2, Go);
};
I3["ey_monocle"] = (B) => {
  const Go = "#e8a01a", h = G4(B.head, 0.3, 0.1, 0.735);
  h.rotation.set(0, 0.24, 0);
  put4(h, "ey_monocle1", (x, y, z) => {
    const r = H4(x, y), v = Math.atan2(x, y) / 6.2832 * 12, t = 1 - 2 * A3(v - Math.round(v));
    return mx2(A3(r - 0.272) - 0.04 - 0.045 * cl4(t * 2 - 0.6) * (r > 0.272 ? 1 : 0), A3(z) - 0.05 + 0.25 * A3(r - 0.272)) * 0.85;
  }, [-0.42, -0.42, -0.12, 0.42, 0.42, 0.12], 0.026, Go, { g: 0.8 });
  cutG(G4(h, 0.2, -0.21, 0.05), "ey_monocle2", 0.06, 0.08, "#ff1f3f", Go);
  const P = [[0.5, -0.14, 0.7], [0.6, -0.27, 0.66], [0.68, -0.41, 0.6], [0.71, -0.55, 0.53], [0.69, -0.69, 0.46], [0.64, -0.82, 0.4]], L2 = [];
  for (let i = 0; i < 5; i++) L2.push(cap3(P[i].map((v, k) => v * 0.86 + P[i + 1][k] * 0.14), P[i].map((v, k) => v * 0.14 + P[i + 1][k] * 0.86), i & 1 ? 0.03 : 0.048));
  put4(B.head, "ey_monocle3", M2(...L2), [0.38, -0.94, 0.28, 0.84, -0.02, 0.82], 0.026, Go, { g: 0.8, o: 0.014 });
};
I3["ey_monocle"].see = 1;
var vz = (P, q = 0.015) => {
  const f = pol([...P, ...P.filter((q2) => q2[0] > 0).reverse().map(([x, y]) => [-x, y])]);
  return (x, y) => f(x, y) - q;
};
I3["ey_holo"] = (B) => {
  const h = B.head, W = "#aab6d8", P = [[0, 0.26], [0.36, 0.3], [0.74, 0.42], [0.68, 0.1], [0.46, -0.1], [0.16, -0.08], [0, 0.06]], f = vz(P), VB2 = [-0.86, -0.22, 0.36, 0.86, 0.54, 1];
  put4(h, "ey_holo1", (x, y, z) => {
    const a = f(x, y);
    return mx2(A3(a - 0.012) - 0.034, A3(z - 0.8 + 0.34 * x * x) - 0.06) * 0.86;
  }, VB2, 0.03, W, { g: 0.8 });
  const st2 = (k, a, b, c) => put4(h, k, (x, y, z) => {
    const t = x - (y - 0.12) * 0.8;
    return mx2(f(x, y), a - t, t - b, A3(z - 0.8 + 0.34 * x * x) - 0.035) * 0.8;
  }, VB2, 0.034, c, { g: 1, no: 1 });
  st2("ey_holo2", -1.2, -0.34, "#ff2fb4");
  st2("ey_holo3", -0.345, 0.02, "#7a2bff");
  st2("ey_holo4", 0.015, 0.36, "#1f7bff");
  st2("ey_holo5", 0.355, 1.2, "#3affdc");
  const gl = (k, x0, w) => put4(h, k, (x, y, z) => mx2(f(x, y) + 0.05, A3(x - x0 - (y - 0.12) * 0.8) - w, A3(z - 0.84 + 0.34 * x * x) - 0.022) * 0.75, VB2, 0.022, "#f2f6ff", { no: 1 });
  gl("ey_holo6", -0.42, 0.03);
  gl("ey_holo8", 0.3, 0.03);
  arms2(h, "ey_holo7", 0.7, 0.28, W, 0.05);
};
I3["ey_thor"] = (B) => {
  const h = B.head, Y2 = "#f5b01e";
  put4(h, "ey_thor1", MIR3(M2(bl([0.06, 0.22, 0.8], [0.7, 0.6, 0.4], 0.09, 0.07, 0.3), bl([0.3, 0.34, 0.72], [0.74, 0.44, 0.36], 0.06, 0.06, 0.3))), [-0.84, 0.08, 0.26, 0.84, 0.7, 0.94], 0.028, Y2, { g: 0.3, o: 0.02 });
  const P = [[0.02, 0.2], [0.13, 0.18], [0.06, 0.04], [0.14, 0.04], [-0.06, -0.24], [-0.01, -0.05], [-0.1, -0.04]];
  for (const s of [-1, 1]) {
    const g = G4(on(h, s * 0.74, -0.24, -0.075), 0, 0, 0);
    g.scale.x = s;
    put4(g, "ey_thor2", flat2(pol(P), 0.05), [-0.17, -0.31, -0.11, 0.21, 0.27, 0.11], 0.022, "#35c8ff", { g: 0.4, o: 0.014 });
  }
};
I3["ey_thor"].see = 1;
I3["ey_thor"].iris = "#1f8dff";
I3["ey_thor"].brow = "#f5b01e";
I3["ey_aviator"] = (B) => {
  const h = B.head, Go = "#d98e14", f = cut([[-0.2, 0.14], [0.3, 0.19], [0.31, 0.02], [0.18, -0.2], [0.02, -0.24], [-0.15, -0.12]], 0.03);
  frame(h, "ey_aviator1", f, 0.04, Go, { g: 0.8 });
  lens(h, "ey_aviator2", f, "#3a1405", fd("#ff9a1a", 0.22, -0.2));
  shine(h, "ey_aviator3", f, "#ffdf9a", -0.04, 0.028);
  shine(h, "ey_aviator7", f, "#ffdf9a", 0.07, 0.011);
  bridge(h, "ey_aviator4", 0.1, 0.036, Go);
  put4(h, "ey_aviator5", MIR3(M2(bl([-0.1, 0.3, 0.84], [0.72, 0.42, 0.58], 0.05, 0.05, 0.2))), [-0.82, 0.2, 0.46, 0.82, 0.54, 0.96], 0.028, Go, { g: 0.8, o: 0.016 });
  arms2(h, "ey_aviator6", 0.6, 0.24, Go, 0.036);
};
I3["ey_pixel"] = (B) => {
  const h = B.head, s = 0.105, K4 = "#15161f", R = [[-6, 6, 1], [-5.5, -0.5, 0], [0.5, 5.5, 0], [-4.5, -1.5, -1], [1.5, 4.5, -1]], g = G4(h, 0, 0.17, 0);
  put4(g, "ey_pixel1", (x, y, z) => {
    let d = 9;
    for (const [a, b, r] of R) d = Math.min(d, Math.max(Math.abs(x - (a + b) / 2 * s) - (b - a) / 2 * s, Math.abs(y - r * s) - s * 0.52));
    return Math.max(d, Math.abs(z - 0.8 + 0.3 * x * x) - 0.05) * 0.92;
  }, [-0.72, -0.28, 0.5, 0.72, 0.25, 0.95], 0.026, K4);
  put4(g, "ey_pixel2", (x, y, z) => {
    let d = 9;
    for (const o of [-4.5, 1.5]) for (const [a, b] of [[0, 0], [1, -1], [2, 0]]) d = Math.min(d, Math.max(Math.abs(x - (o + a + 0.5) * s) - s * 0.47, Math.abs(y - b * s) - s * 0.47));
    return Math.max(d, Math.abs(z - 0.85 + 0.3 * x * x) - 0.03) * 0.92;
  }, [-0.62, -0.24, 0.6, 0.62, 0.16, 0.97], 0.022, "#ffffff", { no: 1 });
  arms2(h, "ey_pixel3", 0.6, 0.27, K4, 0.048);
};
var bnd = (o, y0, h, tx = 0, tz = 0) => {
  const k = skull4(-0.06, "eyes"), f = INT3(0.02, skull4(o, "eyes"), (x, y, z) => Math.abs(y - y0 - tx * x - tz * z) - h);
  return (x, y, z) => Math.max(f(x, y, z), -k(x, y, z));
};
I3["ey_patch2"] = (B) => {
  const h = B.head, D = "#1d1518";
  put4(h, "ey_patch2a", bnd(0.035, 0.36, 0.05, -0.26, -0.04), [-0.9, -0.05, -0.9, 0.9, 0.75, 0.9], 0.034, D, { o: 0.018, g: 0.2 });
  const g = G4(h, 0.31, 0.115, 0.72);
  g.rotation.y = 0.34;
  const P = pol([[-0.25, 0.2], [0, 0.27], [0.27, 0.22], [0.29, -0.02], [0.08, -0.32], [-0.1, -0.28], [-0.27, -0.04]]), cv2 = (x, y) => 0.115 - 1 * (x * x + y * y);
  put4(g, "ey_patch2b", (x, y, z) => mx2(P(x, y) - 0.02, A3(z - cv2(x, y)) - 0.055) * 0.72, [-0.36, -0.42, -0.16, 0.38, 0.38, 0.24], 0.03, "#5a2614", { g: 0.2, t: { k: "stitch", on: "flat", c: "#e0a860", x: 0.09, y: 0.05, y0: -0.22, y1: 0.2 } });
  put4(g, "ey_patch2c", (x, y, z) => mx2(A3(P(x, y) + 5e-3) - 0.028, A3(z - cv2(x, y) - 0.02) - 0.055) * 0.72, [-0.36, -0.42, -0.16, 0.38, 0.38, 0.24], 0.024, D, { no: 1, g: 0.3 });
  put4(g, "ey_patch2d", M2(...[-0.1, 0.01, 0.12].map((x, i) => bl([x + 0.07, 0.15 - 0.02 * i, 0.135], [x - 0.09, -0.16 + 0.02 * i, 0.125], 0.03, 0.045, 0.5))), [-0.27, -0.24, 0.03, 0.27, 0.22, 0.22], 0.018, "#c9d4ea", { no: 1, g: 0.6 });
  for (const [x, y] of [[-0.22, 0.17], [0.24, 0.19], [0, 0.24]]) stud(G4(g, x, y, cv2(x, y) + 0.05), "ey_patch2e", 0.034, "#e8a01a", { no: 1 });
};
I3["ey_patch2"].see = 1;
I3["ey_goggles"] = (B) => {
  const h = B.head, Br = "#9a5f14", Go = "#e8a01a", K4 = "#2a1712";
  put4(h, "ey_goggles1", bnd(0.05, 0.12, 0.095), [-0.95, -0.1, -1, 0.95, 0.34, 0.95], 0.04, K4);
  for (const s of [-1, 1]) {
    const g = G4(h, s * 0.31, 0.1, 0.7);
    g.rotation.y = s * 0.2;
    put4(g, "ey_goggles2", (x, y, z) => {
      const r = H4(x, y), v = Math.atan2(x, y) / 6.2832 * 10, t = cl4((0.5 - A3(v - Math.round(v)) - 0.2) * 9);
      const wall = mx2(r - 0.27 - 0.02 * S2(z * 12), -z, z - 0.24, 0.17 - r), teeth = mx2(r - 0.275 - 0.075 * t, A3(z - 0.09) - 0.055, 0.17 - r);
      return mn(wall, teeth) * 0.8;
    }, [-0.42, -0.42, -0.06, 0.42, 0.42, 0.31], 0.03, Br, { g: 0.8 });
    put4(g, "ey_goggles5", ring3(0, 0.235, 0.03), [-0.33, -0.09, -0.33, 0.33, 0.09, 0.33], 0.026, Go, { g: 0.8, no: 1 });
    const q = g.children[g.children.length - 1];
    q.rotation.x = PI3 / 2;
    q.position.z = 0.235;
    put4(g, "ey_goggles3", ell3([0, 0, 0.19], [0.195, 0.195, 0.08]), [-0.26, -0.26, 0.05, 0.26, 0.26, 0.33], 0.03, "#8fe010", { g: 1, no: 1 });
    put4(g, "ey_goggles4", chain3(Array.from({ length: 20 }, (_, i) => {
      const a = i * 0.62 * s, r = 0.02 + 66e-4 * i;
      return [C3(a) * r, S2(a) * r, 0.268 - r * r * 1.4];
    }), (t) => 0.026 - 0.012 * t), [-0.22, -0.22, 0.14, 0.22, 0.22, 0.33], 0.02, "#12380c", { no: 1 });
  }
  put4(h, "ey_goggles6", cap3([-0.1, 0.1, 0.88], [0.1, 0.1, 0.88], 0.055), [-0.22, -0.02, 0.75, 0.22, 0.22, 1], 0.03, Go, { g: 0.8 });
  for (const [x, y, z, r] of [[-0.42, 0.42, 0.66, 0.35], [-0.24, 0.44, 0.76, 0.12]]) {
    const n = G4(h, x, y, z);
    n.rotation.z = r;
    spike(n, "ey_goggles7", 0.24, 0.062, Go);
  }
  const d = G4(h, 0.44, 0.46, 0.68);
  d.rotation.set(-0.1, 0.35, 0);
  put4(d, "ey_goggles8", (x, y, z) => {
    const v = Math.atan2(x, y) / 6.2832 * 8, t = cl4((0.5 - A3(v - Math.round(v)) - 0.22) * 9);
    return mx2(H4(x, y) - 0.135 - 0.045 * t, A3(z) - 0.05) * 0.85;
  }, [-0.24, -0.24, -0.11, 0.24, 0.24, 0.11], 0.026, Br, { g: 0.8, o: 0.018 });
  put4(d, "ey_goggles9", ell3([0, 0, 0.035], [0.1, 0.1, 0.04]), [-0.16, -0.16, -0.03, 0.16, 0.16, 0.1], 0.024, "#fff2cf", { no: 1 });
  put4(d, "ey_gogglesA", bl([-0.04, -0.05, 0.08], [0.05, 0.08, 0.075], 0.026, 0.03, 0.4), [-0.12, -0.12, 0.02, 0.12, 0.14, 0.13], 0.016, "#c40f22", { no: 1 });
};
I3["ey_vr"] = (B) => {
  const h = B.head, W = "#b4bfd8", K4 = "#1c1e2c";
  put4(h, "ey_vr1", bnd(0.045, 0.14, 0.105), [-0.95, -0.1, -1, 0.95, 0.36, 0.95], 0.04, K4, { g: 0.3 });
  const P = [[0, 0.27], [0.5, 0.31], [0.76, 0.18], [0.7, -0.16], [0.42, -0.3], [0.14, -0.22], [0, -0.12]], f = vz(P, 0), g = G4(h, 0, 0.12, 0), e = (o, z0, t, b) => (x, y, z) => {
    const a = f(x, y) + o, c = A3(z - z0 + 0.3 * x * x) - t;
    return mx2(a, c, (a + c) * 0.72 + b) * 0.88;
  };
  put4(g, "ey_vr2", e(0, 0.8, 0.165, 0.045), [-0.86, -0.4, 0.3, 0.86, 0.42, 1.06], 0.038, W, { g: 0.6 });
  put4(g, "ey_vr3", e(0.065, 0.925, 0.07, 0.03), [-0.76, -0.32, 0.45, 0.76, 0.34, 1.08], 0.034, "#070b22", { g: 0.9, no: 1 });
  put4(g, "ey_vr4", (x, y, z) => {
    const X = A3(x), l = y - 0 - 0.22 * X;
    return mx2(A3(l) - 0.034 * (1.25 - X), X - 0.6, A3(z - 1 + 0.3 * x * x) - 0.03) * 0.85;
  }, [-0.68, -0.12, 0.75, 0.68, 0.24, 1.1], 0.02, "#2fe6ff", { no: 1, g: 0.4 });
  for (const s of [-1, 1]) {
    const n = G4(h, s * 0.76, 0.16, 0.36);
    n.rotation.y = s * 1.25;
    put4(n, "ey_vr6", M2(...[-0.075, 0, 0.075].map((y) => bl([-0.16, y - 0.01, 0], [0.17, y + 0.02, 0], 0.026, 0.05, 0.5))), [-0.24, -0.16, -0.1, 0.25, 0.18, 0.1], 0.022, "#2fe6ff", { no: 1, g: 0.4 });
  }
  put4(h, "ey_vr5", box3([0, 0.14, -0.8], [0.15, 0.13, 0.07], 0.015), [-0.22, -0.05, -0.95, 0.22, 0.34, -0.65], 0.034, W, { g: 0.6 });
};

// ../../home/user/f6/n3/items/b4-held.js
import { T as T5, put as put5, G as G5, ITEM as I4 } from "../monkey.js";
import { sph as sph4, ell as ell4, cap as cap4, box as box4, tor as tor4, U as U4, SUB as SUB4, INT as INT4, OFF as OFF4, SHELL as SHELL4, MIR as MIR4, TR as TR4, chain as chain4, smin as smin4, cl as cl5 } from "../sdf.js";
import { ban as ban4, dome as dome4, lathe as lathe4, ring as ring4, gold as GL } from "../lib.js";
import { coat as coat4, skull as skull5, ANCH as ANCH3 } from "../m16.js";
import { poly as poly3 } from "../guns.js";
delete I4.hammer;
var Q2 = Math.PI / 2;
var gold4 = "#eda81f";
var silver = "#c3cfe6";
var dark = "#363c55";
var wood = "#d08a45";
var brown2 = "#8a4a22";
var red2 = "#e8322f";
var copper = "#b5622c";
var flat3 = (P, t, r = 0.02) => (x, y, z) => {
  const a = poly3(P, x, y), b = Math.abs(z) - t;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r;
};
var blade = (P, t) => (x, y, z) => {
  const a = poly3(P, x, y);
  return Math.max(a, (Math.abs(z) - t + Math.max(0, 0.1 + a) * t * 6) * 0.8) - 0.012;
};
var Z = (f, p) => TR4(f, p, [Q2, 0, 0]);
var M3 = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) d = Math.min(d, g(x, y, z));
  return d;
};
var CUT = (a, b) => (x, y, z) => Math.max(a(x, y, z), b(x, y, z));
var stick = (h, k, a, b, r, c, o) => put5(h, k, cap4([0, a, 0], [0, b, 0], r), [-r - 0.06, a - r - 0.06, -r - 0.06, r + 0.06, b + r + 0.06, r + 0.06], 0.034, c, o);
var wind = (y0, y1, n, R, r) => (x, y, z) => {
  const p = (y1 - y0) / n, a = Math.atan2(x, z) / 6.2832, q = y - y0 - a * p, k = cl5(Math.round(q / p), 0, n - 1);
  return Math.hypot(Math.hypot(x, z) - R, q - k * p) * 0.85 - r;
};
var ln = (P, w) => {
  const S7 = P.slice(1).map((b, i) => [P[i], b]);
  return (u, v) => {
    let d = 9;
    for (const [[a, b], [c, e]] of S7) {
      const x = c - a, y = e - b, h = cl5(((u - a) * x + (v - b) * y) / (x * x + y * y));
      d = Math.min(d, Math.hypot(u - a - x * h, v - b - y * h));
    }
    return d - w;
  };
};
var RU = [[[[-1, -1], [1, 1]], [[-1, 1], [1, -1]]], [[[-0.8, -1], [-0.8, 1], [0.8, 0.3]], [[-0.8, 0.35], [0.8, -0.35]]], [[[-0.9, -1], [-0.9, 1], [0.9, -0.1]], [[0.9, -1], [0.9, 1], [-0.9, -0.1]]], [[[0.7, 1], [-0.7, 0], [0.7, -1]]], [[[-0.8, -1], [-0.8, 1], [0.7, 0.5], [-0.7, 0], [0.8, -1]]], [[[-0.8, -1], [-0.8, 1]], [[0.8, -1], [0.8, 1]], [[-0.8, 0.35], [0.8, -0.35]]]];
var rune = (i, a, b, w) => {
  const L2 = RU[(i % 6 + 6) % 6].map((l) => ln(l.map(([x, y]) => [x * a, y * b]), w));
  return (u, v) => {
    let d = 9;
    for (const l of L2) d = Math.min(d, l(u, v));
    return d;
  };
};
var twist = (A10, k, v0, v1, w) => (u, v) => {
  const q = A10 * Math.sin((v - v0) * k);
  return Math.max(Math.min(Math.abs(u - q), Math.abs(u + q)) * 0.72 - w, v0 - v - w, v - v1 - w);
};
var ST2 = [[0, 1], [0.17, 0.17], [1, 0], [0.17, -0.17], [0, -1], [-0.17, -0.17], [-1, 0], [-0.17, 0.17]];
var cut2 = (c, h, k) => (x, y, z) => {
  x = Math.abs(x - c[0]) - h[0];
  y = Math.abs(y - c[1]) - h[1];
  z = Math.abs(z - c[2]) - h[2];
  return Math.max(x, y, z, (x + y + k) * 0.707, (y + z + k) * 0.707, (x + z + k) * 0.707);
};
var spark = (h, x, y, z, k) => {
  const g = G5(h, x, y, z);
  g.scale.setScalar(k);
  put5(g, "b4_spark", flat3(ST2.map(([a, b]) => [a * 0.55, b * 0.55]), 0.04, 0.03), [-0.68, -0.68, -0.16, 0.68, 0.68, 0.16], 0.05, "#fffbe0", { g: 1, m: 0.01, o: 0.03, oc: "#c98414" });
};
I4["hd_lsword"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  stick(h, "hd_lswordH", -0.34, 0.32, 0.085, "#1b1e2c", { g: 0.7 });
  put5(h, "hd_lswordR", M3(ring4(-0.32, 0.075, 0.045), ring4(-0.18, 0.085, 0.026), ring4(-0.08, 0.085, 0.026), ring4(0.22, 0.085, 0.04), (x, y, z) => Math.max(lathe4([[0.1, 0.28], [0.15, 0.36], [0.12, 0.52], [0.06, 0.52]])(x, y, z), -(Math.min(Math.abs(x), Math.abs(z)) - 0.035), 0.3 - y)), [-0.22, -0.42, -0.22, 0.22, 0.6, 0.22], 0.03, silver, { g: 0.7, no: 1 });
  put5(h, "hd_lswordB", cap4([0, 0.46, 0], [0, 1.8, 0], 0.085), [-0.16, 0.32, -0.16, 0.16, 1.96, 0.16], 0.036, "#ffe6f5", { g: 0.3, o: 0.06, oc: "#f0127f" });
};
I4["hd_bat"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "hd_batA", U4(0.06, cap4([0, -0.3, 0], [0, 0.45, 0], 0.08, 0.095), cap4([0, 0.45, 0], [0, 0.95, 0], 0.095, 0.2), cap4([0, 0.95, 0], [0, 1.45, 0], 0.2, 0.215)), [-0.3, -0.45, -0.3, 0.3, 1.75, 0.3], 0.042, "#c17c36", { g: 0.4, t: { k: "wood", on: "round", x: 0.22, y: 0.8, c: "#7a4216" } });
  put5(h, "hd_batG", U4(0.03, cap4([0, -0.26, 0], [0, 0.24, 0], 0.1), ell4([0, -0.38, 0], [0.15, 0.08, 0.15])), [-0.22, -0.5, -0.22, 0.22, 0.4, 0.22], 0.034, red2);
  put5(h, "hd_batR", ring4(1.02, 0.185, 0.055), [-0.32, 0.92, -0.32, 0.32, 1.12, 0.32], 0.034, red2, { no: 1 });
};
I4["hd_wsword"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "hd_wswordB", flat3([[-0.15, 0.32], [0.15, 0.32], [0.15, 1.25], [0, 1.55], [-0.15, 1.25]], 0.05, 0.035), [-0.26, 0.24, -0.16, 0.26, 1.66, 0.16], 0.036, "#e0a358");
  put5(h, "hd_wswordF", M3(flat3([[-0.02, 0.5], [0.02, 0.5], [0.02, 1.22], [-0.02, 1.22]], 0.085, 0.012)), [-0.1, 0.42, -0.16, 0.1, 1.3, 0.16], 0.03, "#a8662c", { no: 1 });
  put5(h, "hd_wswordG", box4([0, 0.3, 0], [0.34, 0.085, 0.13], 0.06), [-0.42, 0.15, -0.2, 0.42, 0.45, 0.2], 0.034, "#a8662c");
  stick(h, "hd_wswordH", -0.32, 0.2, 0.095, red2);
  put5(h, "hd_wswordK", sph4([0, -0.4, 0], 0.13), [-0.2, -0.6, -0.2, 0.2, -0.2, 0.2], 0.034, "#a8662c");
};
I4["hd_bubble"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  stick(h, "hd_bubbleH", -0.5, 0.62, 0.065, "#ff4fa0", { g: 0.4 });
  put5(h, "hd_bubbleS", wind(-0.48, 0.56, 5, 0.062, 0.026), [-0.13, -0.55, -0.13, 0.13, 0.66, 0.13], 0.026, "#ffffff", { no: 1 });
  put5(h, "hd_bubbleR", Z(ring4(0, 0.29, 0.065), [0, 0.96, 0]), [-0.42, 0.54, -0.12, 0.42, 1.38, 0.12], 0.034, "#ffd02e", { g: 0.5 });
  put5(h, "hd_bubbleF", ell4([0, 0.96, 0], [0.27, 0.27, 0.045]), [-0.33, 0.62, -0.11, 0.33, 1.3, 0.11], 0.03, "#9fe6ff", { g: 1, m: 0.01, no: 1 });
  put5(h, "hd_bubbleB", U4(0.01, sph4([0.02, 1.4, 0.08], 0.19), sph4([-0.28, 1.46, 0.04], 0.13), sph4([0.2, 1.62, 0.02], 0.11), sph4([-0.1, 1.68, 0.06], 0.12)), [-0.48, 1.14, -0.16, 0.38, 1.86, 0.34], 0.038, "#c9f3ff", { g: 1, m: 0.01, o: 0.026, oc: "#3aa6e0" });
};
I4["hd_camera"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  h.rotation.y = 0.1;
  put5(h, "hd_cameraA", box4([0, 0.48, 0.06], [0.5, 0.29, 0.17], 0.09), [-0.6, 0.1, -0.2, 0.6, 0.86, 0.32], 0.042, dark, { g: 0.3 });
  put5(h, "hd_cameraT", U4(0.02, box4([0, 0.7, 0.06], [0.51, 0.085, 0.18], 0.05), box4([0, 0.82, 0.06], [0.19, 0.12, 0.15], 0.05)), [-0.6, 0.55, -0.2, 0.6, 1.02, 0.32], 0.036, silver, { g: 0.6 });
  put5(h, "hd_cameraL", Z(U4(0.02, lathe4([[0.25, 0], [0.25, 0.16], [0.2, 0.22]])), [0, 0.45, 0.2]), [-0.33, 0.12, 0.12, 0.33, 0.78, 0.5], 0.034, silver, { g: 0.7 });
  put5(h, "hd_cameraG", ell4([0, 0.45, 0.4], [0.175, 0.175, 0.09]), [-0.24, 0.2, 0.25, 0.24, 0.7, 0.55], 0.032, "#2f8dff", { g: 1, m: 0.01 });
  put5(h, "hd_cameraC", sph4([-0.05, 0.51, 0.475], 0.045), [-0.12, 0.44, 0.4, 0.02, 0.58, 0.54], 0.022, "#ffffff", { no: 1 });
  put5(h, "hd_cameraB", cap4([-0.36, 0.76, 0.06], [-0.36, 0.86, 0.06], 0.075), [-0.5, 0.62, -0.08, -0.22, 1, 0.2], 0.03, red2);
  put5(h, "hd_cameraW", box4([0.33, 0.7, 0.24], [0.1, 0.05, 0.03], 0.025), [0.17, 0.6, 0.16, 0.49, 0.8, 0.32], 0.026, "#ffe98a", { no: 1 });
  stick(h, "hd_cameraH", -0.12, 0.2, 0.08, dark);
};
var star3 = (R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = i * Math.PI / 5, q = i & 1 ? r : R;
  return [Math.sin(a) * q, Math.cos(a) * q];
});
I4["hd_squeak"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  stick(h, "hd_squeakH", -0.4, 0.66, 0.085, "#ffd02e", { g: 0.3 });
  put5(h, "hd_squeakS", wind(-0.38, 0.62, 4, 0.075, 0.035), [-0.16, -0.46, -0.16, 0.16, 0.72, 0.16], 0.028, red2, { no: 1 });
  const X = (f) => TR4(f, [0, 0.98, 0], [0, 0, Q2]);
  put5(h, "hd_squeakK", X(lathe4([[0.3, -0.36], [0.35, -0.28], [0.35, 0.28], [0.3, 0.36]])), [-0.48, 0.56, -0.44, 0.48, 1.4, 0.44], 0.044, red2, { g: 0.5 });
  put5(h, "hd_squeakE", MIR4(TR4(U4(0.02, ring4(0, 0.31, 0.075), ring4(0.11, 0.34, 0.075), lathe4([[0.36, 0.08], [0.36, 0.18]])), [0.35, 0.98, 0], [0, 0, -Q2])), [-0.72, 0.48, -0.5, 0.72, 1.48, 0.5], 0.044, "#2f74f0", { g: 0.4 });
  put5(h, "hd_squeakT", TR4(flat3(star3(0.2, 0.09), 0.42, 0.012), [0, 0.98, 0]), [-0.28, 0.72, -0.48, 0.28, 1.24, 0.48], 0.03, "#ffe14a", { no: 1 });
};
I4["hd_mjolnir"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "hd_mjolnirH", cap4([0, -0.34, 0], [0, 0.62, 0], 0.085), [-0.15, -0.49, -0.15, 0.15, 0.75, 0.15], 0.034, "#4a2414");
  put5(h, "hd_mjolnirW", wind(-0.3, 0.52, 5, 0.075, 0.03), [-0.17, -0.42, -0.17, 0.17, 0.62, 0.17], 0.028, "#b5712f", { no: 1 });
  put5(h, "hd_mjolnirB", cut2([0, 0.9, 0], [0.6, 0.32, 0.32], 0.17), [-0.68, 0.5, -0.42, 0.68, 1.3, 0.42], 0.04, "#9fb0cf", { g: 0.8, m: 0.3 });
  put5(h, "hd_mjolnirP", M3(box4([0, 0.9, 0], [0.25, 0.165, 0.345], 0.01), lathe4([[0.1, -0.52], [0.15, -0.44], [0.1, -0.34]]), cut2([0, 0.55, 0], [0.17, 0.06, 0.17], 0.05)), [-0.33, -0.6, -0.42, 0.33, 1.14, 0.42], 0.034, "#3a4766", { g: 0.6, no: 1 });
  put5(h, "hd_mjolnirR", MIR4((x, y, z) => Math.max(Math.abs(x - 0.36) - 0.05, cut2([0, 0.9, 0], [0.6, 0.35, 0.35], 0.17)(x * 0.2, y, z))), [-0.46, 0.48, -0.42, 0.46, 1.32, 0.42], 0.032, gold4, { g: 0.8, no: 1 });
  const L2 = poly3([[0.05, 0.15], [-0.11, -0.02], [-0.015, -0.02], [-0.06, -0.15], [0.12, 0.035], [0.02, 0.035], [0.1, 0.15]].slice(), 0, 0) && ((u, v) => poly3([[0.05, 0.15], [-0.11, -0.02], [-0.015, -0.02], [-0.06, -0.15], [0.12, 0.035], [0.02, 0.035], [0.1, 0.15]], u, v)), r1 = rune(1, 0.035, 0.085, 0.018), r22 = rune(3, 0.035, 0.085, 0.018);
  put5(h, "hd_mjolnirL", (x, y, z) => {
    const u = z < 0 ? -x : x, v = y - 0.9;
    return Math.max(Math.min(L2(u, v) - 4e-3, r1(u + 0.185, v), r22(u - 0.185, v)), Math.abs(Math.abs(z) - 0.345) - 0.035) * 0.9;
  }, [-0.3, 0.68, -0.42, 0.3, 1.12, 0.42], 0.022, "#5fe0ff", { g: 0.9, m: 0.01, no: 1 });
};
I4["hd_sword"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "hd_swordB", blade([[-0.17, 0.3], [-0.15, 0.5], [-0.27, 0.66], [-0.2, 0.78], [-0.225, 1.42], [0, 1.84], [0.225, 1.42], [0.2, 0.78], [0.27, 0.66], [0.15, 0.5], [0.17, 0.3]], 0.1), [-0.36, 0.22, -0.18, 0.36, 2.02, 0.18], 0.034, "#f2be3a", { g: 0.8, m: 0.4 });
  put5(h, "hd_swordF", flat3([[-0.085, 0.5], [0.085, 0.5], [0.1, 1.36], [0, 1.56], [-0.1, 1.36]], 0.108, 0.012), [-0.17, 0.42, -0.18, 0.17, 1.66, 0.18], 0.03, "#8a4312", { g: 0.4, no: 1 });
  const R = [0, 1, 2, 3].map((i) => rune([2, 0, 3, 1][i], 0.052, 0.072, 0.021)), ru = (x, y) => {
    const i = cl5(Math.round((y - 0.72) / 0.2), 0, 3);
    return R[i](x, y - 0.72 - i * 0.2);
  };
  put5(h, "hd_swordR", (x, y, z) => Math.max(ru(z < 0 ? -x : x, y), Math.abs(z) - 0.142) * 0.9, [-0.13, 0.6, -0.18, 0.13, 1.44, 0.18], 0.024, "#fff3b8", { g: 0.6, no: 1 });
  put5(h, "hd_swordG", U4(0.05, MIR4(U4(0.03, chain4([[0, 0.26, 0], [0.24, 0.27, 0], [0.42, 0.37, 0]], (t) => 0.1 - 0.01 * t), cap4([0.42, 0.37, 0], [0.5, 0.52, 0], 0.085, 0.03))), ell4([0, 0.3, 0], [0.17, 0.17, 0.16])), [-0.62, 0.06, -0.24, 0.62, 0.62, 0.24], 0.036, gold4, { g: 0.8, m: 0.3 });
  stick(h, "hd_swordH", -0.28, 0.2, 0.09, brown2);
  put5(h, "hd_swordK", U4(0.03, ell4([0, -0.36, 0], [0.13, 0.08, 0.12]), flat3([[-0.1, -0.4], [-0.19, -0.58], [-0.07, -0.53], [0, -0.66], [0.07, -0.53], [0.19, -0.58], [0.1, -0.4]], 0.05, 0.02)), [-0.27, -0.74, -0.2, 0.27, -0.22, 0.2], 0.03, gold4, { g: 0.8 });
  const a = G5(B.grip, 0, -0.02, -0.3), c = G5(B["hand" + -B.side], 0, 0.02, 0);
  a.rotation.x = -Q2;
  for (const [n, q] of [[a, 1], [c, 1.196]]) {
    const m = G5(n, 0, 0, 0);
    m.scale.setScalar(q);
    put5(m, "hd_swordA", lathe4([[0.185, 0], [0.215, 0.26], [0.12, 0.26], [0.12, 0]]), [-0.3, -0.08, -0.3, 0.3, 0.34, 0.3], 0.036, "#9a4f22", { g: 0.5 });
    const tw = twist(0.055, 24, 0.06, 0.2, 0.018);
    put5(m, "hd_swordE", (x, y, z) => {
      const A10 = Math.atan2(x, z), w = 1.5708, b = A10 - Math.round(A10 / w) * w;
      return Math.min(ring4(0.01, 0.185, 0.05)(x, y, z), ring4(0.25, 0.21, 0.05)(x, y, z), Math.max(tw(b * 0.2, y), Math.abs(Math.hypot(x, z) - 0.2 - 0.11 * y) - 0.03) * 0.9);
    }, [-0.32, -0.08, -0.32, 0.32, 0.34, 0.32], 0.028, gold4, { g: 0.7, no: 1 });
  }
};
I4["nade"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "nadeA", ell4([0, 0.42, 0.02], [0.35, 0.36, 0.35]), [-0.42, 0, -0.4, 0.42, 0.85, 0.44], 0.042, "#3b6b2c", { g: 0.5 });
  const N = ell4([0, 0.42, 0.02], [0.35, 0.36, 0.35]);
  put5(h, "nadeL", (x, y, z) => {
    const s = Math.abs(N(x, y, z)), X = Math.abs(x), l = Math.min(Math.abs(X - 0.13), Math.abs(y - 0.31), Math.abs(y - 0.53));
    return Math.hypot(s, l) - 0.026;
  }, [-0.42, 0, -0.4, 0.42, 0.85, 0.44], 0.03, "#152c14", { no: 1 });
  put5(h, "nadeT", U4(0.02, cap4([0, 0.76, 0.02], [0, 0.9, 0.02], 0.12), chain4([[0, 0.96, 0.02], [0.22, 0.98, 0.02], [0.4, 0.84, 0.02], [0.46, 0.5, 0.02]], () => 0.065)), [-0.2, 0.4, -0.16, 0.6, 1.1, 0.2], 0.034, silver, { g: 0.6 });
  put5(h, "nadeR", Z(ring4(0, 0.13, 0.04), [-0.24, 0.98, 0.02]), [-0.46, 0.76, -0.08, -0.02, 1.2, 0.12], 0.028, gold4, { g: 0.7 });
  ban4(G5(h, 0, 0.4, 0.36), "nadeB", 0.26, 0.022);
  stick(h, "nadeH", -0.1, 0.1, 0.08, "#3b6b2c");
};
I4["binos"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  h.rotation.x = -0.35;
  put5(h, "binosA", MIR4(Z(lathe4([[0.15, -0.34], [0.17, -0.1], [0.235, 0.1], [0.235, 0.46], [0.17, 0.46], [0.17, 0.4]]), [0.26, 0.42, 0.1])), [-0.58, 0.1, -0.32, 0.58, 0.74, 0.64], 0.042, "#1f2331", { g: 0.6 });
  put5(h, "binosR", MIR4(M3(Z(ring4(0, 0.225, 0.045), [0.26, 0.42, 0.52]), Z(ring4(0, 0.15, 0.04), [0.26, 0.42, -0.24]))), [-0.6, 0.1, -0.36, 0.6, 0.74, 0.62], 0.034, silver, { g: 0.7, no: 1 });
  put5(h, "binosG", MIR4(ell4([0.26, 0.42, 0.545], [0.185, 0.185, 0.09])), [-0.52, 0.18, 0.4, 0.52, 0.66, 0.7], 0.034, "#57c8ff", { g: 1, m: 0.01, no: 1 });
  put5(h, "binosE", MIR4(ell4([0.26, 0.42, -0.25], [0.12, 0.12, 0.04])), [-0.44, 0.24, -0.35, 0.44, 0.6, -0.16], 0.03, "#57c8ff", { g: 1, m: 0.01, no: 1 });
  put5(h, "binosC", U4(0.02, box4([0, 0.44, 0.1], [0.12, 0.07, 0.16], 0.05), Z(cap4([0, -0.12, 0], [0, 0.12, 0], 0.085), [0, 0.52, 0.1])), [-0.2, 0.3, -0.18, 0.2, 0.68, 0.38], 0.032, gold4, { g: 0.7 });
  stick(h, "binosH", -0.12, 0.24, 0.085, dark);
};
I4["knife"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "knifeB", blade([[-0.13, 0.28], [-0.17, 0.62], [-0.15, 1.02], [0.02, 1.38], [0.24, 1.66], [0.2, 1.22], [0.13, 0.92], [0.14, 0.28]], 0.085), [-0.26, 0.18, -0.15, 0.33, 1.76, 0.15], 0.03, "#c9d6ec", { g: 0.9, m: 0.4 });
  put5(h, "knifeF", flat3([[0.02, 0.36], [0.08, 0.36], [0.085, 0.92], [0.13, 1.22], [0.06, 1.1], [0.02, 0.9]], 0.092, 8e-3), [-0.05, 0.28, -0.16, 0.2, 1.3, 0.16], 0.026, "#7386ab", { g: 0.5, no: 1 });
  put5(h, "knifeG", U4(0.02, flat3([[-0.3, 0.18], [-0.24, 0.3], [0.24, 0.3], [0.34, 0.4], [0.3, 0.22], [0.14, 0.17], [-0.14, 0.17]], 0.085, 0.02), TR4(cut2([0, 0, 0], [0.12, 0.09, 0.12], 0.07), [0, -0.38, 0])), [-0.4, -0.54, -0.2, 0.42, 0.5, 0.2], 0.03, gold4, { g: 0.8 });
  stick(h, "knifeH", -0.3, 0.18, 0.085, "#3d1f14");
  put5(h, "knifeW", wind(-0.28, 0.14, 4, 0.08, 0.024), [-0.16, -0.38, -0.16, 0.16, 0.22, 0.16], 0.026, "#8a4a22", { no: 1 });
};
I4["commando"] = (B) => {
  const h = G5(B.grip, 0, 0, 0), S7 = [];
  for (let i = 0; i < 6; i++) S7.push([-0.2, 0.42 + i * 0.12], [-0.09, 0.47 + i * 0.12]);
  put5(h, "commandoB", blade([[0.17, 0.28], [-0.17, 0.28], ...S7, [-0.17, 1.14], [-0.02, 1.44], [0.16, 1.76], [0.19, 1.3]], 0.095), [-0.3, 0.2, -0.16, 0.28, 1.86, 0.16], 0.028, "#5b6680", { g: 0.7 });
  put5(h, "commandoE", (x, y, z) => Math.max(poly3([[0.1, 0.34], [0.17, 0.3], [0.19, 1.3], [0.16, 1.76], [0.09, 1.52], [0.12, 1.26]], x, y), Math.abs(z) - 0.075) - 6e-3, [0.02, 0.24, -0.14, 0.28, 1.86, 0.14], 0.026, "#e3ebf8", { g: 0.9, no: 1 });
  put5(h, "commandoG", U4(0.02, flat3([[-0.34, 0.2], [-0.3, 0.33], [0.3, 0.33], [0.36, 0.42], [0.36, 0.24], [0.28, 0.19]], 0.1, 0.02), cut2([0, -0.4, 0], [0.13, 0.09, 0.13], 0.07)), [-0.44, -0.56, -0.2, 0.46, 0.52, 0.2], 0.032, "#1e2230", { g: 0.5 });
  stick(h, "commandoH", -0.3, 0.2, 0.092, "#2d4a35");
  put5(h, "commandoF", M3(ring4(-0.22, 0.088, 0.03), ring4(-0.12, 0.088, 0.03), ring4(0.12, 0.088, 0.03), flat3([[-0.02, 0.42], [0.045, 0.42], [0.045, 1.16], [0.01, 1.3], [-0.02, 1.16]], 0.112, 8e-3)), [-0.16, -0.3, -0.17, 0.16, 1.38, 0.17], 0.026, "#1e2230", { no: 1 });
};
I4["goldcannon"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  h.rotation.x = 0.42;
  put5(h, "goldcannonA", U4(0.04, lathe4([[0.1, -0.3], [0.1, 0.16], [0.27, 0.26], [0.29, 0.45], [0.225, 1.2], [0.225, 1.22]]), sph4([0, -0.36, 0], 0.13)), [-0.38, -0.56, -0.38, 0.38, 1.32, 0.38], 0.042, "#eda81f", { g: 0.9, m: 0.4 });
  put5(h, "goldcannonR", M3(ring4(0.36, 0.275, 0.05), ring4(0.86, 0.24, 0.045), lathe4([[0.24, 1.14], [0.31, 1.2], [0.31, 1.36], [0.19, 1.36], [0.17, 1.28]])), [-0.4, 0.24, -0.4, 0.4, 1.46, 0.4], 0.036, "#8f4d12", { g: 0.7 });
  put5(h, "goldcannonM", lathe4([[0.195, 1.26], [0.195, 1.345]]), [-0.27, 1.18, -0.27, 0.27, 1.43, 0.27], 0.034, "#3a1d12", { no: 1 });
  put5(h, "goldcannonJ", ell4([0, 0.62, 0.25], [0.115, 0.115, 0.07]), [-0.18, 0.44, 0.12, 0.18, 0.8, 0.38], 0.028, red2, { g: 1, m: 0.01 });
};
var gun = (B, y = 0.1) => {
  const h = G5(B.grip, 0, y, 0.04);
  h.rotation.y = B.side * 0.42;
  return h;
};
var bar = (z0, z1, r0, r1, y) => cap4([0, y, z0], [0, y, z1], r0, r1);
I4["toygun"] = (B) => {
  const h = gun(B);
  put5(h, "toygunB", U4(0.03, box4([0, 0.19, 0.3], [0.15, 0.17, 0.44], 0.08), bar(0.6, 0.92, 0.13, 0.13, 0.21)), [-0.22, -0.06, -0.22, 0.22, 0.45, 1.12], 0.038, "#1f6fe0", { g: 0.7, m: 0.01 });
  put5(h, "toygunT", M3(Z(ring4(0, 0.13, 0.055), [0, 0.21, 0.98]), MIR4(box4([0.15, 0.2, 0.22], [0.025, 0.07, 0.2], 0.02))), [-0.25, -0.02, -0.05, 0.25, 0.45, 1.1], 0.03, "#ff8a2a", { g: 0.4 });
  put5(h, "toygunG", U4(0.03, cap4([0, 0.02, -0.04], [0, -0.34, -0.06], 0.095, 0.115)), [-0.18, -0.52, -0.24, 0.18, 0.18, 0.14], 0.034, "#ff8a2a");
  put5(h, "toygunS", box4([0, 0.4, 0.16], [0.06, 0.06, 0.24], 0.04), [-0.13, 0.28, -0.15, 0.13, 0.52, 0.47], 0.03, "#ffd02e");
  put5(h, "toygunM", Z(lathe4([[0.075, 0], [0.075, 0.05]]), [0, 0.21, 1]), [-0.14, 0.07, 0.93, 0.14, 0.35, 1.12], 0.026, "#1f2c55", { no: 1 });
};
var scope = (h, k, c, g, y, z) => {
  put5(h, k + "C", U4(0.02, bar(z - 0.24, z + 0.22, 0.085, 0.085, y), Z(lathe4([[0.09, 0.16], [0.14, 0.24], [0.14, 0.36]]), [0, y, z]), Z(lathe4([[0.125, -0.34], [0.125, -0.22], [0.09, -0.18]]), [0, y, z]), box4([0, y - 0.13, z], [0.05, 0.09, 0.12], 0.03)), [-0.21, y - 0.29, z - 0.42, 0.21, y + 0.21, z + 0.44], 0.034, c, { g: 0.4 });
  put5(h, k + "L", MIR4(M3(ell4([0, y, z + 0.37], [0.11, 0.11, 0.035]), ell4([0, y, z - 0.35], [0.095, 0.095, 0.03]))), [-0.17, y - 0.17, z - 0.44, 0.17, y + 0.17, z + 0.46], 0.028, g, { g: 1, m: 0.01, no: 1 });
};
I4["sniper"] = (B) => {
  const h = gun(B);
  put5(h, "sniperA", U4(0.03, box4([0, 0.17, 0.24], [0.12, 0.13, 0.46], 0.06), TR4(flat3([[-0.2, 0.16], [-0.22, -0.06], [-0.62, -0.22], [-0.66, 0.16]], 0.075, 0.03), [0, 0.08, 0], [0, -Q2, 0])), [-0.2, -0.24, -0.78, 0.2, 0.4, 0.78], 0.038, "#6a2be0", { g: 0.7, m: 0.01 });
  put5(h, "sniperB", M3(bar(0.62, 1.24, 0.065, 0.06, 0.18), MIR4(cut2([0, 0.18, 1.32], [0.11, 0.075, 0.13], 0.05)), cap4([0, 0.02, -0.04], [0, -0.32, -0.05], 0.09, 0.1), MIR4(cap4([0, 0.08, 0.78], [0.2, -0.16, 0.86], 0.04, 0.04))), [-0.3, -0.5, -0.2, 0.3, 0.36, 1.7], 0.034, "#1c1f2c", { g: 0.6 });
  scope(h, "sniper", "#1c1f2c", "#2fe0d8", 0.5, 0.18);
};
I4["bpistol"] = (B) => {
  const h = gun(B);
  put5(h, "bpistolA", U4(0.01, cut2([0, 0.24, 0.28], [0.13, 0.135, 0.46], 0.07), bar(0.7, 0.84, 0.075, 0.075, 0.25)), [-0.2, 0.03, -0.26, 0.2, 0.45, 1], 0.034, "#343a4e", { g: 0.8, m: 0.2 });
  put5(h, "bpistolB", U4(0.03, box4([0, 0.1, 0.2], [0.11, 0.07, 0.32], 0.04), cap4([0, 0.05, -0.05], [0, -0.36, -0.08], 0.1, 0.115)), [-0.18, -0.54, -0.26, 0.18, 0.24, 0.6], 0.034, "#14161f");
  put5(h, "bpistolR", M3(Z(ring4(0, 0.075, 0.03), [0, 0.25, 0.9]), box4([0, 0.4, 0.62], [0.035, 0.05, 0.05], 0.02), box4([0, 0.4, -0.08], [0.07, 0.04, 0.05], 0.02)), [-0.15, 0.12, -0.2, 0.15, 0.5, 0.98], 0.026, "#ffb81c", { no: 1 });
  for (const s of [-1, 1]) {
    const l = G5(h, s * 0.145, 0.24, 0.3);
    l.rotation.y = s * Q2;
    ban4(l, "bpistolN", 0.22, 0.02);
  }
};
I4["longgun"] = (B) => {
  const h = gun(B);
  put5(h, "longgunW", U4(0.03, TR4(flat3([[-0.16, 0.18], [-0.18, -0.04], [-0.6, -0.24], [-0.68, 0.14]], 0.08, 0.035), [0, 0.08, 0], [0, -Q2, 0]), box4([0, 0.11, 0.66], [0.105, 0.08, 0.24], 0.05)), [-0.22, -0.28, -0.82, 0.22, 0.36, 1], 0.038, "#8f5324", { g: 0.4 });
  put5(h, "longgunA", U4(0.02, box4([0, 0.18, 0.16], [0.12, 0.14, 0.38], 0.05), bar(0.5, 1.16, 0.07, 0.065, 0.22), bar(1.1, 1.26, 0.1, 0.1, 0.22), cap4([0, 0.04, -0.04], [0, -0.32, -0.05], 0.09, 0.1), box4([0, -0.1, 0.34], [0.07, 0.2, 0.1], 0.04)), [-0.2, -0.5, -0.3, 0.2, 0.4, 1.62], 0.036, "#2c3142", { g: 0.7 });
  scope(h, "longgun", "#262a3d", "#2fe0d8", 0.52, 0.14);
};
var neck = (h, k, c, c22) => {
  put5(h, k + "N", M3(box4([0, 0.86, 0.24], [0.065, 0.56, 0.05], 0.03)), [-0.13, 0.24, 0.12, 0.13, 1.48, 0.36], 0.03, c);
  put5(h, k + "F", M3(...[0, 1, 2, 3].map((i) => box4([0, 0.58 + i * 0.2, 0.3], [0.07, 0.018, 0.02], 0.012)), MIR4(box4([0.026, 0.56, 0.305], [8e-3, 0.86, 8e-3], 6e-3))), [-0.12, -0.32, 0.22, 0.12, 1.46, 0.36], 0.02, c22, { no: 1 });
};
I4["miniguitar"] = (B) => {
  const h = G5(B.grip, 0, 0.02, 0.03);
  put5(h, "miniguitarB", U4(0.1, Z(lathe4([[0.34, -0.1], [0.37, -0.07], [0.37, 0.07], [0.34, 0.1]]), [0, -0.12, 0.28]), Z(lathe4([[0.24, -0.1], [0.27, -0.07], [0.27, 0.07], [0.24, 0.1]]), [0, 0.28, 0.28])), [-0.46, -0.58, 0.1, 0.46, 0.64, 0.46], 0.042, "#e3a04c", { g: 0.4 });
  put5(h, "miniguitarS", (x, y, z) => {
    const a = smin4(Math.hypot(x, y + 0.12) - 0.375, Math.hypot(x, y - 0.28) - 0.275, 0.1);
    return Math.hypot(a, Math.abs(z - 0.28) - 0.085) - 0.028;
  }, [-0.48, -0.6, 0.1, 0.48, 0.64, 0.46], 0.032, brown2, { no: 1 });
  put5(h, "miniguitarO", M3(ell4([0, 0.1, 0.39], [0.125, 0.125, 0.06]), box4([0, -0.28, 0.395], [0.15, 0.035, 0.03], 0.02)), [-0.22, -0.38, 0.28, 0.22, 0.28, 0.51], 0.026, "#4a2410", { no: 1 });
  neck(h, "miniguitar", brown2, "#fff1c4");
  put5(h, "miniguitarP", M3(box4([0, 1.5, 0.24], [0.12, 0.16, 0.055], 0.04), MIR4(M3(sph4([0.17, 1.43, 0.24], 0.045), sph4([0.17, 1.57, 0.24], 0.045)))), [-0.28, 1.28, 0.12, 0.28, 1.72, 0.36], 0.03, "#c47a34");
};
I4["fireguitar"] = (B) => {
  const h = G5(B.grip, 0, 0.02, 0.03);
  const V2 = [[-0.09, 0.46], [0.09, 0.46], [0.3, 0.04], [0.7, -0.66], [0.3, -0.42], [0.1, -0.12], [0, -0.02], [-0.1, -0.12], [-0.3, -0.42], [-0.7, -0.66], [-0.3, 0.04]];
  put5(h, "fireguitarA", TR4(flat3(V2, 0.075, 0.022), [0, 0, 0.26]), [-0.82, -0.78, 0.1, 0.82, 0.56, 0.42], 0.036, "#c4161f", { g: 0.8, m: 0.01 });
  const f1 = [[0, 0.4], [0.1, 0.2], [0.17, 0.22], [0.2, 0.02], [0.3, 0.03], [0.34, -0.18], [0.44, -0.2], [0.58, -0.54], [0.3, -0.33], [0.11, -0.04], [0, 0.06]], f2 = [[0, 0.3], [0.07, 0.14], [0.13, 0.14], [0.16, -0.02], [0.24, -0.05], [0.38, -0.34], [0.24, -0.22], [0.1, 0.02], [0, 0.12]];
  put5(h, "fireguitarO", MIR4(TR4(flat3(f1, 0.108, 4e-3), [0, 0, 0.25])), [-0.66, -0.62, 0.08, 0.66, 0.48, 0.42], 0.028, "#ff7a12", { no: 1, g: 0.5 });
  put5(h, "fireguitarY", MIR4(TR4(flat3(f2, 0.128, 4e-3), [0, 0, 0.25])), [-0.46, -0.42, 0.06, 0.46, 0.38, 0.44], 0.026, "#ffd83a", { no: 1, g: 0.5 });
  put5(h, "fireguitarK", box4([0, 0.02, 0.395], [0.1, 0.035, 0.03], 0.012), [-0.18, -0.08, 0.3, 0.18, 0.12, 0.48], 0.026, "#d9e2f2", { no: 1, g: 0.8 });
  neck(h, "fireguitar", "#1c1220", "#ffe9a8");
  put5(h, "fireguitarP", TR4(flat3([[-0.08, 1.32], [0.08, 1.32], [0.26, 1.7], [0.07, 1.56], [0, 1.44], [-0.07, 1.56], [-0.26, 1.7]], 0.045, 0.02), [0, 0, 0.24]), [-0.36, 1.24, 0.12, 0.36, 1.8, 0.36], 0.028, "#c4161f", { g: 0.8, m: 0.01 });
  put5(h, "fireguitarT", MIR4(M3(sph4([0.17, 1.44, 0.24], 0.042), sph4([0.23, 1.56, 0.24], 0.042))), [-0.32, 1.36, 0.14, 0.32, 1.65, 0.34], 0.026, gold4, { g: 0.8 });
};
I4["summitflag"] = (B) => {
  const h = G5(B.grip, 0, 0, 0), s = B.side;
  stick(h, "summitflagP", -0.75, 1.36, 0.055, "#8f9bb8", { g: 0.6 });
  put5(h, "summitflagK", sph4([0, 1.46, 0], 0.12), [-0.18, 1.28, -0.18, 0.18, 1.64, 0.18], 0.032, gold4, { g: 0.8 });
  const w = G5(h, 0, 1, 0);
  w.scale.x = s;
  const f = (x) => 0.075 * Math.sin(x * 6.5), F = (P, t, r) => (x, y, z) => flat3(P, t, r)(x, y - 0.05 * Math.sin(x * 6.5), z - f(x)) * 0.85;
  put5(w, "summitflagA", F([[0.04, -0.27], [0.04, 0.27], [0.78, 0.27], [0.62, 0], [0.78, -0.27]], 0.035, 0.02), [-0.05, -0.42, -0.18, 1, 0.42, 0.18], 0.036, red2);
  put5(w, "summitflagM", F([[0.1, -0.19], [0.3, 0.18], [0.4, 0.02], [0.46, 0.1], [0.58, -0.19]], 0.055, 0.012), [0.04, -0.3, -0.18, 0.76, 0.3, 0.18], 0.028, "#ffffff", { no: 1 });
};
var banF2 = (x, y, z) => {
  const a = cl5(Math.atan2(y - 0.36, x + 0.72), -0.8, 0.92), t = (a + 0.8) / 1.72, k = cl5((t - 0.12) / 0.48), e = cl5((1 - t) / 0.3);
  return Math.hypot(x + 0.72 - Math.cos(a) * 0.82, y - 0.36 - Math.sin(a) * 0.82, z) - 0.092 - 0.115 * k * k * (3 - 2 * k) * Math.sqrt(e * (2 - e));
};
var banana = (B, id, c, g, tip) => {
  const h = G5(B.grip, 0, 0, 0);
  h.scale.x = B.side;
  put5(h, "vinebananaA", banF2, [-0.62, -0.55, -0.32, 0.4, 1.36, 0.32], 0.042, c, g);
  put5(h, "vinebananaT", U4(0.02, chain4([[-0.24, 1.05, 0], [-0.34, 1.18, 0], [-0.38, 1.32, 0]], () => 0.075), sph4([-0.17, -0.27, 0], 0.095)), [-0.52, -0.44, -0.16, -0.02, 1.46, 0.16], 0.034, tip);
  return h;
};
I4["vinebanana"] = (B) => {
  const h = banana(B, "vinebanana", "#ffd52e", { g: 0.35 }, "#7a4a1e");
  const lf = (k, p, r) => {
    const g = G5(h, ...p);
    g.rotation.set(...r);
    put5(g, "vinebananaL", INT4(0.02, ell4([0.2, 0, -0.06], [0.3, 0.17, 0.13]), ell4([0.2, 0, 0.06], [0.3, 0.17, 0.13])), [-0.16, -0.24, -0.12, 0.56, 0.24, 0.12], 0.03, "#4fc04a", { g: 0.3 });
  };
  lf(0, [-0.36, 1.3, 0], [0, 0, 0.25]);
  lf(1, [-0.38, 1.32, 0], [0, 0, 1.75]);
  lf(2, [-0.14, -0.26, 0.1], [0, -0.4, 0.1]);
};
I4["goldbanana"] = (B) => {
  const h = banana(B, "goldbanana", "#f0a91a", { g: 1, m: 0.6 }, "#5a2f10");
  const st2 = [[0.5, 0], [0.1, 0.1], [0, 0.5], [-0.1, 0.1], [-0.5, 0], [-0.1, -0.1], [0, -0.5], [0.1, -0.1]];
  [[0.1, 0.74, 0.22, 0.34], [-0.1, 1.02, 0.18, 0.22]].forEach(([x, y, z, k]) => {
    const g = G5(h, x, y, z);
    g.scale.setScalar(k);
    put5(g, "goldbananaS", flat3(st2, 0.07, 0.04), [-0.66, -0.66, -0.2, 0.66, 0.66, 0.2], 0.06, "#fffbe0", { g: 1, m: 0.01, o: 0.035, oc: "#d98a10" });
  });
};
var wheel = (B, c, hub, mk, g) => {
  const h = G5(B.grip, 0, 0.52, 0);
  put5(h, "wheelR", Z(ring4(0, 0.52, 0.095), [0, 0, 0]), [-0.7, -0.7, -0.16, 0.7, 0.7, 0.16], 0.042, c, g);
  put5(h, "wheelS", U4(0.05, ...[-Q2, Math.PI / 6, Math.PI * 5 / 6].map((a) => cap4([0, 0, 0.03], [Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0], 0.075, 0.065)), Z(lathe4([[0.17, -0.05], [0.19, 0], [0.17, 0.09]]), [0, 0, 0.03])), [-0.6, -0.6, -0.12, 0.6, 0.42, 0.2], 0.038, hub, { g: 0.6 });
  put5(h, "wheelH", MIR4(ell4([0, 0, 0.12], [0.105, 0.105, 0.06])), [-0.17, -0.17, 0, 0.17, 0.17, 0.24], 0.028, red2, { g: 0.8 });
  put5(h, "wheelM", CUT(Z(ring4(0, 0.52, 0.112), [0, 0, 0]), mk ? (x, y) => Math.min(Math.abs(y - x) - 0.12, Math.abs(y + x) - 0.12) : (x, y) => Math.max(Math.abs(x) - 0.12, -y)), [-0.7, -0.7, -0.17, 0.7, 0.7, 0.17], 0.036, red2, { no: 1 });
};
I4["wheel"] = (B) => wheel(B, "#1d202c", silver, 0, { g: 0.5 });
I4["goldwheel"] = (B) => {
  wheel(B, "#efa91d", "#a3621a", 0, { g: 0.9, m: 0.4 });
  const h = G5(B.grip, 0, 0.52, 0);
  put5(h, "goldwheelD", M3(...[0, 1, 2, 4, 5, 6].filter((i) => i !== 2 && i !== 6).map((i) => sph4([Math.cos(i * Q2 / 2) * 0.52, Math.sin(i * Q2 / 2) * 0.52, 0.08], 0.075))), [-0.7, -0.5, -0.04, 0.7, 0.5, 0.2], 0.032, red2, { g: 0.8 });
  spark(h, -0.36, 0.4, 0.16, 0.32);
  spark(h, 0.5, -0.26, 0.14, 0.22);
};
I4["sling"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "slingA", U4(0.06, cap4([0, -0.44, 0], [0, 0.36, 0], 0.095, 0.1), MIR4(chain4([[0, 0.36, 0], [0.2, 0.52, 0], [0.31, 0.76, 0], [0.34, 1.06, 0]], () => 0.095))), [-0.5, -0.6, -0.17, 0.5, 1.22, 0.17], 0.038, wood);
  put5(h, "slingR", MIR4(cap4([0.335, 0.94, 0], [0.345, 1.08, 0], 0.125)), [-0.54, 0.76, -0.2, 0.54, 1.26, 0.2], 0.034, red2);
  put5(h, "slingB", MIR4(chain4([[0.36, 1, 0.08], [0.24, 0.84, 0.24], [0.1, 0.74, 0.34], [0, 0.72, 0.36]], () => 0.05)), [-0.46, 0.6, 0, 0.46, 1.12, 0.46], 0.03, "#ffb23e");
  put5(h, "slingC", box4([0, 0.72, 0.37], [0.13, 0.085, 0.045], 0.04), [-0.2, 0.58, 0.26, 0.2, 0.86, 0.48], 0.028, "#7a4a1e");
  put5(h, "slingW", wind(-0.42, -0.14, 3, 0.095, 0.04), [-0.2, -0.56, -0.2, 0.2, 0, 0.2], 0.03, red2, { no: 1 });
};
var club = (B, c, c22, g) => {
  const h = G5(B.grip, 0, 0, 0);
  h.scale.x = B.side;
  stick(h, "clubS", -0.1, 1.12, 0.055, c, g);
  stick(h, "clubG", -0.52, 0.26, 0.085, c22);
  put5(h, "clubH", U4(0.05, TR4(U4(0.1, cap4([0, -0.03, 0], [0.2, -0.03, 0.02], 0.085, 0.12), ell4([0.3, 0.04, 0.03], [0.24, 0.22, 0.13])), [0, 1.22, 0], [-0.15, 0, 0.1]), cap4([0, 1.02, 0], [0, 1.18, 0], 0.075)), [-0.24, 0.88, -0.24, 0.68, 1.7, 0.24], 0.038, c, g);
  put5(h, "clubL", M3(...[0, 1, 2].map((i) => TR4(box4([0.29, -0.04 + i * 0.085, 0.03], [0.12 - 0.02 * Math.abs(i - 1), 0.016, 0.145], 0.01), [0, 1.22, 0], [-0.15, 0, 0.1]))), [0, 1, -0.24, 0.56, 1.62, 0.24], 0.024, c22, { no: 1 });
};
I4["club"] = (B) => club(B, "#aebcd6", "#20242f", { g: 0.9, m: 0.3 });
I4["goldclub"] = (B) => {
  club(B, "#efa91d", "#7a3f10", { g: 0.9, m: 0.4 });
  const h = G5(B.grip, 0, 0, 0);
  spark(h, B.side * 0.36, 1.54, 0.16, 0.27);
  spark(h, -B.side * 0.12, 1.4, 0.1, 0.2);
};
var fan = (x, y, z) => {
  const Y2 = y - 0.12, r = Math.hypot(x, Y2), a = Math.atan2(x, Y2), rb = Math.abs(Math.cos(a * 4.6)), R = 0.86 - 0.16 * a * a + 0.045 * rb, ed = r - R, zz = 0.17 * Math.sin(Math.min(1, r / 0.8) * 2.6);
  return Math.max(ed * 0.7, (Math.abs(z) - zz * 0.75 - 0.022 - 0.045 * rb * Math.min(1, r * 2)) * 0.7, (Math.abs(a) - 0.98) * r * 0.8) - 0.02;
};
var shell = (B, c, c22, g) => {
  const h = G5(B.grip, 0, 0.05, 0.04);
  put5(h, "shellA", U4(0.03, fan, box4([0, 0.17, 0], [0.2, 0.09, 0.09], 0.05)), [-0.85, -0.02, -0.3, 0.85, 1.14, 0.3], 0.036, c, g);
  put5(h, "shellK", (x, y, z) => {
    const r = Math.hypot(x, y - 0.12);
    return Math.max(Math.abs(fan(x, y, z)) - 0.018, Math.abs(Math.cos(Math.atan2(x, y - 0.12) * 4.6)) * r / 4.6 - 0.02, 0.16 - r, r - 0.8) * 0.8;
  }, [-0.85, -0.02, -0.3, 0.85, 1.14, 0.3], 0.032, c22, { no: 1 });
  stick(h, "shellH", -0.12, 0.14, 0.08, c);
  return h;
};
I4["shell"] = (B) => {
  shell(B, "#ffb5a3", "#d9503f", { g: 0.4 });
};
I4["pearlshell"] = (B) => {
  const h = shell(B, "#f6bdf2", "#b765cf", { g: 0.7 });
  put5(h, "pearlshellP", sph4([0, 0.42, 0.24], 0.2), [-0.27, 0.15, -0.03, 0.27, 0.69, 0.51], 0.034, "#fffdf4", { g: 1, m: 0.01 });
  spark(h, -0.4, 0.92, 0.16, 0.26);
  spark(h, 0.52, 0.8, 0.14, 0.18);
};
var balloon = (B, c) => {
  const h = G5(B.grip, 0, 0, 0);
  h.rotation.z = B.side * 0.03;
  put5(h, "balloonhS", chain4([[0, -0.42, 0], [0.05, -0.2, 0], [0, 0.1, 0], [-0.05, 0.3, 0], [0.04, 0.44, 0], [0, 0.6, 0]], () => 0.034), [-0.14, -0.5, -0.08, 0.14, 0.94, 0.08], 0.026, "#ffffff");
  put5(h, "balloonhA", U4(0.05, (x, y, z) => ell4([0, 1.16, 0], [0.46, 0.54, 0.46])(x * (1 + 0.16 * (1.16 - y)), y, z * (1 + 0.16 * (1.16 - y))), cap4([0, 0.64, 0], [0, 0.57, 0], 0.03, 0.1)), [-0.62, 0.4, -0.62, 0.62, 1.82, 0.62], 0.05, c, { g: 0.9, m: 0.01 });
  return h;
};
I4["balloonh"] = (B) => {
  const h = balloon(B, "#2f8dff");
  put5(h, "balloonhW", ell4([-0.25, 1.42, 0.29], [0.07, 0.13, 0.09]), [-0.4, 1.22, 0.12, -0.1, 1.62, 0.46], 0.03, "#e4f4ff", { no: 1 });
};
I4["angryballoon"] = (B) => {
  const h = balloon(B, "#d3121f");
  put5(h, "angryballoonH", MIR4(chain4([[0.24, 1.52, 0], [0.42, 1.68, 0], [0.46, 1.84, 0], [0.4, 2.04, 0]], (t) => 0.12 - 0.105 * t)), [-0.62, 1.36, -0.18, 0.62, 2.12, 0.18], 0.032, "#4a0a14", { g: 0.4 });
  const e = G5(h, 0, 1.14, 0);
  put5(e, "angryballoonE", MIR4(ell4([0.17, 0.06, 0.4], [0.13, 0.13, 0.08])), [-0.36, -0.14, 0.26, 0.36, 0.26, 0.54], 0.03, "#ffffff", { no: 1 });
  put5(e, "angryballoonD", M3(MIR4(M3(sph4([0.13, 0.03, 0.47], 0.05), cap4([0.07, 0.12, 0.47], [0.31, 0.25, 0.38], 0.045))), chain4([[-0.17, -0.27, 0.415], [-0.08, -0.19, 0.45], [0.08, -0.19, 0.45], [0.17, -0.27, 0.415]], () => 0.035)), [-0.42, -0.36, 0.28, 0.42, 0.36, 0.58], 0.026, "#3a0712", { no: 1 });
};
I4["hammer"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  put5(h, "hammerH", U4(0.03, cap4([0, -0.52, 0], [0, 0.7, 0], 0.085, 0.08)), [-0.16, -0.68, -0.16, 0.16, 0.84, 0.16], 0.036, "#8a5527");
  put5(h, "hammerW", wind(-0.5, -0.14, 4, 0.085, 0.032), [-0.2, -0.62, -0.2, 0.2, -0.02, 0.2], 0.028, "#241a1c", { no: 1 });
  const oc = (R, x0, x1) => (x, y, z) => {
    const Y2 = Math.abs(y - 0.92), Z2 = Math.abs(z), X = Math.abs(x);
    return Math.max(Y2 - R, Z2 - R, (Y2 + Z2) * 0.707 - R * 1.02, X - x1, x0 - X);
  };
  put5(h, "hammerK", M3(oc(0.25, -1, 0.36), (x, y, z) => {
    const X = Math.abs(x), R = X < 0.4 ? 0.25 + (X - 0.3) * 1.2 : X > 0.5 ? 0.37 - (X - 0.5) * 0.9 : 0.37;
    return oc(R, 0.3, 0.6)(x, y, z) * 0.7;
  }), [-0.68, 0.46, -0.46, 0.68, 1.38, 0.46], 0.038, "#6a7694", { g: 0.8, m: 0.3, t: { k: "hammer", on: "flat", x: 0.16, y: 0.16, c: "#3d465e" } });
  put5(h, "hammerB", M3(oc(0.3, -1, 0.115), MIR4(oc(0.385, 0.42, 0.47))), [-0.54, 0.46, -0.46, 0.54, 1.38, 0.46], 0.034, gold4, { g: 0.8, no: 1 });
  put5(h, "hammerN", M3(TR4(cut2([0, 0, 0], [0.085, 0.085, 0.03], 0.05), [0, 0.92, 0.32]), TR4(cut2([0, 0, 0], [0.085, 0.085, 0.03], 0.05), [0, 0.92, -0.32]), flat3([[-0.07, 1.2], [0.07, 1.2], [0, 1.42]], 0.05, 0.012)), [-0.15, 0.76, -0.42, 0.15, 1.5, 0.42], 0.026, "#2b3044", { g: 0.6 });
};
I4["trident"] = (B) => {
  const h = G5(B.grip, 0, 0, 0);
  stick(h, "tridentP", -0.84, 0.86, 0.062, "#12778f", { g: 0.8, m: 0.2 });
  put5(h, "tridentG", U4(0.015, ring4(0.44, 0.065, 0.045), ring4(0.3, 0.062, 0.035), ring4(-0.34, 0.065, 0.045), lathe4([[0.02, -1.06], [0.1, -0.88], [0.06, -0.8]]), flat3([[-0.22, 0.8], [-0.34, 1.02], [-0.16, 0.96], [0, 1.04], [0.16, 0.96], [0.34, 1.02], [0.22, 0.8], [0, 0.74]], 0.09, 0.02)), [-0.44, -1.14, -0.2, 0.44, 1.14, 0.2], 0.032, gold4, { g: 0.9, m: 0.3 });
  const sp2 = (x, y, k) => blade([[x - 0.05 * k, y - 0.62], [x - 0.055 * k, y - 0.2], [x - 0.17 * k, y - 0.3], [x - 0.1 * k, y - 0.04], [x, y + 0.24], [x + 0.1 * k, y - 0.04], [x + 0.17 * k, y - 0.3], [x + 0.055 * k, y - 0.2], [x + 0.05 * k, y - 0.62]], 0.075);
  put5(h, "tridentF", M3(sp2(0, 1.66, 1.1), MIR4(U4(0.02, sp2(0.4, 1.46, 0.95), chain4([[0.08, 0.92, 0], [0.3, 0.94, 0], [0.4, 1.06, 0], [0.4, 1.2, 0]], (t) => 0.065 - 0.01 * t)))), [-0.66, 0.76, -0.16, 0.66, 2, 0.16], 0.03, "#6fe6fb", { g: 0.9, m: 0.3, o: 0.026, oc: "#0b5a78" });
  put5(h, "tridentJ", (x, y, z) => (Math.abs(x) / 0.1 + Math.abs(y - 0.9) / 0.13 + Math.abs(z - 0.11) / 0.1 - 1) * 0.055, [-0.17, 0.7, -0.02, 0.17, 1.1, 0.28], 0.026, "#1f55e0", { g: 1, m: 0.01 });
};
var gem2 = (() => {
  const N = [];
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    N.push([Math.sin(a) * 0.88, -0.475, Math.cos(a) * 0.88, 0.275], [Math.sin(a + 0.52) * 0.68, 0.733, Math.cos(a + 0.52) * 0.68, 0.375]);
  }
  return (x, y, z) => {
    let d = y - 0.36;
    for (const [a, b, c, e] of N) d = Math.max(d, a * x + b * y + c * z - e);
    return d - 6e-3;
  };
})();
var scep = (B, c, cr2, c22) => {
  const h = G5(B.grip, 0, 0, 0);
  stick(h, "sc1H", -0.46, 0.6, 0.062, gold4, { g: 0.9, m: 0.3 });
  put5(h, "sc1T", wind(-0.4, 0.54, 6, 0.058, 0.024), [-0.13, -0.5, -0.13, 0.13, 0.66, 0.13], 0.026, "#8a4a10", { no: 1 });
  put5(h, "sc1K", U4(0.015, lathe4([[0.03, -0.74], [0.13, -0.58], [0.06, -0.48]]), cut2([0, 0.62, 0], [0.12, 0.07, 0.12], 0.06), ...[0, 1, 2, 3].map((i) => {
    const a = i * Q2 + Q2 / 2, S7 = Math.sin(a), C8 = Math.cos(a);
    return chain4([[0, 0.62, 0], [S7 * 0.26, 0.7, C8 * 0.26], [S7 * 0.43, 0.9, C8 * 0.43], [S7 * 0.44, 1.1, C8 * 0.44], [S7 * 0.36, 1.34, C8 * 0.36]], (t) => 0.075 - 0.058 * t);
  })), [-0.54, -0.82, -0.54, 0.54, 1.42, 0.54], 0.034, gold4, { g: 0.9, m: 0.3 });
  const g = G5(h, 0, 1.02, 0);
  put5(g, "sc1G", gem2, [-0.52, -0.78, -0.52, 0.52, 0.46, 0.52], 0.034, c, { g: 1, m: 0.01, o: 0.026, oc: c22 });
  if (cr2) put5(h, "sc1C", (x, y, z) => {
    const r = Math.hypot(x, z), a = Math.atan2(x, z) / (Q2 * 0.8), q = Math.abs(a - Math.round(a)) * 2;
    return Math.max(Math.abs(r - 0.2 - 0.1 * (y - 1.38)) - 0.04, 1.36 - y, y - 1.7 + 0.2 * q) * 0.75;
  }, [-0.36, 1.28, -0.36, 0.36, 1.8, 0.36], 0.028, gold4, { g: 0.9 });
  else spark(h, 0.26 * B.side, 1.44, 0.28, 0.24);
};
I4["sc1"] = (B) => scep(B, "#8a24e8", 1, "#3c0a80");
I4["sc2"] = (B) => scep(B, "#0fae56", 1, "#075a2c");
I4["sc3"] = (B) => scep(B, "#e0122f", 0, "#7a0a1e");
I4["sc4"] = (B) => scep(B, "#1d6cf0", 0, "#0b3790");
I4["js_cards"] = (B) => {
  const h = G5(B.grip, 0, 0.05, 0.02), s = B.side;
  [["#b3121c", "#ffd9c0", 0.5, -0.06], ["#e09a14", "#fff6d0", 0.06, 0], ["#5a1cc4", "#ffffff", -0.38, 0.07]].forEach(([c, d, a, z], i) => {
    const g = G5(h, 0, 0.02, z);
    g.rotation.z = a * s;
    put5(g, "js_cardsA", box4([0, 0.56, 0], [0.25, 0.38, 0.03], 0.028), [-0.33, 0.12, -0.09, 0.33, 1, 0.09], 0.03, "#ffffff", { o: 0.028 });
    put5(g, "js_cardsB", box4([0, 0.56, 0], [0.195, 0.325, 0.042], 0.028), [-0.27, 0.18, -0.1, 0.27, 0.94, 0.1], 0.03, c, { no: 1 });
    put5(g, "js_cardsD", flat3([[0, 0.74], [0.11, 0.56], [0, 0.38], [-0.11, 0.56]], 0.042, 0.014), [-0.18, 0.3, -0.11, 0.18, 0.82, 0.11], 0.026, d, { no: 1 });
  });
  spark(h, s * 0.52, 0.98, 0.16, 0.22);
  spark(h, -s * 0.42, 0.72, 0.12, 0.18);
};
I4["gv_lava"] = (h, s) => {
  put5(h, "gv_lavaC", (x, y, z) => {
    const a = Math.atan2(x, z) * 1.1141, q2 = Math.abs(a - Math.round(a)) * 2, r = Math.hypot(x, z);
    return Math.max(Math.abs(r - 0.235 - 0.1 * (y + 0.05)) - 0.055, -0.12 - y, y - 0.34 + 0.18 * q2) * 0.8;
  }, [-0.42, -0.2, -0.42, 0.42, 0.42, 0.42], 0.034, "#e8590e", { g: 0.5 });
  put5(h, "gv_lavaR", U4(0.02, ring4(-0.06, 0.245, 0.055), ring4(0.08, 0.292, 0.034)), [-0.42, -0.18, -0.42, 0.42, 0.2, 0.42], 0.03, "#2a1a20", { g: 0.5 });
  const q = (P) => ln(P, 0.03), L2 = [q([[0, -0.06], [-0.03, -0.14], [0.02, -0.19], [-0.01, -0.3]]), q([[-0.03, -0.14], [-0.11, -0.17], [-0.13, -0.27]]), q([[0.02, -0.19], [0.1, -0.2], [0.13, -0.29]]), q([[0.01, -0.1], [0.12, -0.09]])];
  put5(h, "gv_lavaL", (x, y, z) => {
    let d = 9;
    for (const f of L2) d = Math.min(d, f(x, y));
    return Math.max(d, Math.abs(Math.abs(z) - 0.135 + 0.9 * x * x) - 0.045) * 0.9;
  }, [-0.24, -0.38, -0.25, 0.24, 0, 0.25], 0.024, "#ffb01e", { no: 1, g: 0.5 });
};
I4["gv_lava"].c = "#2a1a20";
I4["bossgloves"] = (h, s) => {
  put5(h, "bossglovesC", U4(0.015, lathe4([[0.23, -0.08], [0.255, -0.06], [0.285, 0.2], [0.13, 0.2], [0.13, -0.08]]), ring4(0.18, 0.265, 0.04)), [-0.38, -0.16, -0.38, 0.38, 0.3, 0.38], 0.036, "#1d2030", { g: 0.6 });
  put5(h, "bossglovesR", M3(ring4(-0.04, 0.235, 0.045), ring4(0.18, 0.27, 0.045)), [-0.38, -0.12, -0.38, 0.38, 0.28, 0.38], 0.03, "#f2b81e", { g: 0.8, no: 1 });
  put5(h, "bossglovesS", (x, y, z) => {
    const X = Math.abs(x), k = (a, b, c, r) => cap4([a, b, c], [a * 1.1, b - 0.03, c + 0.13], r, 8e-3)(X, y, Math.abs(z));
    return Math.min(k(0.075, -0.2, 0.1, 0.055), k(0.19, -0.18, 0.05, 0.05), cap4([0, -0.09, 0.1], [0, -0.1, 0.24], 0.055, 8e-3)(X, y, Math.abs(z)));
  }, [-0.32, -0.32, -0.32, 0.32, 0, 0.32], 0.026, "#d3deef", { g: 0.9, m: 0.3 });
  put5(h, "bossglovesK" + s, M3(cap4([s * 0.24, 0.12, 0], [s * 0.56, 0.22, 0], 0.08, 8e-3), cap4([s * 0.23, 0, 0], [s * 0.48, 0.01, 0], 0.07, 8e-3)), s > 0 ? [0.1, -0.12, -0.16, 0.64, 0.3, 0.16] : [-0.64, -0.12, -0.16, -0.1, 0.3, 0.16], 0.028, "#d1121f", { g: 0.5 });
};
I4["bossgloves"].c = "#23273a";
var BR = "#a34a1a";
var GO2 = "#f0b430";
I4["hd_helm"] = (B) => {
  const h = B.head, sk = skull5(0.07);
  put5(h, "hd_helmA", INT4(0.03, sk, (x, y, z) => 0.28 - y), [-1.05, 0.18, -1.05, 1.05, 1, 1.05], 0.05, BR, { g: 0.8, m: 0.3 });
  const k9 = skull5(0.1), nz = [[-0.1, 0.44], [0.1, 0.44], [0.085, 0.1], [0.055, -0.12], [0, -0.19], [-0.055, -0.12], [-0.085, 0.1]];
  put5(h, "hd_helmB", U4(0.02, (x, y, z) => Math.max(Math.abs(k9(x, y, z)) - 0.05, Math.abs(y - 0.3) - 0.115) * 0.9, (x, y, z) => Math.max(Math.abs(k9(x, y, z)) - 0.055, Math.abs(x) - 0.095, 0.3 - y) * 0.9, (x, y, z) => Math.max(Math.abs(k9(x, y, z) - 0.03) - 0.055, poly3(nz, x, y), -z) * 0.9), [-1.14, -0.28, -1.14, 1.14, 1.1, 1.16], 0.036, GO2, { g: 0.8, m: 0.3 });
  const ck = [[-0.14, 0.32], [0.36, 0.32], [0.32, -0.1], [0.48, -0.34], [0.1, -0.68], [-0.14, -0.22]];
  put5(h, "hd_helmC", MIR4((x, y, z) => {
    const f = Math.abs(k9(x, y, z) - 5e-3) - 0.055;
    return Math.max(f, poly3(ck, z, y), -x);
  }), [-1.14, -0.8, -0.27, 1.14, 0.44, 0.68], 0.04, BR, { g: 0.8, m: 0.3 });
  const r14 = skull5(0.145), RR = [0, 1, 2, 3, 4, 5].map((i) => rune(i, 0.06, 0.062, 0.023)), tw = twist(0.085, 13, 0, 0.48, 0.024);
  put5(h, "hd_helmR", (x, y, z) => {
    const a = Math.atan2(x, z), u = a * 1, c = 0.262, n = Math.round((u - c / 2) / c), ru = Math.abs(u) < 0.2 || Math.abs(y - 0.3) > 0.13 ? 9 : RR[(n * 5 % 6 + 6) % 6](u - c / 2 - n * c, y - 0.3);
    return Math.max(ru, Math.abs(r14(x, y, z)) - 0.03) * 0.85;
  }, [-1.16, 0.16, -1.16, 1.16, 0.44, 1.16], 0.03, "#4a1f0a", { no: 1 });
  put5(h, "hd_helmE", MIR4((x, y, z) => {
    const p = poly3(ck, z, y), k = k9(x, y, z), kn2 = y < 0.45 ? 9 : tw(Math.atan2(x, Math.abs(z)) * 0.75 - 0.6, (y - 0.47) * 1.35);
    return Math.min(Math.max(Math.abs(p + 0.028) - 0.045, Math.abs(k - 0.02) - 0.075, -x, y - 0.17), Math.max(kn2, Math.abs(k + 0.02) - 0.038, -x)) * 0.85;
  }), [-1.18, -0.82, -0.98, 1.18, 1, 0.98], 0.032, GO2, { g: 0.8, no: 1 });
  put5(h, "hd_helmK", U4(0.02, sph4([0, 0.98, -0.02], 0.12), MIR4(TR4(ring4(0, 0.115, 0.055), [0.6, 0.62, 0], [0, 0, -1.05]))), [-0.86, 0.4, -0.24, 0.86, 1.16, 0.24], 0.034, GO2, { g: 0.8 });
  const J = [[0.54, 0.62, 0], [0.86, 0.68, 0.02], [1.12, 0.8, 0.04], [1.3, 1.08, 0.03], [1.33, 1.4, 0], [1.2, 1.72, -0.04]];
  put5(h, "hd_helmH", MIR4(U4(0.06, chain4(J, (t) => 0.135 - 0.1 * t), chain4([[0.9, 0.72, 0.02], [0.92, 0.96, 0.1], [1.02, 1.2, 0.12]], (t) => 0.095 - 0.06 * t), chain4([[1.14, 0.84, 0.04], [1.38, 0.9, 0.1], [1.55, 1.12, 0.12]], (t) => 0.085 - 0.052 * t), chain4([[1.31, 1.12, 0.02], [1.1, 1.28, 0], [1.02, 1.5, 0]], (t) => 0.08 - 0.047 * t), chain4([[1.33, 1.32, 0], [1.5, 1.46, 0], [1.55, 1.66, 0]], (t) => 0.072 - 0.04 * t))), [-1.8, 0.42, -0.22, 1.8, 1.9, 0.26], 0.046, "#9a7a4e", { g: 0.35 });
  put5(h, "hd_helmJ", (x, y, z) => (Math.abs(x) / 0.15 + Math.abs(y - 0.36) / 0.25 + Math.abs(z - 0.9) / 0.13 - 1) * 0.09, [-0.21, 0.06, 0.74, 0.21, 0.66, 1.08], 0.028, "#fff0b0", { g: 1, m: 0.01 });
};
I4["hd_beard"] = (B) => {
  const h = G5(B.head, ...ANCH3.eyes.slice(0, 3));
  h.scale.setScalar(ANCH3.eyes[3]);
  const c = "#5a2a14", c22 = "#7c3d1c", f7 = skull5(0.07, "eyes");
  const K4 = [[0, 1], [0.3, 0.92], [0.58, 0.74], [0.84, 0.52]].map(([a, l]) => {
    const X = Math.sin(a) * 0.62, Y2 = -0.4 - 0.2 * Math.cos(a), Zz = 0.8 * Math.cos(a * 0.85);
    return U4(0.03, cap4([X, Y2, Zz], [X * 1.04, Y2 - 0.13 * l, Zz + 0.03], 0.115, 0.09), cap4([X * 1.04, Y2 - 0.13 * l, Zz + 0.03], [X * 0.94, Y2 - 0.38 * l, Zz], 0.09, 8e-3));
  });
  put5(h, "hd_beardA", U4(0.03, (x, y, z) => Math.max(f7(x, y, z) + 0.014 * Math.sin(x * 26) - 0, y + 0.45 - 0.5 * x * x, Math.abs(x) - 0.6, y + 0.27, 0.05 - z, -f7(x, y, z) - 0.2) * 0.85, MIR4(U4(0.012, ...K4))), [-0.9, -1.16, -0.05, 0.9, -0.08, 1.06], 0.036, c);
  const br = (x, z, y0, n, r) => {
    const e = [];
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) e.push(TR4(ell4([0, 0, 0], [r * 0.6, r * 1.05, r * 0.8]), [x + s * r * 0.44, y0 - (i + (s > 0 ? 0.5 : 0)) * r * 1.15, z], [0, 0, s * 0.62]));
    return e;
  };
  put5(h, "hd_beardB", U4(8e-3, ...br(0, 0.88, -0.8, 3, 0.088), MIR4(U4(8e-3, ...br(0.4, 0.74, -0.64, 3, 0.078)))), [-0.56, -1.34, 0.6, 0.56, -0.5, 1.04], 0.026, c22);
  const mu = [[0, -0.15], [0.12, -0.125], [0.3, -0.15], [0.45, -0.225], [0.55, -0.35], [0.6, -0.56], [0.49, -0.42], [0.4, -0.315], [0.28, -0.255], [0.12, -0.225], [0, -0.205]];
  put5(h, "hd_beardM", MIR4((x, y, z) => {
    const p = poly3(mu, x, y);
    return Math.max(p, Math.abs(f7(x, y, z) + 0.03) - 0.05 - Math.min(0.06, Math.max(0, -p) * 1.6), -z) * 0.7;
  }), [-0.78, -0.7, 0.05, 0.78, -0.05, 1.16], 0.028, c22, { o: 0.02 });
  put5(h, "hd_beardG", M3(TR4(ring4(0, 0.066, 0.038), [0, -1.11, 0.88]), TR4(ring4(0, 0.08, 0.03), [0, -0.8, 0.88]), MIR4(M3(TR4(ring4(0, 0.06, 0.036), [0.4, -0.91, 0.74]), TR4(ring4(0, 0.074, 0.03), [0.4, -0.64, 0.74])))), [-0.56, -1.36, 0.6, 0.56, -0.6, 1.04], 0.024, GO2, { g: 0.8 });
  put5(h, "hd_beardT", M3(cap4([0, -1.13, 0.88], [0, -1.28, 0.88], 0.07, 0.01), MIR4(cap4([0.4, -0.93, 0.74], [0.4, -1.07, 0.74], 0.064, 0.01))), [-0.54, -1.36, 0.6, 0.54, -0.84, 1.02], 0.028, c);
};
I4["hd_armor"] = (B) => {
  const g = B.torso, cu = BR, go = GO2;
  const E4 = (o, t, f) => {
    const c = coat4(o, -9, 9);
    return (x, y, z) => Math.max(Math.abs(c(x, y, z)) - t, f(x, y, z)) * 0.9;
  };
  put5(g, "hd_armorA", coat4(0.05, 0.18, 0.9), [-0.8, 0.1, -0.7, 0.8, 1.02, 0.7], 0.05, "#55281a", { g: 0.4 });
  const pl = [[-0.46, 0.84], [-0.24, 0.9], [0.24, 0.9], [0.46, 0.84], [0.5, 0.6], [0.3, 0.44], [0, 0.36], [-0.3, 0.44], [-0.5, 0.6]];
  put5(g, "hd_armorF", E4(0.085, 0.05, (x, y, z) => poly3(pl, x, y)), [-0.62, 0.28, -0.75, 0.62, 0.98, 0.8], 0.042, BR, { g: 0.8, m: 0.3 });
  const an = [ln([[0, 0.44], [0.1, 0.52], [0.24, 0.56], [0.34, 0.66], [0.36, 0.78]], 0.026), ln([[0.13, 0.53], [0.14, 0.66], [0.1, 0.76]], 0.023), ln([[0.25, 0.57], [0.26, 0.7]], 0.022)];
  put5(g, "hd_armorG", M3(E4(0.13, 0.04, (x, y, z) => Math.min(Math.abs(poly3(pl, x, y) + 0.02) - 0.034, ...an.map((l) => l(Math.abs(x), y)))), (x, y, z) => Math.hypot(Math.hypot(x / 1.12, z) - 0.265, y - 0.89) - 0.06), [-0.66, 0.28, -0.84, 0.66, 1.02, 0.88], 0.029, go, { g: 0.9, no: 1 });
  const tb = (x, y, z) => {
    const a = Math.atan2(x, z), w = Math.PI / 5, b = (a - Math.round(a / w) * w) * 0.62;
    return poly3([[-0.17, 0.22], [0.17, 0.22], [0.165, -0.08], [0, -0.23], [-0.165, -0.08]], b, y);
  };
  put5(g, "hd_armorS", E4(0.065, 0.045, tb), [-0.86, -0.32, -0.8, 0.86, 0.3, 0.8], 0.042, "#3f1d14", { g: 0.3 });
  put5(g, "hd_armorW", E4(0.115, 0.05, (x, y, z) => {
    const d = tb(x, y, z);
    return Math.max(Math.abs(d + 0.026) - 0.036, y - 0.12);
  }), [-0.94, -0.34, -0.88, 0.94, 0.2, 0.88], 0.034, go, { g: 0.7, no: 1 });
  put5(g, "hd_armorB", E4(0.1, 0.055, (x, y, z) => Math.abs(y - 0.22) - 0.085), [-0.9, 0.08, -0.8, 0.9, 0.36, 0.8], 0.042, "#2e1610", { g: 0.3 });
  const hx = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos(i * Math.PI / 3) * 0.165, Math.sin(i * Math.PI / 3) * 0.14]);
  put5(g, "hd_armorK", M3(TR4(flat3(hx, 0.05, 0.03), [0, 0.22, 0.6]), (x, y, z) => (Math.abs(x) / 0.1 + Math.abs(y - 0.22) / 0.1 + Math.abs(z - 0.67) / 0.1 - 1) * 0.065), [-0.32, -0.02, 0.48, 0.32, 0.46, 0.84], 0.03, "#ffcf5a", { g: 0.9 });
  const T1 = [[0.5, 0.7, 0], [0, 0, -0.72]];
  put5(g, "hd_armorP", MIR4(TR4(lathe4([[0.2, -0.19], [0.325, -0.19], [0.29, -0.08], [0.255, -0.08], [0.295, -0.06], [0.262, 0.05], [0.235, 0.05], [0.262, 0.07], [0.21, 0.17], [0.11, 0.235]], 0.85), ...T1)), [-1, 0.36, -0.4, 1, 1.12, 0.4], 0.038, cu, { g: 0.7, m: 0.3 });
  put5(g, "hd_armorR", MIR4(TR4(M3(ring4(-0.185, 0.318, 0.034), ring4(-0.062, 0.29, 0.034), ring4(0.068, 0.258, 0.034), sph4([0, 0.245, 0], 0.085)), ...T1)), [-1.02, 0.34, -0.42, 1.02, 1.14, 0.42], 0.032, go, { g: 0.8, no: 1 });
  put5(g, "hd_armorT", E4(0.125, 0.03, (x, y, z) => Math.max(Math.abs(y - 0.34 + 0.22 * x) - 0.035, z > 0 ? 0 - 9 : 9, x + 0.1, y - 0.6)), [-0.9, 0.1, -0.1, 0.1, 0.75, 0.9], 0.034, "#2e1610", { no: 1 });
  const n = G5(g, -0.46, 0.14, 0.5);
  n.scale.setScalar(1);
  put5(n, "hd_armorH", U4(0.02, chain4([[-0.2, 0.22, -0.18], [-0.2, 0.04, -0.04], [-0.08, -0.08, 0.1], [0.12, -0.1, 0.18]], (t) => 0.05 + 0.085 * t)), [-0.36, -0.32, -0.32, 0.36, 0.36, 0.42], 0.036, "#d9b878", { g: 0.6 });
  put5(n, "hd_armorM", M3(TR4(ring4(0, 0.135, 0.045), [0.16, -0.1, 0.2], [0, -0.5, -Q2]), TR4(ring4(0, 0.108, 0.034), [-0.03, -0.09, 0.125], [0, -0.6, -1.35]), TR4(ring4(0, 0.08, 0.03), [-0.17, -0.01, 0], [0.6, 0, -0.6])), [-0.34, -0.3, -0.16, 0.38, 0.14, 0.44], 0.028, gold4, { g: 0.8 });
};
var HC = capeS({ w1: 0.58, w0: 0.38 });
var CC = ["#ff7fa8", "#ffb067", "#ffe873", "#86e88f", "#6fd3ff", "#b08cff"];
I4["hd_cape"] = (B) => {
  const h = B.cape = G5(B.torso, 0, 0.97, -0.12);
  CC.forEach((c, i) => sheet(h, "hd_capeS" + i, HC, c, { g: 0.4, o: 0.013, oc: "#8a4fc8" }, [-1 + i / 3, -1 + (i + 1) / 3 + 4e-3, 0, 1]));
  sheet(h, "hd_capeH", HC, "#ffffff", { o: 0.013 }, [-1, 1, 0.91, 1], 0.03);
  const n = G5(B.torso, 0, 0.925, 0.01, 0.14);
  put5(n, "hd_capeN", (x, y, z) => {
    const a = Math.atan2(x, z);
    return (Math.hypot(Math.hypot(x, z) - 0.425, (y - 0.012 * Math.sin(a * 9)) * 0.75) - 0.08) * 0.9;
  }, [-0.58, -0.17, -0.58, 0.58, 0.17, 0.58], 0.04, "#ffffff");
  put5(n, "hd_capeT", MIR4(U4(0.03, cap4([0.03, -0.02, 0.5], [0.15, -0.27, 0.55], 0.052, 0.075))), [-0.28, -0.42, 0.4, 0.28, 0.08, 0.7], 0.032, "#c9a2f0");
  put5(n, "hd_capeC", ell4([0, -0.01, 0.53], [0.13, 0.115, 0.08]), [-0.18, -0.18, 0.4, 0.18, 0.15, 0.66], 0.028, GL, { g: 0.8 });
};
var bent = (P, R, t, r) => (x, y, z) => {
  const q = Math.hypot(x, z), a = poly3(P, Math.atan2(x, z) * R, y), b = Math.abs(q - R) - t;
  return (Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r) * 0.9;
};
I4["hd_greaves"] = (t, s, B) => {
  const g = G5(t, 0, 0.03, 0);
  put5(g, "hd_greavesW", lathe4([[0.185, -0.02], [0.2, 0.06], [0.2, 0.27], [0.1, 0.27], [0.1, -0.02]]), [-0.28, -0.1, -0.28, 0.28, 0.35, 0.28], 0.034, "#6b3520");
  put5(g, "hd_greavesS", (x, y, z) => Math.max(M3(ring4(0.06, 0.205, 0.03), ring4(0.2, 0.205, 0.03))(x, y, z), z - 0.1), [-0.3, -0.02, -0.3, 0.3, 0.28, 0.16], 0.026, GL, { g: 0.54, no: 1 });
  const P = (k) => [[-0.2, 0.22], [-0.11, 0.25], [0, 0.35], [0.11, 0.25], [0.2, 0.22], [0.17, 0.05], [0, -0.07], [-0.17, 0.05]].map(([a, b]) => [a * k, (b - 0.13) * k + 0.13]);
  put5(g, "hd_greavesA", bent(P(1), 0.235, 0.012, 0.03), [-0.36, -0.18, -0.1, 0.36, 0.46, 0.36], 0.03, "#ffb42a", { g: 0.54 });
  put5(g, "hd_greavesG", bent(P(0.66), 0.262, 0.01, 0.014), [-0.32, -0.14, -0.05, 0.32, 0.42, 0.36], 0.026, copper, { g: 0.5, no: 1 });
  put5(g, "hd_greavesD", bent([[0, 0.23], [0.055, 0.13], [0, 0.03], [-0.055, 0.13]], 0.285, 0.012, 0.016), [-0.16, -0.05, 0.12, 0.16, 0.31, 0.38], 0.024, "#ffe27a", { g: 0.9, m: 0.01, no: 1 });
};
I4["hd_greaves"].foot = 1;
for (const [id, k] of Object.entries({ hd_bubble: 0.89, hd_squeak: 0.9, miniguitar: 0.97, fireguitar: 0.93, summitflag: 0.84, club: 0.88, goldclub: 0.88, balloonh: 0.84, angryballoon: 0.81, hammer: 0.96, trident: 0.83, sc1: 0.97, sc2: 0.97, sc3: 0.97, sc4: 0.97 })) {
  const f = I4[id];
  I4[id] = (B, ...a) => {
    const g = G5(B.grip, 0, 0, 0);
    g.scale.setScalar(k);
    return f({ ...B, grip: g }, ...a);
  };
}

// ../../home/user/f6/n3/items/b5-chess-feet.js
import { T as T6, put as put6, G as G6, ITEM as I5 } from "../monkey.js";
import { sph as sph5, ell as ell5, cap as cap5, box as box5, tor as tor5, U as U5, SUB as SUB5, INT as INT5, OFF as OFF5, SHELL as SHELL5, MIR as MIR5, TR as TR5, chain as chain5, smin as smin5, cl as cl6 } from "../sdf.js";
import { ban as ban5, dome as dome5, lathe as lathe5, ring as ring5, gold as gold5 } from "../lib.js";
import { coat as coat5, skull as skull6, ANCH as ANCH4 } from "../m16.js";
import { poly as poly4 } from "../guns.js";
var vio = "#6b2fb8";
var vio2 = "#4a1f86";
var wine = "#a3203f";
var wine2 = "#741530";
var stone = "#8b93a8";
var stone2 = "#59617a";
var cream = "#fff6e0";
var pearl = "#fff4f0";
var ink = "#2b2c3e";
var BB2 = [-0.78, -0.32, -0.72, 0.78, 1.08, 0.72];
var base2 = u2(r2(0, -0.2, 0.15, 0.04, 0.02), r2(0, -0.13, 0.11, 0.03, 0.015));
var pawn2 = u2(c2(0, 0.13, 0.085), r2(0, 0.045, 0.085, 0.022, 0.01), p2([[-0.045, 0.05], [0.045, 0.05], [0.09, -0.14], [-0.09, -0.14]], 5e-3), base2);
var king2 = u2(base2, p2([[-0.07, -0.12], [0.07, -0.12], [0.12, 0.1], [-0.12, 0.1]], 0.01), r2(0, 0.2, 0.022, 0.085, 5e-3), r2(0, 0.2, 0.065, 0.022, 5e-3));
var queen2 = u2(base2, p2([[-0.07, -0.12], [0.07, -0.12], [0.15, 0.17], [0.07, 0.07], [0, 0.2], [-0.07, 0.07], [-0.15, 0.17]], 0.01), c2(-0.15, 0.19, 0.032), c2(0, 0.225, 0.032), c2(0.15, 0.19, 0.032));
var horse2 = u2(p2([[-0.1, -0.14], [0.13, -0.14], [0.12, 0.05], [0.05, 0.19], [0.02, 0.25], [-0.03, 0.18], [-0.1, 0.12], [-0.19, 0.02], [-0.15, -0.04], [-0.07, -0.01], [-0.02, 0.02], [-0.09, -0.07]], 8e-3), base2);
var cross2 = u2(p2([[-0.03, 0], [0.03, 0], [0.055, 0.13], [-0.055, 0.13]], 4e-3), p2([[-0.03, 0], [0.03, 0], [0.055, -0.13], [-0.055, -0.13]], 4e-3), p2([[0, -0.03], [0, 0.03], [0.13, 0.055], [0.13, -0.055]], 4e-3), p2([[0, -0.03], [0, 0.03], [-0.13, 0.055], [-0.13, -0.055]], 4e-3));
var dia2 = (X, Y2, w, h) => p2([[X, Y2 + h], [X - w, Y2], [X, Y2 - h], [X + w, Y2]], 6e-3);
var chk = (n, p, y0 = 0, q = 0.92) => (x, y, z) => {
  const u = (Math.atan2(x, z) / 6.2832 + 0.5) * n, v = (y - y0) / p, a = Math.floor(u), b = Math.floor(v), w = 3 / n;
  let d = 9;
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (a + i + b + j & 1) d = Math.min(d, Math.max((Math.abs(u - a - i - 0.5) - 0.5 * q) * w, (Math.abs(v - b - j - 0.5) - 0.5 * q) * p));
  return d;
};
var dias = (n, p, y0 = 0) => (x, y, z) => {
  const u = Math.atan2(x, z) / 6.2832 * n, v = (y - y0) / p;
  let d = 9;
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) d = Math.min(d, (Math.abs(u - Math.round(u) - i) + Math.abs(v - Math.round(v) - j) - 0.47) * 2 / n);
  return d;
};
var bricks = (n, p, y0 = 0, t = 0.018, R = 0.48) => (x, y, z) => {
  const v = (y - y0) / p, b = Math.floor(v), u = Math.atan2(x, z) / 6.2832 * n + (b & 1 ? 0.5 : 0);
  return Math.min(Math.abs(v - Math.round(v)) * p - t, Math.abs(u - Math.round(u)) * 6.2832 / n * R - t);
};
var beads = (n, R, y, r, sz = 1.12) => (x, y1, z) => {
  const a = Math.round(Math.atan2(x, z * sz) / 6.2832 * n) / n * 6.2832;
  return sph5([Math.sin(a) * R, y, Math.cos(a) * R / sz], r)(x, y1, z);
};
var beadB = (R, y, r) => [-R - r - 0.06, y - r - 0.06, -R - r - 0.06, R + r + 0.06, y + r + 0.06, R + r + 0.06];
var hatN = (B, y = 0.3, rx = -0.08, rz = 0) => {
  const h = G6(B.head, 0, y, -0.03);
  h.rotation.set(rx, 0, rz);
  return h;
};
var lath = (p, k, P, c, o, st2 = 0.045) => {
  const R = Math.max(...P.map((a2) => a2[0])) + 0.09, a = Math.min(...P.map((a2) => a2[1])), b = Math.max(...P.map((a2) => a2[1]));
  return put6(p, k, lathe5(P), [-R, a - 0.09, -R, R, b + 0.09, R], st2, c, o);
};
var cheek = (B, k, c, o = {}) => {
  const { y0 = -0.5, y1 = 0.3, z0 = 0.3, w = 0.13, h = 0.07, ...p } = o, S7 = skull6(0);
  put6(B.head, k, (x, y, z) => {
    const d = S7(x, y, z), ww = w * (0.45 + 0.55 * cl6((y - y0) / 0.45));
    return Math.max(RX(d - h, Math.max(Math.abs(z - z0 - 0.1 * cl6((0.1 - y) / 0.6)) - ww, y0 - y, y - y1), 0.03), -d - 0.03, 0.3 - Math.abs(x)) * 0.9;
  }, [-1.05, y0 - 0.09, z0 - 0.3, 1.05, y1 + 0.09, z0 + 0.4], 0.036, c, { o: 0.022, ...p });
};
var bronze = "#c98a35";
I5["ch_phat"] = (B) => {
  const h = hatN(B, 0.1, -0.06);
  put6(h, "ch_phatD", dome5([0.92, 0.88, 0.92], 0.24), [-1.02, 0.12, -1.02, 1.02, 1.08, 1.02], 0.05, bronze, { g: 0.6 });
  lath(h, "ch_phatK", [[0.2, 0.92], [0.26, 0.96], [0.1, 1.05], [0.09, 1.1]], bronze, { g: 0.6 }, 0.034);
  put6(h, "ch_phatP", sph5([0, 1.26, 0], 0.21), [-0.29, 0.97, -0.29, 0.29, 1.55, 0.29], 0.04, "#e0a24a", { g: 0.7 });
  put6(h, "ch_phatR", ring5(0.27, 0.9, 0.075), [-1.06, 0.12, -1.06, 1.06, 0.42, 1.06], 0.04, "#8a5420", { g: 0.4 });
  put6(h, "ch_phatN", beads(12, 0.965, 0.27, 0.045, 1), beadB(0.965, 0.27, 0.05), 0.03, "#ffd98a", { no: 1, g: 0.7 });
  cheek(B, "ch_phatS", white, { w: 0.12 });
  const S7 = skull6(0);
  put6(B.head, "ch_phatC", (x, y, z) => {
    const d = S7(x, y, z), u = (z - 0.3 - 0.1 * cl6((0.1 - y) / 0.6)) / 0.13, v = (y + 0.5) / 0.14;
    const a = Math.floor(u), b = Math.floor(v);
    return Math.max(RX(d - 0.1, Math.max((Math.abs(u - a - 0.5) - 0.5) * 0.13, (Math.abs(v - b - 0.5) - 0.5) * 0.14, a + b & 1 ? 0.05 : -0.05, Math.abs(u) - 0.72 * (0.45 + 0.55 * cl6((y + 0.5) / 0.45)), -0.46 - y, y - 0.22), 0.015), -d - 0, 0.3 - Math.abs(x)) * 0.7;
  }, [-1.05, -0.56, 0.05, 1.05, 0.32, 0.72], 0.03, ink, { no: 1 });
};
I5["ch_pshirt"] = (B) => {
  body(B, white);
  const D = dias(12, 0.24, 0.06);
  put6(B.torso, "ch_pshirtD", E(0.02, (x, y, z) => Math.max(D(x, y, z), 0.28 - y)), BB2, 0.034, ink, { no: 1 });
  skirt(B, "ch_pshirtS", white, { y0: 0.26, r0: 0.45, y1: -0.06, r1: 0.55, fold: 0 });
  put6(B.torso, "ch_pshirtE", (x, y, z) => {
    const t = cl6((0.26 - y) / 0.32), r = H3(x, z * 1.12) - 0.45 - 0.1 * t;
    return Math.max(RX(r - 0.024, Math.max(D(x, y, z), -0.04 - y, y - 0.1), 0.018), -r - 0.03) * 0.85;
  }, [-0.7, -0.3, -0.65, 0.7, 0.18, 0.65], 0.034, ink, { no: 1 });
  put6(B.torso, "ch_pshirtH", (x, y, z) => H3(H3(x, z * 1.12) - 0.552, y + 0.035) - 0.036, [-0.7, -0.13, -0.65, 0.7, 0.06, 0.65], 0.034, gold5, { no: 1, g: 0.5 });
  belt(B, "ch_pshirtB", brown, gold5, 0.18);
  print(B, "ch_pshirtQ", c2(0, 0.53, 0.205), [-0.21, 0.32, 0.21, 0.74], bronze, 1, { h: 0.05, g: 0.4 });
  print(B, "ch_pshirtP", t2(pawn2, 0, 0.55, 0, 0.72), [-0.14, 0.36, 0.14, 0.72], "#ffe08a", 1, { h: 0.085, g: 0.4, st: 0.02 });
  put6(B.torso, "ch_pshirtC", E(0.05, (x, y, z) => 0.76 + 0.03 * Math.cos(Math.atan2(x, z) * 10) - y), [-0.65, 0.66, -0.62, 0.65, 1.06, 0.62], 0.04, "#9aa5bf", { g: 0.5, o: 0.018 });
  sleeve(B, "b2_slv", "#9aa5bf", -0.36, 0.05, { g: 0.5 });
  cuff(B, "b2_slt", brown, -0.4, -0.31, 0.07, { no: 1 });
};
var boot = (t, k, c, sc, y1 = 0.3, o = {}) => {
  shoe(t, k + "A", c, o);
  sole(t, k + "S", sc);
  shaft(t, k + "H", c, 0.02, y1, 0.195, 0.215, o);
};
I5["ch_pshoes"] = (t, s) => {
  boot(t, "ch_pshoes", "#6b3f22", "#3a2114");
  const p = (a, b) => chain5(Array.from({ length: 7 }, (_, i) => {
    const q = -1.1 + 2.2 * i / 6, y = a + (b - a) * i / 6;
    return [Math.sin(q) * 0.225, y, Math.cos(q) * 0.225];
  }), () => 0.026);
  put6(t, "ch_pshoesL", M(p(0.15, 0.27), p(0.27, 0.15)), [-0.29, -0.02, 0.02, 0.29, 0.36, 0.31], 0.026, "#f0dcb4", { no: 1 });
  cuffS(t, "ch_pshoesC", "#8a5630", 0.31, 0.21, 0.04);
};
var pole = (h, k, a, b, r, c, o) => put6(h, k, cap5([0, a, 0], [0, b, 0], r), [-r - 0.07, a - r - 0.07, -r - 0.07, r + 0.07, b + r + 0.07, r + 0.07], 0.034, c, o);
I5["ch_pspear"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.92);
  pole(h, "ch_pspearS", -0.85, 1.12, 0.065, "#a8622c");
  lath(h, "ch_pspearC", [[0.085, 0.98], [0.13, 1.04], [0.1, 1.14], [0.125, 1.24], [0.09, 1.28]], gold5, { g: 0.6 }, 0.03);
  put6(h, "ch_pspearT", (x, y, z) => {
    const w = y < 1.44 ? 0.055 + (y - 1.24) * 0.75 : 0.205 * (1 - (y - 1.44) / 0.52);
    return Math.max((Math.abs(x) + Math.abs(z) * 1.6 - w) * 0.62, 1.22 - y, y - 1.96);
  }, [-0.3, 1.14, -0.22, 0.3, 2.02, 0.22], 0.032, "#cfdaf0", { g: 0.8 });
  lath(h, "ch_pspearB", [[0.05, -1.02], [0.095, -0.92], [0.095, -0.78]], gold5, { g: 0.6 }, 0.032);
};
I5["ch_rhat"] = (B) => {
  const h = hatN(B, 0.28, -0.06);
  const P = [[0.88, 0], [0.86, 0.1], [0.9, 0.5], [1.04, 0.66], [1.06, 0.8]];
  put6(h, "ch_rhatW", (x, y, z) => {
    const r = H3(x, z), a = Math.atan2(x, z) / 6.2832 * 8, b = Math.abs(a - Math.round(a));
    const o = lathe5([...P, [1.06, 1.1]])(x, y, z);
    return Math.max(RX(o, Math.max(y - 1.06, Math.min(y - 0.84, (b - 0.27) * 0.75)), 0.03), Math.min(y - 0.55, 0.8 - r) * 0.9);
  }, [-1.18, -0.08, -1.18, 1.18, 1.16, 1.18], 0.046, stone);
  const L2 = lathe5([...P, [1.06, 1.1]]), K4 = bricks(11, 0.2, 0.26, 0.016, 0.92);
  put6(h, "ch_rhatL", (x, y, z) => {
    const d = L2(x, y, z);
    return Math.max(RX(Math.abs(d) - 0.018, K4(x, y, z), 0.01), 0.2 - y, y - 0.82) * 0.9;
  }, [-1.16, 0.12, -1.16, 1.16, 0.9, 1.16], 0.034, stone2, { no: 1 });
  put6(h, "ch_rhatF", (x, y, z) => Math.max(H3(x, z) - 0.8, Math.abs(y - 0.55) - 0.05), [-0.9, 0.42, -0.9, 0.9, 0.68, 0.9], 0.05, "#343a50", { no: 1 });
  lath(h, "ch_rhatG", [[0.91, 0.02], [0.94, 0.05], [0.94, 0.17], [0.91, 0.2]], gold5, { g: 0.6, o: 0.024 });
  put6(h, "ch_rhatN", beads(10, 0.945, 0.11, 0.05, 1), beadB(0.945, 0.11, 0.05), 0.03, "#fff0b0", { no: 1, g: 0.6 });
  cheek(B, "ch_rhatC", stone, { w: 0.15, h: 0.08 });
  put6(B.head, "ch_rhatV", (x, y, z) => RX(skull6(0.09)(x, y, z), Math.max(Math.abs(x) * 1 - (y - 0.18) * 0.9, 0.2 - z, y - 0.5), 0.02) * 0.8, [-0.4, 0.1, 0.3, 0.4, 0.5, 1], 0.034, stone, { o: 0.018 });
};
I5["ch_rarmor"] = (B) => {
  body(B, stone, {}, "b2_tee");
  const K4 = bricks(9, 0.17, 0.29, 0.016, 0.5);
  put6(B.torso, "ch_rarmorL", E(0.022, (x, y, z) => Math.max(K4(x, y, z), 0.26 - y, y - 0.9)), BB2, 0.026, stone2, { no: 1 });
  skirt(B, "ch_rarmorS", "#747c93", { y0: 0.24, r0: 0.46, y1: -0.08, r1: 0.56, fold: 0, bot: (a) => 0.06 * Math.pow(Math.abs(Math.sin(a * 4)), 5) });
  put6(B.torso, "ch_rarmorN", beads(8, 0.545, 0.02, 0.05), beadB(0.56, 0.02, 0.05), 0.03, gold5, { no: 1, g: 0.6 });
  belt(B, "ch_rarmorB", brown, gold5, 0.18);
  print(B, "ch_rarmorT", u2(r2(0, 0.52, 0.1, 0.13, 0.01), r2(0, 0.39, 0.15, 0.035, 0.01), r2(0, 0.64, 0.14, 0.045, 0.01), r2(-0.11, 0.7, 0.032, 0.05, 8e-3), r2(0, 0.7, 0.032, 0.05, 8e-3), r2(0.11, 0.7, 0.032, 0.05, 8e-3)), [-0.17, 0.34, 0.17, 0.77], gold5, 1, { h: 0.05, g: 0.5, st: 0.02 });
  pad(B, "b2_pad", stone);
  padrim(B, "b2_par", stone2);
  arms(B, "ch_rarmorP", ell5([0, -0.33, 0], [0.27, 0.14, 0.28]), [-0.34, -0.54, -0.35, 0.34, -0.12, 0.35], 0.036, "#a3abc0");
};
I5["ch_rshoes"] = (t, s) => {
  boot(t, "ch_rshoes", stone, stone2);
  const K4 = bricks(4, 0.125, 0.05, 0.014, 0.2);
  put6(t, "ch_rshoesL", (x, y, z) => Math.max(RX(Math.abs(H3(x, z) - 0.205 - 0.02 * cl6(y / 0.3)) - 0.022, K4(x, y, z), 0.01), 0 - y, y - 0.28) * 0.9, [-0.3, -0.05, -0.3, 0.3, 0.34, 0.3], 0.024, stone2, { no: 1 });
  onshoe(t, "ch_rshoesT", (x, y, z) => 0.3 - z, [-0.3, -0.16, 0.24, 0.3, 0.2, 0.58], "#a3abc0", { up: 0.03 });
  put6(t, "ch_rshoesM", (x, y, z) => {
    const a = Math.atan2(x, z) / 6.2832 * 7;
    return RX(Math.abs(H3(x, z) - 0.205) - 0.05, Math.max(Math.abs(y - 0.32) - 0.095, (Math.abs(a - Math.round(a)) - 0.3) * 0.19), 0.02);
  }, [-0.32, 0.24, -0.32, 0.32, 0.46, 0.32], 0.03, stone, { o: 0.018 });
};
I5["ch_rhammer"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.92);
  pole(h, "ch_rhammerH", -0.42, 0.72, 0.085, brown);
  put6(h, "ch_rhammerR", M(ring5(-0.4, 0.06, 0.06), ring5(0.34, 0.07, 0.045), ring5(0.6, 0.08, 0.06)), [-0.2, -0.52, -0.2, 0.2, 0.72, 0.2], 0.03, gold5, { g: 0.6, no: 1 });
  const X = (f) => TR5(f, [0, 0.98, 0], [0, 0, Q]);
  put6(h, "ch_rhammerA", X((x, y, z) => {
    const r = H3(x, z), a = Math.atan2(x, z) / 6.2832 * 6, b = Math.abs(a - Math.round(a)), Y2 = Math.abs(y);
    return Math.max(lathe5([[0.31, -0.62], [0.35, -0.6], [0.35, -0.36], [0.27, -0.28], [0.27, 0.28], [0.35, 0.36], [0.35, 0.6], [0.31, 0.62]])(x, y, z), Math.min(Y2 - 0.5, (b - 0.27) * 2.1 * 0.6), Math.min(Y2 - 0.46, 0.2 - r));
  }), [-0.72, 0.55, -0.44, 0.72, 1.41, 0.44], 0.036, stone);
  put6(h, "ch_rhammerL", X((x, y, z) => Math.max(Math.min(Math.abs(Math.abs(y) - 0.1) - 0.016, Math.max(Math.abs(Math.atan2(x, z) / 6.2832 * 6 - Math.round(Math.atan2(x, z) / 6.2832 * 6)) * 0.28 - 0.016, Math.abs(y) - 0.1)), Math.abs(H3(x, z) - 0.27) - 0.022, Math.abs(y) - 0.26)), [-0.34, 0.62, -0.36, 0.34, 1.34, 0.36], 0.026, stone2, { no: 1 });
  put6(h, "ch_rhammerB", X(M(ring5(0.33, 0.335, 0.045), ring5(-0.33, 0.335, 0.045))), [-0.46, 0.54, -0.44, 0.46, 1.42, 0.44], 0.034, gold5, { no: 1, g: 0.6 });
};
var sil = "#c6d2ea";
I5["ch_nhat"] = (B) => {
  const h = hatN(B, 0.1, -0.06);
  put6(h, "ch_nhatD", dome5([0.92, 0.9, 0.92], 0.24), [-1.02, 0.12, -1.02, 1.02, 1.08, 1.02], 0.05, sil, { g: 0.8 });
  put6(h, "ch_nhatR", ring5(0.27, 0.9, 0.07), [-1.06, 0.12, -1.06, 1.06, 0.42, 1.06], 0.04, "#93a1c2", { g: 0.7 });
  put6(h, "ch_nhatN", beads(14, 0.96, 0.27, 0.04, 1), beadB(0.96, 0.27, 0.05), 0.03, "#ffffff", { no: 1, g: 0.7 });
  const v = G6(h, 0, 0.42, 0);
  v.rotation.x = -0.12;
  put6(v, "ch_nhatV", (x, y, z) => {
    const a = Math.atan2(x, z), r = H3(x, z);
    return RX(Math.abs(r - 1 + 0.1 * Math.abs(y)) - 0.045, Math.max(Math.abs(y) - 0.2, Math.abs(a) * 0.95 - 1.3), 0.04);
  }, [-1.14, -0.3, -0.25, 1.14, 0.3, 1.14], 0.042, gold5, { g: 0.7 });
  put6(v, "ch_nhatL", (x, y, z) => {
    const a = Math.atan2(x, z) * 7.4, i = Math.round(a);
    return Math.max(RX(Math.abs(H3(x, z) - 1.025) - 0.045, Math.max(Math.abs(a - i) * 0.135 - 0.036, Math.abs(y) - 0.12), 0.02), Math.abs(i) - 5.5);
  }, [-1.14, -0.2, 0.1, 1.14, 0.2, 1.14], 0.03, "#2a2433", { no: 1 });
  put6(h, "ch_nhatP", chain5([[0, 0.96, 0.04], [0, 1.3, 0.06], [0, 1.54, -0.14], [0, 1.54, -0.46], [0, 1.32, -0.76], [0, 1.02, -0.96]], (t) => 0.05 + 0.15 * Math.sin(Math.min(1, 0.1 + t * 0.93) * 3) + 0.045 * Math.abs(Math.sin(t * 12))), [-0.32, 0.8, -1.15, 0.32, 1.88, 0.36], 0.044, "#3d3f5c", {});
  put6(h, "ch_nhatG", U5(0.02, cap5([0, 0.96, 0], [0, 1.06, 0], 0.12, 0.08)), [-0.2, 0.78, -0.2, 0.2, 1.2, 0.2], 0.032, gold5, { g: 0.7 });
  cheek(B, "ch_nhatC", sil, { w: 0.15, g: 0.8 });
  cheek(B, "ch_nhatE", gold5, { w: 0.055, h: 0.1, z0: 0.42, y0: -0.46, g: 0.6, no: 1 });
};
I5["ch_narmor"] = (B) => {
  body(B, sil, { g: 0.8 }, "b2_tee");
  put6(B.torso, "ch_narmorC", E(0.02, (x, y, z) => {
    const u = (x + 0.24) / 0.16, v = (y - 0.4) / 0.16, a = Math.floor(u), b = Math.floor(v);
    let d = 9;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (a + i + b + j & 1) d = Math.min(d, Math.max(Math.abs(u - a - i - 0.5) - 0.5, Math.abs(v - b - j - 0.5) - 0.5) * 0.16);
    return Math.max(d, Math.abs(x) - 0.24, 0.4 - y, y - 0.88);
  }), [-0.32, 0.32, -0.7, 0.32, 0.96, 0.7], 0.028, ink, { no: 1 });
  both(B, "ch_narmorF", (x, y) => Math.abs(p2([[-0.25, 0.92], [0.25, 0.92], [0.25, 0.44], [0, 0.32], [-0.25, 0.44]], 0.01)(x, y)) - 0.034, [-0.3, 0.26, 0.3, 0.95], gold5, { h: 0.05, g: 0.6 });
  print(B, "ch_narmorH", t2(horse2, 0, 0.62, 0, 0.95), [-0.22, 0.38, 0.18, 0.9], gold5, 1, { h: 0.085, g: 0.5, st: 0.022 });
  belt(B, "ch_narmorB", brown, gold5, 0.18);
  skirt(B, "ch_narmorS", "#93a1c2", { y0: 0.24, r0: 0.46, y1: -0.08, r1: 0.56, fold: 0, g: 0.6, bot: (a) => 0.06 * Math.pow(Math.abs(Math.sin(a * 4)), 4) });
  put6(B.torso, "ch_narmorN", beads(8, 0.545, 0.02, 0.055), beadB(0.56, 0.02, 0.05), 0.03, gold5, { no: 1, g: 0.6 });
  pad(B, "b2_pad", sil, { g: 0.8 });
  padrim(B, "b2_par", gold5, { g: 0.7 });
  arms(B, "ch_rarmorP", ell5([0, -0.33, 0], [0.27, 0.14, 0.28]), [-0.34, -0.54, -0.35, 0.34, -0.12, 0.35], 0.036, "#a9b7d6", { g: 0.7 });
};
I5["ch_nshoes"] = (t, s) => {
  shoe(t, "ch_nshoesA", "#7f8fb4", { g: 0.6 });
  sole(t, "ch_nshoesS", ink);
  shaft(t, "ch_nshoesH", ink, 0, 0.26, 0.185, 0.2);
  put6(t, "ch_nshoesP", (x, y, z) => {
    const a = Math.atan2(x, z), r = H3(x, z);
    return RX(Math.abs(r - 0.235) - 0.028, Math.max(Math.abs(a) * 0.235 - 0.21, 0 - y, y - 0.33 - 0.07 * Math.cos(a * 2)), 0.03);
  }, [-0.33, -0.08, -0.14, 0.33, 0.48, 0.33], 0.032, sil, { g: 0.8, o: 0.022 });
  put6(t, "ch_nshoesG", (x, y, z) => {
    const a = Math.atan2(x, z) * 0.25, r = H3(x, z);
    return RX(Math.abs(r - 0.262) - 0.022, Math.min(Math.abs(p2([[-0.13, 0.05], [0.13, 0.05], [0.13, 0.31], [0, 0.36], [-0.13, 0.31]], 0.02)(a, y)) - 0.022, dia2(0, 0.18, 0.055, 0.075)(a, y)), 0.012);
  }, [-0.3, -0.03, 0, 0.3, 0.45, 0.34], 0.024, gold5, { g: 0.7, no: 1 });
  onshoe(t, "ch_nshoesT", (x, y, z) => 0.33 - z, [-0.3, -0.16, 0.27, 0.3, 0.2, 0.58], gold5, { up: 0.03, g: 0.6 });
};
I5["ch_nlance"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.9);
  const f = lathe5([[0.17, 0.44], [0.1, 1.1], [0.035, 2.02]]);
  put6(h, "ch_nlanceA", f, [-0.25, 0.36, -0.25, 0.25, 2.1, 0.25], 0.036, white);
  put6(h, "ch_nlanceW", (x, y, z) => {
    const p = 0.42, a2 = Math.atan2(x, z) / 6.2832, v = (y - 0.44) / p - a2;
    return RX(Math.abs(f(x, y, z)) - 0.018, Math.max((Math.abs(v - Math.round(v)) - 0.23) * p * 0.8, 0.46 - y, y - 1.98), 0.012);
  }, [-0.25, 0.38, -0.25, 0.25, 2.06, 0.25], 0.028, ink, { no: 1 });
  lath(h, "ch_nlanceG", [[0.1, 0.16], [0.3, 0.22], [0.32, 0.27], [0.18, 0.4], [0.18, 0.48], [0.1, 0.48]], sil, { g: 0.8 }, 0.036);
  put6(h, "ch_nlanceR", M(ring5(0.24, 0.31, 0.04), ring5(0.47, 0.17, 0.045)), [-0.42, 0.12, -0.42, 0.42, 0.6, 0.42], 0.032, gold5, { g: 0.7, no: 1 });
  lath(h, "ch_nlanceH", [[0.07, -0.78], [0.13, -0.7], [0.12, -0.4], [0.085, -0.24], [0.085, 0.2]], "#93a1c2", { g: 0.6 }, 0.034);
  const a = G6(B["hand" + -B.side], 0, -0.12, 0.2), sh2 = [[-0.4, 0.42], [0, 0.5], [0.4, 0.42], [0.38, -0.02], [0.22, -0.34], [0, -0.52], [-0.22, -0.34], [-0.38, -0.02]], bz = (x) => -0.45 * x * x;
  a.rotation.y = -B.side * 0.3;
  const pl = (P, o, z0, t) => (x, y, z) => RX(poly4(P, x, y) - o, Math.abs(z - bz(x) - z0) - t, 0.03) * 0.88;
  put6(a, "ch_nlanceS", pl(sh2, 0.03, 0, 0.055), [-0.52, -0.64, -0.22, 0.52, 0.62, 0.14], 0.04, gold5, { g: 0.6 });
  put6(a, "ch_nlanceT", pl(sh2.map(([x, y]) => [x * 0.82, y * 0.82]), 0, 0.05, 0.04), [-0.44, -0.52, -0.18, 0.44, 0.5, 0.16], 0.036, cream, { no: 1 });
  put6(a, "ch_nlanceU", (x, y, z) => Math.max(pl(sh2.map(([x2, y2]) => [x2 * 0.82, y2 * 0.82]), 0, 0.06, 0.045)(x, y, z), -Math.max(x * 1, -9)), [-0.06, -0.52, -0.18, 0.44, 0.5, 0.18], 0.036, ink, { no: 1 });
  put6(a, "ch_nlanceK", (x, y, z) => RX(t2(horse2, 0.02, -0.02, 0, 1.35)(x, y), Math.abs(z - bz(x) - 0.09) - 0.045, 0.018) * 0.9, [-0.34, -0.4, -0.14, 0.3, 0.42, 0.2], 0.026, "#ffb01c", { no: 1, g: 0.5 });
};
I5["ch_bhat"] = (B) => {
  const h = hatN(B, 0.28, -0.08);
  const P = [[-0.86, 0], [0.86, 0], [0.96, 0.52], [0.72, 0.9], [0, 1.42], [-0.72, 0.9], [-0.96, 0.52]];
  const f = (x, y, z) => {
    const d = 0.9 - 0.62 * Math.pow(cl6(y / 1.45), 1.3);
    return Math.max(poly4(P, x, y), (H3(x * 0.92, z * 0.9 / d) - 0.86) * 0.75);
  }, cut3 = (x, y, z) => Math.max(Math.abs(z) - 0.02 - 0.34 * cl6((y - 0.62) / 0.8), 0.6 - y);
  put6(h, "ch_bhatA", SUB5(0.03, f, cut3), [-1.1, -0.08, -1.05, 1.1, 1.52, 1.05], 0.05, vio);
  put6(h, "ch_bhatE", (x, y, z) => Math.max(Math.abs(poly4(P, x, y) + 0.01) - 0.055, (H3(x * 0.92, z * 0.9 / (0.9 - 0.62 * Math.pow(cl6(y / 1.45), 1.3))) - 0.9) * 0.75, 0.5 - y, -cut3(x, y, z) - 0.02), [-1.12, 0.42, -0.85, 1.12, 1.52, 0.85], 0.042, gold5, { g: 0.6, no: 1 });
  lath(h, "ch_bhatB", [[0.87, -0.04], [0.93, 0], [0.94, 0.16], [0.9, 0.2]], gold5, { g: 0.6 });
  const S7 = (q, b) => (x, y, z) => {
    const D = f(x, y, z);
    return Math.max(RX(D - q, b(x, y), 0.015), -D - 0.03, 0.15 - Math.abs(z)) * 0.9;
  };
  put6(h, "ch_bhatS", S7(0.03, r2(0, 0.68, 0.125, 0.56, 0.01)), [-0.2, 0.1, -1.05, 0.2, 1.32, 1.05], 0.036, gold5, { g: 0.6, no: 1 });
  put6(h, "ch_bhatC", S7(0.065, t2(cross2, 0, 0.86, 0, 0.95)), [-0.18, 0.7, -0.9, 0.18, 1.02, 0.9], 0.022, vio2, { no: 1 });
  put6(h, "ch_bhatD", S7(0.065, u2(dia2(0, 0.55, 0.075, 0.1), dia2(0, 0.33, 0.075, 0.1))), [-0.14, 0.2, -1.05, 0.14, 0.68, 1.05], 0.026, "#ff8a2a", { no: 1 });
  put6(h, "ch_bhatG", ell5([0, 0.08, 0.94], [0.13, 0.15, 0.08]), [-0.2, -0.13, 0.8, 0.2, 0.29, 1.08], 0.03, "#e08bff", { g: 1, o: 0.016 });
  put6(h, "ch_bhatL", MIR5(box5([0.24, -0.38, -0.92], [0.12, 0.36, 0.05], 0.03)), [-0.43, -0.82, -1.08, 0.43, 0.06, -0.83], 0.04, vio, { o: 0.022 });
  put6(h, "ch_bhatT", MIR5(U5(0.01, box5([0.24, -0.7, -0.93], [0.14, 0.05, 0.065], 0.02), box5([0.24, -0.42, -0.95], [0.03, 0.1, 0.05], 0.015), box5([0.24, -0.4, -0.95], [0.08, 0.03, 0.05], 0.015))), [-0.45, -0.82, -1.12, 0.45, -0.24, -0.85], 0.03, gold5, { no: 1, g: 0.5 });
};
var robe = (B, k, c, o = {}) => skirt(B, k, c, { y0: 0.4, r0: 0.42, y1: -0.06, r1: 0.62, n: 8, fold: 0.022, ...o });
var cone = (y0, r0, y1, r1) => (x, y, z) => H3(x, z * 1.12) - r0 - (r1 - r0) * cl6((y0 - y) / (y0 - y1));
var onc = (B, k, C8, f, b, c, o = {}) => {
  const { h = 0.03, ...p } = o;
  put6(B.torso, k, (x, y, z) => {
    const d = C8(x, y, z);
    return Math.max(RX(d - h, f(x, y, z), 0.018), -d - 0.035) * 0.85;
  }, b, o.st || 0.032, c, { no: 1, ...p });
};
I5["ch_brobe"] = (B) => {
  body(B, vio);
  robe(B, "ch_brobeS", vio);
  const C8 = cone(0.4, 0.42, -0.06, 0.62);
  onc(B, "ch_brobeH", C8, (x, y, z) => Math.abs(y + 0.015) - 0.045, [-0.82, -0.13, -0.76, 0.82, 0.1, 0.76], gold5, { g: 0.5 });
  const s2 = (x, y, z) => Math.min(C0b(x, y, z) - 0.05, C8(x, y, z) - 0.01);
  put6(B.torso, "ch_brobeV", (x, y, z) => {
    const d = s2(x, y, z);
    return Math.max(RX(d - 0.035, Math.max(Math.abs(x) - 0.125, y - 0.8, -0.07 - y), 0.02), -d - 0.04) * 0.85;
  }, [-0.2, -0.42, -0.9, 0.2, 0.88, 0.9], 0.034, gold5, { no: 1, g: 0.4 });
  put6(B.torso, "ch_brobeD", (x, y, z) => {
    const d = s2(x, y, z);
    return Math.max(RX(d - 0.065, u2(dia2(0, 0.37, 0.06, 0.075), dia2(0, 0.2, 0.06, 0.075), dia2(0, 0.03, 0.06, 0.075))(x, y), 0.015), -d - 0.01) * 0.85;
  }, [-0.12, -0.24, -0.92, 0.12, 0.5, 0.92], 0.024, "#e0701a", { no: 1 });
  put6(B.torso, "ch_brobeW", E(0.05, (x, y, z) => 0.7 - y), [-0.68, 0.6, -0.62, 0.68, 1.06, 0.62], 0.042, white, { o: 0.02 });
  const K4 = chk(12, 0.12, 0.7);
  put6(B.torso, "ch_brobeK", E(0.072, (x, y, z) => Math.max(K4(x, y, z), 0.7 - y, y - 0.94)), [-0.68, 0.62, -0.64, 0.68, 1.04, 0.64], 0.03, ink, { no: 1 });
  print(B, "ch_brobeG", t2(cross2, 0, 0.62, 0, 1), [-0.16, 0.46, 0.16, 0.78], vio2, 1, { h: 0.12, st: 0.022 });
  cuff(B, "b2_cuf", gold5, -0.88, -0.64, 0.055, { g: 0.5 });
  sleeve(B, "ch_brobeP", vio, -0.44, 0.09);
  cuff(B, "ch_brobeQ", gold5, -0.49, -0.4, 0.07, { no: 1, g: 0.5 });
};
I5["ch_brobe"].sleeve = vio2;
var C0b = coat5(0, -9, 9);
var slip = (t, k, c, sc, g2, o = {}) => {
  shoe(t, k + "A", c, { h: 0.17, ...o });
  sole(t, k + "S", sc, { y0: -0.15, y1: -0.07 });
  cuffS(t, k + "C", g2, 0.16, 0.185, 0.045, { g: 0.5 });
  shaft(t, k + "H", o.sock || c, 0.05, 0.26, 0.175, 0.185);
};
I5["ch_bshoes"] = (t, s) => {
  slip(t, "ch_bshoes", vio, gold5, gold5);
  onshoe(t, "ch_bshoesX", (x, y, z) => t2(cross2, 0, 0.27, 0, 1.05)(x, z), [-0.2, 0, 0.1, 0.2, 0.26, 0.46], gold5, { h: 0.17, up: 0.035, g: 0.5, st: 0.02 });
};
I5["ch_bstaff"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.92);
  pole(h, "ch_bstaffS", -0.8, 0.86, 0.065, vio);
  put6(h, "ch_bstaffR", M(ring5(-0.34, 0.06, 0.045), ring5(0.4, 0.06, 0.045), lathe5([[0.05, -1], [0.1, -0.88], [0.09, -0.74]]), lathe5([[0.09, 0.78], [0.14, 0.86], [0.1, 0.96], [0.1, 1.02]])), [-0.2, -1.08, -0.2, 0.2, 1.1, 0.2], 0.032, gold5, { g: 0.7 });
  const p = [];
  for (let i = 0; i <= 26; i++) {
    const a = -Q + 0.15 + i / 26 * 5.1, r = 0.36 - 0.2 * Math.pow(i / 26, 1.5);
    p.push([Math.cos(a) * r * 1 - 0.02, 1.34 + Math.sin(a) * r, 0]);
  }
  put6(h, "ch_bstaffC", U5(0.03, chain5(p, (t) => 0.085 - 0.03 * t), cap5([0, 0.96, 0], [0.03, 1.02, 0], 0.09)), [-0.5, 0.84, -0.16, 0.5, 1.84, 0.16], 0.034, gold5, { g: 0.7 });
  put6(h, "ch_bstaffN", M(...[0.35, 1.2, 2.05].map((a) => sph5([Math.cos(a) * 0.42 - 0.02, 1.34 + Math.sin(a) * 0.42, 0], 0.07))), [-0.36, 1.36, -0.14, 0.5, 1.9, 0.14], 0.03, gold5, { g: 0.7, o: 0.016 });
  put6(h, "ch_bstaffG", (x, y, z) => (Math.abs(x + 0) * 1.25 + Math.abs(y - 1.36) * 0.85 + Math.abs(z) * 1.25 - 0.15) * 0.55, [-0.2, 1.12, -0.2, 0.2, 1.6, 0.2], 0.028, "#d77bff", { g: 1, o: 0.016 });
};
var erm = (n, p, y0) => (x, y, z) => {
  const v = (y - y0) / p, b = Math.round(v), u = Math.atan2(x, z) / 6.2832 * n + (b & 1 ? 0.5 : 0);
  const X = (u - Math.round(u)) * 3.4 / n, Y2 = (v - b) * p;
  return H3(X * 1.6, Math.abs(Y2) > 0.02 ? Math.abs(Y2) - 0.02 : 0) - 0.034;
};
var kcross = (k, h, y, s, c = gold5) => put6(h, k, (x, Y2, z) => RX(t2(cross2, 0, y, 0, s)(x, Y2), Math.abs(z) - 0.055, 0.025), [-0.13 * s - 0.09, y - 0.13 * s - 0.09, -0.13, 0.13 * s + 0.09, y + 0.13 * s + 0.09, 0.13], 0.03, c, { g: 0.7, o: 0.018 });
I5["ch_khat"] = (B) => {
  const h = hatN(B, 0.34, -0.08);
  put6(h, "ch_khatV", U5(0.07, ...Array.from({ length: 6 }, (_, i) => {
    const a = (i + 0.5) / 6 * 6.2832;
    return ell5([Math.sin(a) * 0.42, 0.52, Math.cos(a) * 0.42], [0.5, 0.34, 0.5]);
  }), ell5([0, 0.5, 0], [0.7, 0.36, 0.7])), [-1.05, 0.1, -1.05, 1.05, 0.98, 1.05], 0.054, wine);
  put6(h, "ch_khatA", M(...[0, 1, 2].map((i) => {
    const a = i / 3 * Math.PI, c = Math.cos(a), s = Math.sin(a);
    return chain5(Array.from({ length: 13 }, (_, j) => {
      const t = j / 12 * Math.PI, r = Math.cos(t) * 0.96;
      return [r * s, 0.2 + Math.pow(Math.sin(t), 0.7) * (0.72 - 0.1 * Math.pow(Math.sin(t), 12)), r * c];
    }), () => 0.065);
  })), [-1.1, 0.05, -1.1, 1.1, 1.05, 1.1], 0.042, gold5, { g: 0.7, o: 0.022 });
  put6(h, "ch_khatP", M(...Array.from({ length: 6 }, (_, i) => {
    const a = i / 6 * 6.2832;
    return sph5([Math.sin(a) * 0.86, 0.66, Math.cos(a) * 0.86], 0.075);
  }), sph5([0, 0.96, 0], 0.13)), [-1.02, 0.5, -1.02, 1.02, 1.16, 1.02], 0.036, pearl, { g: 0.8, o: 0.016 });
  kcross("ch_khatC", h, 1.24, 1.25);
  lath(h, "ch_khatG", [[0.9, 0.12], [0.94, 0.16], [0.94, 0.3], [0.9, 0.34]], gold5, { g: 0.7, o: 0.022 });
  put6(h, "ch_khatJ", beads(10, 0.955, 0.23, 0.06, 1), beadB(0.955, 0.23, 0.06), 0.03, "#38c5ff", { no: 1, g: 1 });
  put6(h, "ch_khatE", (x, y, z) => H3(Math.max(0, Math.abs(y) - 0.07), H3(x, z) - 0.9) - 0.105, [-1.12, -0.24, -1.12, 1.12, 0.24, 1.12], 0.046, cream);
  const K4 = erm(12, 0.13, -0.065);
  put6(h, "ch_khatK", (x, y, z) => Math.max(K4(x, y, z) * 1, Math.abs(H3(x, z) - 0.99) - 0.045, Math.abs(y) - 0.11), [-1.1, -0.18, -1.1, 1.1, 0.18, 1.1], 0.03, ink, { no: 1 });
};
I5["ch_krobe"] = (B) => {
  body(B, wine);
  const C8 = cone(0.56, 0.53, -0.08, 0.71);
  const fr2 = (x, y, z) => z > 0 ? (0.2 + 0.55 * cl6((0.55 - y) / 0.95) * 0.6 - Math.abs(x)) * 0.8 : -9;
  robe(B, "ch_krobeI", wine2, { y1: -0.05, r1: 0.54 });
  put6(B.torso, "ch_krobeS", (x, y, z) => Math.max(RX(C8(x, y, z) - 0.018 * Math.cos(Math.atan2(x, z * 1.12) * 9), Math.max(y - 0.68, -0.07 - y, fr2(x, y, z)), 0.04), -C8(x, y, z) - 0.11) * 0.85, [-0.92, -0.46, -0.86, 0.92, 0.82, 0.86], 0.048, wine);
  onc(B, "ch_krobeE", C8, (x, y, z) => Math.max(Math.min(Math.abs(y + 0.03) - 0.07, z > 0 ? Math.abs(fr2(x, y, z) + 0.05) - 0.055 : 9), fr2(x, y, z) - 0.02, y - 0.68, -0.09 - y), [-0.98, -0.5, -0.92, 0.98, 0.84, 0.92], cream, { h: 0.05, st: 0.04, no: 0, o: 0.016 });
  put6(B.torso, "ch_krobeF", (x, y, z) => {
    const r = H3(x / 1.35, z * 1.02);
    return RX(Math.max(r - 0.28 - 0.62 * (1.02 - y), -(r - 0.14 - 0.62 * (1.02 - y))), Math.max(0.64 - y, y - 0.98), 0.035) * 0.8;
  }, [-0.85, 0.54, -0.68, 0.85, 1.04, 0.68], 0.044, cream, { o: 0.024 });
  put6(B.torso, "ch_krobeK", (x, y, z) => {
    const r = H3(x / 1.35, z * 1.02), d = r - 0.28 - 0.62 * (1.02 - y);
    return Math.max(erm(11, 0.12, 0.78)(x, y, z), Math.abs(d) - 0.03, 0.66 - y, y - 0.95) * 0.8;
  }, [-0.85, 0.58, -0.68, 0.85, 1, 0.68], 0.028, ink, { no: 1 });
  onc(B, "ch_krobeL", C8, (x, y, z) => Math.max(erm(13, 0.2, -0.03)(x, y, z), Math.abs(y + 0.03) - 0.05, fr2(x, y, z) + 0.02), [-0.85, -0.16, -0.8, 0.85, 0.11, 0.8], ink, { h: 0.075, st: 0.03 });
  put6(B.torso, "ch_krobeBE", E(0.05, (x, y, z) => Math.max(Math.abs(y - 0.18) - 0.065, 0.05 - z)), [-0.8, 0.02, -0.05, 0.8, 0.34, 0.74], 0.036, brown, { o: 0.018 });
  print(B, "ch_krobeT", u2(t2(king2, 0, 0.45, 0, 0.62), o2(r2(0, 0.18, 0.105, 0.085, 0.03), 0.03)), [-0.16, 0.05, 0.16, 0.66], gold5, 1, { h: 0.085, g: 0.6 });
  {
    const q = (x, y) => [x, y, 0.05 + Math.sqrt(Math.max(0, (0.28 + 0.62 * (1.02 - y)) ** 2 - (x / 1.35) ** 2)) / 1.02], l = [];
    for (let i = 0; i <= 10; i++) {
      const x = -0.24 + 0.048 * i;
      l.push(q(x, 0.665 + 0.9 * x * x));
    }
    put6(B.torso, "ch_krobeZ", M(chain5(l, () => 0.036), sph5(q(-0.25, 0.725), 0.075), sph5(q(0.25, 0.725), 0.075)), [-0.36, 0.54, 0.25, 0.36, 0.86, 0.74], 0.028, gold5, { g: 0.8, o: 0.016 });
  }
  onc(B, "ch_krobeM", C8, (x, y, z) => Math.max(o2(c2(0, 0.34, 0.17), 0.035)(x, y), z), [-0.3, 0.1, -0.9, 0.3, 0.6, -0.2], gold5, { h: 0.05, g: 0.6, st: 0.03 });
  onc(B, "ch_krobeN", C8, (x, y, z) => Math.max(t2(king2, 0, 0.34, 0, 0.56)(x, y), z), [-0.2, 0.12, -0.9, 0.2, 0.56, -0.2], gold5, { h: 0.05, g: 0.6, st: 0.024 });
};
I5["ch_krobe"].sleeve = wine;
var strip = (t, k, c, y, R = 0.205) => put6(t, k, (x, Y2, z) => H3(Math.max(0, Math.abs(Y2 - y) - 0.035), H3(x, z) - R) - 0.062, [-R - 0.13, y - 0.17, -R - 0.13, R + 0.13, y + 0.17, R + 0.13], 0.034, c, { o: 0.02 });
I5["ch_kshoes"] = (t, s) => {
  boot(t, "ch_kshoes", "#c9913a", wine2, 0.26, { g: 0.3 });
  onshoe(t, "ch_kshoesT", (x, y, z) => Math.min(0.36 - z, Math.abs(z - 0.24) - 0.022), [-0.3, -0.16, 0.18, 0.3, 0.24, 0.6], wine, { up: 0.03 });
  strip(t, "ch_kshoesE", cream, 0.3, 0.2);
  put6(t, "ch_kshoesK", (x, y, z) => Math.max(erm(6, 0.13, 0.3)(x * 1, y, z) * 0.9, Math.abs(H3(x, z) - 0.265) - 0.04, Math.abs(y - 0.3) - 0.09), [-0.36, 0.18, -0.36, 0.36, 0.42, 0.36], 0.024, ink, { no: 1 });
  cuffS(t, "ch_kshoesR", wine, 0.17, 0.205, 0.04);
  onshoe(t, "ch_kshoesG", (x, y, z) => dia2(0, 0.3, 0.055, 0.05)(x, z), [-0.12, 0, 0.2, 0.12, 0.26, 0.4], gold5, { up: 0.05, g: 0.8, st: 0.02 });
};
I5["ch_kscep"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.92);
  pole(h, "ch_kscepS", -0.62, 0.8, 0.07, gold5, { g: 0.6 });
  put6(h, "ch_kscepR", M(ring5(-0.32, 0.07, 0.05), ring5(0.36, 0.07, 0.05), ring5(0.66, 0.08, 0.055)), [-0.2, -0.44, -0.2, 0.2, 0.78, 0.2], 0.03, "#e08a12", { g: 0.6, no: 1 });
  put6(h, "ch_kscepE", sph5([0, -0.76, 0], 0.14), [-0.22, -0.98, -0.22, 0.22, -0.54, 0.22], 0.034, red, { g: 0.9 });
  lath(h, "ch_kscepC", [[0.1, 0.78], [0.3, 0.92], [0.33, 0.98], [0.33, 1.08], [0.28, 1.1]], gold5, { g: 0.7 }, 0.036);
  put6(h, "ch_kscepV", ell5([0, 1.18, 0], [0.31, 0.25, 0.31]), [-0.39, 0.85, -0.39, 0.39, 1.5, 0.39], 0.042, wine);
  put6(h, "ch_kscepA", M(...[0, 1].map((i) => chain5(Array.from({ length: 9 }, (_, j) => {
    const t = j / 8 * Math.PI, r = Math.cos(t) * 0.34, y = 1.08 + Math.sin(t) * 0.4;
    return i ? [0, y, r] : [r, y, 0];
  }), () => 0.045))), [-0.45, 0.98, -0.45, 0.45, 1.58, 0.45], 0.032, gold5, { g: 0.7, o: 0.016 });
  put6(h, "ch_kscepJ", beads(6, 0.335, 1.03, 0.05, 1), beadB(0.335, 1.03, 0.05), 0.026, "#38c5ff", { no: 1, g: 1 });
  kcross("ch_kscepX", h, 1.68, 1.15);
};
var crownS = (R, y0, y1, n, dip, fl2) => (x, y, z) => {
  const a = Math.atan2(x, z) / 6.2832 * n, f = Math.abs(a - Math.round(a)) * 2, top2 = y1 - dip * Math.pow(f, 0.8), r = H3(x, z), Rr = R + fl2 * Math.pow(cl6((y - y0) / (y1 - y0)), 1.4);
  return RX(Math.abs(r - Rr) - 0.05, Math.max(y0 - y, (y - top2) * 0.55), 0.03) * 0.85;
};
I5["ch_qhat"] = (B) => {
  const h = hatN(B, 0.3, -0.08);
  put6(h, "ch_qhatA", crownS(0.86, 0, 1.18, 7, 0.8, 0.34), [-1.34, -0.1, -1.34, 1.34, 1.28, 1.34], 0.05, "#ffbf2a", { g: 0.7 });
  put6(h, "ch_qhatP", (x, y, z) => {
    const a = Math.round(Math.atan2(x, z) / 6.2832 * 7) / 7 * 6.2832;
    return sph5([Math.sin(a) * 1.2, 1.24, Math.cos(a) * 1.2], 0.115)(x, y, z);
  }, [-1.4, 1.05, -1.4, 1.4, 1.43, 1.4], 0.042, pearl, { g: 0.8 });
  lath(h, "ch_qhatB", [[0.9, -0.04], [0.95, 0], [0.95, 0.18], [0.91, 0.22]], "#e08a12", { g: 0.7 });
  put6(h, "ch_qhatN", beads(14, 0.96, 0.09, 0.05, 1), beadB(0.96, 0.09, 0.05), 0.03, "#c86bff", { no: 1, g: 1 });
  put6(h, "ch_qhatJ", (x, y, z) => {
    const a = Math.round(Math.atan2(x, z) / 6.2832 * 7) / 7 * 6.2832, c = Math.cos(a), s = Math.sin(a), u = x * c - z * s, w = x * s + z * c;
    return (Math.abs(u) * 1.3 + Math.abs(y - 0.5) * 0.8 + Math.abs(w - 0.98) * 1.4 - 0.15) * 0.5;
  }, [-1.15, 0.25, -1.15, 1.15, 0.75, 1.15], 0.032, "#a347f5", { g: 1, no: 1 });
  lath(h, "ch_qhatC", [[0.8, 0], [0.78, 0.3], [0.5, 0.44], [0.2, 0.48]], vio2, { no: 1 }, 0.055);
};
I5["ch_qdress"] = (B) => {
  body(B, vio);
  const C8 = cone(0.36, 0.42, -0.06, 0.66);
  robe(B, "ch_qdressS", vio, { y0: 0.36, r0: 0.42, y1: -0.06, r1: 0.66, n: 9, fold: 0.012, h: 0.048 });
  {
    const P = E(0.03, (x, y, z) => Math.max(p2([[-0.17, 0.86], [0.17, 0.86], [0.11, 0.28], [-0.11, 0.28]], 0.01)(x, y), 0.06 - z));
    put6(B.torso, "ch_qdressW", (x, y, z) => {
      const d = C8(x, y, z);
      return Math.min(P(x, y, z), Math.max(RX(d - 0.04, Math.max((Math.abs(x) - 0.09 - 0.26 * cl6((0.22 - y) / 0.28)) * 0.85, -z, y - 0.2, -0.05 - y), 0.018), -d - 0.035) * 0.85);
    }, [-0.6, -0.4, 0.15, 0.6, 0.94, 1.02], 0.034, cream, { no: 1 });
  }
  onc(B, "ch_qdressE", C8, (x, y, z) => Math.min(Math.max(Math.abs(Math.abs(x) - 0.11 - 0.26 * cl6((0.22 - y) / 0.28)) * 0.85 - 0.032, -z, y - 0.2, -0.05 - y), Math.max(Math.abs(y + 0.02) - 0.035, z > 0 ? 0.4 - Math.abs(x) : -9)), [-1.06, -0.48, -1, 1.06, 0.28, 1.02], gold5, { h: 0.06, st: 0.032, g: 0.6 });
  onc(B, "ch_qdressD", C8, (x, y, z) => {
    const a = Math.atan2(x, -z) * 3.2, i = Math.round(a);
    return Math.max(dia2(0, 0.115, 0.042, 0.055)((a - i) * 0.21, y), Math.abs(i) - 4.5, z - 0.1);
  }, [-0.85, -0.02, -0.8, 0.85, 0.26, 0.3], gold5, { h: 0.045, st: 0.028, g: 0.6 });
  print(B, "ch_qdressK", (x, y) => {
    const u = x / 0.095, v = (y - 0.28) / 0.095, a = Math.floor(u), b = Math.floor(v);
    let d = 9;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (a + i + b + j & 1) d = Math.min(d, Math.max(Math.abs(u - a - i - 0.5) - 0.5, Math.abs(v - b - j - 0.5) - 0.5) * 0.095);
    return Math.max(d, p2([[-0.17, 0.86], [0.17, 0.86], [0.11, 0.28], [-0.11, 0.28]], 0)(x, y));
  }, [-0.19, 0.26, 0.19, 0.9], ink, 1, { h: 0.05, st: 0.024 });
  band(B, "ch_qdressO", gold5, 0.2, 0.29, 0.055, { g: 0.6 });
  print(B, "ch_qdressG", dia2(0, 0.25, 0.085, 0.12), [-0.1, 0.12, 0.1, 0.38], "#d77bff", 1, { h: 0.11, g: 1, st: 0.022 });
  const col = (h, t) => (x, y, z) => {
    const a = Math.atan2(x, -z - 0.02), r = H3(x, z + 0.02), u = cl6((y - 0.8) / 0.62), R = 0.34 + 0.44 * Math.pow(u, 1.1) + 0.1 * Math.abs(Math.sin(a)) * u;
    return RX(Math.abs(r - R) * 0.8 - t, Math.max(0.76 - y, y - 1.2 - h - 0.26 * Math.pow(Math.abs(Math.sin(a * 0.75)), 2), (Math.abs(a) - 1.75 - h * 0.9) * 0.45), 0.025) * 0.85;
  };
  put6(B.torso, "ch_qdressC", col(0, 0.045), [-1.12, 0.68, -1, 1.12, 1.64, 0.4], 0.044, vio2);
  put6(B.torso, "ch_qdressT", (x, y, z) => Math.max(col(0.05, 0.066)(x, y, z), -(col(0, 9)(x, y, z) + 0.02)), [-1.15, 0.68, -1.05, 1.15, 1.7, 0.45], 0.034, gold5, { g: 0.6, no: 1 });
  cuff(B, "b2_cuf", gold5, -0.88, -0.64, 0.055, { g: 0.5 });
  sleeve(B, "ch_brobeP", "#8f55e0", -0.44, 0.09);
};
I5["ch_qdress"].sleeve = cream;
I5["ch_qshoes"] = (t, s) => {
  slip(t, "ch_qshoes", vio, gold5, gold5, { g: 0.4 });
  onshoe(t, "ch_qshoesR", (x, y, z) => Math.abs(z - 0.36 - 0.5 * x * x) - 0.028, [-0.3, -0.16, 0.28, 0.3, 0.2, 0.56], gold5, { h: 0.17, up: 0.03, g: 0.5 });
  put6(t, "ch_qshoesG", (x, y, z) => (Math.abs(x) * 1.2 + Math.abs(z - 0.24) * 1 + Math.abs(y - 0.16) * 1.5 - 0.11) * 0.55, [-0.16, 0.02, 0.08, 0.16, 0.3, 0.4], 0.026, "#e08bff", { g: 1, o: 0.014 });
};
I5["ch_qscep"] = (B) => {
  const h = G6(B.grip, 0, 0, 0);
  h.scale.setScalar(0.92);
  pole(h, "ch_qscepS", -0.74, 0.8, 0.068, vio);
  put6(h, "ch_qscepW", (x, y, z) => {
    const p = 0.24, a = Math.atan2(x, z) / 6.2832, v = y / p - a;
    return Math.max(H3(H3(x, z) - 0.066, (v - Math.round(v)) * p * 0.9) - 0.028, -0.72 - y, y - 0.76) * 0.85;
  }, [-0.16, -0.8, -0.16, 0.16, 0.84, 0.16], 0.028, gold5, { no: 1, g: 0.6 });
  lath(h, "ch_qscepE", [[0.03, -0.98], [0.1, -0.84], [0.09, -0.72]], gold5, { g: 0.7 }, 0.03);
  lath(h, "ch_qscepC", [[0.08, 0.72], [0.17, 0.84], [0.14, 0.92]], gold5, { g: 0.7 }, 0.03);
  put6(h, "ch_qscepG", (x, y, z) => {
    const a = Math.atan2(x, z), q = Math.PI / 3, b = a - Math.round(a / q) * q, r = H3(x, z) * Math.cos(b);
    return Math.max(r - 0.25 + Math.max(0, 1.08 - y) * 0.75 + Math.max(0, y - 1.22) * 0.75, 0.86 - y, y - 1.44) * 0.75;
  }, [-0.36, 0.78, -0.36, 0.36, 1.52, 0.36], 0.032, "#a855f7", { g: 1 });
  put6(h, "ch_qscepK", crownS(0.17, 1.36, 1.74, 5, 0.24, 0.1), [-0.4, 1.26, -0.4, 0.4, 1.84, 0.4], 0.03, gold5, { g: 0.7, o: 0.016 });
  put6(h, "ch_qscepP", (x, y, z) => {
    const a = Math.round(Math.atan2(x, z) / 6.2832 * 5) / 5 * 6.2832;
    return sph5([Math.sin(a) * 0.27, 1.76, Math.cos(a) * 0.27], 0.055)(x, y, z);
  }, [-0.4, 1.64, -0.4, 0.4, 1.88, 0.4], 0.028, pearl, { g: 0.8, o: 0.014 });
};
keep(Object.keys(I5).filter((id) => /^ch_/.test(id)));
I5["fb_kit"] = (B) => {
  body(B, CR);
  shorts(B, WH);
  flank(B, "x2_flk", DK);
  chev(B, "x2_chv", WH, 0.52, 0.03);
  num2(B, "x2_n10", 10, "#ffffff", DK, 0.34, 1.1);
  band(B, "b2_hem", DK, 0.03, 0.09);
  collar(B, DK, "b2_cob", 0.065);
  tee(B, DK, CR);
};
var PG = (() => {
  const a = (1 + Math.sqrt(5)) / 2, v = [];
  for (const s of [1, -1]) for (const t of [1, -1]) v.push([0, s, t * a], [s, t * a, 0], [t * a, 0, s]);
  const l = H3(1, a);
  return v.map((p) => p.map((q) => q / l));
})();
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var PN = PG.map((p) => PG.filter((q) => {
  const c = dot(p, q);
  return c > 0.3 && c < 0.9;
}).map((q) => {
  const c = dot(p, q), t = q.map((v, i) => v - c * p[i]), l = H3(...t);
  return t.map((v) => v / l);
}));
I5["fb_ball"] = (B) => {
  const h = G6(B.grip, 0.04 * B.side, 0.54, 0.1);
  h.rotation.set(0.25, 0.35, 0);
  h.scale.setScalar(0.86);
  const R = 0.52;
  put6(h, "fb_ballA", sph5([0, 0, 0], R), [-0.6, -0.6, -0.6, 0.6, 0.6, 0.6], 0.075, WH, { g: 0.8 });
  const at = (f) => (x, y, z) => {
    const r = H3(x, y, z) || 1, d = [x / r, y / r, z / r];
    let m = -1, j = 0, n = -1;
    PG.forEach((p, i) => {
      const c = dot(d, p);
      if (c > m) {
        n = m;
        m = c;
        j = i;
      } else if (c > n) n = c;
    });
    let e = -9;
    for (const q of PN[j]) e = Math.max(e, dot(d, q));
    return f(r, e, m, n);
  };
  put6(h, "x2_balP", at((r, e, m, n) => RX(r - R - 0.022, Math.min((e - 0.285) * R, (m - n) * 0.42 - 0.018), 0.01) * 0.85), [-0.6, -0.6, -0.6, 0.6, 0.6, 0.6], 0.032, DK, { no: 1 });
  put6(h, "x2_balS", at((r, e) => RX(r - R - 0.045, (e - 0.13) * R, 0.01) * 0.85), [-0.62, -0.62, -0.62, 0.62, 0.62, 0.62], 0.04, CR, { no: 1, g: 0.6 });
};
var laces = (t, k, c, o = {}) => onshoe(t, k, (x, y, z) => {
  const v = (z - 0.17) / 0.075;
  return Math.max(Math.abs(x) - 0.105, Math.abs(v - Math.round(v)) * 0.075 - 0.019, 0.13 - z, z - 0.36, 0.02 - y);
}, [-0.18, 0, 0.08, 0.18, 0.32, 0.42], c, { up: 0.035, st: 0.02, ...o });
var side = (t, k, f, c, o = {}) => onshoe(t, k, (x, y, z) => Math.max(f(z, y), 0.1 - Math.abs(x)), [-0.32, -0.16, -0.3, 0.32, 0.26, 0.6], c, { up: 0.03, ...o });
var studs = (t, k, c) => put6(t, k, M(...[[-0.12, 0.38], [0.12, 0.38], [-0.12, 0.16], [0.12, 0.16], [-0.1, -0.1], [0.1, -0.1]].map(([x, z]) => cap5([x, -0.12, z], [x, -0.21, z], 0.052, 0.016))), [-0.24, -0.29, -0.22, 0.24, -0.06, 0.5], 0.028, c, { no: 1, g: 0.8 });
var flm = p2([[0.46, -0.06], [0.3, 0.02], [0.34, 0.07], [0.18, 0.05], [0.2, 0.13], [0.02, 0.07], [0, 0.17], [-0.12, 0.06], [-0.22, 0.14], [-0.2, -0.08]]);
var blt = p2([[-0.12, 0.15], [0.08, 0.09], [0.05, 0.04], [0.34, 0.05], [0.1, -0.08], [0.12, -0.02], [-0.1, 0.02]]);
var sls = u2(p2([[-0.02, -0.08], [0.03, -0.08], [0.16, 0.15], [0.12, 0.15]]), p2([[0.08, -0.08], [0.13, -0.08], [0.25, 0.12], [0.21, 0.12]]), p2([[0.18, -0.08], [0.22, -0.08], [0.33, 0.07], [0.29, 0.07]]));
var WING = [[0.08, -0.05], [0.05, 0.11], [-0.18, 0.17], [-0.44, 0.32], [-0.33, 0.16], [-0.37, 0.15], [-0.23, 0.05], [-0.27, 0.04], [-0.08, -0.07]];
var HEEL = [[0.08, -0.05], [0.02, 0.07], [-0.38, 0.16], [-0.22, 0.03], [-0.14, -0.07]];
I5["fboots"] = (t, s) => {
  shoe(t, "fbootsA", DK, { g: 0.45 });
  sole(t, "x2_fbtS", "#d8480f", { y0: -0.13, y1: -0.06 });
  studs(t, "x2_stu", "#a9b8d8");
  side(t, "x2_flm", flm, "#d8480f", { g: 0.4 });
  toe(t, "x2_toe", "#f0a010", 0.36);
  laces(t, "b5_lac", "#f0a010");
  cuffS(t, "fbootsC", "#d8480f", 0.19, 0.19, 0.045);
  fin2(t, "x2_hel", HEEL, "#f0a010", { g: 0.5, o: 0.014 });
};
I5["fb_boots"] = (t, s) => {
  shoe(t, "fb_bootsA", WH, { g: 0.4 });
  sole(t, "fb_bootsS", GO, { y0: -0.13, y1: -0.06, g: 0.7 });
  studs(t, "x2_stu", GO);
  side(t, "x2_blt", blt, CR, { g: 0.4 });
  toe(t, "x2_toe", DK, 0.36, { g: 0.4 });
  laces(t, "b5_lac", CR);
  shaft(t, "fb_bootsH", CR, 0.06, 0.32, 0.19, 0.215);
  cuffS(t, "fb_bootsC", WH, 0.3, 0.215, 0.045);
};
I5["flipflop"] = (t, s) => {
  sole(t, "x2_ffpS", "#23243a", { y0: -0.155, y1: -0.09, w: 0.205, l: 0.43 });
  tooth(t, "x2_ffpU", "#1c9a3c", { y0: -0.235, y1: -0.14, w: 0.21, l: 0.43, n: 8, d: 0.05 });
  const c = (q) => chain5([[0, -0.08, 0.42], [q * 0.07, 0.1, 0.33], [q * 0.17, 0.13, 0.2], [q * 0.225, -0.07, 0.04]], () => 0.038);
  put6(t, "flipflopB", U5(0.02, c(1), c(-1)), [-0.36, -0.18, -0.08, 0.36, 0.24, 0.54], 0.03, "#1c9a3c", { o: 0.018, g: 0.6 });
  const f = G6(t, 0, 0.13, 0.35);
  f.rotation.x = -0.75;
  f.scale.setScalar(0.78);
  put6(f, "x2_ffpF", (x, y, z) => {
    const a = Math.atan2(x, y) / 6.2832 * 5, r = H3(x, y);
    return RX((r - 0.06 - 0.12 * (1 - tri(a + 0.5))) * 0.6, Math.abs(z) - 0.035, 0.012);
  }, [-0.24, -0.24, -0.1, 0.24, 0.24, 0.1], 0.024, "#d81e63", { o: 0.014, g: 0.4 });
  put6(f, "flipflopC", sph5([0, 0, 0.03], 0.05), [-0.1, -0.1, -0.06, 0.1, 0.1, 0.13], 0.024, GO, { no: 1 });
};
I5["flipflop"].foot = 1;
I5["boots"] = (t, s) => {
  const c = "#dc9a06";
  shoe(t, "bootsA", c, { g: 0.5, w: 0.215 });
  tooth(t, "x2_botS", DK, { w: 0.215, n: 6 });
  shaft(t, "bootsH", c, 0, 0.32, 0.2, 0.225, { g: 0.5 });
  cuffS(t, "bootsC", DK, 0.32, 0.22, 0.05);
  toe(t, "x2_botT", DK, 0.32, { w: 0.215, g: 0.7 });
  put6(t, "x2_botH", (x, y, z) => {
    const u = Math.atan2(x, z) / 6.2832 * 9 + y * 6;
    return Math.max(RX(Math.abs(H3(x, z) - 0.222) - 0.026, Math.abs(y - 0.2) - 0.065, 0.01), (tri(u) - 0.5) * 0.07);
  }, [-0.33, 0.05, -0.33, 0.33, 0.35, 0.33], 0.024, DK, { no: 1 });
  put6(t, "x2_botP", MIR5(box5([0.245, 0.22, 0], [0.03, 0.07, 0.05], 0.01)), [-0.36, 0.08, -0.12, 0.36, 0.36, 0.12], 0.028, "#a9b8d8", { g: 0.9, o: 0.014 });
};
I5["hoops"] = (t, s) => {
  shoe(t, "hoopsA", DK, { g: 0.5 });
  tooth(t, "x2_hopS", WH, { n: 5, d: 0.05, y0: -0.18 });
  shaft(t, "hoopsH", DK, 0, 0.33, 0.195, 0.22);
  toe(t, "x2_toe", CR, 0.36, { g: 0.5 });
  laces(t, "b5_lac", WH);
  cuffS(t, "hoopsC", CR, 0.32, 0.22, 0.042);
  fin2(t, "x2_wng", WING, CR, { x: 0.225, lean: 0.12, g: 0.4, o: 0.014 });
  side(t, "x2_sls", sls, CR);
  put6(t, "hoopsL", (x, y, z) => {
    const v = (y - 0.14) / 0.07;
    return Math.max(RX(Math.abs(H3(x, z) - 0.22) - 0.025, Math.max(Math.abs(v - Math.round(v)) * 0.07 - 0.018, Math.abs(x) - 0.09), 0.01), -z, 0.1 - y, y - 0.27);
  }, [-0.16, 0.04, 0.08, 0.16, 0.32, 0.32], 0.022, WH, { no: 1 });
};
I5["spaceboots"] = (t, s) => {
  shoe(t, "spacebootsA", "#97a6c6", { w: 0.22, g: 0.7 });
  tooth(t, "x2_spcS", "#d8580c", { w: 0.225, n: 6, y0: -0.21, y1: -0.03 });
  put6(t, "spacebootsH", (x, y, z) => {
    const v = (y - 0.08) / 0.115;
    return Math.max(H3(x, z) - 0.205 - 0.035 * Math.sqrt(Math.max(0, 1 - (2 * (v - Math.floor(v)) - 1) ** 2)), -y, y - 0.42) * 0.9;
  }, [-0.32, -0.08, -0.32, 0.32, 0.5, 0.32], 0.032, "#34394f", { g: 0.5 });
  shin(t, "x2_shn", WH, { y1: 0.32, g: 0.9, o: 0.018, r: 0.262 });
  toe(t, "x2_spcT", "#4a5880", 0.3, { w: 0.22, g: 0.9 });
  put6(t, "x2_spcL", (x, y, z) => RX(p2([[0, 0.36], [0.055, 0.24], [0, 0.1], [-0.055, 0.24]])(x, y), Math.abs(H3(x, z) - 0.285) - 0.024, 0.01), [-0.12, 0.04, 0.12, 0.12, 0.44, 0.4], 0.02, "#22d0f0", { g: 1, no: 1 });
  put6(t, "x2_spcJ", MIR5(U5(0.01, cap5([0.17, 0.12, -0.2], [0.17, 0.26, -0.2], 0.075, 0.055), cap5([0.17, 0.1, -0.2], [0.17, -0.02, -0.2], 0.05, 0.085))), [-0.33, -0.18, -0.36, 0.33, 0.4, -0.04], 0.03, "#d8580c", { g: 0.6, o: 0.016 });
};
var sneak = (t, k, c, sc, a, b, o = {}) => {
  shoe(t, k + "A", c, { g: 0.4 });
  tooth(t, "x2_snkS", sc, { n: o.n || 6, d: 0.055, y0: -0.19, g: 0.4 });
  put6(t, k + "E", (x, y, z) => {
    const f = FO2(x, z);
    return Math.max(RX(f - 0.012, Math.abs(y + 0.09 - 0.14 * cl6(z - 0.22, 0, 0.4)) - 0.02, 0.01), -f - 0.03);
  }, [-0.36, -0.18, -0.32, 0.36, 0.06, 0.62], 0.026, a, { no: 1, g: o.g || 0, m: 0.01 });
  side(t, k + "Z", o.z || blt, a, { g: o.g || 0, m: 0.01 });
  toe(t, "x2_toe", b, 0.36, { g: 0.5 });
  laces(t, "b5_lac", o.lace || WH);
  cuffS(t, "b5_col", b, 0.19, 0.19, 0.05);
  fin2(t, "x2_hel", HEEL, o.fin || a, { g: o.g || 0.4, m: 0.01, o: 0.014 });
};
var FO2 = (x, z) => {
  const t = cl6((z + 0.02) / 0.32);
  return H3(x / (1 + 0.12 * t), z + 0.02 - cl6(z + 0.02, 0, 0.32)) - 0.23;
};
var GV = "varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=isOrthographic?vec3(0.,0.,1.):-p.xyz;gl_Position=projectionMatrix*p;}";
var ray = (c, a) => new T6.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new T6.Color(c).convertLinearToSRGB() }, a: { value: a } }, vertexShader: GV, fragmentShader: "precision highp float;varying vec3 vN,vV;uniform vec3 c;uniform float a;void main(){float f=max(dot(normalize(vN),normalize(vV)),0.);gl_FragColor=vec4(mix(c,vec3(1.),.35*f*f*f),a*f*f);}" });
var lamp = (c) => new T6.ShaderMaterial({ uniforms: { c: { value: new T6.Color(c).convertLinearToSRGB() } }, vertexShader: GV, fragmentShader: "precision highp float;varying vec3 vN,vV;uniform vec3 c;void main(){float f=max(dot(normalize(vN),normalize(vV)),0.);gl_FragColor=vec4(mix(c,vec3(1.),.75*f),1.);}" });
I5["lightshoe"] = (t, s) => {
  sneak(t, "x2_lig", "#2a1838", "#b01066", "#ff3d9e", WH, { lace: "#ff3d9e", g: 0.9 });
  put6(t, "x2_ligL", (x, y, z) => {
    const f = FO2(x, z);
    return Math.min(Math.max(RX(f - 0.03, Math.abs(y + 0.125 - 0.12 * cl6(z - 0.22, 0, 0.4)) - 0.026, 0.012), -f - 0.03), ...[-0.08, 0.1, 0.28, 0.44].map((q) => H3(x / 1.7, (y + 0.185 - 0.1 * cl6(z - 0.22, 0, 0.4)) * 1.2, z - q) - 0.055));
  }, [-0.36, -0.28, -0.34, 0.36, 0.04, 0.64], 0.026, "#ff5cb4", { mat: lamp("#ff5cb4"), no: 1 });
  put6(t, "x2_ligR", ell5([0, -0.2, 0.15], [0.44, 0.2, 0.6]), [-0.52, -0.46, -0.52, 0.52, 0.06, 0.84], 0.06, "#ff5cb4", { mat: ray("#ff4fae", 0.72), no: 1 });
};
I5["runshoes"] = (t, s) => sneak(t, "x2_run", CR, WH, WH, DK, { z: sls, fin: DK });
I5["glowshoes"] = (t, s) => sneak(t, "x2_glo", "#10204e", "#12cfe6", "#2ff0ff", "#1749a8", { lace: "#2ff0ff", g: 1, z: flm });
I5["ft_cloud"] = (t, s) => {
  put6(t, "ft_cloudA", U5(0.05, sph5([0, 0.02, 0.02], 0.22), sph5([0.17, 0, 0.16], 0.17), sph5([-0.17, 0, 0.16], 0.17), sph5([0, 0.07, 0.24], 0.2), sph5([0.1, -0.01, 0.42], 0.16), sph5([-0.11, -0.01, 0.4], 0.16), sph5([0.17, 0, -0.1], 0.15), sph5([-0.17, 0, -0.1], 0.15), sph5([0, 0, -0.2], 0.16)), [-0.44, -0.3, -0.45, 0.44, 0.36, 0.68], 0.04, "#a3b0d0");
  put6(t, "x2_cldB", U5(0.04, ell5([0.1, -0.12, 0.4], [0.15, 0.075, 0.15]), ell5([-0.12, -0.12, 0.38], [0.15, 0.075, 0.15]), ell5([0.2, -0.11, 0.1], [0.15, 0.08, 0.2]), ell5([-0.2, -0.11, 0.1], [0.15, 0.08, 0.2]), ell5([0, -0.11, -0.16], [0.2, 0.075, 0.17])), [-0.44, -0.27, -0.42, 0.44, 0.05, 0.62], 0.036, "#46557e");
  shaft(t, "ft_cloudH", "#46557e", 0.12, 0.3, 0.17, 0.18);
  cuffS(t, "ft_cloudC", "#a3b0d0", 0.29, 0.18, 0.065);
  put6(t, "x2_cldL", M(MIR5((x, y, z) => RX(t2(bolt2, 0.18, 0.02, -0.5, 0.85)(z, y), Math.abs(x - 0.345 + 0.5 * Math.abs(z - 0.18) ** 1.5) - 0.028, 0.01) * 0.8), (x, y, z) => RX(t2(bolt2, 0, 0.04, 0, 0.78)(x, y), Math.abs(z - 0.585) - 0.026, 0.01)), [-0.46, -0.26, -0.1, 0.46, 0.32, 0.68], 0.024, "#ffc21c", { g: 0.8, o: 0.014 });
};
I5["ft_thor"] = (t, s) => {
  shoe(t, "ft_thorA", "#3c4664", { g: 0.7, w: 0.21 });
  tooth(t, "x2_thrS", DK, { w: 0.21, n: 6 });
  shaft(t, "ft_thorH", "#3a1f14", 0, 0.3, 0.195, 0.215);
  toe(t, "x2_thrT", "#8a9cc6", 0.28, { w: 0.21, g: 0.9 });
  shin(t, "x2_shn", "#8a9cc6", { y1: 0.32, g: 0.9, o: 0.018, r: 0.262 });
  put6(t, "x2_thrB", (x, y, z) => RX(t2(bolt2, 0, 0.22, 0, 0.62)(x, y), Math.abs(H3(x, z) - 0.288) - 0.026, 0.01), [-0.18, 0, 0.1, 0.18, 0.44, 0.4], 0.02, "#35c4ff", { no: 1, g: 0.8 });
  fin2(t, "x2_wng", WING, GO, { x: 0.225, lean: 0.12, g: 0.8, o: 0.014 });
  put6(t, "ft_thorG", M(ring5(0.05, 0.225, 0.036), ring5(0.31, 0.22, 0.036)), [-0.33, -0.05, -0.33, 0.33, 0.41, 0.33], 0.03, GO, { no: 1, g: 0.7 });
};

// ../../home/user/f6/n3/items/b6-shinobi.js
import { T as T7, put as put7, G as G7, ITEM as I6 } from "../monkey.js";
import { sph as sph6, ell as ell6, cap as cap6, box as box6, tor as tor6, U as U6, SUB as SUB6, INT as INT6, OFF as OFF6, SHELL as SHELL6, MIR as MIR6, TR as TR6, chain as chain6, smin as smin6, cl as cl7 } from "../sdf.js";
import { ban as ban6, dome as dome6, lathe as lathe6, ring as ring6, gold as gold6 } from "../lib.js";
import { coat as coat6, skull as skull7, ANCH as ANCH5, BODY as BODY3 } from "../m16.js";
var S3 = Math.sin;
var C4 = Math.cos;
var H5 = Math.hypot;
var PI4 = Math.PI;
var A4 = Math.abs;
var mx3 = Math.max;
var Q3 = PI4 / 2;
var M4 = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) d = Math.min(d, g(x, y, z));
  return d;
};
var pol2 = (P) => (x, y) => {
  let d = 1e9, s = 1;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j], ex = b[0] - a[0], ey = b[1] - a[1], wx = x - a[0], wy = y - a[1], t = cl7((wx * ex + wy * ey) / (ex * ex + ey * ey)), qx = wx - ex * t, qy = wy - ey * t;
    d = Math.min(d, qx * qx + qy * qy);
    const c1 = y >= a[1], c22 = y < b[1], c3 = ex * wy > ey * wx;
    if (c1 && c22 && c3 || !c1 && !c22 && !c3) s = -s;
  }
  return s * Math.sqrt(d);
};
var flat4 = (f, t, r = 0.014) => (x, y, z) => {
  const a = f(x, y) + r, b = A4(z) - t + r;
  return H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - r;
};
var starP2 = (R, r, n = 5) => pol2(Array.from({ length: n * 2 }, (_, i) => {
  const a = i * PI4 / n, q = i & 1 ? r : R;
  return [S3(a) * q, C4(a) * q];
}));
var stud2 = (p, k, r, c, o = {}) => put7(p, k, ell6([0, 0, 0], [r, r, r * 0.7]), [-r - 0.05, -r - 0.05, -r - 0.05, r + 0.05, r + 0.05, r + 0.05], 0.024, c, { g: 0.7, o: 0.012, ...o });
var gem3 = (p, k, w, h, c, o = {}) => put7(p, k, (x, y, z) => (A4(x) / w + A4(y) / h + A4(z) / (w * 0.8) - 1) * Math.min(w, h) * 0.55 - 8e-3, [-w - 0.06, -h - 0.06, -w - 0.06, w + 0.06, h + 0.06, w + 0.06], 0.022, c, { g: 0.9, o: 0.012, ...o });
var stick2 = (h, k, a, b, r, c, o) => put7(h, k, cap6([0, a, 0], [0, b, 0], r), [-r - 0.06, a - r - 0.06, -r - 0.06, r + 0.06, b + r + 0.06, r + 0.06], 0.034, c, o);
var wind2 = (y0, y1, n, R, r) => (x, y, z) => {
  const p = (y1 - y0) / n, a = Math.atan2(x, z) / 6.2832, q = y - y0 - a * p, k = cl7(Math.round(q / p), 0, n - 1);
  return H5(H5(x, z) - R, q - k * p) * 0.85 - r;
};
var bb3 = (y0, y1, e = 1.02) => [-e, y0, -e, e, y1, e + 0.03];
var rim2 = (z) => 0.2 + 0.1 * z;
var bowl2 = (o, d = 0) => INT6(0.03, skull7(o), (x, y, z) => rim2(z) + d - y);
var hol2 = (f) => {
  const k = skull7(-0.06);
  return (x, y, z) => mx3(f(x, y, z), -k(x, y, z));
};
var belt3 = (o, d, h) => hol2(INT6(0.03, skull7(o), (x, y, z) => A4(y - rim2(z) - d) - h));
var over2 = (o, w, turn = 0, d = 0) => {
  const c = C4(turn), s = S3(turn);
  return hol2(INT6(0.025, bowl2(o, d), (x, y, z) => A4(x * c - z * s) - w));
};
var onF = (p, f, a, e, c = [0, 0, 0]) => {
  const d = [S3(a) * C4(e), S3(e), C4(a) * C4(e)];
  let lo = 0.05, hi = 1.9;
  for (let i = 0; i < 26; i++) {
    const m = (lo + hi) / 2;
    f(c[0] + d[0] * m, c[1] + d[1] * m, c[2] + d[2] * m) < 0 ? lo = m : hi = m;
  }
  const q = d.map((v, i) => c[i] + v * lo), E4 = 0.01, n = [0, 1, 2].map((k) => {
    const u = [...q], v = [...q];
    u[k] += E4;
    v[k] -= E4;
    return f(...u) - f(...v);
  }), l = H5(...n) || 1, g = G7(p, ...q);
  g.rotation.order = "YXZ";
  g.rotation.y = Math.atan2(n[0], n[2]);
  g.rotation.x = -Math.asin(cl7(n[1] / l, -1, 1));
  return g;
};
var onRim2 = (p, a, d, o) => {
  const f = skull7(o);
  let lo = -0.6, hi = 1.2;
  const y = rim2(C4(a) * 0.8) + d;
  for (let i = 0; i < 14; i++) {
    const m = (lo + hi) / 2, g = onF(p, f, a, m);
    p.remove(g);
    g.position.y < y ? lo = m : hi = m;
  }
  return onF(p, f, a, lo);
};
var E02 = (B) => {
  const h = G7(B.head, ...ANCH5.eyes.slice(0, 3));
  h.scale.setScalar(ANCH5.eyes[3]);
  return h;
};
var K2 = skull7(0, "eyes");
var BF2 = [-0.86, -1, 0.05, 0.86, 0.14, 1.16];
var cover2 = (o, t, bk = 0.2, top2 = -0.135) => (x, y, z) => {
  const e = top2 + 0.075 * Math.exp(-x * x / 0.022) + 0.1 * mx3(0, A4(x) - 0.42);
  return H5(mx3(A4(K2(x, y, z) - o) - t, 0), mx3(y - e, bk - z + 0.35 * mx3(0, -0.2 - y) * (y < -0.2 ? -1 : 0), 0)) * 0.85 - 0.024;
};
var strap3 = (y0, hh, o = 0.022) => (x, y, z) => H5(mx3(A4(K2(x, y, z) - o) - 0.02, 0), mx3(A4(y - y0 - 0.1 * cl7(-z)) - hh, z - 0.3, 0)) * 0.85 - 0.024;
var BS2 = [-0.92, -0.3, -0.9, 0.92, 0.24, 0.42];
var knot2 = (g, k, c, s = 1) => {
  const n = G7(g, 0, 0, 0);
  n.scale.setScalar(s);
  const f = pol2([[-0.03, 0.03], [0.12, -0.1], [0.3, -0.42], [0.52, -0.86], [0.3, -0.74], [0.1, -0.36]]), e = pol2([[0.04, 0.02], [-0.1, -0.16], [-0.22, -0.5], [-0.3, -1], [-0.1, -0.8], [0.02, -0.34]]), t = (q, y0) => (x, y, z) => RD(q(x, y), A4(z + 0.05 * S3(y * 8 + y0)) - 0.034, 0.016) * 0.85;
  return put7(n, k, U6(0.02, ell6([0, 0, 0], [0.12, 0.1, 0.085]), t(f, 0), t(e, 1)), [-0.4, -1.08, -0.16, 0.6, 0.18, 0.16], 0.032, c);
};
function flatT(P, t) {
  const f = pol2(P);
  return (x, y, z) => mx3(f(x, y) - 0.03, A4(z + 0.05 * S3(y * 9)) - t) * 0.9;
}
var lay3 = (h, x, y, o, s = 1) => {
  const f = (X, Y2, Z2) => K2(X, Y2, Z2) - o;
  let lo = 0, hi = 1.6;
  for (let i = 0; i < 26; i++) {
    const m = (lo + hi) / 2;
    f(x, y, m) < 0 ? lo = m : hi = m;
  }
  const E4 = 0.01, q = [x, y, lo], n = [0, 1, 2].map((k) => {
    const u = [...q], v = [...q];
    u[k] += E4;
    v[k] -= E4;
    return f(...u) - f(...v);
  }), l = H5(...n) || 1, g = G7(h, ...q);
  g.rotation.order = "YXZ";
  g.rotation.y = Math.atan2(n[0], n[2]);
  g.rotation.x = -Math.asin(cl7(n[1] / l, -1, 1));
  g.scale.setScalar(s);
  return g;
};
var SB = [-0.88, -0.12, -0.78, 0.88, 1.06, 0.8];
var RD = (a, b, r = 0.022) => {
  a += r;
  b += r;
  return H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - r;
};
var E2 = (o, t, f) => {
  const c = coat6(o, -9, 9);
  return (x, y, z) => RD(A4(c(x, y, z)) - t, f(x, y, z)) * 0.9;
};
var seg = (a, b) => (x, y) => {
  const ex = b[0] - a[0], ey = b[1] - a[1], t = cl7(((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey));
  return H5(x - a[0] - ex * t, y - a[1] - ey * t);
};
var neckR = (r = 0.055, y0 = 0.9) => (x, y, z) => H5(H5(x / 1.12, z) - 0.265, y - y0) - r;
var SK = (y0, y1, w0, w1, o = 0, t = 0.04, n = 0, am = 0, g) => (x, y, z) => {
  if (y < 0.13) y = 0.13 + (y - 0.13) * 1.3;
  const u = cl7((y0 - y) / (y0 - y1)), a = Math.atan2(x, z), w = w0 + (w1 - w0) * u + o + am * u * C4(n * a) + 0.05 * cl7((0.1 - y) / 0.2) * mx3(0, C4(a)), r = H5(x / 1.12, z);
  return RD(A4(r - w) - t, mx3(y - y0, y1 - y, g ? g(x, y, z, a, u, w) : -9)) * 0.82;
};
var DR = (y0, y1, o = 0.055, t = 0.045, n = 0, am = 0, g) => {
  const c = coat6(0, -9, 9);
  return (x, y, z) => {
    const u = cl7((y0 - y) / (y0 - y1)), a = Math.atan2(x, z);
    const d = c(x, mx3(y, 0.14), z) - o - am * u * C4(n * a);
    return RD(mx3(d - t, -d - 0.15), mx3(y - y0, y1 - y, g ? g(x, y, z, a, u, H5(x / 1.12, z)) : -9)) * 0.82;
  };
};
var kb = (y0, y1, e = 0.88) => [-e, y0 - 0.07, -e + 0.06, e, y1 + 0.07, e + 0.09];
var onC = (p, a, y, o) => onF(p, coat6(o, -9, 9), a, 0, [0, y, 0.01]);
var shirtNode = (B) => {
  const s = ANCH5.shirt, p = B.torso.parent, g = G7(p, 0, s[1] * BODY3.torso[1] - 0.03, s[2] + 0.05);
  g.scale.set(s[3] * BODY3.torso[0], s[4] * BODY3.torso[1], s[5] * 1.03 * BODY3.torso[2]);
  return g;
};
var bowT = (g, k, c, s = 1, c22 = c) => {
  const n = G7(g, 0, 0, 0.03);
  n.scale.setScalar(s);
  put7(n, k + "W", MIR6(U6(0.03, cap6([0.08, 0, 0], [0.27, 0.05, 0], 0.055, 0.12), flatT([[0.02, 0.02], [0.22, -0.34], [0.08, -0.38], [-0.01, -0.1]], 0.035))), [-0.48, -0.48, -0.18, 0.48, 0.24, 0.18], 0.034, c, { g: 0.2 });
  put7(n, k + "K", box6([0, 0, 0.03], [0.08, 0.09, 0.08], 0.05), [-0.15, -0.16, -0.11, 0.15, 0.16, 0.18], 0.03, c22, { g: 0.2 });
};
var robe2 = (B, k, o) => {
  tuck(B);
  const g = B.torso, y1 = o.y1 ?? -0.13;
  put7(g, k + "A", coat6(0.055, 0.1, 0.91), SB, 0.046, o.c, { g: o.g || 0, t: { k: "fold", on: "round", x: 0.24, c: o.c2 || o.c } });
  put7(g, k + "S", DR(0.24, y1, 0.055, 0.045, o.n || 8, 0.012, o.cut), kb(y1, 0.24), 0.038, o.c, { t: { k: "fold", on: "round", x: 0.15, c: o.c2 || o.c } });
  if (o.u) put7(g, k + "U", E2(0.062, 0.03, (x, y, z) => mx3(A4(x) - (y - 0.52) * 0.62, 0.1 - z)), [-0.4, 0.45, 0.05, 0.4, 1, 0.7], 0.034, o.u, { no: 1 });
  const l1 = seg([-0.27, 0.95], [0.15, 0.2]), l22 = seg([0.27, 0.95], [0, 0.52]);
  put7(g, k + "L", U6(0.02, E2(0.085, 0.034, (x, y, z) => mx3(l1(x, y) - 0.068, 0.02 - z)), E2(0.075, 0.034, (x, y, z) => mx3(l22(x, y) - 0.068, 0.02 - z)), (x, y, z) => mx3(neckR(0.055)(x, y, z), z - 0.12)), [-0.5, 0.08, -0.45, 0.5, 1.04, 0.72], 0.036, o.l, { o: 0.018 });
  put7(g, k + "B", E2(0.095, 0.05, (x, y, z) => A4(y - 0.2) - 0.085), [-0.9, 0.05, -0.8, 0.9, 0.35, 0.82], 0.04, o.b, { o: 0.022 });
};
var leaf = (g, k, c, e, o = {}) => {
  const n = o.n || 3, T0 = (f) => MIR6(TR6(f, [0.47, 0.92, 0], [0, 0, o.a ?? 0.56])), W = (i) => 0.25 + 0.03 * i, cv2 = (x, z) => x + 0.75 * z * z, ed = (i, z) => -0.12 - 0.12 * i - 0.115 * (1 - A4(z) / W(i)), X = (i, x, y, z) => cv2(x, z) - 0.05 - 0.036 * i - 0.22 * (-0.08 - 0.12 * i - y), L2 = (i) => (x, y, z) => RD(A4(X(i, x, y, z)) * 0.9 - 0.026, mx3(y + 0 + 0.12 * i, ed(i, z) - y, A4(z) - W(i)), 0.012) * 0.82, Z2 = (i) => (x, y, z) => mx3(H5(X(i, x, y, z) - 0.026, (y - ed(i, z)) * 0.8) - 0.036, A4(z) - W(i) - 8e-3) * 0.82, q = { ...o };
  delete q.eg;
  delete q.n;
  delete q.a;
  const N = [...Array(n).keys()];
  put7(g, k + "P", T0(M4(...N.map(L2), (x, y, z) => RD(H5(cv2(x, z) - 0.02, y + 0.02) - 0.06, A4(z) - 0.25, 0.02) * 0.85)), [-1.14, 0.26, -0.44, 1.14, 1.16, 0.44], 0.032, c, q);
  if (e) put7(g, k + "R", T0(M4(...N.map(Z2))), [-1.16, 0.24, -0.46, 1.16, 1.16, 0.46], 0.026, e, { no: 1, g: o.eg ?? 0.6 });
};
var spike2 = (a, b, r, n = 5) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = H5(...d), u = d.map((v) => v / l), v0 = A4(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], p = [u[1] * v0[2] - u[2] * v0[1], u[2] * v0[0] - u[0] * v0[2], u[0] * v0[1] - u[1] * v0[0]], pl = H5(...p), e = p.map((v) => v / pl), f = [u[1] * e[2] - u[2] * e[1], u[2] * e[0] - u[0] * e[2], u[0] * e[1] - u[1] * e[0]];
  return (x, y, z) => {
    const X = x - a[0], Y2 = y - a[1], Z2 = z - a[2], t = X * u[0] + Y2 * u[1] + Z2 * u[2], p1 = X * e[0] + Y2 * e[1] + Z2 * e[2], p22 = X * f[0] + Y2 * f[1] + Z2 * f[2], an = Math.atan2(p22, p1), q = H5(p1, p22) * C4(((an / (2 * PI4) * n + 100.5) % 1 - 0.5) * 2 * PI4 / n), w = t < l * 0.55 ? r : r * (l - t) / (l * 0.45);
    return mx3((q - w) * 0.8, -t, t - l);
  };
};
var shoe2 = (t, k, c, o = {}) => put7(t, k, /* @__PURE__ */ ((f) => (x, y, z) => mx3(f(x, y, z), -0.115 - y))(U6(0.08, ell6([0, 0.02, -0], [0.205, 0.17, 0.215]), ell6([0, -0.02, 0.24], [0.225, o.h || 0.145, 0.27]))), [-0.3, -0.2, -0.3, 0.3, 0.27, 0.6], 0.038, c, { g: o.g || 0 });
var sole2 = (t, k, c, o = {}) => put7(t, k, (x, y, z) => {
  const w = z > 0.12 ? 0.25 : 0.21 + 0.04 * cl7((z + 0.1) / 0.22), a = H5(mx3(0, A4(x) - w + 0.2), mx3(0, A4(z - 0.14) - 0.38 + 0.2)) - 0.2;
  const b = A4(y + 0.115) - (o.t || 0.022);
  return (H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - 0.022) * 0.9;
}, [-0.34, -0.24, -0.34, 0.34, 0.02, 0.62], 0.034, c, { no: o.no, g: o.g || 0 });
var shaft2 = (t, k, c, r0 = 0.195, r1 = 0.225, y1 = 0.3, o = {}) => put7(t, k, lathe6([[r0, 0], [r1, y1], [r1 - 0.06, y1]]), [-r1 - 0.07, -0.07, -r1 - 0.07, r1 + 0.07, y1 + 0.07, r1 + 0.07], 0.036, c, o);
var INK = "#23263a";
var INK2 = "#4a5270";
var RED = "#e0262f";
var ICE = "#63bdf0";
var SNOW = "#b4cbe2";
var NAVY = "#1f3f74";
var BK = "#2a2938";
var six = (R, w) => (x, y) => {
  let d = 9;
  for (let i = 0; i < 3; i++) {
    const a = i * PI4 / 3, c = C4(a), s = S3(a), u = A4(x * s + y * c), v = A4(x * c - y * s);
    d = Math.min(d, mx3(v - w, u - R));
    const t = u - R * 0.6, q = H5(mx3(0, A4(v - t * 1) - w * 0), 0);
    d = Math.min(d, mx3(A4(v - t) * 0.72 - w * 0.8, u - R * 0.92, R * 0.58 - u));
  }
  return d;
};
var flake = (g, k, s, c) => {
  const n = G7(g, 0, 0, 0.01);
  n.scale.setScalar(s);
  return put7(n, k, flat4(six(0.2, 0.026), 0.03, 8e-3), [-0.26, -0.26, -0.08, 0.26, 0.26, 0.08], 0.022, c, { no: 1 });
};
I6["nin_katana"] = (B) => {
  const h = G7(B.torso, -0.1, 0.56, -0.5);
  h.rotation.z = 0.86;
  h.scale.setScalar(1.14);
  put7(h, "nin_katanaS", (x, y, z) => RD(H5(x * 1.15, z * 1.35) - 0.105, mx3(-0.9 - y, y - 0.48), 0.03) * 0.8, [-0.18, -1, -0.18, 0.18, 0.56, 0.18], 0.032, "#171826", { g: 0.5, m: 0.01 });
  put7(h, "nin_katanaG", M4((x, y, z) => RD(H5(x * 1.15, z * 1.3) - 0.13, mx3(-0.96 - y, y + 0.7 - 0.1 * mx3(0, x) * 3), 0.02) * 0.8, ring6(0.02, 0.1, 0.034), ring6(0.14, 0.1, 0.034), (x, y, z) => RD(mx3(A4(x), A4(z)) - 0.17, A4(y - 0.55) - 0.028, 0.03)), [-0.28, -1.02, -0.28, 0.28, 0.67, 0.28], 0.028, LACG, { g: 0.8, m: 0.7 });
  stick2(h, "nin_katanaH", 0.62, 1.22, 0.084, "#1b1c28");
  put7(h, "nin_katanaW", M4(wind2(0.64, 1.22, 4, 0.082, 0.026), (x, y, z) => wind2(0.64, 1.22, 4, 0.082, 0.026)(-x, y, z)), [-0.17, 0.54, -0.17, 0.17, 1.32, 0.17], 0.022, "#b0182a", { no: 1 });
  put7(h, "nin_katanaK", cap6([0, 1.26, 0], [0, 1.32, 0], 0.1, 0.085), [-0.17, 1.1, -0.17, 0.17, 1.47, 0.17], 0.03, LACG, { g: 0.8, m: 0.7 });
  const q = G7(h, 0.05, 0.08, -0.13);
  q.rotation.set(0, PI4, -0.86);
  knot2(q, "nin_bandK", "#b0182a", 0.5);
  put7(shirtNode(B), "nin_katanaT", E2(0.072, 0.048, (x, y, z) => mx3(A4(y - 0.55 - 0.85 * x * (z > 0 ? -1 : 1)) * 0.76 - 0.045, A4(y - 0.5) - 0.4)), SB, 0.036, "#5a3320", { o: 0.018, t: { k: "stitch", on: "flat", x: 0.09, y: 0.02, c: "#c79a5e" } });
};
I6["nin_band"] = (B) => {
  const h = B.head;
  put7(h, "nin_bandA", belt3(0.055, 0.11, 0.115), bb3(0.04, 0.55), 0.038, INK);
  const p = onRim2(h, 0, 0.1, 0.075), P = pol2([[-0.34, 0.1], [-0.27, 0.16], [0.27, 0.16], [0.34, 0.1], [0.34, -0.1], [0.27, -0.17], [0, -0.2], [-0.27, -0.17], [-0.34, -0.1]]);
  put7(p, "nin_bandP", (x, y, z) => RD(P(x, y), A4(z + 0.22 * x * x) - 0.04, 0.014) * 0.88, [-0.42, -0.28, -0.14, 0.42, 0.24, 0.1], 0.026, "#9aa6c0", { g: 0.8, m: 0.8 });
  put7(p, "nin_bandB", /* @__PURE__ */ ((b) => (x, y, z) => mx3(b(x, y), A4(z - 0.04 + 0.22 * x * x) - 0.022) * 0.88)((x, y) => mx3(H5(x, y - 0.16) - 0.24, -(H5(x, y - 0.24) - 0.235), y - 0.06)), [-0.3, -0.18, -0.06, 0.3, 0.12, 0.1], 0.022, "#ffc21f", { no: 1, g: 0.4, m: 0.01 });
  for (const s of [-1, 1]) stud2(G7(p, s * 0.285, 0, 0.028), "nin_bandS", 0.03, "#3c4256", { no: 1 });
  const k = onRim2(h, PI4, 0.08, 0.08);
  k.rotation.x = 0;
  knot2(k, "nin_bandK", INK, 1.15);
};
I6["nin_band"].hair = 1;
I6["nin_mask"] = (B) => {
  const h = B.head, f = skull7(0, "eyes");
  const D = U6(0.05, cover2(0.044, 0.03, 0.18), (x, y, z) => {
    const w = 0.42 * (y + 1) / 0.5;
    return mx3(A4(z - 0.7 + 0.3 * mx3(0, -0.45 - y) + 0.8 * x * x) - 0.035, (A4(x) - w) * 0.75, y + 0.46) * 0.85 - 0.03;
  });
  put7(h, "nin_maskM", D, [-0.86, -1.12, 0.05, 0.86, 0.14, 1.16], 0.034, "#2b2f45", { ao: (x, y) => 1 - 0.8 * Math.max(...[[-0.3, 0.35], [-0.46, 0.42], [-0.62, 0.5]].map(([a, b]) => st(0.03, 4e-3, A4(y - a - b * (A4(x) - 0.1) * (A4(x) - 0.1) + 0.05 * A4(x))) * st(0.06, 0.14, A4(x)))) });
  put7(h, "nin_maskT", (x, y, z) => {
    const e = -0.15 + 0.075 * Math.exp(-x * x / 0.022) + 0.1 * mx3(0, A4(x) - 0.42);
    return mx3(H5(K2(x, y, z) - 0.08, (y - e) * 0.9) * 0.85 - 0.034, 0.24 - z);
  }, BF2, 0.026, RED, { no: 1 });
  put7(h, "nin_maskS", strap3(-0.1, 0.05), BS2, 0.034, "#2b2f45");
  const k = G7(h, 0, -0, -0.84);
  k.rotation.y = PI4;
  knot2(k, "nin_bandK", "#2b2f45", 0.9);
};
I6["nin_mask"].see = 1;
I6["nin_suit"] = (B) => {
  const g = B.torso;
  robe2(B, "nin_suit", { c: INK, c2: "#3d4462", l: "#141520", b: "#a01626", u: "#141520", y1: -0.14, cut: (x, y, z, a) => -0.13 - y + 0.1 * A4(fr(a * 2.6) - 0.5) });
  put7(g, "nin_suitT", E2(0.105, 0.03, (x, y, z) => mx3(A4(y - 0.56 - 0.8 * x) * 0.78 - 0.05, A4(y - 0.58) - 0.34, -z)), SB, 0.034, "#6b3f22", { no: 1, t: { k: "stitch", on: "flat", x: 0.09, y: 0.02, c: "#d0a468" } });
  leaf(g, "nin_suit", "#30354f", "#6d7898", { g: 0.7, m: 0.5 });
  knot2(onC(g, 0.12, 0.2, 0.14), "nin_bandK", "#a01626", 0.5);
  const q = onC(g, -0.1, 0.5, 0.135);
  q.rotation.z = 0.68;
  put7(q, "nin_suitK", M4(...[-0.15, 0, 0.15].map((x) => (X, y, z) => mx3((A4(X - x) + A4(y + 0.02) * 0.36 - 0.062) * 0.85, A4(z) - 0.03) - 6e-3)), [-0.28, -0.26, -0.09, 0.28, 0.24, 0.09], 0.022, "#aeb9d0", { g: 0.8, m: 0.8, o: 0.012 });
};
Object.assign(I6["nin_suit"], { sleeve: INK });
var wraps = (t, k, c, c22, ys, R = 0.215) => {
  shaft2(t, k + "L", c, 0.185, 0.205, 0.29);
  put7(t, k + "R", M4(...ys.map((y) => TR6(ring6(0, R - 0.012, 0.03), [0, y, 0], [0.1, 0, 0.12]))), [-0.32, -0.08, -0.32, 0.32, 0.38, 0.32], 0.03, c22, { no: 1 });
};
I6["nin_shoes"] = (t, s) => {
  shoe2(t, "nin_shoesA", INK);
  put7(t, "nin_shoesT", TR6(cap6([0, 0.13, 0.34], [0, -0.09, 0.55], 0.026), [-s * 0.09, 0, 0]), [-s * 0.09 - 0.09, -0.16, 0.25, -s * 0.09 + 0.09, 0.22, 0.64], 0.024, "#12131f", { no: 1 });
  sole2(t, "nin_shoesS", INK2);
  wraps(t, "nin_shoes", INK, INK2, [0.07, 0.15]);
  put7(t, "nin_shoesC", ring6(0.27, 0.205, 0.045), [-0.32, 0.17, -0.32, 0.32, 0.37, 0.32], 0.032, "#a01626");
};
I6["nin_star"] = (B) => {
  const h = G7(B.grip, 0, 0.64, 0.02);
  h.scale.setScalar(1.05);
  const f = soft([[0, 0.66, 1], [0.1, 0.2], [0.2, 0.1], [0.66, 0, 1], [0.2, -0.1], [0.1, -0.2], [0, -0.66, 1], [-0.1, -0.2], [-0.2, -0.1], [-0.66, 0, 1], [-0.2, 0.1], [-0.1, 0.2]], 4), k = (x, y) => mx3(f(x, y), 0.095 - H5(x, y));
  put7(h, "nin_starA", (x, y, z) => {
    const a = k(x, y), q = mx3(0, 0.07 + f(x, y));
    return RD(a - 6e-3, (A4(z) - 0.075 + q * 0.75) * 0.85, 0.012) * 0.88;
  }, [-0.75, -0.75, -0.17, 0.75, 0.75, 0.17], 0.028, "#aebad4", { g: 0.9, m: 0.8 });
  for (const s of [-1, 1]) put7(G7(h, 0, 0, s * 0.072), "nin_starR" + s, TR6(ring6(0, 0.145, 0.026), [0, 0, 0], [Q3, 0, 0]), [-0.24, -0.24, -0.1, 0.24, 0.24, 0.1], 0.022, "#2a2d3e", { g: 0.6, no: 1 });
};
I6["nin_knife"] = (B) => {
  const h = G7(B.grip, 0, 0, 0), f = pol2([[-0.07, 0.24], [0.07, 0.24], [0.075, 0.36], [0.225, 0.62], [0, 1.62], [-0.225, 0.62], [-0.075, 0.36]]);
  put7(h, "nin_knifeB", (x, y, z) => {
    const a = f(x, y), r = A4(x) / mx3(0.02, y < 0.62 ? 0.225 * cl7((y - 0.3) / 0.32) : 0.225 * (1.62 - y));
    return RD(a - 4e-3, (A4(z) - 0.018 - 0.075 * cl7(1 - r) * cl7((y - 0.24) / 0.2) * cl7((1.7 - y) / 0.6)) * 0.8, 0.01) * 0.85;
  }, [-0.32, 0.16, -0.17, 0.32, 1.72, 0.17], 0.028, "#aebad4", { g: 0.9, m: 0.8 });
  stick2(h, "nin_knifeH", -0.3, 0.3, 0.075, "#1b1c28");
  put7(h, "nin_knifeW", M4(wind2(-0.28, 0.3, 4, 0.074, 0.024), (x, y, z) => wind2(-0.28, 0.3, 4, 0.074, 0.024)(-x, y, z)), [-0.16, -0.4, -0.16, 0.16, 0.42, 0.16], 0.022, "#a01626", { no: 1 });
  put7(h, "nin_knifeR", TR6(ring6(0, 0.125, 0.04), [0, -0.48, 0], [Q3, 0, 0]), [-0.24, -0.72, -0.11, 0.24, -0.24, 0.11], 0.028, "#aebad4", { g: 0.9, m: 0.8 });
  const q = G7(h, 0, -0.6, 0);
  knot2(q, "nin_bandK", "#a01626", 0.42);
};
I6["rn_hat"] = (B) => {
  const h = G7(B.head, 0, 0.36, -0.02);
  h.rotation.set(-0.1, 0, -0.07);
  const R = 1.44, T_ = 0.86, cn = (x, z) => {
    const r = H5(x, z);
    return T_ * (1 - Math.pow(r / R, 0.88));
  }, f = (o, t) => (x, y, z) => {
    const r = H5(x, z);
    return mx3(A4(y - cn(x, z) - o) - t, r - R + 0.1 * mx3(0, S3(Math.atan2(x, z) * 3 + 1.2)) ** 6 + 0.16 * mx3(0, 1 - A4(Math.atan2(x, z) - 0.62) / 0.07) + 0.13 * mx3(0, 1 - A4(Math.atan2(x, z) + 2.2) / 0.08)) * 0.74;
  };
  put7(h, "rn_hatA", f(0, 0.045), [-1.6, -0.1, -1.6, 1.6, 1, 1.6], 0.048, "#c79a48", { t: { k: "wood", on: "round", x: 0.09, y: 0.5, c: "#e6c680" } });
  put7(h, "rn_hatR", (x, y, z) => {
    const r = H5(x, z), a = Math.atan2(x, z) / PI4 * 6, k = A4(a - Math.round(a)) / 6 * PI4 * r;
    return mx3(A4(y - cn(x, z) - 0.03) - 0.045, mx3(Math.min(k - 0.024, A4(r - 0.52) - 0.026, A4(r - 1) - 0.026), r - R + 0.17)) * 0.75;
  }, [-1.55, -0.08, -1.55, 1.55, 0.96, 1.55], 0.036, "#7a5524", { no: 1 });
  stud2(G7(h, 0, T_ - 0.02, 0), "rn_hatK", 0.1, "#8a4a22", { g: 0.2 });
  put7(B.head, "rn_hatS", hol2(INT6(0.02, INT6(0.02, skull7(0.035), (x, y, z) => A4(z - 0.3 + 0.1 * y) - 0.04), (x, y, z) => y - 0.38)), [-1, -1.2, -0.1, 1, 0.45, 0.75], 0.034, "#7d4a26", { o: 0.018 });
};
var rope = (o, y0, r, n) => {
  const c = coat6(o, -9, 9);
  return (x, y, z) => {
    const a = Math.atan2(x, z) * n + y * 0, d = H5(c(x, y, z), y - y0);
    return (d - r - 0.014 * S3(a + Math.atan2(y - y0, c(x, y, z)))) * 0.8;
  };
};
I6["rn_robe"] = (B) => {
  const g = B.torso, c = "#6b4e33";
  robe2(B, "rn_robe", { c, c2: "#8f6c48", l: "#33241a", b: "#4e3826", u: "#c4a97c", y1: -0.16, cut: (x, y, z, a) => -0.15 - y + 0.15 * A4(fr(a * 1.6 + 0.2) - 0.5) + 0.09 * A4(fr(a * 3.7) - 0.5) });
  put7(g, "rn_robeR", M4(rope(0.115, 0.235, 0.05, 16), rope(0.115, 0.15, 0.05, 16)), [-0.9, 0.04, -0.82, 0.9, 0.35, 0.84], 0.03, "#cfa658");
  const k = onC(g, 0.1, 0.19, 0.15);
  put7(k, "rn_robeK", U6(0.03, ell6([0, 0, 0], [0.12, 0.11, 0.08]), cap6([-0.02, -0.04, 0], [-0.11, -0.24, 0], 0.045, 0.055), cap6([0.03, -0.04, 0], [0.1, -0.2, 0], 0.045, 0.055)), [-0.24, -0.48, -0.14, 0.24, 0.18, 0.14], 0.032, "#cfa658");
  const p = onC(g, 0.62, 0.62, 0.07);
  p.rotation.z = 0.15;
  put7(p, "rn_robeP", box6([0, 0, 0], [0.13, 0.12, 0.03], 0.03), [-0.2, -0.2, -0.09, 0.2, 0.2, 0.09], 0.028, "#c79a5e", { o: 0.014 });
  put7(p, "rn_robeQ", M4(...[-1, 1].flatMap((s) => [-0.07, 0.01, 0.09].map((v) => M4(cap6([s * 0.1, v - 5e-3, 0.03], [s * 0.155, v, 0.03], 0.014), cap6([v - 0.01, s * 0.09, 0.03], [v, s * 0.145, 0.03], 0.014))))), [-0.2, -0.2, -0.03, 0.2, 0.2, 0.08], 0.018, "#fff0c8", { no: 1 });
  leaf(g, "nin_suit", "#6b4e33", "#a98352", { g: 0.1, eg: 0.1, n: 2 });
};
I6["rn_robe"].sleeve = "#5e442d";
var geta = (t, k, s, c, c22, y = -0.13, top2 = 0.12) => {
  put7(t, k + "A", U6(0.012, (x, Y2, z) => {
    const a = H5(mx3(0, A4(x) - 0.1), mx3(0, A4(z - 0.14) - 0.27)) - 0.145, b = A4(Y2 - y) - 0.028;
    return (H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - 0.018) * 0.9;
  }, box6([0, y - 0.085, -0.02], [0.2, 0.07, 0.05], 0.02), box6([0, y - 0.085, 0.3], [0.2, 0.07, 0.05], 0.02)), [-0.32, y - 0.22, -0.36, 0.32, y + 0.1, 0.66], 0.032, c);
  put7(t, k + "V", MIR6(chain6([[0, top2 - 0.13, 0.44], [0.02, top2 - 0.015, 0.36], [0.12, top2 + 0.01, 0.24], [0.215, top2 - 0.06, 0.1], [0.235, y, 0.03]], () => 0.042)), [-0.34, y - 0.08, -0.06, 0.34, top2 + 0.1, 0.54], 0.03, c22, { g: 0.2 });
};
I6["rn_geta"] = (t, s) => geta(t, "rn_geta", s, "#8a5a30", "#231c26");
I6["rn_geta"].foot = 1;
var bam = (h, k, y0, y1, r, c, c22, n) => {
  put7(h, k + "A", cap6([0, y0, 0], [0, y1, 0], r), [-r - 0.07, y0 - r - 0.07, -r - 0.07, r + 0.07, y1 + r + 0.07, r + 0.07], 0.034, c, { g: 0.3 });
  put7(h, k + "N", M4(...Array.from({ length: n }, (_, i) => ring6(y0 + 0.06 + (y1 - y0 - 0.1) * i / (n - 1), r - 5e-3, 0.032))), [-r - 0.1, y0 - 0.05, -r - 0.1, r + 0.1, y1 + 0.1, r + 0.1], 0.028, c22, { o: 0.012 });
};
I6["rn_staff"] = (B) => {
  const h = G7(B.grip, 0, 0, 0);
  h.scale.setScalar(0.95);
  bam(h, "rn_staff", -0.52, 1.72, 0.088, "#a89138", "#5e4c18", 6);
  const l = G7(h, 0.06, 1.14, 0.02);
  put7(l, "rn_staffL", M4(...[[0.45, 0.3], [0.52, -0.02], [-0.4, 0.34]].map(([x, y]) => (X, Y2, Z2) => {
    const L2 = H5(x, y), u = (X * x + Y2 * y) / L2, v = (X * y - Y2 * x) / L2, w = 0.105 * S3(PI4 * cl7(u / L2));
    return mx3((A4(v) - w) * 0.8, A4(Z2) - 0.028, -u, u - L2) - 0.014;
  })), [-0.52, -0.18, -0.11, 0.64, 0.46, 0.11], 0.028, "#4a9a34");
};
var fr = (v) => v - Math.floor(v);
var st = (a, b, x) => {
  x = cl7((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
var lame = (o, h, y0, d) => (y) => o + d * (1 - fr((y - y0) / h));
var dark2 = (h, y0, m = 0.85) => (x, y) => 1 - m * st(0.62, 0.97, fr((y - y0) / h));
var soft = (P, m = 5) => {
  const n = P.length, o = [];
  for (let i = 0; i < n; i++) {
    const b = P[i], c = P[(i + 1) % n], a = b[2] ? b : P[(i + n - 1) % n], d = c[2] ? c : P[(i + 2) % n];
    for (let j = 0; j < m; j++) {
      const u = j / m;
      o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u * u * u)));
    }
  }
  return pol2(o);
};
var STEEL = "#4a4e61";
var LAC = "#a01220";
var LACG = "#f2a51e";
var NIGHT = "#22222e";
var inNode = (n, f) => {
  n.updateMatrix();
  const e = n.matrix.clone().invert().elements, s = n.scale.x;
  return (x, y, z) => f(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]) * s;
};
var kabuto = (B, q) => {
  const h = B.head, n = 12, rib = (x, z) => A4(fr(Math.atan2(x, z) / (2 * PI4) * n + 0.5) - 0.5) / n * 2 * PI4 * H5(x, z), D = bowl2(0.06);
  put7(h, "sm_kabutoA", (x, y, z) => D(x, y, z) - 0.022 * st(0, 0.1, rib(x, z)), bb3(0, 1), 0.044, q.c, { g: 0.6, m: q.m, ao: (x, y, z) => 0.05 + 0.95 * st(0, 0.075, rib(x, z)) });
  put7(h, "sm_kabutoR", M4(...[0, 1, 2].map((i) => over2(0.095, 0.03, i * PI4 / 3 + PI4 / 6)), belt3(0.11, 0.06, 0.085)), bb3(-0.02, 1.02, 1.08), 0.036, q.rib, { g: 0.7, m: q.m });
  const pk = (e, w2, t) => (x, y, z) => {
    const r = H5(x, z * 0.96), a = Math.atan2(x, z), yy = 0.35 - 0.42 * (r - 0.86) + 0.05 * (1 - C4(a * 1.4)) - 0.075 * mx3(0, 1 - A4(a) / 0.55);
    return RD(A4(y - yy) * 0.92 - t, mx3(r - 1.14 + 0.1 * a * a - e, 0.84 - r, (A4(a) - 1.02) * r - e, w2 ? 1.14 - 0.1 * a * a - 0.045 - r : -9), 0.014) * 0.9;
  };
  put7(h, "sm_kabutoP", pk(0, 0, 0.036), [-1.1, 0.12, 0.3, 1.1, 0.5, 1.3], 0.034, q.c, { g: 0.6, m: q.m });
  put7(h, "sm_kabutoT", M4(lathe6([[0.24, 0.86], [0.22, 0.94], [0.12, 0.98], [0.15, 1.03], [0.09, 1.1], [0.02, 1.26]]), ...[1.25, -1.25, 1.9, -1.9, 2.7, -2.7].map((a) => inNode(onRim2(h, a, 0.06, 0.12), ell6([0, 0, 0], [0.055, 0.055, 0.045]))), (x, y, z) => {
    const r = H5(x, z * 0.96), a = Math.atan2(x, z), q2 = 1.145 - 0.1 * a * a, yy = 0.35 - 0.42 * (q2 - 0.86) + 0.05 * (1 - C4(a * 1.4)) - 0.075 * mx3(0, 1 - A4(a) / 0.55);
    return (H5(r - q2, y - yy, mx3(0, A4(a) - 1) * r) - 0.05) * 0.85;
  }), [-1.12, 0, -1.15, 1.12, 1.34, 1.3], 0.032, q.g, { g: 0.8, m: 0.7, o: 0.014 });
  const y0 = (i) => 0.16 - 0.165 * i, R = (i) => 0.985 + 0.085 * i, pl = (i, e = 0) => (x, y, z) => {
    const r = H5(x, z + 0.05), a = A4(Math.atan2(x, -(z + 0.05))), t = cl7((y0(i) - y) / 0.2);
    return RD(A4(r - R(i) - 0.15 * t - e) * 0.9 - 0.034, mx3(y - y0(i), y0(i) - 0.19 - y, (a - 1.26) * r), 0.014) * 0.85;
  };
  put7(h, "sm_kabutoG", (x, y, z) => {
    const r = H5(x, z + 0.05), a = A4(Math.atan2(x, -(z + 0.05))), Y2 = cl7((0.16 - y) / 0.165, 0, 3.999);
    return RD(A4(r - 0.985 - 0.09 * Y2 - 0.05 * ((f2) => f2 < 0.62 ? f2 / 0.62 : (1 - f2) / 0.38)(fr(Y2))) * 0.85 - 0.04, mx3(y - 0.16, -0.515 - y, (a - 1.26) * r), 0.014) * 0.82;
  }, [-1.6, -0.62, -1.65, 1.6, 0.24, 0.42], 0.048, q.c, { g: 0.6, m: q.m, ao: (x, y) => 1 - 0.9 * st(0.09, 0.02, A4(fr((0.16 - y) / 0.165) * 0.165)) });
  put7(h, "sm_kabutoL", (x, y, z) => {
    const r = H5(x, z + 0.05), a = A4(Math.atan2(x, -(z + 0.05))), yy = cl7(y, y0(3) - 0.18, y0(0));
    return Math.min(mx3(H5(r - 1.365, y - y0(3) + 0.185) - 0.052, (a - 1.28) * r), H5(r - 1 - 0.6 * (y0(0) - yy), (a - 1.27) * r, y - yy) - 0.046) * 0.85;
  }, [-1.65, -0.66, -1.7, 1.65, 0.26, 0.55], 0.034, q.g, { no: 1, g: 0.8, m: 0.6 });
  put7(h, "sm_kabutoZ", (x, y, z) => {
    const r = H5(x, z + 0.05), a = Math.atan2(x, -(z + 0.05));
    let d = 9;
    for (const i of [1, 2, 3]) d = Math.min(d, mx3(A4(r - 0.985 - 0.09 * i - 0.075) - 0.045, A4(y - y0(i) + 0.02) - 0.05));
    return mx3(d, A4(fr(a / 0.36) - 0.5) * 0.36 * r - 0.03, (A4(a) - 1.12) * r) * 0.8;
  }, [-1.6, -0.6, -1.6, 1.6, 0.2, 0.4], 0.032, q.lace, { no: 1 });
  const f = soft([[-0.24, -0.2, 1], [0.02, -0.27], [0.3, -0.4, 1], [0.44, 0.28, 1], [0.12, 0.24], [-0.22, 0.24, 1]]), W = (e, t, z0) => (x, y, z) => RD(f(x, y) - e, A4(z - z0 + 0.45 * x * x) - t, 0.014) * 0.85, w = G7(h, 1.07, 0.33, 0.46);
  w.rotation.set(-0.12, 0.5, -0.3);
  const BB3 = [-1.66, -0.28, 0, 1.66, 0.86, 0.84], ww = (F) => MIR6(inNode(w, F));
  put7(h, "sm_kabutoW", ww(M4(W(0.02, 0.036, 0), TR6(lathe6([[0.095, -0.03], [0.095, 0.01], [0.05, 0.03], [0.055, 0.06]]), [0.03, 0, 0.075], [Q3, 0, 0]))), BB3, 0.032, q.g, { g: 0.8, m: 0.7, o: 0.02 });
  put7(h, "sm_kabutoX", ww(W(-0.055, 0.03, 0.035)), BB3, 0.03, q.w, { no: 1, g: 0.6 });
};
var HP = (k = 1) => soft([[0, -0.27], [0.3, -0.2], [0.54, 0.02], [0.68, 0.34], [0.82, 0.68 * k], [1.22, 1.1 * k, 1], [0.9, 1.04 * k], [0.7, 0.9 * k], [0.6, 0.74 * k, 1], [0.5, 0.8 * k], [0.3, 0.78 * k, 1], [0.42, 0.6 * k], [0.4, 0.36], [0.27, 0.13], [0, 0.05]], 4);
var horns = (B, k, f, y, c) => {
  const g = G7(B.head, 0, y, 1.03);
  g.rotation.x = -0.16;
  put7(g, k + "C", (x, y2, z) => {
    const a = f(A4(x), y2), Z2 = z + 0.16 * x * x + 0.05 * y2 * y2;
    return RD(a - 0.012, A4(Z2) - 0.054, 0.04) * 0.85;
  }, [-1.32, -0.36, -0.46, 1.32, 1.56, 0.12], 0.034, c, { g: 0.8, m: 0.7 });
  return g;
};
I6["sm_kabuto"] = (B) => {
  kabuto(B, { m: 0.01, c: LAC, rib: "#5c0a14", g: LACG, band: "#5c0a14", w: STEEL, lace: NIGHT });
  const g = horns(B, "sm_kabuto", HP(0.92), 0.52, "#ffb726");
  const b = G7(g, 0.02, -0.04, 0.1);
  b.rotation.z = 0.35;
  ban6(b, "sm_kabutoN", 0.52, 0.026);
};
I6["sg_kabuto"] = (B) => {
  kabuto(B, { m: 0.5, c: "#2a2a36", rib: LACG, g: LACG, band: LACG, w: "#b8780f", lace: "#8f1220" });
  const g = horns(B, "sg_kabuto", HP(1.18), 0.52, "#ffb726");
  put7(G7(g, 0, -0.08, 0.05), "sg_kabutoK", TR6(lathe6([[0.24, -0.05], [0.24, 0.02], [0.19, 0.06], [0.17, 0.03]]), [0, 0, 0], [Q3, 0, 0]), [-0.31, -0.31, -0.11, 0.31, 0.31, 0.12], 0.028, LACG, { g: 0.8, m: 0.8, o: 0.018 });
  stud2(G7(g, 0, -0.08, 0.09), "sg_kabutoJ", 0.15, "#d8101f", { g: 1, o: 0.01 });
};
I6["sm_menpo"] = (B) => {
  const h = E02(B), top2 = (x) => -0.15 + 0.17 * Math.exp(-x * x / 0.017) + 0.12 * mx3(0, A4(x) - 0.36);
  const mo = (x, y) => {
    const X = A4(x);
    return mx3(A4(y + 0.445 + 0.62 * X * X) - 0.135 + 0.13 * X, X - 0.4);
  };
  const base = (x, y, z) => H5(mx3(A4(K2(x, y, z) - 0.052) - 0.04, 0), mx3(y - top2(x), 0.1 - z + 0.35 * (y < -0.2 ? 0.2 + y : 0), 0)) * 0.85 - 0.018;
  const lines2 = (x, y) => {
    const X = A4(x);
    return Math.min(seg([0.13, -0.17], [0.44, -0.36])(X, y), seg([0.44, -0.36], [0.47, -0.56])(X, y), seg([0.5, -0.2], [0.62, -0.4])(X, y), seg([0, -0.66], [0.17, -0.7])(X, y));
  };
  const F = U6(0.05, base, ell6([0, -0.115, 1.02], [0.085, 0.075, 0.09]), MIR6(ell6([0.105, -0.15, 0.98], [0.06, 0.045, 0.07])), MIR6(cap6([0.17, -0.1, 0.9], [0.44, -0.14, 0.72], 0.07, 0.05)), (x, y, z) => H5(A4(mo(x, y) - 0.035) * 0.9, mx3(0, A4(K2(x, y, z) - 0.1) - 0.02), mx3(0, 0.3 - z)) * 0.8 - 0.038, cap6([0, -0.72, 0.8], [0, -0.8, 0.76], 0.1, 0.05));
  put7(h, "sm_menpoM", (x, y, z) => F(x, y, z) + 0.02 * st(0.05, 0, lines2(x, y)), [-0.86, -1.06, -0.04, 0.86, 0.16, 1.22], 0.032, "#565b70", { g: 0.7, m: 0.7, ao: (x, y) => 0.1 + 0.9 * st(0, 0.06, lines2(x, y)) });
  put7(h, "sm_menpoS", strap3(-0.1, 0.05), BS2, 0.034, LAC);
  const k = G7(h, 0, 0, -0.84);
  k.rotation.y = PI4;
  knot2(k, "nin_bandK", LAC, 0.75);
  const ed = (o, t, f) => (x, y, z) => mx3(A4(K2(x, y, z) - o) - t, f(x, y), 0.3 - z) * 0.85 - 6e-3;
  put7(h, "sm_menpoD", ed(0.098, 0.014, (x, y) => mo(x, y) - 5e-3), BF2, 0.028, "#2a0508", { no: 1 });
  const T15 = [[-0.29, -1, 0.2, 0.048], [0.29, -1, 0.2, 0.048], [-0.19, 1, 0.17, 0.046], [0.19, 1, 0.17, 0.046], [-0.085, -1, 0.085, 0.05], [0.085, -1, 0.085, 0.05], [0, 1, 0.075, 0.05]];
  put7(h, "sm_menpoF", M4(...T15.map(([X, d, l, w0]) => {
    const yb = -0.445 - 0.62 * X * X - d * (0.132 - 0.13 * A4(X));
    return (x, y, z) => {
      const t = (y - yb) * d, w = w0 * cl7(1.12 - t / l);
      return mx3(A4(K2(x, y, z) - 0.12) - 0.026, (A4(x - X) - w) * 0.85, -t - 0.02, t - l, 0.3 - z) * 0.85 - 6e-3;
    };
  })), BF2, 0.018, "#f0d9a0", { o: 9e-3 });
  put7(h, "sm_menpoG", (x, y, z) => mx3(H5(K2(x, y, z) - 0.088, (y - top2(x) + 0.01) * 0.9) - 0.034, 0.24 - z) * 0.85, BF2, 0.026, LACG, { no: 1, g: 0.8, m: 0.7 });
};
var rope2 = (o, y0, r, n) => {
  const c = coat6(o, -9, 9);
  return (x, y, z) => {
    const a = Math.atan2(x, z), k = c(x, y, z), q = y - y0;
    return (H5(k, q) - r - 0.016 * S3(a * n + Math.atan2(q, k) * 2)) * 0.78;
  };
};
var ropeBelt = (g, k, c) => {
  put7(g, k + "B", rope2(0.1, 0.225, 0.06, 15), [-0.95, 0.05, -0.86, 0.95, 0.36, 0.9], 0.034, c, { ao: (x, y, z) => 0.35 + 0.65 * st(-0.9, 0.3, S3(Math.atan2(x, z) * 15 + Math.atan2(y - 0.225, coat6(0.1, -9, 9)(x, y, z)) * 2)), o: 0.022 });
  const n = onC(g, 0, 0.215, 0.15);
  put7(n, k + "W", U6(0.035, ell6([0, 0.01, 0.03], [0.135, 0.115, 0.1]), MIR6(TR6(tor6([0, 0, 0], 0.095, 0.042, 1.3, 1), [0.17, 0.03, 0.02], [Q3, 0, 0.2])), cap6([-0.04, -0.04, 0.03], [-0.17, -0.26, 0.05], 0.052, 0.065), cap6([0.05, -0.04, 0.03], [0.13, -0.3, 0.05], 0.052, 0.065)), [-0.42, -0.42, -0.12, 0.42, 0.22, 0.2], 0.028, c, { o: 0.018 });
};
var armor = (B, q) => {
  tuck(B);
  const g = B.torso, c0 = coat6(0, -9, 9), Y0 = 0.27, h = 0.152, L2 = lame(0.062, h, Y0, 0.036);
  put7(g, "sm_armorU", coat6(0.045, 0.1, 0.93), SB, 0.046, NIGHT);
  put7(g, "sm_armorA", (x, y, z) => RD((c0(x, y, z) - L2(y)) * 0.85, mx3(y - Y0 - h * 3 + 0 * x, 0.24 - y), 0.012) * 0.9, SB, 0.036, q.c, { g: 0.6, m: q.m, ao: dark2(h, Y0) });
  put7(g, "sm_armorZ", (x, y, z) => {
    const a = Math.atan2(x, z), r = H5(x, z), i = cl7(Math.round((y - Y0) / h), 1, 2), yy = Y0 + h * i;
    return mx3(A4(c0(x, y, z) - 0.092) - 0.03, A4(y - yy) - 0.044, A4(fr(a / 0.42 + 0.5) - 0.5) * 0.42 * r - 0.022) * 0.8 - 4e-3;
  }, SB, 0.026, q.lace, { no: 1 });
  put7(g, "sm_armorY", E2(0.088, 0.034, (x, y, z) => mx3(A4(y - 0.795) - 0.07, A4(x) - 0.46)), SB, 0.034, q.w, { g: 0.6, m: 0.5 });
  const n = 7, an = (a, w) => {
    const u = fr(a / (2 * PI4) * n + 0.5) - 0.5;
    return (A4(u) - 0.415) * 2 * PI4 / n * w;
  }, sk = (y0, y1, o, t, e) => DR(y0, y1, o, t, 0, 0, (x, y, z, a, u, w) => an(a, w) + e);
  put7(g, "sm_armorE", M4((x, y, z) => {
    const a = Math.atan2(x, z), w = H5(x / 1.12, z);
    return smin6(9, RD(H5(c0(x, mx3(y, 0.14), z) - 0.092, y + 0.125) - 0.034, an(a, w), 0.02), 0.01) * 0.85;
  }, E2(0.1, 0.04, (x, y, z) => mx3(A4(y - 0.728) - 0.022, A4(x) - 0.5)), neckR(0.06)), [-0.9, -0.26, -0.86, 0.9, 1.06, 0.86], 0.029, q.g, { no: 1, g: 0.8, m: 0.7 });
  put7(g, "sm_armorS", M4(sk(0.2, 0, 0.05, 0.04, 0), sk(0.02, -0.14, 0.078, 0.04, 0)), kb(-0.14, 0.2, 1), 0.034, q.c, { g: 0.6, m: q.m, ao: (x, y) => 1 - 0.85 * st(0.035, 0, A4(y - 0.015)) });
  ropeBelt(g, "sm_armor", q.belt);
  const T0 = (f) => MIR6(TR6(f, [0.5, 0.91, 0], [0, 0, 0.5])), cv2 = (x, z) => x + 0.55 * z * z, R = (i, e) => (x, y, z) => RD(A4(cv2(x, z) - 0.055 - 0.034 * i - 0.16 * (-0.1 - 0.145 * i - y)) * 0.92 - 0.03 - e * 0.5, mx3(y + 0.02 + 0.145 * i, -0.175 - 0.145 * i - y, A4(z) - 0.3 - 0.022 * i - e), 0.012) * 0.85;
  put7(g, "sm_armorP", T0(M4(R(0, 0), R(1, 0), R(2, 0))), [-1.16, 0.24, -0.46, 1.16, 1.08, 0.46], 0.032, q.c, { g: 0.6, m: q.m });
  put7(g, "sm_armorQ", T0(M4((x, y, z) => RD(H5(cv2(x, z) - 0.045, (y + 0.01) * 1.1) - 0.062, A4(z) - 0.33, 0.02), (x, y, z) => mx3(H5(cv2(x, z) - 0.16, y + 0.455) - 0.036, A4(z) - 0.36), (x, y, z) => mx3(A4(cv2(x, z) - 0.115 - 0.034 * 2 - 0.16 * (-0.39 - y)) - 0.045, A4(A4(z) - 0.345) - 0.02, y + 0.3, -0.46 - y))), [-1.18, 0.22, -0.48, 1.18, 1.1, 0.48], 0.03, q.g, { no: 1, g: 0.8, m: 0.7 });
  put7(g, "sm_armorK", T0((x, y, z) => {
    const i = y > -0.24 ? 0 : 1, yy = -0.167 - 0.145 * i;
    return mx3(A4(cv2(x, z) - 0.115 - 0.034 * i) - 0.045, A4(y - yy) - 0.045, A4(fr(z / 0.155 + 0.5) - 0.5) * 0.155 - 0.022, A4(z) - 0.26) * 0.85 - 4e-3;
  }), [-1.16, 0.3, -0.4, 1.16, 0.95, 0.4], 0.026, q.lace, { no: 1 });
};
I6["sm_armor"] = (B) => armor(B, { m: 0.01, c: LAC, g: LACG, w: STEEL, lace: "#1a1a24", belt: "#b81a26" });
I6["sm_armor"].sleeve = "#2a2b38";
I6["sg_armor"] = (B) => {
  armor(B, { m: 0.55, c: "#d68a12", g: "#ffc02e", w: STEEL, lace: "#8f1220", belt: "#8f1220" });
  const g = B.torso;
  const p = onC(g, PI4, 0.52, 0.1);
  put7(p, "sg_armorE", M4(TR6(ring6(0, 0.23, 0.035), [0, 0, 0], [Q3, 0, 0]), /* @__PURE__ */ ((b) => (x, y, z) => mx3(b(x, y), A4(z - 0.01) - 0.045) * 0.88)((x, y) => mx3(H5(x, y - 0.1) - 0.2, -(H5(x, y - 0.2) - 0.2)))), [-0.31, -0.31, -0.1, 0.31, 0.31, 0.12], 0.026, "#ffc02e", { g: 0.8, m: 0.7, o: 0.016 });
};
I6["sg_armor"].sleeve = "#2a2b38";
var guard = (t, s, q) => {
  shoe2(t, "sm_bootsA", q.f, { g: 0.5 });
  sole2(t, "sm_bootsS", q.s, { t: 0.026 });
  shaft2(t, "sm_bootsL", NIGHT, 0.185, 0.2, 0.29);
  const P = pol2([[-0.27, 0.27], [0.27, 0.27], [0.23, 0.03], [-0.23, 0.03]]), b = (e, R, T_) => (x, y, z) => {
    const r = H5(x, z), X = Math.atan2(x, z) * 0.25, a = P(X, y) - e;
    return RD(A4(r - R - (e ? 0 : 0.016 * C4(X * 2 * PI4 / 0.115))) - T_, a, 0.012) * 0.88;
  };
  put7(t, "sm_bootsG", b(0, 0.245, 0.026), [-0.4, -0.04, -0.2, 0.4, 0.34, 0.4], 0.028, q.c, { g: 0.6, m: q.m, ao: (x, y, z) => 0.25 + 0.75 * st(-0.9, 0.2, C4(Math.atan2(x, z) * 0.25 * 2 * PI4 / 0.115)) });
  put7(t, "sm_bootsE", M4(ring6(0.045, 0.247, 0.036), ring6(0.235, 0.258, 0.036)), [-0.36, -0.03, -0.36, 0.36, 0.32, 0.36], 0.028, q.r, { no: 1, g: 0.3 });
  const ft = U6(0.08, ell6([0, 0.02, 0], [0.205, 0.17, 0.215]), ell6([0, -0.02, 0.24], [0.225, 0.145, 0.27])), pz = pol2([[-0.17, 0.02], [0.17, 0.02], [0.19, 0.22], [0.12, 0.38], [0, 0.46], [-0.12, 0.38], [-0.19, 0.22]]);
  put7(t, "sm_bootsP", (x, y, z) => mx3(ft(x, y, z) - 0.058 - 0.012 * C4(z * 2 * PI4 / 0.105), pz(x, z), 0.02 - y) * 0.85 - 8e-3, [-0.3, -0.02, -0.05, 0.3, 0.3, 0.56], 0.028, q.c, { g: 0.6, m: q.m, ao: (x, y, z) => 0.2 + 0.8 * st(-0.9, 0.1, C4(z * 2 * PI4 / 0.105)) });
  const k = G7(t, 0, 0.185, 0.262);
  k.rotation.x = -0.3;
  k.scale.setScalar(0.74);
  put7(k, "sm_bootsK", flat4((x, y) => H5(x, y * 0.92) - 0.185, 0.045, 0.03), [-0.26, -0.28, -0.11, 0.26, 0.28, 0.11], 0.028, q.g, { g: 0.8, m: 0.7, o: 0.016 });
  put7(k, "sm_bootsB", ell6([0, 0, 0.03], [0.125, 0.135, 0.075]), [-0.19, -0.2, -0.09, 0.19, 0.2, 0.16], 0.028, q.c, { no: 1, g: 0.8, m: q.m });
};
I6["sm_boots"] = (t, s) => guard(t, s, { m: 0.01, f: NIGHT, s: "#7a5a34", c: LAC, g: LACG, r: "#5c0a14", v: "#b58a4a" });
I6["sg_boots"] = (t, s) => guard(t, s, { m: 0.7, f: "#c9850f", s: "#7a4a10", c: "#e09a16", g: "#ffc848", r: "#8f1220", v: "#ffc848" });
I6["sm_katana"] = (B) => {
  const h = G7(B.grip, 0, 0, 0), bd = (y) => 0.2 * Math.pow(mx3(0, y - 0.2) / 1.75, 2), f = pol2([[-0.07, 0.26], [0.07, 0.26], [0.066, 1.84], [-0.075, 2.14], [-0.07, 1.86]]);
  put7(h, "sm_katanaB", (x, y, z) => {
    const X = x + bd(y), a = f(X, y);
    return RD(a - 8e-3, (A4(z) - 0.052 + 0.3 * mx3(0, X + 0.01)) * 0.95, 0.02) * 0.88;
  }, [-0.42, 0.18, -0.12, 0.16, 2.22, 0.12], 0.024, "#cdd6ea", { g: 0.9, m: 0.8, o: 0.013, ao: (x, y) => 1 - 0.8 * st(0.026, 8e-3, A4(x + bd(y) + 0.03)) * st(1.86, 1.8, y) });
  put7(h, "sm_katanaG", (x, y, z) => RD(H5(x, z) - 0.175 - 0.025 * C4(Math.atan2(x, z) * 4), A4(y - 0.245) - 0.03, 0.014) * 0.85, [-0.27, 0.16, -0.27, 0.27, 0.33, 0.27], 0.026, LACG, { g: 0.8, m: 0.7, o: 0.014 });
  stick2(h, "sm_katanaH", -0.46, 0.2, 0.076, NIGHT);
  put7(h, "sm_katanaW", M4(wind2(-0.44, 0.2, 4, 0.076, 0.026), (x, y, z) => wind2(-0.44, 0.2, 4, 0.076, 0.026)(-x, y, z)), [-0.17, -0.54, -0.17, 0.17, 0.3, 0.17], 0.022, LAC, { no: 1 });
  put7(h, "sm_katanaK", cap6([0, -0.52, 0], [0, -0.58, 0], 0.095, 0.085), [-0.16, -0.73, -0.16, 0.16, -0.38, 0.16], 0.028, LACG, { g: 0.8, m: 0.7, o: 0.014 });
};
I6["sg_fan"] = (B) => {
  const h = G7(B.grip, 0, 0, 0.02), f = soft([[0, 0.3], [0.24, 0.4], [0.52, 0.66], [0.66, 1, 1], [0.5, 1.06], [0.46, 1.3, 1], [0.24, 1.22], [0, 1.44, 1], [-0.24, 1.22], [-0.46, 1.3, 1], [-0.5, 1.06], [-0.66, 1, 1], [-0.52, 0.66], [-0.24, 0.4]], 4), rb = (x, y) => {
    const a = Math.atan2(x, y - 0.2);
    return A4(fr(a / 0.3 + 0.5) - 0.5) * 0.3 * H5(x, y - 0.2);
  };
  put7(h, "sg_fanA", (x, y, z) => RD(f(x, y) + 0.05, A4(z) - 0.045 + 0.018 * st(0.05, 0, rb(x, y)), 0.012) * 0.88, [-0.76, 0.22, -0.13, 0.76, 1.54, 0.13], 0.03, "#2b2433", { g: 0.6, m: 0.4, ao: (x, y) => 0.2 + 0.8 * st(0, 0.05, rb(x, y)) });
  put7(h, "sg_fanE", (x, y, z) => RD(A4(f(x, y) + 0.03) - 0.045, A4(z) - 0.062, 0.014) * 0.88, [-0.76, 0.2, -0.15, 0.76, 1.56, 0.15], 0.028, LACG, { g: 0.8, m: 0.7, o: 0.018 });
  put7(h, "sg_fanS", ell6([0, 0.82, 0], [0.25, 0.25, 0.1]), [-0.32, 0.5, -0.16, 0.32, 1.14, 0.16], 0.03, "#d3142a", { g: 0.8, m: 0.01, o: 0.016 });
  put7(h, "sg_fanR", MIR6(M4(TR6(ring6(0, 0.27, 0.028), [0, 0.82, 0.05], [Q3, 0, 0]), TR6(ring6(0, 0.27, 0.028), [0, 0.82, -0.05], [Q3, 0, 0]))), [-0.36, 0.46, -0.12, 0.36, 1.18, 0.12], 0.024, LACG, { no: 1, g: 0.8, m: 0.7 });
  stick2(h, "sg_fanH", -0.4, 0.4, 0.08, "#1b1c28");
  put7(h, "sg_fanK", M4(ring6(-0.3, 0.08, 0.032), ring6(0.24, 0.08, 0.032), lathe6([[0.02, -0.66], [0.1, -0.52], [0.1, -0.44]])), [-0.18, -0.74, -0.18, 0.18, 0.34, 0.18], 0.028, LACG, { g: 0.8, m: 0.7 });
  const q = G7(h, 0, -0.4, 0.08);
  knot2(q, "nin_bandK", "#a01626", 0.48);
};
I6["mk_band"] = (B) => {
  const h = B.head;
  put7(h, "mk_bandA", belt3(0.06, 0.11, 0.105), bb3(0.05, 0.55), 0.038, "#e2661a");
  put7(h, "mk_bandF", hol2(M4(...[-0.035, 0.045].map((d) => (x, y, z) => H5(skull7(0.062)(x, y, z), y - rim2(z) - 0.11 - d - 0.03 * S3(Math.atan2(x, z) * 3)) * 0.85 - 0.014))), bb3(0.1, 0.45), 0.026, "#8a2c0c", { no: 1 });
  const k = onRim2(h, PI4, 0.1, 0.08);
  k.rotation.x = 0;
  knot2(k, "nin_bandK", "#e2661a", 1.05);
};
I6["mk_band"].hair = 1;
I6["mk_robe"] = (B) => {
  const g = B.torso, c = "#d95f16";
  robe2(B, "mk_robe", { c, c2: "#f58a2e", l: "#e8a52a", b: "#e8a52a", u: "#7a230c", y1: -0.14 });
  put7(g, "mk_robeD", E2(0.105, 0.04, (x, y, z) => mx3(A4(y - 0.6 - (z > 0 ? -0.72 : 0.72) * x) * 0.8 - 0.105, A4(y - 0.6) - 0.32)), SB, 0.038, "#9c2a10", { o: 0.018, t: { k: "fold", on: "flat", x: 0.13, c: "#d0501c" } });
  knot2(onC(g, -0.1, 0.2, 0.14), "nin_bandK", "#e8a52a", 0.52);
  leaf(g, "nin_suit", "#b8470f", "#e8a52a", { g: 0.1, eg: 0.7, n: 2 });
};
I6["mk_robe"].sleeve = "#d95f16";
I6["mk_beads"] = (B) => {
  const h = shirtNode(B), n = 18, f = coat6(0.09, -9, 9), q = [];
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * 2 * PI4, g = onF(h, f, a, 0, [0, 0.8 - 0.17 * mx3(0, C4(a)) ** 2, 0.01]);
    q.push(g.position.toArray());
    h.remove(g);
  }
  put7(h, "mk_beadsA", M4(...q.map((p3) => sph6(p3, 0.098))), [-0.75, 0.45, -0.7, 0.75, 1.02, 0.75], 0.03, "#5e2c18", { g: 0.5, m: 0.01, o: 0.018 });
  const p = onF(h, f, 0, 0, [0, 0.5, 0.01]);
  stud2(p, "mk_beadsB", 0.13, "#d8262f", { g: 0.6, o: 0.02 });
  put7(p, "mk_beadsT", cap6([0, -0.14, 0], [0, -0.34, 0.02], 0.05, 0.095), [-0.16, -0.5, -0.14, 0.16, -0.04, 0.16], 0.03, "#ffb23e");
};
I6["mk_staff"] = (B) => {
  const h = G7(B.grip, 0, 0, 0);
  h.scale.setScalar(0.85);
  bam(h, "mk_staff", -0.52, 1.12, 0.084, "#8a6a34", "#4a3516", 5);
  const X = (x, y, R, r) => TR6(ring6(0, R, r), [x, y, 0], [Q3, 0, 0]), SV = "#a4afc6", a = PI4 * 0.5;
  put7(h, "mk_staffR", M4(X(0, 1.58, 0.31, 0.045), lathe6([[0.13, 1.1], [0.13, 1.18], [0.09, 1.22], [0.09, 1.3]]), (x, y, z) => mx3((A4(x) + A4(y - 2) * 0.34 - 0.105) * 0.85, A4(z) - 0.045 + A4(x) * 0.35) - 6e-3, MIR6((x, y, z) => mx3(((q) => q(x, y))(pol2([[0.27, 1.66], [0.46, 1.84], [0.4, 1.6], [0.33, 1.46]])), A4(z) - 0.034) * 0.88 - 6e-3), (x, y, z) => mx3((A4(x) + A4(y - 1.44) * 0.45 - 0.075) * 0.85, A4(z) - 0.04) - 6e-3), [-0.56, 1.02, -0.2, 0.56, 2.36, 0.2], 0.028, SV, { g: 0.9, m: 0.8 });
  put7(h, "mk_staffT", M4(ring6(1.13, 0.105, 0.034), ring6(-0.46, 0.09, 0.04)), [-0.2, -0.58, -0.2, 0.2, 1.24, 0.2], 0.028, LACG, { g: 0.8, m: 0.7, no: 1 });
  for (const s of [-1, 1]) for (const [y, z] of [[1.36, 0.06], [1.52, -0.06]]) {
    const r = G7(h, s * 0.33, y - 0.1, z);
    r.rotation.y = s * 0.5;
    put7(r, "mk_staffS", X(0, 0, 0.115, 0.03), [-0.2, -0.2, -0.09, 0.2, 0.2, 0.09], 0.024, LACG, { g: 0.8, m: 0.7, o: 0.014 });
  }
};
I6["mk_shoes"] = (t) => {
  shoe2(t, "mk_shoesA", "#8a5630");
  sole2(t, "mk_shoesS", "#5a3420");
  wraps(t, "mk_shoes", "#f2dfb4", "#cda766", [0.06, 0.145, 0.23]);
  put7(t, "mk_shoesV", MIR6(chain6([[0, 0.12, 0.32], [0.12, 0.13, 0.18], [0.19, 0.12, 0.02]], () => 0.032)), [-0.28, 0.02, -0.06, 0.28, 0.2, 0.42], 0.026, "#f2dfb4", { no: 1 });
};
I6["fs_hood"] = (B) => {
  const h = B.head, fc = (x, y, z) => H5(x / 0.68, (y + 0.215) / 0.415) - 1;
  const m = G7(B.head.parent, ...ANCH5.eyes.slice(0, 3));
  m.scale.setScalar(ANCH5.eyes[3]);
  put7(m, "fs_hoodM", U6(0.12, cover2(0.028, 0.026, -0.05), MIR6(ell6([0.5, -0.2, 0.02], [0.36, 0.44, 0.34]))), [-1, -1, -0.25, 0.95, 0.14, 1.16], 0.036, "#27497f", { t: { k: "fold", on: "flat", x: 0.5, y: 0.16, c: "#3a68a8", a: 0.6 } });
  put7(h, "fs_hoodA", INT6(0.04, INT6(0.05, U6(0.16, skull7(0.07), (x, y, z) => cap6([0, 0.62, -0.35], [0, 0.98, -0.8], 0.42, 0.06)(x, y, z)), (x, y, z) => z > -0.1 ? -fc(x, y, z) * 0.5 : -0.3), (x, y, z) => -0.8 - y + 0.12 * mx3(0, -z)), [-1.05, -1, -1.12, 1.05, 1.12, 1.1], 0.046, SNOW, { t: { k: "fold", on: "round", x: 0.42, c: "#e6f0fb", a: 0.7 } });
  put7(h, "fs_hoodE", hol2((x, y, z) => mx3(H5(skull7(0.075)(x, y, z), fc(x, y, z) * 0.52) * 0.85 - 0.05, 0.05 - z, -0.55 - y)), [-1, -0.75, -0.05, 1, 0.6, 1.12], 0.036, "#8dbfe6", { no: 1 });
  put7(h, "fs_hoodB", belt3(0.105, 0.3, 0.075), bb3(0.3, 0.75), 0.036, NAVY);
  const f = (x, y) => {
    const a = A4(x) - 0.4, b = A4(y) - 0.15;
    return mx3(H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - 0.06, -(H5(x, y + 0.27) - 0.1));
  }, g = onRim2(h, 0, 0.3, 0.13), V2 = (o, z0, t) => (x, y, z) => mx3(f(x, y) - o, A4(z - z0 + 0.32 * x * x) - t) * 0.85 - 0.02;
  put7(g, "fs_hoodG", V2(0, 0, 0.055), [-0.58, -0.32, -0.3, 0.58, 0.32, 0.16], 0.034, NAVY, { g: 0.7, m: 0.5 });
  put7(g, "fs_hoodL", V2(-0.075, 0.06, 0.03), [-0.5, -0.26, -0.2, 0.5, 0.26, 0.18], 0.03, "#1b8fd8", { g: 1, m: 0.01, no: 1 });
  put7(g, "fs_hoodH", (x, y, z) => mx3(A4(x + 0.2 - y * 0.5) - 0.03, A4(y) - 0.1, A4(z - 0.105 + 0.32 * x * x) - 0.02) * 0.9 - 8e-3, [-0.38, -0.16, 0, 0, 0.16, 0.16], 0.022, "#ffffff", { no: 1 });
  const k = onRim2(h, PI4, 0.28, 0.12);
  k.rotation.x = 0;
  knot2(k, "nin_bandK", NAVY, 1.15);
  put7(h, "fs_hoodI", M4(...[-1, 1].flatMap((s) => [spike2([s * 0.6, 0.62, 0.3], [s * 0.95, 1.18, 0.24], 0.11), spike2([s * 0.72, 0.46, 0.22], [s * 1.18, 0.84, 0.1], 0.09), spike2([s * 0.44, 0.74, 0.26], [s * 0.58, 1.1, 0.22], 0.07)])), [-1.28, 0.34, -0.1, 1.28, 1.26, 0.52], 0.032, ICE, { g: 0.9, m: 0.3, o: 0.016 });
};
I6["fs_mask"] = (B) => {
  const h = E02(B);
  put7(h, "fs_maskM", cover2(0.044, 0.03, 0.18), BF2, 0.036, "#27497f");
  put7(h, "fs_maskT", (x, y, z) => {
    const e = -0.15 + 0.075 * Math.exp(-x * x / 0.022) + 0.1 * mx3(0, A4(x) - 0.42);
    return mx3(H5(K2(x, y, z) - 0.08, (y - e) * 0.9) * 0.85 - 0.034, 0.24 - z);
  }, BF2, 0.026, "#4aa6e8", { no: 1 });
  put7(h, "fs_maskS", strap3(-0.1, 0.05), BS2, 0.034, "#4aa6e8");
  flake(lay3(h, 0.3, -0.4, 0.095), "fs_maskF", 0.95, "#a9dcfa");
  const q = G7(h, 0, 0, -0.84);
  q.rotation.y = PI4;
  knot2(q, "nin_bandK", ICE, 1.1);
  const g = shirtNode(B);
  put7(g, "fs_maskC", U6(0.03, (x, y, z) => (H5(H5(x / 1.12, z) - 0.37, (y - 0.88) * 0.85) - 0.105 - 0.012 * S3(Math.atan2(x, z) * 7 + y * 18)) * 0.85), [-0.66, 0.66, -0.6, 0.66, 1.12, 0.6], 0.038, SNOW);
  put7(g, "fs_maskE", M4(E2(0.115, 0.045, (x, y, z) => mx3(A4(x - 0.2 - 0.12 * (0.85 - y)) - 0.1, A4(y - 0.54) - 0.27, z)), E2(0.15, 0.045, (x, y, z) => mx3(A4(x - 0.02 + 0.1 * (0.85 - y)) - 0.1, A4(y - 0.62) - 0.2, z))), SB, 0.036, SNOW, { o: 0.022 });
  put7(g, "fs_maskG", M4(E2(0.12, 0.05, (x, y, z) => mx3(A4(x - 0.255) - 0.1, A4(y - 0.36) - 0.035, z)), E2(0.155, 0.05, (x, y, z) => mx3(A4(x + 0.02) - 0.1, A4(y - 0.5) - 0.035, z))), SB, 0.032, "#4aa6e8", { no: 1 });
};
I6["fs_gi"] = (B) => {
  const g = B.torso;
  robe2(B, "fs_gi", { c: SNOW, c2: "#e8f2fc", l: NAVY, b: NAVY, u: ICE, y1: -0.14, cut: (x, y, z, a) => -0.13 - y + 0.09 * A4(fr(a * 2.6) - 0.5) });
  leaf(g, "nin_suit", "#9cc3e4", "#e4f3ff", { g: 0.7, m: 0.5, eg: 0.4 });
  put7(g, "fs_giI", MIR6(M4(spike2([0.5, 0.92, -0.02], [0.74, 1.3, -0.1], 0.085), spike2([0.62, 0.88, 0.1], [0.98, 1.12, 0.12], 0.075), spike2([0.62, 0.86, -0.14], [0.96, 1.06, -0.24], 0.07), spike2([0.44, 0.94, 0.12], [0.52, 1.18, 0.18], 0.055))), [-1.06, 0.74, -0.32, 1.06, 1.38, 0.28], 0.028, ICE, { g: 0.9, m: 0.3, o: 0.016 });
  knot2(onC(g, 0.1, 0.2, 0.14), "nin_bandK", NAVY, 0.52);
  flake(onC(g, 0.55, 0.56, 0.085), "fs_maskF", 0.7, "#2f7fc8");
  flake(onC(g, PI4, 0.55, 0.085), "fs_maskF", 1.35, "#2f7fc8");
};
I6["fs_gi"].sleeve = "#b5cde3";
I6["fs_boots"] = (t) => {
  shoe2(t, "fs_bootsA", SNOW);
  sole2(t, "fs_bootsS", NAVY);
  wraps(t, "fs_boots", "#a9c4dd", NAVY, [0.1, 0.2], 0.225);
  put7(t, "fs_bootsI", M4(spike2([0, 0.1, 0.3], [0, 0.24, 0.6], 0.085), spike2([0.1, 0.09, 0.28], [0.2, 0.2, 0.52], 0.07), spike2([-0.1, 0.09, 0.28], [-0.2, 0.2, 0.52], 0.07), MIR6(spike2([0.19, 0.08, -0.02], [0.36, 0.34, -0.1], 0.07)), MIR6(spike2([0.19, 0.05, 0.1], [0.34, 0.18, 0.1], 0.06))), [-0.42, 0, -0.18, 0.42, 0.42, 0.66], 0.026, ICE, { g: 0.9, m: 0.3, o: 0.014 });
};
I6["kt_mask"] = (B) => {
  const h = B.head, k = skull7(0.075, "eyes"), W = "#e9e2dc", RD_ = "#b5121f", ey = (x, y) => {
    const X = A4(x) - 0.31, Y2 = y - 0.05 - X * 0.62;
    return mx3(H5(X, Y2 + 0.17) - 0.235, H5(X, Y2 - 0.17) - 0.235);
  }, top2 = (x) => 0.46 + 0.1 * A4(x) - 0.42 * mx3(0, A4(x) - 0.42);
  const F = U6(0.05, (x, y, z) => mx3(k(x, y, z), 0.16 - z, y - top2(x), (-0.36 - 1.05 * mx3(0, 0.62 - A4(x)) * 0.62 + 0.55 * mx3(0, A4(x) - 0.62) - y) * 0.72), (x, y, z) => cap6([0, -0.2, 0.8], [0, -0.3, 1.22], 0.25, 0.085)(x, y, z), MIR6(cap6([0.1, 0.18, 0.78], [0.03, -0.16, 1.1], 0.09, 0.05)));
  put7(h, "kt_maskA", (x, y, z) => mx3(F(x, y, z), -K2(x, y, z) - 0.06), [-0.98, -1.05, 0.08, 0.98, 0.62, 1.36], 0.036, W, { g: 0.4, ao: (x, y, z) => 1 - 0.55 * st(0.1, 0, A4(ey(x, y) - 0.02)) });
  const sk = (o, t, f, c = 0.28) => (x, y, z) => mx3(A4(F(x, y, z) - o) - t, f(x, y), c - z) * 0.85 - 6e-3, FB = [-0.96, -0.95, 0.2, 0.96, 0.62, 1.36], tr = (a, b, w) => {
    const L2 = H5(b[0] - a[0], b[1] - a[1]);
    return (x, y) => {
      const t = cl7(((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / L2 / L2);
      return H5(x - a[0] - (b[0] - a[0]) * t, y - a[1] - (b[1] - a[1]) * t) - w * S3(PI4 * (0.12 + 0.85 * t));
    };
  };
  const mk = [tr([0.2, 0.2], [0.62, 0.5], 0.045), tr([0.06, 0.4], [0.03, 0.14], 0.04), tr([0.5, -0.18], [0.8, -0.1], 0.034), tr([0.46, -0.3], [0.74, -0.28], 0.034), tr([0.38, -0.42], [0.62, -0.46], 0.03)];
  put7(h, "kt_maskR", sk(8e-3, 0.036, (x, y) => {
    const X = A4(x);
    return Math.min(ey(x, y) - 0.045, (A4(x) / 0.05 + A4(y - 0.36) / 0.15 - 1) * 0.04, ...mk.map((f) => f(X, y)));
  }), FB, 0.024, RD_, { no: 1 });
  put7(h, "kt_maskY", sk(0.016, 0.042, (x, y) => ey(x, y) + 4e-3), FB, 0.022, "#1a1016", { no: 1 });
  put7(h, "kt_maskP", sk(0.026, 0.046, (x, y) => mx3(ey(x, y) + 0.028, 0)), FB, 0.02, "#ffb91c", { no: 1, g: 0.4, m: 0.01 });
  put7(h, "kt_maskQ", sk(0.038, 0.048, (x, y) => mx3(ey(x, y) + 0.03, A4(A4(x) - 0.3) - 0.028)), FB, 0.018, "#1a1016", { no: 1 });
  put7(h, "kt_maskN", U6(0.02, ell6([0, -0.25, 1.29], [0.08, 0.058, 0.05]), cap6([0, -0.3, 1.27], [0, -0.37, 1.2], 0.016), MIR6(cap6([0, -0.37, 1.19], [0.2, -0.4, 0.98], 0.016, 0.012))), [-0.27, -0.48, 0.9, 0.27, -0.14, 1.38], 0.02, "#1a1016", { g: 0.6, m: 0.01, o: 0.01 });
  const er = (w, l, e) => pol2([[-w, -0.05], [w, -0.05], [w * 0.55, l * 0.45], [-w * 0.1, l], [-w * 0.8, l * 0.45]]);
  const N = G7(h, 0.52, 0.4, 0.4);
  N.rotation.set(-0.18, 0.3, -0.24);
  const E1 = er(0.25, 0.86), E22 = er(0.14, 0.6), EB = [-1.12, 0.22, 0.02, 1.12, 1.44, 0.62];
  put7(h, "kt_maskE", MIR6(inNode(N, (x, y, z) => RD(E1(x, y) - 0.01, A4(z + 0.3 * x * x) - 0.045, 0.018) * 0.9)), EB, 0.032, W, { g: 0.4 });
  put7(h, "kt_maskI", MIR6(inNode(N, (x, y, z) => RD(E22(x, y - 0.07), A4(z - 0.05) - 0.025, 0.01) * 0.9)), EB, 0.028, RD_, { no: 1 });
  put7(h, "kt_maskS", strap3(-0.02, 0.05), BS2, 0.034, RD_);
  const q = G7(h, 0, 0.02, -0.86);
  q.rotation.y = PI4;
  knot2(q, "nin_bandK", RD_, 1.05);
};
var flame = (B, k, n, y1, o, hi, c, ph) => put7(B.torso, k, DR(0.24, y1, 0.055 + o, 0.045, 8, 0.012, (x, y, z, a, u, w) => {
  const v = cl7((y - y1) / hi), q = (a / (2 * PI4) * n + ph + 0.42 * v * v + 100) % 1, i = Math.floor(a / (2 * PI4) * n + ph + 0.42 * v * v + 100), t = A4(q - 0.5) * 2, top2 = hi * (i % 2 ? 1 : 0.62);
  return mx3((t - 0.98 * Math.pow(1 - cl7((y - y1) / top2), 0.62)) * PI4 / n * w, y - y1 - top2) * 0.8;
}), kb(y1, y1 + hi, 0.94), 0.03, c, { no: 1 });
I6["kt_kimono"] = (B) => {
  const g = B.torso;
  robe2(B, "kt_kimono", { c: "#e6ded8", c2: "#fbf6f0", l: "#1d1a24", b: "#1d1a24", u: "#8f101d", y1: -0.14 });
  flame(B, "kt_kimonoF", 8, -0.14, 0.012, 0.36, "#b5121f", 0);
  flame(B, "kt_kimonoG", 8, -0.14, 0.024, 0.2, "#ff9420", 0.02);
  leaf(g, "nin_suit", "#1f1c28", "#c81c2a", { g: 0.6, m: 0.4, eg: 0.2 });
  bowT(onC(g, 0, 0.2, 0.15), "sm_armorW", "#b5121f", 0.55);
  const q = onC(g, PI4, 0.22, 0.15);
  knot2(q, "nin_bandK", "#b5121f", 0.95);
};
I6["kt_kimono"].sleeve = "#1f1c28";
I6["kt_geta"] = (t, s) => {
  put7(t, "kt_getaF", U6(0.07, ell6([0, 0.05, 0], [0.18, 0.14, 0.19]), ell6([0, 0, 0.22], [0.19, 0.1, 0.24])), [-0.28, -0.16, -0.27, 0.28, 0.27, 0.54], 0.036, BK);
  geta(t, "kt_geta", s, "#a3141f", "#f2a51e", -0.1, 0.13);
  wraps(t, "kt_geta", BK, INK2, [0.1, 0.18]);
  put7(t, "kt_getaC", ring6(0.27, 0.205, 0.045), [-0.32, 0.17, -0.32, 0.32, 0.37, 0.32], 0.032, RED);
};

// ../../home/user/f6/n3/items/b7-valhalla.js
import { T as T8, put as put8, G as G8, ITEM as I7 } from "../monkey.js";
import { sph as sph7, ell as ell7, cap as cap7, box as box7, tor as tor7, U as U7, SUB as SUB7, INT as INT7, OFF as OFF7, SHELL as SHELL7, MIR as MIR7, TR as TR7, chain as chain7, smin as smin7, cl as cl8 } from "../sdf.js";
import { ban as ban7, dome as dome7, lathe as lathe7, ring as ring7, gold as gold7 } from "../lib.js";
import { coat as coat7, skull as skull8, ANCH as ANCH6, BODY as BODY4, BODYF as BODYF2, mt as mt2 } from "../m16.js";
import { poly as poly5 } from "../guns.js";
var A5 = Math.abs;
var S4 = Math.sin;
var C5 = Math.cos;
var H6 = Math.hypot;
var mx4 = Math.max;
var mn2 = Math.min;
var PI5 = Math.PI;
var Q4 = PI5 / 2;
var silver3 = "#c3cfe6";
var iron = "#8792ab";
var steel2 = "#5f6a86";
var brown3 = "#7a4526";
var dark3 = "#4a2a1c";
var bone = "#f3e6c8";
var M5 = (...f) => (x, y, z) => {
  let d = 9;
  for (const g of f) {
    const v = g(x, y, z);
    if (v < d) d = v;
  }
  return d;
};
var CUT2 = (...f) => (x, y, z) => {
  let d = -9;
  for (const g of f) {
    const v = g(x, y, z);
    if (v > d) d = v;
  }
  return d;
};
var flat5 = (P, t, r = 0.02) => (x, y, z) => {
  const a = poly5(P, x, y), b = A5(z) - t;
  return H6(mx4(a, 0), mx4(b, 0)) + mn2(mx4(a, b), 0) - r;
};
var blade2 = (P, t) => (x, y, z) => {
  const a = poly5(P, x, y);
  return mx4(a, (A5(z) - t + mx4(0, 0.1 + a) * t * 6) * 0.8) - 0.012;
};
var RN = (n) => 3.1416 / n;
var dk = (c, l = 0.6) => {
  const q = new T8.Color(c), h = {};
  q.getHSL(h);
  return "#" + q.setHSL(h.h, h.s, h.l * l).getHexString();
};
var FO3 = (c) => ({ k: "fold", on: "cape", x: 0.36, c: dk(c, 1.35) });
var WD = (c, o = {}) => ({ k: "wood", on: "round", x: RN(14), y: 0.16, c: dk(c, 0.6), a: 0.9, ...o });
var HM_ = (c, o = {}) => ({ k: "hammer", on: "round", x: RN(14), y: 0.2, c: dk(c, 1.5), a: 0.8, ...o });
var SCL = (c, o = {}) => ({ k: "scale", on: "round", x: RN(18), y: 0.13, c: dk(c, 1.45), ...o });
var BR2 = (c, y0, y1, o = {}) => ({ k: "braid", on: "round", x: RN(9), y0, y1, c, ...o });
var isW = (c) => {
  const h = {};
  new T8.Color(c).getHSL(h);
  return h.h > 0.02 && h.h < 0.12 && h.l < 0.45 && h.s < 0.75;
};
var stick3 = (h, k, a, b, r, c, o) => put8(h, k, cap7([0, a, 0], [0, b, 0], r), [-r - 0.06, a - r - 0.06, -r - 0.06, r + 0.06, b + r + 0.06, r + 0.06], 0.034, c, o || (isW(c) ? { t: WD(c) } : {}));
var wind3 = (y0, y1, n, R, r) => (x, y, z) => {
  const p = (y1 - y0) / n, a = Math.atan2(x, z) / 6.2832, q = y - y0 - a * p, k = cl8(Math.round(q / p), 0, n - 1);
  return H6(H6(x, z) - R, q - k * p) * 0.85 - r;
};
var starP3 = (R, r, n = 5) => Array.from({ length: n * 2 }, (_, i) => {
  const a = i * PI5 / n, q = i & 1 ? r : R;
  return [S4(a) * q, C5(a) * q];
});
var line = (P, n = 6) => {
  const o = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[mx4(0, i - 1)], b = P[i], c = P[i + 1], d = P[mn2(P.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const u = j / n;
      o.push([0, 1, 2].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u * u * u)));
    }
  }
  o.push(P[P.length - 1]);
  return o;
};
var horn3 = (P, r0, r1) => chain7(line(P, 5), (t) => r0 + (r1 - r0) * t);
var bb4 = (y0, y1, e = 1.04) => [-e, y0, -e, e, y1, e + 0.03];
var RY2 = 0.22;
var RA2 = 0.1;
var rim3 = (z) => RY2 + RA2 * z;
var bowl3 = (o, d = 0) => INT7(0.03, skull8(o), (x, y, z) => rim3(z) + d - y);
var hol3 = (f) => {
  const k = skull8(-0.06);
  return (x, y, z) => mx4(f(x, y, z), -k(x, y, z));
};
var belt4 = (o, d, h) => hol3(INT7(0.03, skull8(o), (x, y, z) => A5(y - rim3(z) - d) - h));
var over3 = (o, w, turn = 0, d = 0) => {
  const c = C5(turn), s = S4(turn);
  return hol3(INT7(0.025, bowl3(o, d), (x, y, z) => A5(x * c - z * s) - w));
};
var onF2 = (p, f, a, e, c0 = [0, 0, 0]) => {
  const d = [S4(a) * C5(e), S4(e), C5(a) * C5(e)];
  let lo = 0.05, hi = 1.9;
  for (let i = 0; i < 26; i++) {
    const m = (lo + hi) / 2;
    f(c0[0] + d[0] * m, c0[1] + d[1] * m, c0[2] + d[2] * m) < 0 ? lo = m : hi = m;
  }
  const q = d.map((v, i) => c0[i] + v * lo), E4 = 0.01, n = [0, 1, 2].map((k) => {
    const u = [...q], v = [...q];
    u[k] += E4;
    v[k] -= E4;
    return f(...u) - f(...v);
  }), l = H6(...n), g = G8(p, ...q);
  g.rotation.order = "YXZ";
  g.rotation.y = Math.atan2(n[0], n[2]);
  g.rotation.x = -Math.asin(cl8(n[1] / l, -1, 1));
  return g;
};
var on2 = (p, a, e, o, x = "hat") => onF2(p, skull8(o, x), a, e);
var onRim3 = (p, a, d, o) => {
  let lo = -0.6, hi = 1.2, g;
  const y = rim3(C5(a) * 0.8) + d;
  for (let i = 0; i < 14; i++) {
    const m = (lo + hi) / 2;
    g = on2(p, a, m, o);
    p.remove(g);
    g.position.y < y ? lo = m : hi = m;
  }
  return on2(p, a, lo, o);
};
var inN = (n, f, keep2) => {
  n.updateMatrix();
  const m = n.matrix.clone().invert().elements, k = mn2(n.scale.x, n.scale.y, n.scale.z);
  if (!keep2) n.parent.remove(n);
  return (x, y, z) => f(m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]) * k;
};
var RU2 = [[[0, -1, 0, 1], [0, 1, 0.6, 0.45], [0, 0.35, 0.6, -0.2]], [[-0.45, -1, -0.45, 1], [0.45, -1, 0.45, 1], [-0.45, 0.35, 0.45, -0.35]], [[0, -1, 0, 1], [-0.5, 0.3, 0, 1], [0.5, 0.3, 0, 1]], [[-0.5, -1, 0.5, 1], [0.5, -1, -0.5, 1]], [[-0.4, -1, -0.4, 1], [-0.4, 1, 0.5, 0.3], [-0.4, -0.1, 0.5, -0.9]]];
var rune1 = (i, s, r) => M5(...RU2[i % 5].map(([a, b, c, d]) => cap7([a * s * 0.8, b * s, 0], [c * s * 0.8, d * s, 0], r)));
var runes = (h, k, c, sk = 1) => {
  const L2 = [];
  for (let i = sk; i <= 14 - sk; i++) L2.push(inN(onRim3(h, i * 2 * PI5 / 14, 0.07, 0.128), rune1(i, 0.062, 0.021)));
  put8(h, k, M5(...L2), bb4(-0.04, 0.56, 1.1), 0.026, c, { no: 1 });
};
var dots = (p, k, L2, r, c, B, o = {}) => {
  const P = L2.map((f) => {
    const g = f(p);
    p.remove(g);
    return g.position.toArray();
  });
  return put8(p, k, M5(...P.map((q) => sph7(q, r))), B, o.h || 0.028, c, { no: 1, g: 0.7, ...o });
};
var E03 = (B) => {
  const h = G8(B.head, ...ANCH6.eyes.slice(0, 3));
  h.scale.setScalar(ANCH6.eyes[3]);
  return h;
};
var K3 = skull8(0, "eyes");
var front2 = (f, x, y, o) => {
  let z = 1.6;
  for (let i = 0; i < 70; i++) {
    const q = f(x, y, z) - o;
    if (q < 1e-3) break;
    z -= mx4(3e-3, q * 0.6);
  }
  return [x, y, z];
};
var wing = (q, z0, r0) => {
  const F = [], n = [0, 0, 1];
  for (let i = 0; i < 7; i++) {
    const a = (82 - i * 15) * PI5 / 180, l = [1.16, 1.1, 0.98, 0.84, 0.7, 0.56, 0.42][i] * q, x = 0.02 + 0.035 * i, y = 0.1 - 0.03 * i;
    F.push(feather([x, y, 0], [x + C5(a) * l * 0.92, y + S4(a) * l, 0], n, 0.115 + r0 * 0.2));
  }
  for (let i = 0; i < 5; i++) {
    const a = (78 - i * 19) * PI5 / 180, l = [0.56, 0.52, 0.46, 0.38, 0.3][i] * q, x = 0.02 + 0.04 * i, y = 0.06 - 0.03 * i;
    F.push(feather([x, y, 0.05], [x + C5(a) * l, y + S4(a) * l, 0.05], n, 0.105));
  }
  F.push(ell7([0.08, 0.05, 0], [0.17, 0.17, 0.075]));
  const w = M5(...F);
  return (x, y, z) => w(x, y, z - z0);
};
var helm = (B, o) => {
  const h = B.head, g = o.g ?? 0.6;
  put8(h, "od_helmA", bowl3(0.07), bb4(0, 1.04), 0.05, o.c, { g, t: o.t });
  put8(h, "od_helmB", belt4(0.125, 0.07, 0.105), bb4(-0.02, 0.52, 1.08), 0.042, o.c2, { g });
  put8(h, "od_helmR", over3(0.115, 0.085), [-0.2, 0.1, -1.08, 0.2, 1.06, 1.1], 0.036, o.c2, { g });
  if (o.st) dots(h, "od_helmS", [...Array.from({ length: 10 }, (_, i) => (p) => onRim3(p, (i + 0.5) * PI5 / 5, 0.07, 0.125)), ...[0.75, 1.1].map((e) => (p) => on2(p, 0, e, 0.115)), ...[0.6, 1].map((e) => (p) => on2(p, PI5, e, 0.115))], 0.042, o.st, bb4(0, 1.1, 1.1));
  if (o.ck) put8(h, "od_helmC", MIR7((x, y, z) => mx4(A5(skull8(0.105)(x, y, z)) - 0.055, poly5([[-0.12, 0.34], [0.36, 0.34], [0.32, -0.1], [0.46, -0.34], [0.12, -0.62], [-0.12, -0.2]], z, y), -x)), [-1.12, -0.74, -0.25, 1.12, 0.44, 0.66], 0.04, o.ck, { g });
  if (o.ru) runes(h, "od_helmU", o.ru, o.nose ? 2 : 1);
  if (o.ck && o.ct) put8(h, "od_helmE", MIR7(CUT2((x, y, z) => mx4(A5(skull8(0.165)(x, y, z)) - 0.028, A5(poly5([[-0.12, 0.34], [0.36, 0.34], [0.32, -0.1], [0.46, -0.34], [0.12, -0.62], [-0.12, -0.2]], z, y) + 0.055) - 0.03), (x, y, z) => 0.12 - x, (x, y, z) => y - 0.12)), [-1.14, -0.74, -0.25, 1.14, 0.2, 0.66], 0.03, o.ct, { no: 1, g: 0.6 });
  if (o.spike) {
    const s = on2(h, 0, Q4, 0.09);
    put8(s, "od_helmT", M5(cap7([0, 0, 0], [0, 0, 0.24], 0.11, 0.025), TR7(ring7(0, 0.1, 0.045), [0, 0, 0.02], [Q4, 0, 0])), [-0.2, -0.2, -0.13, 0.2, 0.2, 0.32], 0.032, o.spike, { g: 0.7 });
  }
  if (o.nose) put8(h, "vt_helmN", INT7(0.02, SHELL7(skull8(0.095), 0, 0.05), (x, y, z) => mx4(A5(x) - 0.075 - 0.12 * (y + 0.05), z < 0 ? 1 : -1, -0.06 - y, y - 0.36) * 0.9), [-0.22, -0.15, 0.5, 0.22, 0.45, 1.22], 0.03, o.nose, { g });
  return h;
};
var jewel = (h, k, c, c22, d = 0.09) => {
  const g = onRim3(h, 0, d, 0.14);
  put8(g, k + "1", flat5([[0, 0.21], [0.15, 0.02], [0, -0.21], [-0.15, 0.02]], 0.03, 0.03), [-0.25, -0.3, -0.12, 0.25, 0.3, 0.12], 0.03, c, { g: 0.7, o: 0.018 });
  put8(g, k + "2", (x, y, z) => (A5(x) / 0.085 + A5(y) / 0.13 + A5(z) / 0.1 - 1) * 0.05 - 4e-3, [-0.16, -0.2, -0.14, 0.16, 0.2, 0.16], 0.024, c22, { g: 0.9, no: 1 });
  return g;
};
var gem4 = (p, k, w, h, c, o = {}) => put8(p, k, (x, y, z) => (A5(x) / w + A5(y) / h + A5(z) / (w * 0.8) - 1) * mn2(w, h) * 0.55 - 8e-3, [-w - 0.06, -h - 0.06, -w - 0.06, w + 0.06, h + 0.06, w + 0.06], 0.024, c, { g: 0.9, o: 0.014, ...o });
var soft2 = (c, o = {}) => ({ ...o, mat: mt2(c, 0, {}) });
var beard2 = (B, k, o) => {
  const h = o.h || E03(B), J = [], L2 = [], RJ = (i) => 0.11 - 0.014 * mx4(0, A5(i - 6) - 3), len = o.l || 1;
  for (let i = -6; i <= 6; i++) {
    const u = i / 6, a = u * 1.42, x = 0.62 * S4(a), y = -0.5 + 0.46 * A5(u) ** 2.2;
    J.push(i * i > 25 ? [S4(a) * 0.66, y, 0.26] : front2(K3, x, y, 0.02));
  }
  for (let i = 1; i < J.length; i++) L2.push(cap7(J[i - 1], J[i], RJ(i - 1), RJ(i)));
  J.forEach((p, i) => {
    const u = (i - 6) / 6, l = (0.4 - 0.16 * A5(u)) * len;
    if (i % 2 === 0 || A5(i - 6) > 3) L2.push(cap7([p[0] * 1.02, p[1] - 0.02, p[2] + 0.02], [p[0] * (1.16 - 0.22 * (len - 1)) + u * 0.06, p[1] - l, p[2] * 0.86], 0.15 - 0.016 * mx4(0, A5(i - 6) - 2), 0.018));
  });
  for (let i = 0; i < 4; i++) {
    const u = (i - 1.5) / 1.5, p = front2(K3, u * 0.36, -0.56, 0.05);
    L2.push(cap7([p[0], p[1], p[2] - 0.02], [p[0] * (1.95 - len), p[1] - (0.36 - 0.1 * A5(u)) * len, p[2] * 0.82], 0.155, 0.02));
  }
  if (o.more) L2.push(...o.more);
  put8(h, k + "B", U7(0.03, ...L2), [-0.98, -0.78 - 0.4 * len - (o.dy || 0), -0.05, 0.98, 0.12, 1.2], 0.042, o.c, soft2(o.c));
  if (o.c2) {
    const P = (o.mu || [[0.03, -0.205], [0.17, -0.215], [0.33, -0.265], [0.47, -0.235], [0.56, -0.17]]).map(([x, y]) => front2(K3, x, y, 0.055)), r = [0.045, 0.074, 0.066, 0.046, 0.016];
    put8(h, (o.mu ? k : "od_beard") + "M", MIR7(U7(0.02, ...P.slice(1).map((p, i) => cap7(P[i], p, r[i], r[i + 1])))), [-0.74, -0.4, 0.3, 0.74, 0.06, 1.18], 0.028, o.c2, soft2(o.c2, { o: 0.018 }));
  }
  return h;
};
var plait = (x, y, z, n, r, dy = 0.13) => U7(0.016, ...Array.from({ length: n }, (_, i) => ell7([x + (i & 1 ? 0.024 : -0.024), y - i * dy, z], [r - 0.01 * i, dy * 0.72, r - 0.01 * i])), cap7([x, y - n * dy + 0.02, z], [x, y - n * dy - 0.14, z], r * 0.62, 0.018));
var E3 = (o, t, f) => {
  const c = coat7(o, -9, 9);
  return (x, y, z) => mx4(A5(c(x, y, z)) - t, f(x, y, z)) * 0.9;
};
var TB = [-0.94, -0.42, -0.82, 0.94, 1.04, 1.16];
var onT = (p, a, y, o) => onF2(p, coat7(o, -9, 9), a, 0, [0, y, 0]);
var skirt2 = (y1, y0, fl2, hem = () => 0, o = 0.055, t = 0.045) => {
  const c = coat7(0, -9, 9);
  return (x, y, z) => {
    const d = c(x, mx4(y, 0.14), z) - o - fl2 * mx4(0, y1 - y);
    return mx4(d - t, -d - 0.15, y - y1, y0 - y + hem(Math.atan2(x, z))) * 0.85;
  };
};
var blds = (n, x0, y0, x1, y1, sp2, w) => MIR7(M5(...Array.from({ length: n }, (_, i) => {
  const k = i - (n - 1) / 2;
  return feather([x0, y0 - 0.02 * A5(k), k * 0.07], [x1 - 0.05 * A5(k), y1 - 0.07 * A5(k), k * sp2], [0.62, 0.78, k * 0.12], w);
})));
var bladeP = (g, k, c, c22, o = {}) => {
  const n = o.n || 5, w = o.w || 0.125, q = o.sp || 0.17;
  put8(g, k + "P", blds(n, 0.3, 0.95, 0.92, 0.56, q, w), [-1.04, 0.3, -0.56, 1.04, 1.08, 0.56], 0.034, c, { g: o.g ?? 0.7 });
  put8(g, k + "Q", blds(n - 1, 0.26, 1, 0.78, 0.8, q * 0.9, w * 0.96), [-0.94, 0.48, -0.5, 0.94, 1.12, 0.5], 0.034, c22, { g: o.g2 ?? 0.9 });
};
var pauld2 = (B, c, c22, o = {}) => {
  const g = B.torso, p = { g: o.g ?? 0.6 };
  put8(g, "od_armorP", MIR7(U7(0.03, ell7([0.47, 0.82, 0], [0.23, 0.18, 0.27]), ell7([0.54, 0.74, 0], [0.18, 0.16, 0.25]))), [-0.85, 0.45, -0.36, 0.85, 1.08, 0.36], 0.04, c, p);
  put8(g, "od_armorQ", MIR7(M5(CUT2(SHELL7(ell7([0.5, 0.6, 0], [0.265, 0.25, 0.31]), 0, 0.032), (x, y, z) => y - 0.8, (x, y, z) => 0.68 - y - 0.25 * (x - 0.5), (x, y, z) => 0.34 - x), CUT2(SHELL7(ell7([0.52, 0.5, 0], [0.285, 0.27, 0.33]), 0, 0.034), (x, y, z) => y - 0.66, (x, y, z) => 0.52 - y - 0.25 * (x - 0.5), (x, y, z) => 0.38 - x), sph7([0.56, 0.9, 0.15], 0.05), sph7([0.4, 0.93, 0.17], 0.05))), [-0.94, 0.3, -0.42, 0.94, 1.02, 0.42], 0.032, c22, p);
};
var lap = (a) => {
  const u = a / 6.2832 * 10;
  return 0.08 * (2 * A5(u - Math.round(u)));
};
var armor2 = (B, o) => {
  tuck(B);
  const g = B.torso, p = { g: o.g ?? 0.6 }, t = onT, same2 = o.sk2 === o.c2;
  put8(g, "od_armorA", coat7(0.06, 0.2, 0.88), [-0.8, 0.1, -0.7, 0.8, 1, 0.72], 0.048, o.c, { ...p, t: o.t });
  const f = skirt2(0.22, -0.155, 0, lap, 0.076, 0.05), tr = (x, y, z) => mx4(f(x, y, z), y + 0.07 - lap(Math.atan2(x, z))), X = [U7(0.02, E3(0.08, 0.035, (x, y, z) => A5(y - 0.4 + (z > 0 ? 0.12 * A5(x) : 0)) - 0.045), (x, y, z) => H6(H6(x / 1.12, z) - 0.265, y - 0.89) - 0.05)];
  if (o.em) X.push(inN(t(g, 0, 0.61, 0.085), o.em));
  if (o.k === o.c2) X.push(inN(t(g, 0, 0.2, 0.14), TR7(lathe7([[0.16, 0], [0.18, 0.035], [0.12, 0.05], [0.07, 0.1]]), [0, 0, 0], [Q4, 0, 0])));
  if (o.sk && same2) X.push(tr);
  if (o.tab) X.push((x, y, z) => mx4(E3(0.115, 0.045, () => -9)(x, mx4(y, 0.14), z) - 0, A5(A5(x) - 0.13) - 0.03, -0.27 - y + 0.5 * A5(x), y - 0.1, -z));
  for (const a of [0.42, 0.72, 1.02, 1.32, -2.4, -2, 2, 2.4]) X.push(...[a, -a].map((q) => inN(t(g, q, 0.2, 0.14), sph7([0, 0, 0], 0.042))));
  put8(g, "od_armorG" + (o.em ? "e" : "") + (same2 ? "t" : "") + (o.tab ? "b" : "") + (o.k === o.c2 ? "k" : ""), M5(...X), TB, 0.034, o.c2, { ...p, no: 1 });
  if (o.tab) put8(g, "od_armorN", (x, y, z) => mx4(E3(0.095, 0.045, () => -9)(x, mx4(y, 0.14), z), A5(x) - 0.13, -0.25 - y + 0.5 * A5(x), y - 0.12, -z), TB, 0.036, o.tab);
  if (o.sk) put8(g, "od_armorS", skirt2(0.22, -0.155, 0, lap), TB, 0.044, o.sk, { g: o.sg || 0 });
  if (o.sk2 && !same2) put8(g, "od_armorT", tr, TB, 0.038, o.sk2, { no: 1, g: 0.4 });
  put8(g, "od_armorB", E3(0.09, 0.055, (x, y, z) => A5(y - 0.2) - 0.078), [-0.9, 0.06, -0.8, 0.9, 0.34, 0.84], 0.042, o.b || brown3);
  if (o.k && o.k !== o.c2) put8(t(g, 0, 0.2, 0.14), "od_armorK", TR7(lathe7([[0.15, 0], [0.17, 0.03], [0.09, 0.1]]), [0, 0, 0], [Q4, 0, 0]), [-0.24, -0.24, -0.06, 0.24, 0.24, 0.18], 0.032, o.k, { g: 0.8 });
  if (o.p) pauld2(B, o.p, o.p2 || o.c2, o);
  return g;
};
var robe3 = (B, k, c, o = {}) => {
  tuck(B);
  const y0 = o.y0 ?? -0.13, s = skirt2(0.26, y0, o.fl ?? 0, o.hem);
  put8(B.torso, k, U7(0.03, coat7(0.055, 0.12, 0.9), s), TB, 0.046, c, { g: o.g || 0, t: o.t });
  if (o.trim) put8(B.torso, k + "h", (x, y, z) => mx4(skirt2(0.26, y0, o.fl ?? 0, o.hem, 0.074, 0.056)(x, y, z), y - y0 - 0.075 - (o.hem ? o.hem(Math.atan2(x, z)) : 0)), TB, 0.04, o.trim, { no: 1, g: 0.3 });
};
var caps = (B, c, o) => put8(B.torso, "wz_robeS", MIR7(ell7([0.45, 0.76, 0], [0.25, 0.22, 0.28])), [-0.8, 0.45, -0.38, 0.8, 1.06, 0.38], 0.042, c, o);
var collarT = (B, c, o = {}) => put8(B.torso, "wz_robeN", (x, y, z) => H6(H6(x / 1.12, z) - 0.275, (y - 0.89) * 0.8) - 0.065, [-0.5, 0.72, -0.46, 0.5, 1.04, 0.46], 0.036, c, o);
var beltT = (B, c, o = {}) => put8(B.torso, "od_armorB", E3(0.09, 0.055, (x, y, z) => A5(y - 0.2) - 0.078), [-0.9, 0.06, -0.8, 0.9, 0.34, 0.84], 0.042, c, o);
var buckle = (p, c = gold7, s = 1, o = {}) => {
  const g = G8(p, 0, 0, 0);
  g.scale.setScalar(s);
  return put8(g, "wz_robeK", SUB7(0.015, box7([0, 0, 0], [0.145, 0.125, 0.05], 0.035), box7([0, 0, 0], [0.075, 0.055, 0.2], 0.02)), [-0.21, -0.2, -0.1, 0.21, 0.2, 0.11], 0.026, c, { g: 0.7, o: 0.016, ...o });
};
var ruff = (n, R, r, y, l, op = 0.55, sq = 0.86) => U7(0.045, ...Array.from({ length: n }, (_, i) => {
  const a = PI5 + (i / (n - 1) - 0.5) * 2 * (PI5 - op), w = i & 1;
  return cap7([S4(a) * R, y, C5(a) * R * sq], [S4(a) * (R + l), y - l * (0.55 + 0.35 * w), C5(a) * (R + l) * sq], r, 0.022);
}), ...Array.from({ length: n }, (_, i) => {
  const a = PI5 + (i / (n - 1) - 0.5) * 2 * (PI5 - op);
  return sph7([S4(a) * R, y, C5(a) * R * sq], r * 0.98);
}));
var CW = (t) => 0.4 + 0.74 * t;
var cz = (x, t, u) => -0.26 - 0.28 * t + 0.42 * x * x * (1 - t * 0.68) + 0.045 * t * C5(u * PI5 * 3);
var HM = { wave: (u) => 0.05 * C5(u * PI5 * 3), rag: (u) => {
  const v = u * 3.5 + 0.25;
  return 0.2 * (2 * A5(v - Math.round(v))) + 0.05 * S4(u * 7);
} };
var capeF = (hem = "wave", th = 0.045) => (x, y, z) => {
  const t = cl8(-y / 1.42), w = CW(t), u = x / w;
  return [mx4(A5(z - cz(x, t, u)) * 0.62 - th, (A5(x) - w) * 0.8, y - 0.04, -1.32 - y + HM[hem](u)), u, t];
};
var capeN = (B) => B.cape = G8(B.torso, 0, 0.97, -0.12);
var CLO = { wave: capeS({ w1: 0.72 }), rag: capeS({ w1: 0.72, hem: (u) => -0.02 + HM.rag(u) }) };
var cape = (B, c, c22, o = {}) => {
  const h = capeN(B), hm = o.hem || "wave", S7 = CLO[hm];
  sheet(h, "od_cloak" + hm, S7, c, { g: o.g || 0, o: 0.013, t: o.t === void 0 ? FO3(c) : o.t });
  if (c22) trim(h, "od_cloakT" + hm, S7, c22, { g: o.g2 || 0, o: 0.013 }, 0.095);
  if (o.clasp) clasp(h, o.clasp, c, B.q && B.q.shirt);
  return h;
};
var nb = (x, z) => 0.8 + (z > 0 ? -0.17 * cl8(z / 0.5) * cl8(1.15 - A5(x) * 1.3) : 0.2 * cl8(-z / 0.4));
var clasp = (h, c, c22 = c, sh2 = 0) => {
  const g = h.parent;
  if (sh2) {
    const at = (a, y, o) => {
      const n = onT(g, a, y, o), p = n.position.toArray();
      g.remove(n);
      return p;
    };
    put8(g, "od_cloakM", MIR7(chain7(line([at(0, 0.7, 0.155), at(0.42, 0.79, 0.15), at(0.8, 0.93, 0.13), [0.44, 1.03, 0.06], [0.4, 1.03, -0.18], [0.24, 0.99, -0.36]]), () => 0.06)), [-0.75, 0.5, -0.6, 0.75, 1.16, 0.85], 0.038, c22);
  } else put8(g, "od_cloakN", E3(0.115, 0.05, (x, y, z) => A5(y - nb(x, z)) - 0.062), [-0.92, 0.4, -0.8, 0.92, 1.1, 0.86], 0.04, c22);
  const k = onT(g, 0, sh2 ? 0.7 : 0.63, sh2 ? 0.18 : 0.15);
  if (sh2) k.scale.setScalar(0.9);
  put8(k, "od_cloakK", U7(0.02, cap7([0, 0, -0.02], [-0.11, -0.24, -0.01], 0.045, 0.06), cap7([0, 0, -0.02], [0.11, -0.22, -0.01], 0.045, 0.06)), [-0.24, -0.36, -0.12, 0.24, 0.1, 0.1], 0.03, c22);
  return put8(k, "od_cloakC", ell7([0, 0, 0.02], [0.115, 0.115, 0.075]), [-0.18, -0.18, -0.1, 0.18, 0.18, 0.15], 0.03, c, { g: 0.8 });
};
var capeAt = (h, y, x = 0) => onS(h, CLO.wave, x, y);
var FR = [[0.04, 6, 0.36], [0.18, 7, 0.42], [0.33, 8, 0.46], [0.49, 9, 0.5], [0.66, 10, 0.5]];
var feather = (a, b, n, w) => {
  const d = [0, 1, 2].map((i) => b[i] - a[i]), l = H6(...d), e = d.map((v) => v / l), g = [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]], m = H6(...g), L2 = g.map((v) => v / m), N = [L2[1] * e[2] - L2[2] * e[1], L2[2] * e[0] - L2[0] * e[2], L2[0] * e[1] - L2[1] * e[0]];
  return (x, y, z) => {
    const X = x - a[0], Y2 = y - a[1], Z2 = z - a[2], s = (X * e[0] + Y2 * e[1] + Z2 * e[2]) / l, c = X * L2[0] + Y2 * L2[1] + Z2 * L2[2], h = X * N[0] + Y2 * N[1] + Z2 * N[2], W = w * mn2(1, 0.55 + s * 1.5) * Math.pow(mx4(0, 1 - cl8(s) ** 2.4), 0.8);
    const o = mx4(s - 1, -s) * l;
    if (o > 0.12 || A5(c) > w + 0.12 || A5(h) > 0.2) return mx4(o, A5(c) - w, A5(h) - 0.08);
    return mx4(o, A5(c) - W, A5(h) - 0.022 - 0.05 * mx4(0, 1 - A5(c) / (W + 1e-3))) * 0.62;
  };
};
var PL = (c) => ({ k: "feather", on: "cape", x: 0.13, y: 0.24, c: dk(c, 1.6), a: 0.75 });
var plume = (B, o) => {
  const h = capeN(B), R = [[], []], Qs = [], w = o.w || 1, J = o.j || 0, rnd = (i) => {
    const v = S4(i * 127.1 + 3) * 43758.5;
    return v - Math.floor(v) - 0.5;
  };
  const at = (u, t, off2) => {
    const x = u * CW(t), q = cl8(t);
    return [x, -1.42 * t, cz(x, q, u) - off2];
  };
  let id = 0;
  FR.forEach(([t, n0, l], r) => {
    const n = Math.round(n0 * (o.n || 1));
    for (let i = 0; i < n; i++) {
      id++;
      const u = ((i + 0.5) / n * 2 - 1) * 0.95, L2 = l * (o.l || 1) * (1 + J * rnd(id)), t22 = t + L2 / 1.42, a = at(u, t, 0.02 + 0.012 * (4 - r)), b = at(u * (1 + 0.05 * r) + J * 0.1 * rnd(id + 50), t22, 0.085 + 0.012 * (4 - r)), nn = [u * 0.45, 0.15, -1];
      R[r & 1].push(feather(a, b, nn, CW(t + 0.1) / n * 1.32 * w));
      if (o.q) {
        const g = (k, e) => [0, 1, 2].map((m) => a[m] + (b[m] - a[m]) * k + (m === 2 ? -e : 0));
        Qs.push(cap7(g(0.18, 0.066), g(0.88, 0.06), 0.03, 0.018));
      }
    }
  });
  const D = [-1.4, -1.52, -0.9, 1.4, 0.12, 0.35], f = capeF("wave", 0.03);
  put8(h, o.k + "A", M5(...R[1], (x, y, z) => mx4(f(x, y, z)[0], -1.1 - y)), D, o.h || 0.036, o.c, { t: PL(o.c) });
  put8(h, o.k + "B", M5(...R[0]), D, o.h || 0.036, o.c2, { t: PL(o.c2) });
  if (o.q) put8(h, o.k + "Q", M5(...Qs), D, 0.027, o.q, { no: 1 });
  return h;
};
var cutF = (x, y, z) => -0.135 - y;
var boot2 = (t, s, o) => {
  const g = G8(t, 0, 0, 0), p = { g: o.g ?? 0.2 };
  put8(g, "od_bootsA", CUT2(U7(0.09, ell7([0, -0.01, 0.2], [0.205, 0.165, 0.3]), ell7([0, 0, -0.02], [0.175, 0.16, 0.21]), cap7([0, 0.06, -0.01], [0, 0.12, -0.01], 0.185)), cutF), [-0.28, -0.2, -0.3, 0.28, 0.36, 0.58], 0.036, o.c, p);
  put8(g, "od_bootsS", (x, y, z) => mx4(U7(0.08, (x2, y2, z2) => H6(x2 / 0.235, (z2 - 0.18) / 0.36) * 0.26 - 0.26, (x2, y2, z2) => H6(x2 / 0.205, (z2 + 0.03) / 0.225) * 0.215 - 0.215)(x, y, z), A5(y + 0.115) - 0.035) * 0.9, [-0.32, -0.2, -0.34, 0.32, -0.02, 0.62], 0.034, o.sole || dark3, { no: 1 });
  const hh = o.h ?? 0.22;
  if (hh > 0.1) put8(g, "od_bootsL" + hh, lathe7([[0.2, 0.04], [0.212, hh], [0.1, hh], [0.1, 0.04]]), [-0.28, -0.02, -0.28, 0.28, hh + 0.07, 0.28], 0.036, o.shaft || o.c, p);
  if (o.cuff) put8(g, "od_bootsC" + hh, lathe7([[0.225, hh - 0.06], [0.24, hh + 0.02], [0.225, hh + 0.05], [0.12, hh + 0.05], [0.12, hh - 0.06]]), [-0.32, hh - 0.13, -0.32, 0.32, hh + 0.12, 0.32], 0.034, o.cuff, { g: o.cg || 0 });
  if (o.fur) put8(g, "vk_bootsF" + hh, U7(0.03, ...Array.from({ length: 9 }, (_, i) => {
    const a = i / 9 * 2 * PI5;
    return cap7([S4(a) * 0.155, hh + 0.02, C5(a) * 0.155], [S4(a) * 0.275, hh - 0.12 - 0.03 * (i & 1), C5(a) * 0.275], 0.085, 0.018);
  })), [-0.36, hh - 0.22, -0.36, 0.36, hh + 0.16, 0.36], 0.036, o.fur);
  if (o.toe) put8(g, "od_bootsT", CUT2(OFF7(ell7([0, -0.01, 0.2], [0.205, 0.165, 0.3]), 0.018), cutF, (x, y, z) => 0.3 - z), [-0.28, -0.2, 0.2, 0.28, 0.22, 0.58], 0.032, o.toe, { no: 1, g: 0.7 });
  if (o.strap) put8(g, "od_bootsR", CUT2(OFF7(U7(0.09, ell7([0, -0.01, 0.2], [0.205, 0.165, 0.3]), cap7([0, 0.06, -0.01], [0, 0.12, -0.01], 0.185)), 0.02), (x, y, z) => A5(z * 0.62 + y * 0.78 - 0.17) - 0.04, (x, y, z) => -0.02 - y), [-0.3, -0.1, -0.12, 0.3, 0.36, 0.5], 0.03, o.strap, { no: 1 });
  if (o.buckle) {
    const b = G8(g, 0, 0.125, 0.215);
    b.rotation.x = -0.75;
    buckle(b, o.buckle, 0.62);
  }
  return g;
};
var bent2 = (P, R, t, r) => (x, y, z) => {
  const q = H6(x, z), a = poly5(P, Math.atan2(x, z) * R, y), b = A5(q - R) - t;
  return (H6(mx4(a, 0), mx4(b, 0)) + mn2(mx4(a, b), 0) - r) * 0.9;
};
var shin2 = (g, c, c22, k, cg) => {
  const P = (q) => [[-0.2, 0.24], [-0.11, 0.27], [0, 0.37], [0.11, 0.27], [0.2, 0.24], [0.17, 0.05], [0, -0.05], [-0.17, 0.05]].map(([a, b]) => [a * q, (b - 0.13) * q + 0.13]);
  put8(g, "od_bootsP", bent2(P(1), 0.245, 0.012, 0.03), [-0.36, -0.18, -0.1, 0.36, 0.48, 0.38], 0.03, c, { g: 0.7 });
  put8(g, "od_bootsQ", bent2(P(0.62), 0.272, 0.01, 0.014), [-0.32, -0.14, -0.05, 0.32, 0.42, 0.38], 0.026, c22, { g: cg ?? 0.5, no: 1 });
  if (k) put8(g, "od_bootsD", bent2([[0, 0.24], [0.055, 0.14], [0, 0.04], [-0.055, 0.14]], 0.295, 0.012, 0.016), [-0.16, -0.05, 0.12, 0.16, 0.31, 0.4], 0.024, k, { g: 0.9, no: 1 });
};
var wraps2 = (t, c, k = "lk_wrapsA") => put8(t, k, (x, y, z) => {
  const a = Math.atan2(x, z);
  let d = 9;
  for (let i = 0; i < 4; i++) d = mn2(d, H6((H6(x, z) - 0.18 - 4e-3 * i) * 0.8, y - 0.03 - 0.08 * i - 0.022 * S4(a + i * 2)) - 0.05);
  return d * 0.9;
}, [-0.3, -0.06, -0.3, 0.3, 0.42, 0.3], 0.03, c);
var bracers = (B, c, c22, f, o = {}) => {
  const a = G8(B.grip, 0, -0.02, -0.3), n = G8(B["hand" + -B.side], 0, 0.02, 0);
  a.rotation.x = -Q4;
  for (const [p, q] of [[a, 1], [n, 1.196]]) {
    const m = G8(p, 0, 0, 0);
    m.scale.setScalar(q);
    put8(m, "od_spearA", lathe7([[0.185, 0], [0.215, 0.26], [0.12, 0.26], [0.12, 0]]), [-0.3, -0.08, -0.3, 0.3, 0.34, 0.3], 0.036, c, { g: o.g ?? 0.5 });
    put8(m, "od_spearE", M5(ring7(0.01, 0.185, 0.045), ring7(0.25, 0.21, 0.045), ...[0, 1, 2, 3].map((i) => TR7(rune1(3, 0.062, 0.022), [S4(i * Q4) * 0.212, 0.13, C5(i * Q4) * 0.212], [0, i * Q4, 0]))), [-0.32, -0.08, -0.32, 0.32, 0.34, 0.32], 0.034, c22, { g: 0.7, no: 1 });
    if (f) f(m);
  }
};
var glove = (B, q, c) => {
  if (q && q.gloves) return;
  const m = mt2(c), v = m.uniforms, L2 = [];
  B.grip.parent.traverse((o) => o.isMesh && L2.push(o));
  B["hand" + -B.side].traverse((o) => o.isMesh && L2.push(o));
  for (const o of L2) if (o.material.uniforms) for (const k of ["uC", "uS", "uL"]) o.material.uniforms[k].value = v[k].value;
  m.dispose();
};
var free = (B) => {
  const g = G8(B["hand" + -B.side], 0, -0.26, 0.06);
  g.scale.setScalar(1.15);
  return g;
};
I7.od_helm = (B) => {
  const h = helm(B, { c: "#46527a", c2: gold7, ck: "#46527a", t: HM_("#46527a"), spike: gold7, ru: "#7a4a08", ct: gold7 });
  jewel(h, "od_helmJ", gold7, "#35b8ff");
  put8(h, "od_helmX", M5(...[-4, -3, -2, -1, 1, 2, 3, 4].map((i) => inN(onRim3(h, i * 0.36, 0.24, 0.115), (x, y, z) => mx4(A5(x) / 0.09 + A5(y - 0.04) / (0.3 - 0.03 * A5(i)) - 1, A5(z) / 0.05 - 1 + A5(x) * 4) * 0.05))), [-1.12, 0.05, -1, 1.12, 0.95, 1.14], 0.03, gold7, { g: 0.9 });
};
I7.od_patch = (B) => {
  const h = B.head, s = skull8(0.03, "eyes"), x0 = -0.31;
  put8(h, "od_patchS", hol22(CUT2(s, (x, y, z) => A5(y - 0.12 - 0.8 * (x + 0.31)) * 0.78 - 0.032)), [-0.98, -0.62, -0.98, 0.98, 1.1, 0.98], 0.034, dark3, { o: 0.014 });
  put8(h, "od_patchP", CUT2(skull8(0.06, "eyes"), (x, y, z) => -K3(x, y, z) - 0.05, (x, y, z) => -z, (x, y, z) => {
    const X = (x - x0) / 0.2, Y2 = (y - 0.085) / 0.215;
    return (H6(X, Y2) - 1) * 0.2;
  }), [-0.68, -0.35, 0.2, 0.05, 0.4, 1], 0.034, brown3, { g: 0.3 });
  const g = onF2(h, skull8(0.066, "eyes"), -0.42, 0.1);
  put8(g, "od_patchG", ell7([0, 0, 0], [0.065, 0.065, 0.035]), [-0.14, -0.14, -0.09, 0.14, 0.14, 0.09], 0.026, gold7, { g: 0.8, no: 1 });
};
function hol22(f) {
  return (x, y, z) => mx4(f(x, y, z), -K3(x, y, z) - 0.05);
}
I7.od_patch.see = 1;
I7.od_beard = (B) => {
  const h = beard2(B, "od_beard", { c: "#b4bdd0", c2: "#cfd6e4", l: 1.25, dy: 0.55, more: [plait(0, -1, 0.62, 3, 0.135)] });
  put8(h, "od_beardP", MIR7(plait(0.34, -0.8, 0.6, 2, 0.095, 0.12)), [-0.52, -1.28, 0.42, 0.52, -0.62, 0.78], 0.036, "#cfd6e4", soft2("#cfd6e4"));
  put8(h, "od_beardG", M5(TR7(ring7(0, 0.075, 0.045), [0, -1.33, 0.62]), MIR7(TR7(ring7(0, 0.06, 0.036), [0.34, -1, 0.6]))), [-0.48, -1.44, 0.44, 0.48, -0.9, 0.78], 0.028, gold7, { g: 0.8 });
};
var raven = (p, s) => {
  const g = G8(p, s * 1.02, 1.1, 0.2);
  g.rotation.set(0, s * 0.85, -s * 0.14);
  g.scale.setScalar(1.22);
  put8(g, "od_armorR", U7(0.05, ell7([0, 0.1, 0], [0.145, 0.21, 0.17]), sph7([0, 0.35, 0.07], 0.125), TR7(ell7([0, 0, 0], [0.1, 0.24, 0.06]), [0, -0.1, -0.17], [0.55, 0, 0]), MIR7(ell7([0.12, 0.08, -0.04], [0.05, 0.19, 0.14]))), [-0.24, -0.42, -0.42, 0.24, 0.55, 0.28], 0.036, "#3a3f63", { g: 0.4 });
  put8(g, "od_armorV", cap7([0, 0.34, 0.17], [0, 0.3, 0.35], 0.055, 0.012), [-0.12, 0.2, 0.06, 0.12, 0.45, 0.42], 0.026, "#ffb03a", { o: 0.014 });
  put8(g, "od_armorY", MIR7(sph7([0.085, 0.385, 0.135], 0.034)), [-0.15, 0.3, 0.06, 0.15, 0.46, 0.2], 0.02, "#ffffff", { no: 1 });
};
I7.od_armor = (B) => {
  armor2(B, { c: "#5a6788", c2: gold7, sk: "#25407c", sk2: gold7, b: brown3, k: gold7, t: SCL("#5a6788"), em: emb, tab: "#25407c" });
  bladeP(B.torso, "od_armor3", gold7, "#4a567a", { n: 4, w: 0.165, sp: 0.2, g: 0.9, g2: 0.6 });
  for (const s of [-1, 1]) raven(B.torso.parent, s);
};
var emb = U7(4e-3, MIR7(M5(...[[0.4, 0.24], [0.4, 0.1], [0.31, -0.04]].map(([x, y], i) => feather([0.05, -0.01 - 0.04 * i, 0], [x, y, -0.03 - 0.22 * x], [0.3, 0, 1], 0.07)))), flat5([[0, 0.12], [0.1, 0], [0, -0.26], [-0.1, 0]], 0.03, 0.02));
I7.od_cloak = (B) => {
  const h = cape(B, "#2c4f96", "#7fa6e0", { clasp: gold7 });
  furC(h, "#8a90a3");
  const g = capeAt(h, -0.72);
  const sp2 = (X, Y2, R, n, s) => chain7(Array.from({ length: 26 }, (_, i) => {
    const a = i / 25 * 2 * PI5 * n, r = 0.035 + R * i / 25;
    return [X + s * S4(a) * r, Y2 + C5(a) * r, -0.12 * X * X];
  }), (t) => 0.026 + 0.018 * S4(t * PI5));
  put8(g, "od_cloakE", M5(sp2(0, 0.06, 0.21, 1.75, 1), TR7(tor7([0, 0, 0], 0.33, 0.028), [0, 0.06, 0], [Q4, 0, 0]), ...[-1, 1].map((s) => sp2(s * 0.52, -0.3, 0.1, 1.4, s)), sp2(0, -0.4, 0.07, 1.3, 1)), [-0.8, -0.56, -0.1, 0.8, 0.46, 0.2], 0.026, "#a9c6ff", { no: 1 });
};
var furC = (h, c) => put8(h, "od_cloakF", ruff(15, 0.34, 0.13, 0, 0.27), [-0.8, -0.34, -0.7, 0.8, 0.22, 0.62], 0.044, c);
I7.od_boots = (t, s) => {
  const g = boot2(t, s, { c: "#6b3f28", h: 0.28, cuff: "#8a5a36" });
  shin2(g, "#aab6d0", gold7, "#35b8ff");
};
I7.od_spear = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  h.scale.setScalar(0.84);
  stick3(h, "od_spearH", -0.95, 1.12, 0.066, brown3);
  put8(h, "od_spearW", M5(ring7(-0.8, 0.05, 0.055), ring7(0.36, 0.05, 0.05), ring7(0.92, 0.05, 0.055), cap7([0, -0.98, 0], [0, -1.12, 0], 0.085, 0.02)), [-0.17, -1.22, -0.17, 0.17, 1.05, 0.17], 0.032, gold7, { g: 0.7, no: 1 });
  put8(h, "od_spearB", blade2([[-0.08, 1.06], [-0.2, 1.12], [-0.38, 1.36], [-0.21, 1.3], [-0.13, 1.38], [-0.25, 1.66], [0, 2.32], [0.25, 1.66], [0.13, 1.38], [0.21, 1.3], [0.38, 1.36], [0.2, 1.12], [0.08, 1.06]], 0.1), [-0.48, 0.96, -0.18, 0.48, 2.42, 0.18], 0.036, "#ffc93a", { g: 0.7 });
  put8(h, "od_spearR", M5(flat5([[0, 2.1], [0.085, 1.68], [0, 1.46], [-0.085, 1.68]], 0.108, 0.012), flat5([[0, 1.3], [0.07, 1.2], [0, 1.1], [-0.07, 1.2]], 0.125, 0.012)), [-0.16, 1.02, -0.2, 0.16, 2.18, 0.2], 0.03, "#7fe6ff", { g: 0.5, no: 1 });
  bracers(B, "#7a4a2c", gold7);
};
I7.lk_helm = (B) => {
  const h = B.head;
  put8(h, "od_helmA", bowl3(0.07), bb4(0, 1.04), 0.05, "#3d2314", { g: 0.4, t: { k: "quilt", on: "round", x: RN(12), y: 0.2, c: "#000", a: 0.8 } });
  put8(h, "lk_helmR", U7(2e-3, ...[0, 1, 2].map((i) => over3(0.1, 0.036, i * PI5 / 3))), bb4(0.1, 1.06, 1.06), 0.034, "#a8701c", { no: 1, g: 0.8 });
  put8(h, "od_helmB", belt4(0.125, 0.07, 0.105), bb4(-0.02, 0.52, 1.08), 0.042, "#6b3418", { g: 0.4 });
  dots(h, "lk_helmS", Array.from({ length: 10 }, (_, i) => (p) => onRim3(p, (i + 0.5) * PI5 / 5, 0.07, 0.125)), 0.045, gold7, bb4(0, 0.6, 1.1));
  jewel(h, "od_helmJ", "#c98a2a", "#3fe07a");
  for (const s of [-1, 1]) {
    const g = G8(h, s * 0.8, 0.42, 0.04);
    g.scale.x = s;
    const P = [[-0.1, 0.05, 0], [0.2, 0.24, -0.02], [0.5, 0.22, 0.02], [0.66, 0, 0.1], [0.56, -0.22, 0.2], [0.36, -0.24, 0.3]];
    put8(g, "lk_helmH", horn3(P, 0.195, 0.01), [-0.35, -0.36, -0.26, 0.86, 0.5, 0.42], 0.04, "#b8955a", { g: 0.4 });
    put8(g, "lk_helmT", M5(...[4, 8, 12, 16].map((i) => {
      const L2 = line(P, 5), p = L2[i], q = L2[i + 1], r = 0.195 - 0.17 * i / 25 + 0.012, d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], n = H6(...d), e = 0.016 / n;
      return cap7(p.map((v, j) => v - d[j] * e), p.map((v, j) => v + d[j] * e), r - 0.01);
    })), [-0.3, -0.36, -0.26, 0.86, 0.5, 0.42], 0.03, "#5a3a1c", { no: 1 });
  }
};
I7.lk_tunic = (B) => {
  const g = B.torso;
  robe3(B, "lk_tunicA", "#0f5a34", { y0: -0.09, hem: lap, trim: "#d99a34", t: BR2("#e0a83c", 0.3, 0.46, { x: RN(12) }) });
  put8(g, "lk_tunicU", skirt2(0.1, -0.17, 0, (a) => 0.05 * S4(a * 7), 0.02, 0.05), TB, 0.046, "#43207a");
  beltT(B, "#3d2010");
  buckle(onT(g, 0, 0.2, 0.14), gold7, 1.1);
  put8(g, "lk_tunicX", E3(0.075, 0.035, (x, y, z) => mx4(A5(y - 0.52 + 0.95 * x * (z > 0 ? 1 : -1)) * 0.72 - 0.06, A5(y - 0.52) - 0.36)), TB, 0.038, "#6b3520", { no: 1 });
  put8(g, "lk_tunicF", ruff(13, 0.36, 0.135, 0.84, 0.24, 0.35), [-0.82, 0.42, -0.72, 0.82, 1.06, 0.72], 0.044, "#c8621c");
  bladeP(g, "od_armor3", "#c98412", "#43207a", { n: 4, w: 0.165, sp: 0.2, g: 0.9, g2: 0.4 });
  for (const [a, k] of [[-0.62, 1], [-0.95, 0.85]]) {
    const p = onT(g, a, 0.03, 0.17);
    p.rotation.x = 0;
    p.scale.setScalar(k);
    put8(p, "lk_tunicG", U7(0.03, sph7([0, -0.03, 0], 0.125), cap7([0, 0.08, 0], [0, 0.14, 0], 0.055)), [-0.2, -0.22, -0.2, 0.2, 0.26, 0.2], 0.03, "#5dff8a", { g: 0.9 });
    put8(p, "lk_tunicC", cap7([0, 0.17, 0], [0, 0.21, 0], 0.06), [-0.13, 0.06, -0.13, 0.13, 0.33, 0.13], 0.026, "#a8662c", { no: 1 });
  }
};
I7.lk_tunic.sleeve = "#0f5a34";
I7.lk_wraps = (t) => {
  wraps2(t, "#a9794a");
  put8(t, "lk_wrapsB", TR7(ring7(0, 0.205, 0.026, 1, 1), [0, 0.17, 0], [0.42, 0, 0.3]), [-0.3, 0, -0.3, 0.3, 0.34, 0.3], 0.026, "#6b4326", { no: 1 });
};
I7.lk_wraps.foot = 1;
var DG2 = [[-0.1, 0.24], [-0.13, 0.55], [-0.06, 0.88], [0.16, 1.22], [0.1, 0.86], [0.14, 0.55], [0.1, 0.24]];
var dag = (h) => {
  put8(h, "lk_daggerF", U7(0.05, ...[[0.22, 0.55, 0.4, 0.86, 0.085], [0.28, 0.8, 0.38, 1.14, 0.085], [0.22, 1.02, 0.24, 1.42, 0.085], [-0.22, 0.45, -0.34, 0.76, 0.08], [-0.2, 0.72, -0.26, 1.08, 0.08], [-0.06, 1.05, -0.04, 1.34, 0.07]].map(([a, b, c, d, q]) => chain7(line([[a * 0.7, b - 0.12, 0], [a, b, 0], [c, (b + d) / 2, 0.02], [c * 0.86, d, 0]]), (t) => q * (1 - t * 0.85)))), [-0.46, 0.28, -0.12, 0.52, 1.52, 0.14], 0.03, "#2fe06a", { o: 0.012, g: 0.2 });
  put8(h, "lk_daggerB", blade2(DG2, 0.08), [-0.24, 0.16, -0.15, 0.26, 1.32, 0.15], 0.034, "#dff5ec", { g: 0.6 });
  put8(h, "lk_daggerE", flat5([[-0.04, 0.36], [-0.055, 0.6], [0.01, 0.86], [0.075, 0.98], [0.045, 0.8], [0.045, 0.56], [0.04, 0.36]], 0.085, 0.012), [-0.14, 0.28, -0.15, 0.16, 1.08, 0.15], 0.028, "#3fe07a", { no: 1, g: 0.4 });
  put8(h, "lk_daggerG", U7(0.04, MIR7(chain7([[0, 0.22, 0], [0.15, 0.22, 0], [0.25, 0.3, 0]], () => 0.062)), sph7([0, -0.33, 0], 0.105)), [-0.36, -0.5, -0.17, 0.36, 0.42, 0.17], 0.032, gold7, { g: 0.7 });
  stick3(h, "lk_daggerH", -0.28, 0.16, 0.08, "#6b3520");
};
I7.lk_dagger = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  h.scale.setScalar(1.08);
  dag(h);
  const f = free(B);
  f.rotation.x = 1.45;
  f.scale.setScalar(0.95);
  dag(f);
  bracers(B, "#4f7a4a", "#c98a2a");
};
I7.vk_helm = (B) => {
  const h = helm(B, { c: "#62729f", c2: gold7, ck: "#62729f", t: SCL("#62729f", { x: RN(12), y: 0.17, a: 0.8 }), spike: gold7, ru: "#8a5a10", ct: gold7 });
  jewel(h, "od_helmJ", gold7, "#58c8ff");
  for (const s of [-1, 1]) {
    const g = G8(h, s * 0.88, 0.36, -0.02);
    g.scale.set(s * 0.94, 1, 1);
    g.rotation.y = s * 0.12;
    put8(g, "vk_helmW", M5(wing(0.86, 0.05, 0.06), wing(0.98, -0.04, 0)), [-0.18, -0.2, -0.18, 0.95, 1.34, 0.22], 0.033, "#dde3f3", { o: 0.022 });
    put8(g, "vk_helmD", ell7([0.05, 0.03, 0.12], [0.12, 0.12, 0.07]), [-0.12, -0.14, 0, 0.22, 0.2, 0.24], 0.03, gold7, { g: 0.7 });
    const b = G8(h, s * 0.86, -0.2, 0.4);
    put8(b, "vk_helmB", plait(0, -0.22, 0, 5, 0.125, 0.15), [-0.2, -1.24, -0.2, 0.2, 0, 0.2], 0.038, "#b0672c");
    put8(G8(b, -0.05, -0.96, -0.12), "vk_helmD", ell7([0.05, 0.03, 0.12], [0.12, 0.12, 0.07]), [-0.12, -0.14, 0, 0.22, 0.2, 0.24], 0.03, gold7, { g: 0.7 });
  }
};
var scal = (o, y1, y0, n, f) => E3(o, 0.036, (x, y, z) => {
  const v = Math.atan2(x, z) / 6.2832 * n + f;
  return mx4(y - y1, y0 - y + 0.085 * (1 - Math.sqrt(mx4(0, 1 - 4 * (v - Math.round(v)) ** 2))));
});
I7.vk_armor = (B) => {
  const g = armor2(B, { c: "#8393bb", c2: gold7, sk: "#cfd5e6", sk2: gold7, b: brown3, k: gold7, t: SCL("#8393bb"), em: emb, tab: "#cfd5e6" });
  bladeP(g, "fy_armor", "#7f90b8", gold7, {});
  put8(g, "vk_armorS", scal(0.082, 0.44, 0.27, 16, 0), TB, 0.036, "#7384ac", { g: 0.6, no: 1 });
  put8(g, "vk_armorV", scal(0.1, 0.52, 0.36, 16, 0.5), TB, 0.036, "#a9b8d8", { g: 0.6, no: 1 });
};
I7.vk_cape = (B) => {
  const h = cape(B, "#d3d9e8", gold7, { clasp: gold7, g2: 0.5 });
  const g = capeAt(h, -0.6);
  put8(g, "vk_capeW", U7(4e-3, MIR7(M5(...[[0.66, 0.4], [0.7, 0.2], [0.62, 0.02], [0.48, -0.12]].map(([x, y], i) => feather([0.05, 0.02 - 0.05 * i, 0], [x, y, 0.1 * x], [0, 0, 1], 0.09)))), flat5([[0, 0.24], [0.12, 0.02], [0, -0.42], [-0.12, 0.02]], 0.03, 0.02)), [-0.8, -0.5, -0.12, 0.8, 0.54, 0.22], 0.032, gold7, { g: 0.7, no: 1 });
  const m = capeAt(h, -1.22);
  put8(m, "vk_capeD", M5(...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => feather([i * 0.215, 0, 0.03 - 88e-4 * i * i], [i * 0.235, 0.24 - 0.02 * A5(i), 0.03 - 88e-4 * i * i], [0, 0, 1], 0.075))), [-1.08, -0.1, -0.12, 1.08, 0.34, 0.22], 0.03, gold7, { no: 1, g: 0.6 });
  put8(h, "vk_capeN", ruff(9, 0.36, 0.1, 0, 0.1), [-0.62, -0.2, -0.55, 0.62, 0.18, 0.5], 0.042, "#b9c2d8");
};
I7.vk_boots = (t, s) => boot2(t, s, { c: "#8a5230", h: 0.26, fur: "#f0e4cf", strap: "#5a3420" });
var shield = (p, k, c, c22) => {
  put8(p, k + "A", TR7(lathe7([[0.4, -0.04], [0.46, 0], [0.4, 0.05], [0.2, 0.09]]), [0, 0, 0], [Q4, 0, 0]), [-0.54, -0.54, -0.12, 0.54, 0.54, 0.18], 0.042, c, { t: WD(c, { on: "flat", x: 0.16, y: 0.2 }) });
  put8(p, k + "R", TR7(tor7([0, 0, 0], 0.45, 0.055), [0, 0, 0], [Q4, 0, 0]), [-0.56, -0.56, -0.12, 0.56, 0.56, 0.12], 0.036, c22, { g: 0.7 });
  put8(p, k + "B", ell7([0, 0, 0.07], [0.14, 0.14, 0.12]), [-0.2, -0.2, -0.1, 0.2, 0.2, 0.26], 0.032, c22, { g: 0.8 });
};
I7.vk_sword = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  put8(h, "vk_swordB", blade2([[-0.15, 0.3], [-0.15, 1.28], [0, 1.62], [0.15, 1.28], [0.15, 0.3]], 0.085), [-0.25, 0.22, -0.15, 0.25, 1.72, 0.15], 0.034, "#e6eefc", { g: 0.7 });
  put8(h, "vk_swordF", flat5([[-0.03, 0.42], [0.03, 0.42], [0.03, 1.18], [-0.03, 1.18]], 0.08, 0.012), [-0.1, 0.34, -0.15, 0.1, 1.28, 0.15], 0.028, "#9fb0d0", { no: 1 });
  put8(h, "vk_swordG", U7(0.05, MIR7(cap7([0.05, 0.25, 0], [0.3, 0.32, 0], 0.075, 0.05)), sph7([0, 0.26, 0], 0.11), sph7([0, -0.36, 0], 0.115)), [-0.42, -0.52, -0.18, 0.42, 0.44, 0.18], 0.034, gold7, { g: 0.7 });
  stick3(h, "vk_swordH", -0.28, 0.18, 0.085, brown3);
  bracers(B, "#c3cfe6", gold7);
  const n = G8(B["hand" + -B.side], -B.side * 0.2, -0.16, 0.1);
  n.rotation.y = -B.side * 0.05;
  n.scale.setScalar(1.12);
  shield(n, "vk_swordQ", "#a8662c", silver3);
  put8(n, "vk_swordW", TR7(M5(MIR7(U7(0.01, chain7([[0.17, -0.05, 0], [0.27, 0.02, 0], [0.34, 0.14, -0.02]], (t) => 0.05 - 0.02 * t), chain7([[0.16, -0.11, 0], [0.27, -0.08, 0], [0.36, 0.02, -0.02]], (t) => 0.045 - 0.02 * t), chain7([[0.13, -0.16, 0], [0.24, -0.17, 0], [0.34, -0.1, -0.02]], (t) => 0.04 - 0.02 * t)))), [0, 0.02, 0.085]), [-0.46, -0.3, 0, 0.46, 0.26, 0.18], 0.026, gold7, { g: 0.6, no: 1 });
};
I7.fy_crown = (B) => {
  const h = B.head, br = "#a9741c", tw = (x, y, z) => {
    const a = Math.atan2(x, z), q = skull8(0.045)(x, y, z), c = 0.36 + 0.06 * z - 0.05 * mx4(0, z - 0.6);
    return mn2(H6(q - 0.022 * C5(a * 13), y - c - 0.04 * S4(a * 13)), H6(q + 0.022 * C5(a * 13), y - c + 0.04 * S4(a * 13))) * 0.75 - 0.032;
  };
  const j = onRim3(h, 0, 0.13, 0.1), pk = [-2, -1, 1, 2].map((i) => inN(onRim3(h, i * 0.34, 0.19, 0.085), (x, y, z) => mx4(A5(x) / (0.075 - 0.01 * A5(i)) + A5(y - 0.05) / (0.26 - 0.055 * A5(i)) - 1, A5(z) / 0.05 - 1 + A5(x) * 4) * 0.05));
  put8(h, "fy_crownA", M5(tw, ...pk), [-1.04, 0.08, -1.04, 1.04, 0.86, 1.12], 0.03, "#7d88a8", { g: 0.9, o: 0.018 });
  gem4(j, "fy_crownG", 0.1, 0.2, "#0fae6a");
  for (const s of [-1, 1]) {
    const g = G8(h, s * 0.86, 0.38, 0.12);
    g.rotation.y = -s * 0.45;
    g.rotation.z = -s * 0.1;
    g.scale.set(s * 0.8, 0.8, 0.9);
    const F = (L2, n, z, w) => L2.map(([a, l, x, y]) => feather([x, y, z], [x + C5(a) * l, y + S4(a) * l, z], [0, 0, 1], w));
    put8(g, "fy_crownW", M5(...F([[1.5, 1.1, 0, 0.05], [1.25, 1.02, 0.03, 0.03], [1, 0.9, 0.06, 0], [0.74, 0.74, 0.08, -0.03]], 1, 0, 0.105)), [-0.18, -0.2, -0.12, 0.86, 1.26, 0.14], 0.03, "#6a4224", { o: 0.018 });
    put8(g, "fy_crownV", M5(...F([[1.42, 0.66, 0, 0.04], [1.08, 0.6, 0.04, 0.02], [0.76, 0.5, 0.07, -0.02]], 1, 0.07, 0.095)), [-0.14, -0.16, -0.04, 0.56, 0.82, 0.2], 0.028, "#e2c79a", { o: 0.016 });
    put8(g, "fy_crownD", (x, y, z) => (A5(x - 0.05) / 0.13 + A5(y - 0.02) / 0.17 + A5(z - 0.1) / 0.12 - 1) * 0.07, [-0.12, -0.2, -0.06, 0.24, 0.24, 0.26], 0.026, br, { g: 0.9 });
  }
};
I7.fy_crown.hair = 1;
var N02 = (B) => {
  const h = G8(B.torso.parent, 0, 0, 0);
  h.scale.set(...BODY4.torso);
  return h;
};
var NY = (z) => 1.03 - 0.5 * mx4(0, z);
var cord2 = (o, r, d = 0) => (x, y, z) => H6(BODYF2(x, y, z) - o, (y + d - NY(z)) * 0.9) * 0.85 - r;
var pt2 = (a, o, d = 0) => {
  let r = 0.2;
  for (let i = 0; i < 60; i++) {
    const z = C5(a) * r, x = S4(a) * r, q = BODYF2(x, NY(z) - d, z) - o;
    if (q > -1e-3) break;
    r += mx4(4e-3, -q * 0.6);
  }
  return [S4(a) * r, NY(C5(a) * r) - d, C5(a) * r];
};
var NB = [-0.74, 0.3, -0.64, 0.74, 1.26, 0.76];
I7.fy_necklace = (B) => {
  const h = N02(B);
  put8(h, "fy_necklaceA", cord2(0.04, 0.05), NB, 0.034, gold7, { g: 0.8 });
  put8(h, "fy_necklaceB", M5(...Array.from({ length: 18 }, (_, i) => sph7(pt2(i / 18 * 2 * PI5, 0.085), 0.06))), NB, 0.03, "#ffd968", { g: 0.8, no: 1 });
  for (const [a, w, k, c] of [[0, 0.115, 1, "#ff9a2e"], [0.52, 0.085, 1, "#35e0a0"], [-0.52, 0.085, 1, "#35e0a0"]]) {
    const p = pt2(a, 0.1, 0.13 + (a ? 0 : 0.05)), g = G8(h, ...p);
    g.rotation.y = a;
    g.scale.y = 1.35;
    put8(g, "fy_necklaceS", ell7([0, 0, -0.02], [0.115, 0.125, 0.05]), [-0.18, -0.19, -0.12, 0.18, 0.19, 0.1], 0.03, gold7, { g: 0.8 });
    gem4(G8(g, 0, 0, 0.02), "fy_necklaceG", 0.075, 0.095, c, { no: 1 });
  }
};
var swirl = MIR7(chain7(Array.from({ length: 20 }, (_, i) => {
  const a = i / 19 * 4.6, r = 0.13 - 0.095 * i / 19;
  return [0.21 - C5(a) * r, 0.02 + S4(a) * r, -0.03 - 0.12 * (0.21 - C5(a) * r)];
}), (t) => 0.034 - 0.01 * t));
var DG_ = "#c98412";
var DB = "#5e3510";
var EM = "#0b5c3c";
I7.fy_armor = (B) => {
  const g = armor2(B, { c: DG_, c2: DB, b: "#3f2413", g: 0.9, t: { k: "curl", on: "round", x: RN(12), y0: 0.3, y1: 0.52, c: "#ffe08a" } }), pt3 = (a) => {
    const u = a / 6.2832 * 8;
    return 0.15 * (2 * A5(u - Math.round(u)));
  };
  put8(g, "fy_armorV", skirt2(0.22, -0.19, 0, pt3), TB, 0.042, EM, { t: BR2("#ffc93a", -0.02, 0.13, { x: RN(8) }) });
  put8(g, "fy_armorH", (x, y, z) => mx4(skirt2(0.22, -0.19, 0, pt3, 0.076, 0.056)(x, y, z), y + 0.115 - pt3(Math.atan2(x, z))), TB, 0.034, "#ffb524", { no: 1, g: 0.9 });
  const bl2 = (n, x0, y0, x1, y1, sp2, w) => MIR7(M5(...Array.from({ length: n }, (_, i) => {
    const k2 = i - (n - 1) / 2;
    return feather([x0, y0 - 0.02 * A5(k2), k2 * 0.07], [x1 - 0.05 * A5(k2), y1 - 0.07 * A5(k2), k2 * sp2], [0.62, 0.78, k2 * 0.12], w);
  })));
  put8(g, "fy_armorP", bl2(5, 0.3, 0.95, 0.92, 0.56, 0.17, 0.125), [-1.02, 0.3, -0.52, 1.02, 1.08, 0.52], 0.034, "#0d6a45", { g: 0.6 });
  put8(g, "fy_armorQ", bl2(4, 0.26, 1, 0.78, 0.8, 0.15, 0.12), [-0.92, 0.48, -0.46, 0.92, 1.12, 0.46], 0.034, "#ffb524", { g: 0.9 });
  const k = onT(g, 0, 0.62, 0.085);
  put8(k, "fy_armorW", MIR7(M5(...[[0.4, 0.24], [0.4, 0.1], [0.31, -0.04]].map(([x, y], i) => feather([0.05, -0.01 - 0.04 * i, 0], [x, y, -0.03 - 0.22 * x], [0.3, 0, 1], 0.066)), flat5([[0, 0.06], [0.1, -0.02], [0, -0.3], [-0.1, -0.02]], 0.02, 0.015))), [-0.48, -0.38, -0.18, 0.48, 0.32, 0.14], 0.026, "#ffc93a", { g: 0.9, no: 1 });
  gem4(k, "fy_armorG", 0.085, 0.15, "#0fae6a");
  gem4(onT(g, 0, 0.2, 0.15), "fy_armorK", 0.12, 0.13, "#0fae6a");
};
I7.fy_cloak = (B) => {
  const h = plume(B, { k: "fy_cloak", c: "#2e1a0c", c2: "#7a4417", q: "#d99a4a", l: 1.04 }), L2 = [];
  clasp(h, gold7, "#4a2c16", B.q && B.q.shirt);
  for (const [n, r, l, dy, w] of [[11, 0.36, 0.46, -0.3, 0.15], [10, 0.3, 0.34, -0.12, 0.14]]) for (let i = 0; i < n; i++) {
    const a = PI5 + (i / (n - 1) - 0.5) * 2 * 2.2, s = S4(a), c = C5(a);
    L2.push(feather([s * r, 0.04, c * (r - 0.04) + 0.08], [s * (r + l), dy, c * (r + l - 0.08) + 0.06], [s * 0.45, 1, c * 0.45], w));
  }
  put8(h, "fy_cloakF", M5(...L2), [-1.02, -0.5, -0.96, 1.02, 0.26, 0.72], 0.038, "#cfd3df");
};
I7.fy_greaves = (t) => {
  put8(t, "fy_greavesW", lathe7([[0.185, 0], [0.2, 0.08], [0.2, 0.29], [0.1, 0.29], [0.1, 0]]), [-0.28, -0.08, -0.28, 0.28, 0.37, 0.28], 0.034, "#3f2413");
  const P = [[-0.17, 0.22], [-0.1, 0.3], [0, 0.47], [0.1, 0.3], [0.17, 0.22], [0.13, 0.04], [0, -0.1], [-0.13, 0.04]];
  put8(t, "fy_greavesP", bent2(P, 0.245, 0.014, 0.018), [-0.36, -0.22, -0.1, 0.36, 0.58, 0.4], 0.028, DG_, { g: 0.9 });
  put8(t, "fy_greavesG", (x, y, z) => (A5(x) / 0.055 + A5(y - 0.17) / 0.12 + A5(z - 0.285) / 0.06 - 1) * 0.035, [-0.12, 0, 0.16, 0.12, 0.34, 0.4], 0.022, "#0fae6a", { g: 0.9, no: 1 });
  put8(t, "fy_greavesF", MIR7(M5(...[0, 1].map((i) => feather([0.16, 0.16 - 0.07 * i, 0.14], [0.4 - 0.05 * i, 0.36 - 0.13 * i, -0.02], [0.6, 0, 0.8], 0.065)))), [-0.48, -0.02, -0.12, 0.48, 0.48, 0.28], 0.026, "#ffb524", { g: 0.9 });
};
I7.fy_greaves.foot = 1;
I7.fy_staff = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  h.scale.setScalar(0.86);
  const w = "#4a2c18", tw = (q, r) => chain7(Array.from({ length: 22 }, (_, i) => {
    const t = i / 21, a = t * 9 + q;
    return [S4(a) * r * (1 - 0.3 * t), -1 + 2.05 * t, C5(a) * r * (1 - 0.3 * t)];
  }), () => 0.052);
  const br = (P, r0) => chain7(line(P), (t) => r0 * (1 - t) + 0.012);
  put8(h, "fy_staffA", U7(0.02, tw(0, 0.04), tw(PI5, 0.04), br([[0, 0.98, 0], [0.26, 1.16, 0.03], [0.3, 1.46, 0.02], [0.13, 1.8, 0], [0.17, 1.98, 0]], 0.075), br([[0, 0.98, 0], [-0.24, 1.18, -0.03], [-0.28, 1.44, -0.02], [-0.14, 1.68, 0], [-0.2, 1.84, 0]], 0.075), br([[0.27, 1.3, 0.03], [0.42, 1.4, 0.03], [0.46, 1.58, 0.02]], 0.05), br([[-0.26, 1.32, -0.02], [-0.4, 1.38, -0.02], [-0.46, 1.52, -0.02]], 0.05)), [-0.56, -1.12, -0.18, 0.56, 2.06, 0.18], 0.032, w);
  const g = G8(h, 0, 1.4, 0);
  put8(g, "fy_staffG", M5((x, y, z) => mx4(A5(x) / 0.15 + A5(z) / 0.13 - 1, A5(y) / 0.4 + A5(x) / 0.2 + A5(z) / 0.17 - 1) * 0.09, (x, y, z) => (A5(x - 0.15) / 0.06 + A5(y + 0.13) / 0.16 + A5(z - 0.03) / 0.06 - 1) * 0.04, (x, y, z) => (A5(x + 0.14) / 0.06 + A5(y - 0.02) / 0.17 + A5(z + 0.02) / 0.06 - 1) * 0.04), [-0.26, -0.44, -0.2, 0.26, 0.46, 0.2], 0.026, "#8a2be8", { g: 1 });
  put8(h, "fy_staffR", M5(ring7(0.3, 0.068, 0.04), ring7(0.4, 0.06, 0.03), ring7(0.92, 0.07, 0.045), cap7([0, -1, 0], [0, -1.16, 0], 0.075, 0.012)), [-0.19, -1.24, -0.19, 0.2, 1.04, 0.19], 0.028, "#ffb524", { g: 0.9, no: 1 });
  bracers(B, DG_, EM, null, { g: 0.9 });
};
var paint = (P, r) => (x, y, z) => {
  let d = 9;
  for (const [a, b, c, e] of P) {
    const X = c - a, Y2 = e - b, t = cl8(((x - a) * X + (y - b) * Y2) / (X * X + Y2 * Y2));
    d = mn2(d, H6(x - a - X * t, y - b - Y2 * t) - r * (1 - 0.55 * A5(2 * t - 1)));
  }
  const k = K3(x, y, z);
  return mx4(d * 0.8, A5(k) - 0.03, 0.1 - z);
};
I7.fn_scar = (B) => {
  const h = B.head, F = [-0.75, -0.55, 0.1, 0.75, 0.62, 1.1];
  put8(h, "fn_scarA", paint([[-0.46, 0.6, -0.25, -0.42], [-0.54, 0.47, -0.34, 0.53], [-0.52, 0.35, -0.31, 0.41], [-0.4, -0.2, -0.19, -0.14], [-0.37, -0.32, -0.16, -0.26]], 0.042), F, 0.024, "#d3263a", { no: 1 });
  put8(h, "fn_scarB", paint([[0.24, 0.44, 0.56, 0.32], [0.3, -0.23, 0.58, -0.17], [0.28, -0.34, 0.52, -0.29]], 0.048), F, 0.024, "#35a8ff", { no: 1 });
};
I7.fn_scar.see = 1;
I7.fn_harness = (B) => {
  tuck(B);
  const g = B.torso;
  put8(g, "fn_harnessB", M5(...[[0.34, 0.98, 0.02, 0.3, 1.24, -0.06], [0.54, 0.94, 0.02, 0.66, 1.2, -0.02], [0.66, 0.8, 0.04, 0.92, 0.94, 0.06]].flatMap(([a, b, c, d, e, f]) => [1, -1].map((s) => cap7([s * a, b, c], [s * d, e, f], 0.075, 0.012)))), [-1.04, 0.66, -0.2, 1.04, 1.32, 0.2], 0.032, bone);
  const X = (s) => (x, y, z) => mx4(A5(y - 0.54 - s * 0.95 * x) * 0.72 - 0.062, A5(y - 0.54) - 0.36);
  put8(g, "fn_harnessA", M5(E3(0.045, 0.045, X(1)), E3(0.045, 0.045, X(-1))), TB, 0.038, "#5a3420");
  beltT(B, "#5a3420");
  put8(g, "fn_harnessR", TR7(tor7([0, 0, 0], 0.115, 0.042), onT(g, 0, 0.545, 0.09).position.toArray(), [Q4, 0, 0]), [-0.2, 0.35, 0.3, 0.2, 0.75, 0.8], 0.028, silver3, { g: 0.7 });
  buckle(onT(g, 0, 0.2, 0.14), silver3, 1.1);
  put8(g, "fn_harnessK", skirt2(0.18, -0.17, 0, (a) => {
    const v = a / 6.2832 * 9;
    return 0.11 * (2 * A5(v - Math.round(v)));
  }, 0.03, 0.045), TB, 0.044, "#8a5a36");
  put8(g, "fn_harnessF", U7(0.04, ...Array.from({ length: 7 }, (_, i) => {
    const a = -1.2 + i * 0.4;
    return cap7([-0.44, 0.86, 0], [-0.44 + S4(a) * 0.12 - 0.22, 0.64 + 0.02 * (i & 1), C5(a * 1.4) * 0.3 - 0.05 * (3 - i) * 0.6], 0.14, 0.02);
  })), [-0.86, 0.5, -0.42, -0.2, 1.06, 0.42], 0.042, "#5b6072");
  put8(g, "fn_harnessP", MIR7(U7(0.03, ell7([0.47, 0.82, 0], [0.22, 0.16, 0.26]))), [-0.78, 0.6, -0.34, 0.78, 1.06, 0.34], 0.04, "#6b4030");
  const T_ = [];
  for (let i = 0; i < 7; i++) {
    const n = onT(g, (i - 3) * 0.3, 0.8 - 0.05 * (3 - A5(i - 3)) * 0.6, 0.05), p = n.position;
    T_.push(cap7([p.x, p.y + 0.02, p.z], [p.x, p.y - 0.13, p.z + 0.02], 0.05, 0.01));
    g.remove(n);
  }
  put8(g, "fn_harnessT", M5(...T_), [-0.5, 0.45, 0.1, 0.5, 0.95, 0.72], 0.026, bone, { o: 0.014 });
};
I7.fn_mane = (B) => {
  const h = plume(B, { k: "fn_mane", c: "#23273a", c2: "#353b55", n: 1.2, w: 0.86, l: 1.05, j: 0.35 });
  clasp(h, silver3, "#353b55", B.q && B.q.shirt);
  furC(h, "#2f354c");
};
I7.fn_wraps = (t) => {
  wraps2(t, "#8a6a4a");
  put8(t, "fn_wrapsF", U7(0.03, ...Array.from({ length: 9 }, (_, i) => {
    const a = i / 9 * 2 * PI5;
    return cap7([S4(a) * 0.15, 0.31, C5(a) * 0.15], [S4(a) * 0.275, 0.17 - 0.03 * (i & 1), C5(a) * 0.275], 0.09, 0.018);
  })), [-0.36, 0.06, -0.36, 0.36, 0.46, 0.36], 0.036, "#e0c79a");
};
I7.fn_wraps.foot = 1;
var claw = (n) => put8(n, "fn_axeC", M5(...[-1, 0, 1].map((i) => cap7([i * 0.085, 0.03, 0.17], [i * 0.1, -0.14, 0.27], 0.05, 0.01))), [-0.24, -0.22, 0.06, 0.24, 0.14, 0.36], 0.028, "#dfe6f2", { g: 0.6 });
I7.fn_axe = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  h.scale.setScalar(0.75);
  h.rotation.z = -B.side * 0.24;
  stick3(h, "fn_axeH", -0.78, 1.4, 0.075, "#7a4a2c");
  put8(h, "fn_axeW", M5(ring7(-0.76, 0.05, 0.06), ring7(0.62, 0.06, 0.05), ring7(1.42, 0.05, 0.065)), [-0.2, -0.9, -0.2, 0.2, 1.56, 0.2], 0.032, steel2, { g: 0.6, no: 1 });
  const W = [[0.06, 0.9], [0.22, 0.86], [0.36, 0.62], [0.5, 0.42], [0.66, 0.66], [0.74, 1.06], [0.66, 1.46], [0.5, 1.7], [0.36, 1.5], [0.22, 1.26], [0.06, 1.22]];
  put8(h, "fn_axeB", MIR7(blade2(W, 0.095)), [-0.84, 0.34, -0.18, 0.84, 1.8, 0.18], 0.04, "#5f6b88", { g: 0.6 });
  put8(h, "fn_axeE", MIR7(CUT2(OFF7(blade2(W, 0.095), 0.014), (x, y, z) => -H6(x + 0.02, (y - 1.06) * 0.8) + 0.56)), [-0.84, 0.34, -0.18, 0.84, 1.8, 0.18], 0.036, "#d9f2ff", { no: 1, g: 0.7 });
  put8(h, "fn_axeK", box7([0, 1.06, 0], [0.13, 0.19, 0.13], 0.04), [-0.2, 0.8, -0.2, 0.2, 1.32, 0.2], 0.034, "#4a5068", { g: 0.5 });
  put8(h, "fn_axeR", MIR7(M5(...[-1, 1].map((z) => TR7(M5(...[[0, 0.13, 0.09, 0], [0.09, 0, 0, -0.13], [0, -0.13, -0.09, 0], [-0.09, 0, 0, 0.13]].map(([a, b, c, d]) => cap7([a, b, 0], [c, d, 0], 0.022))), [0.36, 1.06, z * 0.085])))), [-0.5, 0.88, -0.14, 0.5, 1.24, 0.14], 0.024, "#3a4260", { no: 1 });
  bracers(B, "#5a3420", "#e0c79a", (m) => claw(m), { g: 0.1 });
};
I7.vt_helm = (B) => {
  helm(B, { c: "#6d7892", c2: "#474f68", ck: "#5d6780", t: HM_("#6d7892"), spike: "#474f68", ru: "#a9c6e8", ct: "#8f9ab4", nose: "#474f68" });
};
I7.vt_beard = (B) => {
  const h = beard2(B, "vt_beard", { c: "#e8642a", c2: "#ff8a3c", l: 1.1, dy: 0.5, more: [plait(0, -0.95, 0.64, 3, 0.15)] });
  put8(h, "vt_beardP", MIR7(plait(0.36, -0.78, 0.6, 2, 0.11, 0.13)), [-0.56, -1.3, 0.4, 0.56, -0.6, 0.8], 0.036, "#ff8a3c", soft2("#ff8a3c"));
  put8(h, "vt_beardG", M5(TR7(ring7(0, 0.085, 0.045), [0, -1.28, 0.64]), MIR7(TR7(ring7(0, 0.068, 0.038), [0.36, -1, 0.6]))), [-0.52, -1.4, 0.42, 0.52, -0.9, 0.8], 0.028, silver3, { g: 0.8 });
};
I7.vt_armor = (B) => {
  const g = armor2(B, { c: "#5d6780", c2: "#8f9ab4", sk: "#6b3f28", sk2: "#8f9ab4", b: "#4a2a1c", k: gold7, g: 0.5, t: SCL("#5d6780", { x: RN(24), y: 0.1 }), tab: "#6b3f28" });
  bladeP(g, "od_armor3", "#5a3018", "#6b7796", { n: 4, w: 0.165, sp: 0.2, g: 0.3, g2: 0.7 });
  put8(g, "vt_armorX", M5(...[1, -1].map((s) => E3(0.08, 0.04, (x, y, z) => mx4(A5(y - 0.62 - s * 0.8 * x) * 0.76 - 0.055, A5(y - 0.62) - 0.24)))), TB, 0.038, "#6b3f28", { no: 1 });
  put8(g, "vt_armorF", ruff(15, 0.36, 0.125, 0.86, 0.25, 0.6), [-0.82, 0.42, -0.72, 0.82, 1.06, 0.72], 0.044, "#969cad");
  const k = onT(g, 0, 0.62, 0.1);
  put8(k, "vt_armorK", ell7([0, 0, 0], [0.12, 0.12, 0.06]), [-0.18, -0.18, -0.12, 0.18, 0.18, 0.12], 0.03, gold7, { g: 0.8 });
};
I7.vt_cloak = (B) => {
  const h = plume(B, { k: "fn_mane", c: "#5b5f6e", c2: "#787d8d", n: 1.2, w: 0.86, l: 1.05, j: 0.35 });
  clasp(h, gold7, "#868c9f", B.q && B.q.shirt);
  furC(h, "#a3a8b8");
};
I7.vt_boots = (t, s) => boot2(t, s, { c: "#6b3f28", h: 0.26, fur: "#c9a878", strap: "#3f2418", toe: iron });
I7.vt_hammer = (B) => {
  const h = G8(B.grip, 0, 0, 0);
  h.scale.setScalar(0.9);
  const zig2 = (P, r) => M5(...P.slice(1).map((p, i) => cap7(P[i], p, r - 6e-3 * i, r - 6e-3 * (i + 1))));
  stick3(h, "vt_hammerH", -0.46, 0.66, 0.085, "#6b3f28");
  put8(h, "vt_hammerW", wind3(-0.4, 0.5, 5, 0.08, 0.03), [-0.17, -0.5, -0.17, 0.17, 0.62, 0.17], 0.028, "#a8662c", { no: 1 });
  put8(h, "vt_hammerB", INT7(0.03, box7([0, 0.98, 0], [0.56, 0.31, 0.32], 0.06), (x, y, z) => A5(x) * 0.62 + A5(y - 0.98) * 0.78 - 0.5), [-0.66, 0.58, -0.42, 0.66, 1.38, 0.42], 0.044, "#77829f", { g: 0.4, t: HM_("#77829f", { on: "flat", x: 0.2 }) });
  put8(h, "vt_hammerR", MIR7(INT7(0.03, box7([0.4, 0.98, 0], [0.055, 0.335, 0.345], 0.03), (x, y, z) => A5(x) * 0.62 + A5(y - 0.98) * 0.78 - 0.47)), [-0.55, 0.56, -0.44, 0.55, 1.4, 0.44], 0.038, "#4a5371", { g: 0.6, no: 1 });
  const Z2 = [[-0.26, 0.13], [-0.13, -0.13], [0, 0.13], [0.13, -0.13], [0.26, 0.13]];
  put8(h, "vt_hammerZ", M5(zig2([[-0.3, 1.3, 0.3], [-0.44, 1.5, 0.3], [-0.24, 1.56, 0.3], [-0.36, 1.8, 0.28]], 0.04), zig2([[0.3, 1.28, 0.32], [0.2, 1.48, 0.34], [0.4, 1.52, 0.34], [0.28, 1.76, 0.32]], 0.04), zig2([[0.16, 0.66, 0.36], [0.3, 0.5, 0.38], [0.14, 0.44, 0.38], [0.24, 0.24, 0.36]], 0.038), ...[-1, 1].flatMap((s) => [chain7(Z2.map(([x, y]) => [x, 0.98 + y, s * 0.325]), () => 0.034), chain7(Z2.map(([x, y]) => [x, 0.98 - y, s * 0.325]), () => 0.034)])), [-0.6, 0.14, -0.42, 0.6, 1.9, 0.5], 0.028, "#4fd0ff", { no: 1 });
  put8(h, "vt_hammerK", M5(ring7(-0.48, 0.05, 0.065), ring7(0.62, 0.07, 0.055)), [-0.2, -0.62, -0.2, 0.2, 0.75, 0.2], 0.032, silver3, { g: 0.7, no: 1 });
  bracers(B, iron, "#4a5371");
};
I7.nep_fins = (t) => {
  put8(t, "nep_finsA", CUT2(U7(0.04, cap7([0, 0.06, 0], [0, 0.12, 0], 0.19), ...[-1, 0, 1].map((i) => cap7([i * 0.05, -0.01, 0.06], [i * 0.29, -0.05, 0.64 - 0.07 * A5(i)], 0.12, 0.055)), (x, y, z) => mx4(H6(x * 0.9, (z - 0.28) * 0.72) - 0.26, A5(y + 0.055) - 0.035)), cutF), [-0.46, -0.2, -0.3, 0.46, 0.4, 0.78], 0.036, "#22b8a0", { g: 0.3 });
  put8(t, "nep_finsR", M5(...[-1, 0, 1].map((i) => cap7([i * 0.04, 0.1, 0.14], [i * 0.26, -0, 0.6 - 0.07 * A5(i)], 0.034, 0.022))), [-0.4, -0.1, 0.05, 0.4, 0.2, 0.7], 0.026, "#8ff5da", { no: 1 });
  put8(t, "od_bootsL0.28", lathe7([[0.2, 0.04], [0.212, 0.28], [0.1, 0.28], [0.1, 0.04]]), [-0.28, -0.02, -0.28, 0.28, 0.35, 0.28], 0.036, "#1f9a8c", { g: 0.3 });
  put8(t, "nep_finsC", M5(ring7(0.29, 0.2, 0.045), ...[-1, 1].map((s) => cap7([s * 0.18, 0.18, -0.04], [s * 0.38, 0.32, -0.16], 0.07, 0.02))), [-0.46, 0.06, -0.3, 0.46, 0.42, 0.3], 0.03, gold7, { g: 0.7 });
};
I7.nep_beard = (B) => {
  const L2 = [];
  for (const [x, l, z] of [[0, 0.52, 0.66], [-0.24, 0.42, 0.62], [0.24, 0.42, 0.62], [-0.44, 0.28, 0.52], [0.44, 0.28, 0.52]]) L2.push(chain7(line([[x, -0.62, z + 0.06], [x * 1.1 + 0.07, -0.62 - l * 0.45, z + 0.06], [x * 1.1 - 0.06, -0.62 - l * 0.85, z], [x * 1.1 + 0.07, -0.62 - l * 1.2, z + 0.04]]), (t) => 0.125 - 0.1 * t));
  beard2(B, "nep_beard", { c: "#e8702c", c2: "#ff9a48", l: 0.95, dy: 0.42, more: L2 });
};

// ../../home/user/f6/n3/items/b8-medieval-magic.js
import { T as T9, put as put9, G as G9, ITEM as I8 } from "../monkey.js";
import { sph as sph8, ell as ell8, cap as cap8, box as box8, tor as tor8, U as U8, SUB as SUB8, INT as INT8, OFF as OFF8, SHELL as SHELL8, MIR as MIR8, TR as TR8, chain as chain8, smin as smin8, cl as cl9 } from "../sdf.js";
import { ban as ban8, dome as dome8, lathe as lathe8, ring as ring8, gold as gold8 } from "../lib.js";
import { coat as coat8, skull as skull9 } from "../m16.js";
var A6 = Math.abs;
var S5 = Math.sin;
var C6 = Math.cos;
var H7 = Math.hypot;
var mx5 = Math.max;
var mn3 = Math.min;
var PI6 = Math.PI;
var Q5 = PI6 / 2;
var skul = (p, s, c = bone) => {
  const g = G9(p, 0, 0, 0);
  g.scale.setScalar(s);
  put9(g, "nc_skullA", U8(0.05, ell8([0, 0.04, 0], [0.2, 0.17, 0.11]), box8([0, -0.13, 0], [0.105, 0.075, 0.08], 0.04)), [-0.28, -0.28, -0.18, 0.28, 0.28, 0.18], 0.032, c, { o: 0.018 });
  put9(g, "nc_skullB", M5(MIR8(TR8(ell8([0, 0, 0], [0.072, 0.05, 0.05]), [0.086, 0.022, 0.09], [0, 0, 0.5])), ell8([0, -0.065, 0.09], [0.026, 0.032, 0.04]), MIR8(cap8([0.035, -0.14, 0.075], [0.035, -0.19, 0.075], 0.012))), [-0.18, -0.24, 0, 0.18, 0.12, 0.18], 0.022, "#231c30", { no: 1 });
  return g;
};
var flame3 = (h, k, s, c = "#ff7a1e", c22 = "#ffd23a") => {
  const g = G9(h, 0, 0, 0);
  g.scale.setScalar(s);
  put9(g, "py_fireA", U8(0.1, sph8([0, 0, 0], 0.27), cap8([0, 0.08, 0], [0.06, 0.7, 0], 0.23, 0.015), cap8([0.12, 0.02, 0], [0.28, 0.36, 0], 0.13, 0.015), cap8([-0.14, 0, 0], [-0.28, 0.4, 0], 0.12, 0.015)), [-0.42, -0.34, -0.34, 0.42, 0.78, 0.34], 0.036, c, { g: 0.2 });
  put9(g, "py_fireB", U8(0.08, ell8([0, -0.04, 0.17], [0.16, 0.17, 0.14]), cap8([0, 0.02, 0.17], [0.03, 0.36, 0.13], 0.11, 0.015)), [-0.24, -0.28, -0.04, 0.24, 0.44, 0.38], 0.03, c22, { no: 1 });
  return g;
};
var FACE = (x, y, z) => mx5(A6(x) - 0.6 - 0.1 * (y < -0.3 ? -0.3 - y : 0), y - 0.26, 0.05 - z);
I8.kn_helm = (B) => {
  const h = B.head, c = "#66759f";
  put9(h, "od_helmA", bowl3(0.07), bb4(0, 1.04), 0.05, c, { g: 0.7, t: HM_(c) });
  put9(h, "kn_helmB", CUT2(SHELL8(skull9(0.075), 0, 0.045), (x, y, z) => y - 0.3, (x, y, z) => -0.72 - y, (x, y, z) => -FACE(x, y, z)), bb4(-0.8, 0.4, 1.08), 0.046, c, { g: 0.7 });
  put9(h, "kn_helmT", M5(CUT2(SHELL8(skull9(0.1), 0, 0.045), (x, y, z) => A6(FACE(x, y, z) - 0.03) - 0.05, (x, y, z) => 0.02 - z, (x, y, z) => -0.74 - y, (x, y, z) => y - 0.2), over3(0.115, 0.06)), bb4(-0.82, 1.08, 1.12), 0.038, gold8, { g: 0.7 });
  const v = (o, t, f) => CUT2(SHELL8(skull9(o), 0, t), (x, y, z) => A6(y - 0.4 - 0.1 * z) - 0.135, (x, y, z) => 0.1 - z, f || (() => -9));
  put9(h, "kn_helmV", v(0.185, 0.05), bb4(0.1, 0.8, 1.16), 0.04, "#a9b6d2", { g: 0.7 });
  put9(h, "kn_helmS", v(0.215, 0.035, (x, y, z) => {
    const X = x / 0.17;
    return mx5(A6(X - Math.round(X)) * 0.17 - 0.034, A6(y - 0.4 - 0.1 * z) - 0.08, A6(x) - 0.62);
  }), bb4(0.1, 0.8, 1.2), 0.028, "#2a2f45", { no: 1 });
  dots(h, "kn_helmD", [-1, 1].map((s) => (p) => onF2(p, skull9(0.18), s * 1.42, 0.3)), 0.11, gold8, bb4(0, 0.7, 1.3), { no: 0, h: 0.034 });
  const g = on2(h, PI6, 1.25, 0.08);
  g.rotation.set(0, 0, 0);
  put9(g, "kn_helmP", U8(0.05, horn3([[0, 0, 0.02], [0, 0.34, 0.02], [0, 0.5, -0.22], [0, 0.38, -0.5]], 0.13, 0.03), horn3([[0, 0.02, -0.02], [0, 0.22, -0.08], [0, 0.26, -0.3], [0, 0.1, -0.46]], 0.12, 0.03), horn3([[0, 0.05, 0.05], [0, 0.42, 0.12], [0, 0.64, -0.02], [0, 0.66, -0.24]], 0.1, 0.02)), [-0.2, -0.15, -0.68, 0.2, 0.8, 0.28], 0.038, "#ffc93a");
};
var tab = (w, y0, o = 0.075) => {
  const f = skirt2(0.2, y0, 0, () => 0, o, 0.04);
  return (x, y, z) => mx5(f(x, y, z), A6(x) - w, 0.05 - z, y0 - y + 0.35 * A6(x));
};
I8.kn_armor = (B) => {
  const g = armor2(B, { t: SCL("#66759f", { x: RN(24), y: 0.1 }), c: "#66759f", c2: gold8, sk: "#46527a", sk2: gold8, b: brown3 });
  bladeP(g, "od_armor3", "#c98412", "#7988b0", { n: 4, w: 0.165, sp: 0.2, g: 0.9 });
  put9(g, "kn_armorT", tab(0.2, -0.2, 0.1), TB, 0.04, "#940f24");
  buckle(onT(g, 0, 0.2, 0.15), gold8, 1.15);
  ban8(onT(g, 0, 0.62, 0.075), "kn_armorB", 0.3, 0.026);
};
I8.kn_boots = (t, s) => {
  const g = boot2(t, s, { c: "#66759f", h: 0.26, g: 0.7, sole: steel2, cuff: gold8, cg: 0.7, toe: "#8a98bd" });
  shin2(g, "#66759f", gold8);
};
I8.kn_sword = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  put9(h, "vk_swordB", blade2([[-0.15, 0.3], [-0.15, 1.28], [0, 1.62], [0.15, 1.28], [0.15, 0.3]], 0.085), [-0.25, 0.22, -0.15, 0.25, 1.72, 0.15], 0.034, "#ffcf45", { g: 0.7 });
  put9(h, "vk_swordF", flat5([[-0.03, 0.42], [0.03, 0.42], [0.03, 1.18], [-0.03, 1.18]], 0.08, 0.012), [-0.1, 0.34, -0.15, 0.1, 1.28, 0.15], 0.028, "#b97a16", { no: 1 });
  put9(h, "kn_swordG", U8(0.03, MIR8(chain8(line([[0, 0.24, 0], [0.2, 0.24, 0], [0.36, 0.34, 0], [0.42, 0.5, 0]]), (t) => 0.095 - 0.075 * t)), MIR8(cap8([0.2, 0.24, 0], [0.38, 0.12, 0], 0.07, 0.012))), [-0.54, 0.02, -0.18, 0.54, 0.6, 0.18], 0.034, gold8, { g: 0.7 });
  stick3(h, "vk_swordH", -0.28, 0.18, 0.085, "#8a2a2a");
  put9(h, "kn_swordK", sph8([0, -0.37, 0], 0.125), [-0.2, -0.56, -0.2, 0.2, -0.18, 0.2], 0.032, "#ff3b50", { g: 0.9 });
};
var HS = (k) => [[-0.42, 0.4], [0.42, 0.4], [0.42, 0.02], [0.28, -0.3], [0, -0.54], [-0.28, -0.3], [-0.42, 0.02]].map(([a, b]) => [a * k, (b + 0.02) * k - 0.02]);
var bow3 = (f) => (x, y, z) => f(x, y, z + 0.35 * x * x + 0.15 * y * y);
I8.kn_shield = (B) => {
  const h = G9(B.grip, 0, 0.05, 0.26);
  h.rotation.y = -0.3;
  h.scale.setScalar(1.05);
  put9(h, "kn_shieldA", bow3(flat5(HS(1), 0.045, 0.03)), [-0.55, -0.68, -0.32, 0.55, 0.55, 0.14], 0.04, gold8, { g: 0.7 });
  put9(h, "kn_shieldB", bow3(flat5(HS(0.8), 0.075, 0.015)), [-0.45, -0.56, -0.28, 0.45, 0.46, 0.16], 0.036, "#173a92", { no: 1, g: 0.3, t: { k: "quilt", x: 0.2, y: 0.2, c: "#000", a: 0.6 } });
  put9(h, "kn_shieldC", bow3(M5(flat5([[-0.055, -0.38], [0.055, -0.38], [0.055, 0.28], [-0.055, 0.28]], 0.098, 0.012), flat5([[-0.3, 0.02], [0.3, 0.02], [0.3, 0.13], [-0.3, 0.13]], 0.098, 0.012))), [-0.42, -0.5, -0.26, 0.42, 0.4, 0.18], 0.03, "#ffd250", { no: 1, g: 0.5 });
};
I8.kn_cape = (B) => {
  const h = cape(B, "#940f24", gold8, { clasp: gold8, g2: 0.5 });
  const g = capeAt(h, -0.7);
  g.rotation.z = 0;
  ban8(g, "kn_capeB", 0.62, 0.034);
};
var witch = (B, o) => {
  const h = G9(B.head, 0, 0.3, -0.03);
  h.rotation.set(-0.1, 0, 0);
  const f = U8(0.06, INT8(0.03, chain8(line(o.P.map(([x, y, z]) => [x, y * 0.9 - 0.1, z]), 6), (t) => 0.74 * Math.pow(1 - t, 1.12) + 0.05), (x, y, z) => -0.02 - y));
  put9(h, o.k + "C", f, o.b, 0.05, o.c, { t: o.t });
  const R = 1.24, br = (d, t, R0) => (x, y, z) => {
    const a = Math.atan2(x, z), r = H7(x, z / 0.96), R1 = R0 - (o.rag ? 0.17 * A6(S5(a * 5 + 0.6)) : 0);
    return (H7(mx5(r - R1, 0), y - 0.02 + d - 0.07 * S5(a * 2 + 0.7) * mx5(0, r - 0.7) - 0.02 * r) - t) * 0.8;
  };
  put9(h, o.k + "B", br(0, 0.062, R), [-1.4, -0.24, -1.36, 1.4, 0.28, 1.36], 0.05, o.c);
  put9(h, o.k + "E", CUT2(br(-0.01, 0.082, R), (x, y, z) => 1.1 - (o.rag ? 0.17 * A6(S5(Math.atan2(x, z) * 5 + 0.6)) : 0) - H7(x, z / 0.96)), [-1.42, -0.26, -1.38, 1.42, 0.32, 1.38], 0.042, o.trim, { no: 1, g: o.tg || 0 });
  put9(h, "wz_hatD", (x, y, z) => mx5(A6(H7(x, z) - 0.69 + 0.5 * (y - 0.17)) - 0.055, A6(y - 0.17) - 0.085) * 0.9 - 0.012, [-0.95, 0, -0.95, 0.95, 0.36, 0.95], 0.04, o.band, { g: o.tg || 0 });
  return [h, f];
};
var P1 = [[0, 0.02, 0], [0, 0.55, -0.02], [-0.06, 1, -0.02], [-0.3, 1.3, 0.02], [-0.62, 1.26, 0.06]];
var B1 = [-1, -0.14, -0.85, 0.85, 1.48, 0.85];
var star5 = (p, k, s, c, o = {}) => {
  const g = G9(p, 0, 0, 0);
  g.scale.setScalar(s);
  put9(g, "wz_hatS", flat5(starP3(0.2, 0.095), 0.035, 0.012), [-0.28, -0.28, -0.1, 0.28, 0.28, 0.1], 0.026, c, { no: 1, g: 0.4, ...o });
  return g;
};
I8.wz_hat = (B) => {
  const [h, f] = witch(B, { t: { k: "fold", on: "round", x: RN(8), c: dk("#1a3288", 1.5) }, c: "#1a3288", trim: "#ffc93a", band: "#7a4526", P: P1, k: "wz_hat", b: B1, tg: 0.3 });
  for (const [a, y, s] of [[0.45, 0.5, 0.75], [-0.4, 0.62, 0.95], [0.1, 0.86, 0.6], [2.6, 0.55, 0.95], [-2.2, 0.72, 0.7], [1.5, 0.5, 0.8]]) star5(onF2(h, f, a, 0, [0, y, 0]), "", s * 0.72, "#ffd23a");
  const t = G9(h, -0.68, 0.98, 0.08);
  star5(t, "", 1, "#ffd23a", { no: 0 });
  buckle(G9(h, 0, 0.17, 0.755), gold8, 1.15);
};
I8.nc_hood = (B) => {
  const [h, f] = witch(B, { t: { k: "fold", on: "round", x: RN(7), c: dk("#2e1f62", 1.6) }, c: "#2e1f62", trim: "#6a36cc", band: "#4a2f20", P: [[0, 0.02, 0], [0.02, 0.55, 0], [0.1, 1, -0.02], [0.36, 1.24, 0.02], [0.6, 1.1, 0.06]], k: "nc_hood", b: [-0.85, -0.14, -0.85, 0.95, 1.44, 0.85], rag: 1 });
  const k = G9(h, 0, 0.19, 0.8);
  skul(k, 0.95);
  put9(h, "nc_hoodS", M5(...[[-0.3, 0.56], [-0.22, 0.74], [-0.14, 0.92]].map(([x, y]) => {
    const g = onF2(h, f, x * 1.2, 0, [0, y, 0]), p = g.position.toArray();
    h.remove(g);
    return M5(cap8([p[0] - 0.07, p[1] - 0.05, p[2]], [p[0] + 0.07, p[1] + 0.05, p[2] - 0], 0.022), cap8([p[0] - 0.06, p[1] + 0.05, p[2]], [p[0] + 0.06, p[1] - 0.05, p[2]], 0.022));
  })), [-0.6, 0.4, 0, 0.4, 1.1, 0.9], 0.026, "#4fe0ff", { no: 1 });
};
I8.al_hat = (B) => {
  const [h] = witch(B, { t: { k: "stitch", on: "round", x: RN(26), y: 0.03, y0: 0.3, y1: 0.72, c: "#d9a866" }, c: "#5a3218", trim: "#3d2010", band: "#2a1810", P: [[0, 0.02, 0], [0, 0.55, -0.02], [-0.06, 0.98, -0.02], [-0.34, 1.14, 0.02], [-0.62, 1.02, 0.06]], k: "al_hat", b: [-1, -0.14, -0.85, 0.85, 1.4, 0.85] });
  goggle(G9(h, 0, 0.23, 0.76), "#c98a3a", "#5dffa8");
};
var goggle = (g, c, c22) => {
  put9(g, "al_hatG", U8(0.02, MIR8(TR8(ring8(0, 0.165, 0.06), [0.225, 0, 0], [Q5, 0, 0])), MIR8(TR8(ring8(-0.05, 0.165, 0.05), [0.225, 0, 0], [Q5, 0, 0])), box8([0, 0.02, 0], [0.07, 0.035, 0.04], 0.025)), [-0.52, -0.3, -0.18, 0.52, 0.3, 0.16], 0.032, c, { g: 0.7 });
  put9(g, "al_hatL", MIR8(ell8([0.225, 0, 0.01], [0.155, 0.155, 0.075])), [-0.44, -0.22, -0.12, 0.44, 0.22, 0.16], 0.03, c22, { no: 1, g: 1 });
};
I8.py_hood = (B) => {
  const [h] = witch(B, { t: { k: "fade", on: "round", y0: 0.95, y1: 0.15, c: "#e0480c", a: 0.9 }, c: "#9c0c20", trim: "#f07a12", band: gold8, P: [[0, 0.02, 0], [0.02, 0.55, 0], [0.08, 1, -0.02], [0.32, 1.26, 0.02], [0.58, 1.18, 0.06]], k: "py_hood", b: [-0.85, -0.14, -0.85, 0.95, 1.46, 0.85], tg: 0.4 });
  flame3(G9(h, 0.62, 1.02, 0.06), "", 0.62);
  const f = G9(h, 0, 0.5, 0.56);
  f.rotation.x = -0.42;
  f.scale.z = 0.62;
  flame3(f, "", 1);
  buckle(G9(h, 0, 0.17, 0.77), "#7a3a10", 1.05);
};
var placket = (B, k, c, w = 0.055) => put9(B.torso, k, (x, y, z) => mx5(A6(coat8(0.075, -9, 9)(x, y, z)) - 0.035, A6(A6(x) - mx5(0, (y - 0.42) * 0.42)) - w, 0.28 - y, y - 0.88, -z) * 0.9, [-0.5, 0.2, 0.1, 0.5, 0.96, 0.8], 0.032, c, { no: 1, g: 0.3 });
I8.wz_robe = (B) => {
  const g = B.torso;
  robe3(B, "wz_robeA", "#1a3288", { trim: gold8, t: BR2("#ffc93a", -0.045, 0.085, { x: RN(9) }) });
  bladeP(g, "od_armor3", "#1a3288", gold8, { n: 4, w: 0.165, sp: 0.2, g: 0.4 });
  placket(B, "wz_robeP", gold8);
  beltT(B, brown3);
  buckle(onT(g, 0, 0.2, 0.15), gold8, 1.1);
  star5(onT(g, PI6, 0.56, 0.065), "", 1.25, "#ffd23a");
  collarT(B, "#2a4cc0");
};
I8.wz_robe.sleeve = "#1a3288";
var rag = (a) => {
  const v = a / 6.2832 * 9;
  return 0.1 * (2 * A6(v - Math.round(v))) + 0.02 * S5(a * 2 + 1);
};
I8.nc_robe = (B) => {
  const g = B.torso;
  robe3(B, "nc_robeA", "#2e1f62", { hem: rag, y0: -0.165, t: { k: "fold", on: "round", x: RN(9), c: dk("#2e1f62", 1.6) } });
  bladeP(g, "od_armor3", "#2e1f62", "#6a36cc", { n: 4, w: 0.165, sp: 0.2, g: 0.4 });
  placket(B, "wz_robeP", "#8a5fd8", 0.04);
  put9(g, "nc_robeR", U8(0.01, E3(0.1, 0.03, (x, y, z) => H7(y - 0.23 - 0.02 * S5(Math.atan2(x, z) * 20), 0) - 0.045), E3(0.1, 0.03, (x, y, z) => H7(y - 0.15 - 0.02 * S5(Math.atan2(x, z) * 20), 0) - 0.04)), TB, 0.034, "#d0a868");
  const k = onT(g, 0, 0.19, 0.16);
  put9(k, "nc_robeK", U8(0.02, sph8([0, 0, 0], 0.085), cap8([0, 0, 0], [-0.1, -0.26, 0.02], 0.045), cap8([0, 0, 0], [0.09, -0.22, 0.02], 0.045)), [-0.2, -0.36, -0.12, 0.2, 0.12, 0.12], 0.028, "#d0a868");
  skul(onT(g, PI6, 0.56, 0.07), 1);
  collarT(B, "#6a36cc");
};
I8.nc_robe.sleeve = "#2e1f62";
var fl = (k, y0, h, o, n, f) => {
  const s = skirt2(0.26, y0, 0, () => 0, o, 0.05);
  return (x, y, z) => {
    const v = Math.atan2(x, z) / 6.2832 * n + f, q = 1 - 2 * A6(v - Math.round(v) + 0.12 * S5(y * 16));
    return mx5(s(x, y, z), (y - y0 - 0.035 - h * Math.pow(mx5(0, q), 0.8)) * 0.55);
  };
};
I8.py_robe = (B) => {
  const g = B.torso;
  robe3(B, "wz_robeA", "#9c0c20", { t: { k: "fade", on: "round", y0: 0.55, y1: -0.1, c: "#f05a0c" } });
  bladeP(g, "od_armor3", "#f07a12", "#9c0c20", { n: 4, w: 0.165, sp: 0.2, g: 0.4 });
  put9(g, "py_robeF", fl("", -0.13, 0.22, 0.062, 9, 0), TB, 0.038, "#ff8a1e", { no: 1 });
  put9(g, "py_robeG", fl("", -0.13, 0.1, 0.078, 9, 0), TB, 0.036, "#ffd23a", { no: 1 });
  placket(B, "wz_robeP", gold8);
  beltT(B, "#5a2418");
  gem4(onT(g, 0, 0.2, 0.17), "py_robeK", 0.13, 0.16, "#ffb02e");
  collarT(B, "#ff8a1e");
};
I8.py_robe.sleeve = "#9c0c20";
var apron = (B, k, c, c22) => {
  tuck(B);
  const g = B.torso, s = skirt2(0.24, -0.135, 0, () => 0, 0.075, 0.045), t = coat8(0.075, -9, 9);
  put9(g, "al_apronA", (x, y, z) => {
    const a = A6(Math.atan2(x, z));
    return mx5(mn3(s(x, y, z), mx5(A6(t(x, y, z)) - 0.045, 0.2 - y) * 0.9), mx5(y - 0.74, y > 0.36 ? A6(x) - 0.34 - 0.5 * mx5(0, 0.44 - y) : (a - 1.35) * 0.5));
  }, [-0.9, -0.42, -0.1, 0.9, 0.86, 0.86], 0.044, c, { t: { k: "stitch", on: "round", x: RN(30), y: 0.03, y0: -0.08, y1: 0.72, c: "#d9a866" } });
  put9(g, "al_apronS", M5(E3(0.075, 0.034, (x, y, z) => mx5(A6(y - 0.24) - 0.045, z - 0.2)), E3(0.072, 0.034, (x, y, z) => mx5(A6(A6(x) - 0.27 + 0.12 * (z < 0 ? 0.9 - y : 0)) - 0.045, 0.68 - y, -z)), E3(0.072, 0.034, (x, y, z) => mx5(mn3(A6(x - (y - 0.56) * 0.85), A6(x + (y - 0.56) * 0.85)) * 0.75 - 0.045, 0.25 - y, z))), TB, 0.036, c22, { no: 1 });
};
I8.al_apron = (B) => {
  const g = B.torso;
  robe3(B, "al_apronR", "#cdb98e", { y0: -0.12 });
  caps(B, "#cdb98e");
  apron(B, "", "#5a3218", "#33200f");
  const V2 = [-0.21, -0.07, 0.07, 0.21].map((x) => {
    const n = onT(g, x * 1.9, 0.4, 0.13), p = n.position.toArray();
    g.remove(n);
    return p;
  });
  ["#5dff8a", "#ff5da2", "#ffd23a", "#b45aff"].forEach((c, i) => {
    const n = G9(g, ...V2[i]);
    put9(n, "al_apronT", cap8([0, -0.06, 0], [0, 0.1, 0], 0.05), [-0.11, -0.17, -0.11, 0.11, 0.21, 0.11], 0.028, c, { g: 0.8, o: 0.014 });
  });
  put9(g, "al_apronP", E3(0.135, 0.04, (x, y, z) => mx5(A6(y - 0.32) - 0.065, A6(x) - 0.36, -z)), [-0.5, 0.2, 0.2, 0.5, 0.46, 0.86], 0.034, "#5a3420");
  collarT(B, "#ffffff");
};
I8.al_apron.sleeve = "#cdb98e";
var rune2 = (p, k, s, c) => {
  const g = G9(p, 0, 0, 0);
  g.scale.setScalar(s);
  return put9(g, "rs_apronM", M5(cap8([-0.13, -0.16, 0], [-0.13, 0.16, 0], 0.032), cap8([0.13, -0.16, 0], [0.13, 0.16, 0], 0.032), cap8([-0.13, 0.15, 0], [0.13, -0.04, 0], 0.03), cap8([0.13, 0.15, 0], [-0.13, -0.04, 0], 0.03)), [-0.22, -0.25, -0.08, 0.22, 0.25, 0.08], 0.026, c, { no: 1 });
};
I8.rs_apron = (B) => {
  const g = B.torso;
  apron(B, "", "#55301a", "#2e1b10");
  beltT(B, "#4a2a1c");
  buckle(onT(g, 0, 0.2, 0.15), gold8, 1.1);
  rune2(onT(g, 0, 0.545, 0.125), "", 0.92, "#5fe0ff");
};
I8.wz_shoes = (t, s) => {
  const g = boot2(t, s, { c: "#5a3218", h: 0.2, shaft: "#1a3288", cuff: gold8, cg: 0.5, buckle: gold8 });
  put9(g, "wz_shoesT", horn3([[0, -0.03, 0.38], [0, -0.02, 0.52], [0, 0.08, 0.6], [0, 0.16, 0.54]], 0.11, 0.045), [-0.18, -0.18, 0.24, 0.18, 0.28, 0.78], 0.034, "#5a3218");
};
I8.nc_boots = (t, s) => boot2(t, s, { c: "#2e1f62", h: 0.28, cuff: "#6a36cc", strap: "#6a36cc", buckle: "#c79aff", sole: "#1f1a33" });
I8.py_boots = (t, s) => {
  const g = boot2(t, s, { c: "#9c0c20", h: 0.24, sole: "#ff9a2e", buckle: gold8 });
  const f = (R, h, n) => (x, y, z) => {
    const v = Math.atan2(x, z) / 6.2832 * n, q = 1 - 2 * A6(v - Math.round(v) + 0.1 * S5(y * 18));
    return mx5(A6(H7(x, z) - R) - 0.03, 0.03 - y, (y - 0.1 - h * q) * 0.6) * 0.9;
  };
  put9(g, "py_bootsF", f(0.225, 0.3, 7), [-0.32, -0.05, -0.32, 0.32, 0.46, 0.32], 0.03, "#ff8a1e");
  put9(g, "py_bootsG", f(0.245, 0.15, 7), [-0.34, -0.05, -0.34, 0.34, 0.32, 0.34], 0.03, "#ffd23a", { no: 1 });
};
I8.rs_boots = (t, s) => boot2(t, s, { c: "#4a3a38", h: 0.28, cuff: "#6b5450", strap: "#2a2022", buckle: silver3, toe: iron, sole: "#1e1a20" });
I8.wz_wand = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  h.scale.setScalar(0.9);
  put9(h, "wz_wandA", U8(0.04, chain8(line([[0, -0.95, 0], [0.03, -0.4, 0], [0, 0, 0], [-0.03, 0.5, 0], [0.02, 1, 0]]), () => 0.07), chain8(line([[0.02, 1, 0], [0.24, 1.1, 0], [0.28, 1.34, 0], [0.18, 1.48, 0]]), (t) => 0.076 - 0.04 * t), chain8(line([[0.02, 1, 0], [-0.2, 1.1, 0], [-0.25, 1.34, 0], [-0.16, 1.48, 0]]), (t) => 0.076 - 0.04 * t)), [-0.4, -1.1, -0.18, 0.42, 1.62, 0.18], 0.036, "#54301a", { t: WD("#54301a") });
  gem4(G9(h, 0.02, 1.48, 0), "wz_wandG", 0.16, 0.46, "#57d4ff");
  put9(h, "wz_wandR", M5(ring8(0.34, 0.05, 0.045), ring8(0.92, 0.055, 0.045)), [-0.17, 0.24, -0.17, 0.17, 1.06, 0.17], 0.03, gold8, { g: 0.7, no: 1 });
};
I8.wz_orb = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  stick3(h, "wz_orbH", -0.14, 0.16, 0.085, gold8, { g: 0.7 });
  put9(h, "wz_orbC", U8(0.02, ...[0, 1, 2, 3].map((i) => {
    const a = i * Q5 + PI6 / 4;
    return chain8(line([[S5(a) * 0.05, 0.14, C6(a) * 0.05], [S5(a) * 0.26, 0.2, C6(a) * 0.26], [S5(a) * 0.36, 0.42, C6(a) * 0.36]]), (t) => 0.055 - 0.025 * t);
  })), [-0.46, 0.04, -0.46, 0.46, 0.5, 0.46], 0.032, gold8, { g: 0.7 });
  put9(h, "wz_orbB", sph8([0, 0.54, 0], 0.33), [-0.4, 0.14, -0.4, 0.4, 0.94, 0.4], 0.044, "#5a2cd8", { g: 1 });
  const g = G9(h, 0, 0.52, 0.31);
  star5(g, "", 0.8, "#ffd23a");
  0;
};
I8.nc_lantern = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  const K1 = "#2a2540";
  put9(h, "nc_lanternR", TR8(ring8(0, 0.17, 0.036), [0, -0.16, 0], [Q5, 0, Q5]), [-0.12, -0.42, -0.26, 0.12, 0.1, 0.26], 0.028, "#8a86a8", { g: 0.6 });
  const g = G9(h, 0, -0.5, 0);
  g.scale.setScalar(0.92);
  put9(g, "nc_lanternT", U8(0.03, lathe8([[0.26, 0.18], [0.24, 0.24], [0.06, 0.36]]), sph8([0, 0.36, 0], 0.06)), [-0.36, 0.08, -0.36, 0.36, 0.5, 0.36], 0.036, K1, { g: 0.5 });
  put9(g, "nc_lanternB", M5(lathe8([[0.24, -0.32], [0.27, -0.24], [0.22, -0.2]]), ...[0, 1, 2, 3].map((i) => {
    const a = i * Q5 + PI6 / 4;
    return cap8([S5(a) * 0.225, -0.24, C6(a) * 0.225], [S5(a) * 0.225, 0.2, C6(a) * 0.225], 0.034);
  })), [-0.36, -0.4, -0.36, 0.36, 0.3, 0.36], 0.034, K1, { g: 0.5 });
  put9(g, "nc_lanternG", ell8([0, -0.02, 0], [0.245, 0.235, 0.245]), [-0.31, -0.32, -0.31, 0.31, 0.29, 0.31], 0.036, "#2fe08a", { g: 0.9, no: 1 });
  const s = G9(g, 0, -0.01, 0.225);
  skul(s, 0.62, "#e8fff0");
};
I8.al_flask = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  h.scale.setScalar(1.08);
  put9(h, "al_flaskN", U8(0.02, cap8([0, 0.5, 0], [0, 0.9, 0], 0.115), ring8(0.92, 0.12, 0.045)), [-0.24, 0.36, -0.24, 0.24, 1.06, 0.24], 0.034, "#c9f5dc", { g: 0.9 });
  put9(h, "al_flaskB", sph8([0, 0.44, 0], 0.36), [-0.44, 0.02, -0.44, 0.44, 0.86, 0.44], 0.044, "#35d86a", { g: 1 });
  put9(h, "al_flaskC", cap8([0, 0.96, 0], [0, 1.08, 0], 0.095, 0.105), [-0.18, 0.8, -0.18, 0.18, 1.24, 0.18], 0.032, "#c98a4a");
  put9(h, "al_flaskD", M5(sph8([-0.12, 0.36, 0.325], 0.06), sph8([0.08, 0.28, 0.325], 0.045), sph8([0.15, 0.46, 0.32], 0.055), sph8([-0.02, 0.52, 0.355], 0.038)), [-0.26, 0.18, 0.2, 0.26, 0.62, 0.42], 0.024, "#c4ffd4", { no: 1 });
  put9(h, "al_flaskL", ell8([-0.17, 0.62, 0.24], [0.065, 0.05, 0.05]), [-0.28, 0.52, 0.14, -0.06, 0.72, 0.34], 0.024, "#ffffff", { no: 1 });
  stick3(h, "al_flaskH", -0.12, 0.14, 0.08, "#c9f5dc");
};
I8.al_tube = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  put9(h, "al_tubeA", cap8([0, -0.34, 0], [0, 0.52, 0], 0.115), [-0.18, -0.52, -0.18, 0.18, 0.7, 0.18], 0.036, "#a44af0", { g: 1 });
  put9(h, "al_tubeB", U8(0.02, cap8([0, 0.52, 0], [0, 0.72, 0], 0.12), ring8(0.8, 0.12, 0.05)), [-0.24, 0.34, -0.24, 0.24, 0.92, 0.24], 0.034, "#e9d8ff", { g: 1 });
  put9(h, "al_tubeC", cap8([0, 0.84, 0], [0, 0.94, 0], 0.09, 0.1), [-0.17, 0.7, -0.17, 0.17, 1.1, 0.17], 0.03, "#c98a4a");
  put9(h, "al_tubeD", M5(sph8([-0.03, 0.3, 0.1], 0.045), sph8([0.04, 0.44, 0.1], 0.036), sph8([-0.02, 0.55, 0.105], 0.03)), [-0.14, 0.2, 0.02, 0.14, 0.64, 0.18], 0.022, "#f3dcff", { no: 1 });
};
I8.py_book = (B) => {
  const h = G9(B.grip, 0, 0.46, 0.08);
  h.rotation.set(-0.3, 0, 0);
  h.scale.setScalar(1.12);
  const op = (f2) => (x, y, z) => f2(x, y, z - 0.28 * A6(x) + 0);
  put9(h, "py_bookA", op(box8([0, 0, -0.02], [0.47, 0.33, 0.045], 0.03)), [-0.58, -0.44, -0.14, 0.58, 0.44, 0.28], 0.038, "#7a1010");
  put9(h, "py_bookB", op(SUB8(0.01, box8([0, 0, 0.05], [0.42, 0.285, 0.05], 0.03), cap8([0, -0.4, 0.12], [0, 0.4, 0.12], 0.035))), [-0.5, -0.38, -0.08, 0.5, 0.38, 0.3], 0.036, "#fff0cc", { o: 0.014 });
  put9(h, "py_bookC", op(M5(...[0, 1, 2, 3].map((i) => cap8([-0.32, 0.17 - 0.11 * i, 0.105], [-0.12 - 0.05 * (i & 1), 0.17 - 0.11 * i, 0.105], 0.015)))), [-0.4, -0.24, 0.05, 0, 0.26, 0.28], 0.022, "#a8762c", { no: 1 });
  const f = G9(h, 0.21, -0.02, 0.17);
  f.rotation.y = -0.27;
  f.scale.z = 0.35;
  flame3(f, "", 0.5);
  stick3(h, "py_bookH", -0.5, -0.3, 0.085, "#b3261e");
};
I8.py_fire = (B) => {
  const h = G9(B.grip, 0, 0.42, 0);
  flame3(h, "", 1.1);
  stick3(B.grip, "py_fireH", -0.08, 0.2, 0.095, "#ff7a1e");
};
I8.rs_hammer = (B) => {
  const h = G9(B.grip, 0, 0, 0);
  h.scale.setScalar(0.96);
  stick3(h, "vt_hammerH", -0.46, 0.66, 0.085, "#7a4a2c");
  put9(h, "rs_hammerB", INT8(0.04, box8([0, 0.96, 0], [0.5, 0.3, 0.32], 0.07), (x, y, z) => A6(x) + A6(y - 0.96) - 0.72), [-0.6, 0.56, -0.42, 0.6, 1.36, 0.42], 0.044, "#6d7a99", { g: 0.3, t: HM_("#6d7a99", { on: "flat", x: 0.2 }) });
  put9(h, "rs_hammerR", MIR8(box8([0.4, 0.96, 0], [0.075, 0.24, 0.35], 0.03)), [-0.56, 0.62, -0.44, 0.56, 1.3, 0.44], 0.038, "#434c69", { g: 0.5, no: 1 });
  for (const s of [0, 1]) {
    const n = G9(h, 0, 0.96, s ? -0.33 : 0.33);
    n.rotation.y = s * PI6;
    rune2(n, "", 1.15, "#5fe0ff");
  }
  put9(h, "vt_hammerK", M5(ring8(-0.48, 0.05, 0.065), ring8(0.62, 0.07, 0.055)), [-0.2, -0.62, -0.2, 0.2, 0.75, 0.2], 0.032, gold8, { g: 0.7, no: 1 });
};
I8.rs_goggles = (B) => {
  const h = B.head;
  put9(h, "rs_gogglesS", hol3(CUT2(skull9(0.045), (x, y, z) => A6(y - 0.4 - 0.14 * z) - 0.055)), bb4(0.15, 0.75, 1.02), 0.036, "#6b3f28");
  const g = onF2(h, skull9(0.12), 0, 0.62);
  g.scale.setScalar(1.08);
  goggle(g, "#8a94b0", "#ff9a2e");
};
I8.rs_goggles.hair = 1;
I8.wz_beard = (B) => {
  const L2 = [];
  for (const [x, l] of [[0, 0.78], [-0.2, 0.62], [0.2, 0.62], [-0.38, 0.44], [0.38, 0.44]]) L2.push(chain8(line([[x, -0.6, 0.64], [x * 1.05 + 0.05, -0.6 - l * 0.5, 0.7], [x * 0.9 - 0.04, -0.6 - l, 0.62]]), (t) => 0.15 - 0.13 * t));
  beard2(B, "wz_beard", { h: B.head, c: "#c3cad9", c2: "#dde2ec", l: 1.2, dy: 0.42, more: L2 });
};
I8.wz_beard.see = 1;
I8.nc_bones = (B) => {
  const h = N02(B);
  put9(h, "nc_bonesA", cord2(0.035, 0.034), NB, 0.03, "#6b4a34");
  const L2 = [];
  for (const a of [-0.92, -0.5, 0.5, 0.92]) {
    const p = pt2(a, 0.085, 0.04), q = pt2(a * 1, 0.1, 0.24);
    L2.push(cap8(p, q, 0.036), sph8([p[0] - 0.03, p[1] + 0.01, p[2]], 0.044), sph8([p[0] + 0.03, p[1] + 0.01, p[2]], 0.044), sph8([q[0] - 0.03, q[1] - 0.01, q[2]], 0.044), sph8([q[0] + 0.03, q[1] - 0.01, q[2]], 0.044));
  }
  put9(h, "nc_bonesB", M5(...L2), NB, 0.028, bone, { o: 0.016 });
  const g = G9(h, ...pt2(0, 0.13, 0.15));
  g.scale.y = 1.3;
  skul(g, 0.72);
};

// ../../home/user/f6/n3/items/b9-unique-backs.js
import { T as T10, put as put10, G as G10, ITEM as I9 } from "../monkey.js";
import { sph as sph9, ell as ell9, cap as cap9, box as box9, tor as tor9, U as U9, SUB as SUB9, INT as INT9, OFF as OFF9, SHELL as SHELL9, MIR as MIR9, TR as TR9, chain as chain9, smin as smin9, cl as cl10 } from "../sdf.js";
import { ban as ban9, dome as dome9, lathe as lathe9, ring as ring9, gold as gold9 } from "../lib.js";
import { coat as coat9, skull as skull10, ANCH as ANCH7, BODY as BODY5 } from "../m16.js";
var GOL = "#ffb52c";
var CY = "#45e0ff";
var PK = "#ff7fc4";
var PK2 = "#e0418f";
var PUR = "#7a35c8";
var YE = "#ffd02e";
var GR = "#43b549";
var RB = ["#d3202c", "#f07a14", "#f7c718", "#2fa53a", "#2374e0", "#6a2fc8"];
var berry = (p, s) => {
  const g = G10(p, 0, 0, 0);
  g.scale.setScalar(s);
  put10(g, "uqf_brA", U9(0.06, sph9([0, 0.05, 0], 0.15), cap9([0, 0.02, 0], [0, -0.14, 0], 0.13, 0.05)), [-0.24, -0.26, -0.22, 0.24, 0.27, 0.22], 0.03, "#f0304a", { g: 0.5, o: 0.02 });
  put10(g, "uqf_brL", U9(0.01, ...[0, 1, 2, 3, 4].map((i) => cap9([0, 0.2, 0], [S3(i * 1.257) * 0.16, 0.15, C4(i * 1.257) * 0.16], 0.045, 0.015)), cap9([0, 0.18, 0], [0, 0.29, 0], 0.025)), [-0.24, 0.08, -0.24, 0.24, 0.36, 0.24], 0.024, GR, { o: 0.012 });
};
var heart = (x, y) => {
  x = A4(x);
  if (y + x > 1) return H5(x - 0.25, y - 0.75) - Math.SQRT2 / 4;
  const m = 0.5 * mx3(x + y, 0);
  return Math.sqrt(Math.min(x * x + (y - 1) * (y - 1), (x - m) * (x - m) + (y - m) * (y - m))) * Math.sign(x - y);
};
var crown = (h, k, c, n, lo, hi, o = {}) => put10(h, k, (x, y, z) => {
  const r = H5(x, z), a = Math.atan2(x, z), t = A4((a / (PI4 * 2) * n % 1 + 1.5) % 1 - 0.5) * 2, up = o.front ? 1 + o.front * mx3(0, C4(a)) ** 4 : 1, top2 = lo + (hi - lo) * up * Math.pow(1 - t, o.p || 1.2);
  return RD(A4(r - (0.8 + y * 0.12)) - 0.05, mx3((y - top2) * 0.55, -y - 0.06)) * 0.8;
}, [-1.08, -0.14, -1.08, 1.08, hi * (1 + (o.front || 0)) + 0.08, 1.08], 0.036, c, { g: 0.7 });
var CS = capeS({ w1: 0.6, w0: 0.38 });
var cape2 = (B, k, c, c22, cl_, mt3) => {
  const h = B.cape = G10(B.torso, 0, 0.97, -0.12);
  sheet(h, k + "A", CS, c, { g: 0.1, o: 0.013 });
  trim(h, k + "T", CS, c22, { g: 0.5, o: 0.013 });
  const n = shirtNode(B);
  put10(n, k + "C", E2(0.125, 0.04, (x, y, z) => A4(y - 0.86 + 0.13 * cl10(z / 0.42 + 0.25)) - 0.075), SB, 0.038, c);
  if (mt3) {
    for (const s of [-1, 1]) {
      const q = onC(n, s * 0.42, 0.76, 0.165);
      put10(q, "uqc_capeM", TR9(lathe9([[0.125, -0.04], [0.125, 0.02], [0.095, 0.045], [0.08, 0.03]]), [0, 0, 0], [Q3, 0, 0]), [-0.19, -0.19, -0.1, 0.19, 0.19, 0.1], 0.026, c22, { g: 0.8, m: 0.7, o: 0.016 });
      gem3(G10(q, 0, 0, 0.03), "uqc_bootsJ", 0.055, 0.075, cl_, { no: 1 });
    }
    const c0 = coat9(0.175, -9, 9);
    put10(n, "uqc_capeN", (x, y, z) => {
      const a = Math.atan2(x, z), i = fr(a / 0.115);
      return mx3(H5(c0(x, y, z), y - 0.7 - 0.1 * (a / 0.42) ** 2) - 0.03 - 0.016 * S3(i * PI4), A4(a) * 0.6 - 0.24, -z) * 0.8;
    }, [-0.45, 0.55, 0.1, 0.45, 0.95, 0.95], 0.026, c22, { g: 0.8, m: 0.6, o: 0.014 });
  } else bowT(onC(n, 0, 0.73, 0.165), "sm_armorW", k === "uqf_cape" ? cl_ : c22, 0.8);
  return h;
};
var onCape = (h, x, y, s = 1) => onS(h, CS, x, y, s);
var straps2 = (B, c) => put10(shirtNode(B), "bk_strap", E2(0.07, 0.048, (x, y, z) => mx3(A4(A4(x) - 0.27) - 0.05, 0.16 - y - 0.3 * (z < 0 ? 1 : 0))), SB, 0.036, c, { o: 0.018 });
var flameJ = (h, k, x, y, s = 1) => {
  const g = G10(h, x, y, 0);
  g.scale.setScalar(s);
  put10(g, "bk_flameA", U9(0.04, cap9([0, 0.02, 0], [0, -0.2, 0], 0.13, 0.1), cap9([0, -0.2, 0], [0, -0.44, 0], 0.1, 0.012)), [-0.2, -0.52, -0.2, 0.2, 0.22, 0.2], 0.034, "#ff8a1f", { o: 0.02 });
  put10(g, "bk_flameB", U9(0.03, cap9([0, 0.02, 0], [0, -0.2, 0], 0.075, 0.03)), [-0.14, -0.3, -0.14, 0.14, 0.16, 0.14], 0.028, "#fff08a", { no: 1, o: 0 });
};
var AU = "#f7b01e";
var INKY = "#1f1d29";
var circ = (L2, N, w = 0.017) => {
  const g = L2.flatMap((p) => p.slice(1).map((b, i) => seg(p[i], b)));
  return (x, y) => {
    let d = 9;
    for (const f of g) d = Math.min(d, f(x, y) - w);
    for (const n of N) d = Math.min(d, H5(x - n[0], y - n[1]) - w * 2.1);
    return d;
  };
};
var GD = "#f09a14";
var GM = { g: 0.7, m: 0.35 };
var FG = (a, b) => ({ k: "fade", on: "flat", y0: a, y1: b, c: "#ffc22e" });
var inN2 = (n, f) => {
  n.updateMatrix();
  const m = n.matrix.clone().invert(), v = new T10.Vector3(), k = n.scale.x;
  return (x, y, z) => {
    v.set(x, y, z).applyMatrix4(m);
    return f(v.x, v.y, v.z) * k;
  };
};
var LT = () => ({ no: 1, mat: hud(1) });
var dia = (p, k, w, h, d = 0.095) => put10(p, k, (x, y, z) => (mx3(A4(x) / w + A4(y) / h + A4(z) / (d * 1.9), A4(x) / (w * 1.6) + A4(y) / (h * 1.6) + A4(z) / d * 0.72) - 1) * w * 0.55, [-w - 0.05, -h - 0.05, -d * 1.5 - 0.04, w + 0.05, h + 0.05, d * 1.5 + 0.04], 0.022, "#4fcfff", { no: 1, g: 0.9, m: 0.01 });
var top8 = (a, k = 0) => {
  const t = A4(fr(a / (PI4 * 2) * 8 + 0.5) - 0.5) * 2, f = 1 + 0.34 * mx3(0, C4(a)) ** 6;
  return 0.24 + 0.52 * f * Math.pow(1 - t, 1.55) + k;
};
I9["uqc_crownP"] = (B) => I9["uqc_crown"](B, 1);
I9["uqc_crown"] = (B, plain) => {
  const h = G10(B.head, 0, 0.36, -0.03);
  h.rotation.set(-0.08, 0, -0.05);
  const R = (y) => 0.8 + 0.17 * y, s = (a) => {
    const d = (top8(a + 0.02) - top8(a - 0.02)) / 0.036;
    return 1 / H5(1, d);
  };
  put10(h, "uqc_crownA", (x, y, z) => {
    const r = H5(x, z), a = Math.atan2(x, z);
    return RD((r - R(y) < 0 ? R(y) - r : r - R(y)) - 0.056, mx3((y - top8(a)) * s(a), -y), 0.012) * 0.85;
  }, [-1.14, -0.08, -1.14, 1.14, 1.26, 1.14], 0.036, "#d9820f", { g: 0.6, m: 0.3, t: FG(-0.1, 0.7), ao: (x, y, z) => 0.5 + 0.5 * st(0.75, 0.15, y) });
  put10(h, "uqc_crownE", (x, y, z) => {
    const r = H5(x, z), a = Math.atan2(x, z);
    return Math.min(H5(r - R(y), (y - top8(a)) * s(a)) - 0.062, H5(r - 0.825, (y - 5e-3) * 1) - 0.068, H5(r - 0.855, y - 0.23) - 0.048) * 0.8;
  }, [-1.18, -0.12, -1.18, 1.18, 1.32, 1.18], 0.034, AU, { g: 0.8, m: 0.6, o: 0.018 });
  const li = (a, y) => {
    const u = (fr(a / (PI4 * 2) * 8 + 0.5) - 0.5) * PI4 / 4 * 0.88;
    return circ([[[-0.3, 0.34], [-0.2, 0.34], [-0.13, 0.42], [-0.13, 0.52]], [[0.3, 0.34], [0.2, 0.34], [0.13, 0.42], [0.13, 0.52]], [[0, 0.6], [0, 0.76]]], [], 0.023)(u, y);
  };
  put10(h, "uqc_crownL", (x, y, z) => mx3(A4(H5(x, z) - R(y) - 0.058) - 0.038, li(Math.atan2(x, z), y)) * 0.85, [-1.08, 0.28, -1.08, 1.08, 0.82, 1.08], 0.024, CY, { no: 1, mat: hud(1) });
  for (let i = 0; i < 8; i++) {
    const a = i * PI4 / 4, f1 = 0.34 * mx3(0, C4(a)) ** 6, y = 0.75 + 0.52 * f1, r = R(y), g = G10(h, S3(a) * r, y + 0.1, C4(a) * r);
    g.rotation.y = a;
    g.scale.setScalar(i ? i & 1 ? 1 : 1.1 : 1.45);
    put10(g, "uqc_crownD", (x, y2, z) => mx3(A4(x) / 0.15 + A4(y2) / 0.25 + A4(z) / 0.17 - 1, (A4(z) - 0.04) * 8) * 0.085 - 0.01, [-0.2, -0.31, -0.11, 0.2, 0.31, 0.11], 0.026, AU, { g: 0.8, m: 0.6, o: 0.014 });
    dia(g, "uqc_crownG", 0.112, 0.188);
    const b = a + PI4 / 8;
    for (const [q, z] of [[b, 0.72], [a, 0.46]]) {
      const j = G10(h, S3(q) * 0.885, 0.115, C4(q) * 0.885);
      j.rotation.y = q;
      j.scale.setScalar(z);
      if (q === a && !i) continue;
      dia(j, "uqc_crownG", 0.112, 0.188);
    }
  }
  const e = G10(h, 0, 0.36, 0.95);
  e.rotation.x = 0.12;
  ban9(e, "uqc_crownN", 0.36, 0.024);
  if (plain !== 1) put10(h, "uqc_crownR", M4(TR9(ring9(0, 1.17, 0.05), [0, 0.4, 0], [0.22, 0, 0.18]), TR9(ring9(0, 1.17, 0.05), [0, 0.4, 0], [-0.2, 0, -0.2])), [-1.29, -0.05, -1.29, 1.29, 0.85, 1.29], 0.036, "#ffe28a", { no: 1, g: 0.8 });
};
I9["uqc_armor"] = (B) => {
  tuck(B);
  const g = B.torso, c0 = coat9(0, -9, 9), PL2 = pol2([[0.03, 0.36], [0.62, 0.36], [0.62, 0.6], [0.47, 0.81], [0.03, 0.81]]);
  put10(g, "uqc_armorA", coat9(0.068, 0.12, 0.89), SB, 0.044, "#c9760c", { ...GM, t: FG(0, 1.1) });
  put10(g, "uqc_armorS", E2(0.092, 0.052, (x, y, z) => PL2(A4(x), y)), SB, 0.036, "#e6900f", { ...GM, t: FG(0.22, 0.76) });
  const T0 = (f) => MIR9(TR9(f, [0.53, 0.84, 0], [0, 0, 0.46])), d1 = ell9([0.02, -0.02, 0], [0.275, 0.335, 0.35]), d2 = ell9([0.035, -0.1, 0], [0.275, 0.32, 0.355]), v = [0.075, 0.06, 0.335];
  put10(g, "uqc_armorU", T0((x, y, z) => mx3(d1(x, y, z), -0.06 - y)), [-1.1, 0.38, -0.48, 1.1, 1.28, 0.48], 0.036, GD, { ...GM, o: 0.02, t: FG(0.6, 1.08) });
  put10(g, "uqc_armorV", T0(M4((x, y, z) => H5(d1(x, y, z) - 4e-3, y + 0.065) - 0.034, (x, y, z) => RD(A4(d2(x, y, z) + 0.034) - 0.05, mx3(-0.165 - y, y + 0.03), 0.03) * 0.9)), [-1.14, 0.34, -0.52, 1.14, 1.24, 0.52], 0.03, "#c9760c", { ...GM, o: 0.014 });
  const cf = circ([[[0.24, 0.75], [0.4, 0.75], [0.5, 0.63], [0.5, 0.44]], [[0.22, 0.43], [0.38, 0.43]]], [], 0.022), cb = circ([[[0.13, 0.43], [0.13, 0.62], [0.23, 0.72], [0.42, 0.72]], [[0.3, 0.45], [0.3, 0.56], [0.42, 0.62]]], [], 0.022);
  put10(g, "uqc_armorL", M4((x, y, z) => mx3(A4(c0(x, y, z) - 0.128) - 0.036, z > 0 ? cf(A4(x), y) : cb(A4(x), y), y - 0.86) * 0.85, T0(ell9([v[0], v[1], v[2] + 0.03], [0.066, 0.066, 0.04]))), [-0.94, 0.1, -0.86, 0.94, 1.2, 0.9], 0.022, CY, LT());
  const r = onC(g, 0.52, 0.585, 0.125), bk = onC(g, 0, 0.215, 0.15), p = onC(g, 0, 0.59, 0.15), sq = (o) => (x, y) => mx3(A4(x), A4(y)) - o, ro = (x, y) => Math.min(A4(H5(x, y) - 0.084) - 0.014, ...[0, 1, 2, 3].map((i) => A4(H5(x - S3(i * Q3) * 0.037, y - C4(i * Q3) * 0.037) - 0.037) - 0.011)), sh2 = soft([[-0.2, 0.2, 1], [0, 0.25], [0.2, 0.2, 1], [0.2, -0.02], [0.13, -0.17], [0, -0.28, 1], [-0.13, -0.17], [-0.2, -0.02]]), z_ = (k) => (x, y) => sh2(x * k, y * k) / k;
  put10(g, "uqc_armorB", E2(0.108, 0.05, (x, y, z) => A4(y - 0.215) - 0.08), SB, 0.034, "#54290f", { g: 0.2 });
  put10(g, "uqc_armorE", M4(inN2(bk, flat4(sq(0.125), 0.05, 0.02)), inN2(p, flat4(z_(0.9), 0.06, 0.026))), [-0.34, 0.03, 0.2, 0.34, 0.96, 0.95], 0.027, GD, { ...GM, o: 0.018, t: FG(0.15, 0.8) });
  put10(p, "uqc_armorF", flat4(z_(1.1), 0.084, 0.01), [-0.25, -0.32, -0.13, 0.25, 0.29, 0.13], 0.024, "#3a1c08", { no: 1, mat: hud(13) });
  put10(g, "uqc_armorO", M4(...[-1, 1].flatMap((s) => [0.62, 0.8].map((a) => (x, y, z) => mx3(A4(c0(x, y, z) - 0.15) - 0.02, A4(Math.atan2(x, z) - s * a - (y - 0.215) * 0.6 * s) * 0.55 - 0.016, A4(y - 0.215) - 0.045))), T0(ell9(v, [0.098, 0.098, 0.042])), MIR9(inN2(r, (x, y, z) => mx3(ro(x, y), A4(z) - 0.03) * 0.9))), [-0.94, 0.05, -0.86, 0.94, 1.2, 0.9], 0.021, "#5e2f08", { no: 1 });
  const N = 10, sc = (a) => {
    const t = (fr(a / (2 * PI4) * N + 0.5) - 0.5) * 2;
    return 0.02 - 0.115 * Math.sqrt(mx3(0, 1 - t * t * 0.97));
  }, gp = (a) => (A4(fr(a / (2 * PI4) * N + 0.5) - 0.5) - 0.5) * 2 * PI4 / N * 0.55;
  put10(g, "uqc_armorP", DR(0.16, -0.13, 0.075, 0.058, 0, 0, (x, y, z, a) => sc(a) - y), kb(-0.14, 0.19, 1), 0.034, "#c8730a", { ...GM, t: FG(-0.1, 0.14) });
  put10(g, "uqc_armorQ", M4((x, y, z) => {
    const a = Math.atan2(x, z), r3 = c0(x, mx3(y, 0.14), z);
    return mx3((H5(r3 - 0.082, (y - sc(a)) * 0.8) - 0.052) * 0.8, y - 0.2);
  }, neckR(0.072), (x, y, z) => H5(c0(x, y, z) - 0.1, (y - 0.335) * 0.95) - 0.04, inN2(bk, flat4(sq(0.064), 0.072, 0.01))), [-1, -0.21, -0.94, 1, 1.06, 1.05], 0.032, "#fcbf3a", { no: 1, g: 0.8, m: 0.6 });
};
I9["uqc_boots"] = (t, s) => {
  const so = (o, y0, y1) => (x, y, z) => {
    const w = (z > 0.12 ? 0.25 - 0.3 * mx3(0, z - 0.36) : 0.21 + 0.04 * cl10((z + 0.1) / 0.22)) + o, a = H5(mx3(0, A4(x) - w + 0.17), mx3(0, A4(z - 0.16) - 0.41 - o + 0.17)) - 0.17;
    return RD(a, mx3(y0 - y, y - y1), 0.014) * 0.88;
  };
  shoe2(t, "uqc_bootsA", GD);
  put10(t, "uqc_bootsS", so(0.04, -0.215, -0.115), [-0.38, -0.27, -0.4, 0.38, -0.06, 0.72], 0.034, "#2a2130", { o: 0.016 });
  put10(t, "uqc_bootsE", so(0.05, -0.128, -0.088), [-0.4, -0.19, -0.41, 0.4, -0.01, 0.73], 0.028, CY, LT());
  const ft = U9(0.08, ell9([0, 0.02, 0], [0.205, 0.17, 0.215]), ell9([0, -0.02, 0.24], [0.225, 0.145, 0.27])), pl = (o, z0, k) => (x, y, z) => RD(A4(ft(x, y, z) - o) - 0.05, mx3(z0 - z + k * A4(x), -0.115 - y), 0.014) * 0.84;
  put10(t, "uqc_bootsT", pl(4e-3, 0.15, 0.42), [-0.34, -0.18, 0.06, 0.34, 0.28, 0.66], 0.032, GD, { ...GM, o: 0.014, t: FG(-0.1, 0.16) });
  put10(t, "uqc_bootsU", pl(0.034, 0.29, 0.55), [-0.36, -0.18, 0.18, 0.36, 0.28, 0.7], 0.032, "#ffb21f", { ...GM, o: 0.014, t: FG(-0.1, 0.1) });
  const top2 = (a) => 0.33 + 0.16 * mx3(0, 1 - A4(a) / 0.75) - 0.03 * mx3(0, -C4(a)), R = (y) => 0.205 + 0.1 * cl10(y / 0.45);
  put10(t, "uqc_bootsL", (x, y, z) => {
    const r = H5(x, z);
    return RD(mx3(r - R(y), 0.1 + 0.1 * cl10(y / 0.45) - r), mx3(y - top2(Math.atan2(x, z)), -0.02 - y), 0.01) * 0.85;
  }, [-0.4, -0.08, -0.4, 0.4, 0.56, 0.42], 0.034, GD, { ...GM, t: FG(-0.12, 0.42) });
  const rg = (d, k, n = 28) => [...Array(n)].map((_, i) => {
    const a = i / n * 2 * PI4 - PI4, y = k(a);
    return [S3(a) * (R(y) + d), y, C4(a) * (R(y) + d)];
  });
  cords(t, "uqc_bootsI", [rg(-0.012, top2)], 0.04, "#ffd052", { g: 0.8, m: 0.5, o: 0.012 }, 1);
  cords(t, "uqc_bootsC", [rg(0, (a) => 0.1 + 0.1 * mx3(0, 1 - A4(a) / 0.75))], 0.02, CY, LT(), 1);
  const j = G10(t, 0, 0.335, 0.318);
  j.rotation.x = -0.12;
  plates(j, "uqc_bootsG", [[[0, 0.175], [-0.115, 0], [0, -0.185], [0.115, 0]]], 0.06, "#ffc93a", { g: 0.8, m: 0.5, o: 0.012 });
  const J = G10(j, 0, 0, 0.045);
  dia(J, "uqc_bootsJ", 0.066, 0.1, 0.07);
  for (const q of [s < 0 ? -1 : 1]) {
    const g = G10(t, q * 0.262, 0.1, -0.02);
    plates(g, "uqc_bootsF" + (q + 1), [[[0.1, 0.02], [0.02, 0.1], [-0.37, 0.34], [-0.13, 0.02]], [[0.09, -0.03], [0, 0.045], [-0.36, 0.185], [-0.13, -0.05]], [[0.07, -0.075], [-0.02, -5e-3], [-0.3, 0.045], [-0.12, -0.105]]], 0.046, "#ffc93a", { g: 0.8, m: 0.5, o: 0.012 }, (z, y, h) => [q * (0.012 + h + 0.42 * mx3(0, -z) * mx3(0, -z) + 0.05 * mx3(0, -z)), y, z]);
  }
};
I9["uqc_cape"] = (B) => {
  const h = cape2(B, "uqc_cape", INKY, AU, CY, 1), P2 = ([x, y]) => {
    const t = -y / 1.34;
    return [x / ((0.55 + 0.45 * t) * 0.95), t];
  }, m = (l) => [l.map(P2), l.map(([x, y]) => P2([-x, y]))];
  const N1 = [[-0.8, "1001", -1.05], [-0.42, "0110", -1.13], [0, "101", -1.15], [0.42, "010", -1.13], [0.8, "1010", -1.05]].flatMap(([u, q, y]) => [...q].flatMap((c, i) => {
    const U13 = -(u + (i - (q.length - 1) / 2) * 0.088), t = -y / 1.34, a = 0.024, b = 0.036;
    return c === "1" ? [[[U13, t - b], [U13, t + b]]] : [[[U13 - a, t - b * 0.6], [U13 - a * 0.4, t - b], [U13 + a * 0.4, t - b], [U13 + a, t - b * 0.6], [U13 + a, t + b * 0.6], [U13 + a * 0.4, t + b], [U13 - a * 0.4, t + b], [U13 - a, t + b * 0.6], [U13 - a, t - b * 0.6]]];
  }));
  lines(h, "uqc_capeL", CS, [...[[[0.14, -0.16], [0.14, -0.4], [0.28, -0.54], [0.28, -0.94]], [[0.27, -0.14], [0.27, -0.32], [0.44, -0.48], [0.44, -0.8]], [[0.6, -0.6], [0.6, -0.88]], [[0.42, -0.22], [0.42, -0.3]]].flatMap(m)], "#ffbe33", { g: 0.7 }, 0.015, [[0.28, -0.94], [0.44, -0.8], [0.6, -0.6], [0.42, -0.3]].flatMap((p) => [p, [-p[0], p[1]]]).map((p) => [...P2(p), 0.03]));
  lines(h, "uqc_capeN1", CS, N1, "#e0a02a", { g: 0.4 }, 95e-4);
  const g = onCape(h, 0, -0.6, 1.35);
  put10(g, "uqc_capeE", flat4(soft([[-0.24, -0.15, 1], [0.24, -0.15, 1], [0.33, 0.2, 1], [0.19, 0.08], [0.13, 0.02, 1], [0.06, 0.14], [0, 0.3, 1], [-0.06, 0.14], [-0.13, 0.02, 1], [-0.19, 0.08], [-0.33, 0.2, 1]], 3), 0.034, 0.014), [-0.41, -0.23, -0.1, 0.41, 0.38, 0.1], 0.026, AU, { g: 0.8, m: 0.7, o: 0.014 });
  cords(g, "uqc_capeS", [[[-0.1, 0.03, 0.04], [-0.17, -0.03, 0.04], [-0.1, -0.09, 0.04]], [[0.1, 0.03, 0.04], [0.17, -0.03, 0.04], [0.1, -0.09, 0.04]], [[-0.032, -0.11, 0.04], [0.032, 0.05, 0.04]]], 0.021, "#5a2c06", { no: 1 });
};
var bnd2 = (o, y0, h) => {
  const k = skull10(-0.06, "eyes"), f = INT9(0.02, skull10(o, "eyes"), (x, y, z) => A4(y - y0) - h);
  return (x, y, z) => mx3(f(x, y, z), -k(x, y, z));
};
var VP = pol2([[-0.7, 0.12], [-0.56, 0.24], [-0.12, 0.2], [0, 0.15], [0.12, 0.2], [0.56, 0.24], [0.7, 0.12], [0.64, -0.16], [0.44, -0.28], [0.18, -0.22], [0.07, -0.08], [-0.07, -0.08], [-0.18, -0.22], [-0.44, -0.28], [-0.64, -0.16]]);
var hud = (l) => new T10.ShaderMaterial({ transparent: l % 2 === 0, depthWrite: l % 2 === 1, uniforms: { l: { value: l } }, vertexShader: "varying vec3 vO,vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vO=position;vN=normalMatrix*normal;vV=isOrthographic?vec3(0.,0.,1.):-p.xyz;gl_Position=projectionMatrix*p;}", fragmentShader: `precision highp float;varying vec3 vO,vN,vV;uniform float l;
float sg(vec2 p,vec2 a,vec2 b){vec2 c=b-a;return length(p-a-c*clamp(dot(p-a,c)/dot(c,c),0.,1.));}
/* a banana: middle of the arc, half length, way it bulges */float cr(vec2 p,vec2 c,float R,vec2 b){p-=c;return max(length(p)-R,R*1.5-length(p+b*R*.93));}
/* the word BETA, height 2h, from the left corner p */float bt(vec2 u,vec2 p,float h){u=(u-p)/h;float d=min(sg(u,vec2(0.,-1.),vec2(0.,1.)),min(sg(u,vec2(0.,1.),vec2(.65,.85)),min(sg(u,vec2(.65,.85),vec2(.65,.2)),min(sg(u,vec2(.65,.2),vec2(0.,.05)),min(sg(u,vec2(.5,.05),vec2(.8,-.3)),min(sg(u,vec2(.8,-.3),vec2(.75,-.85)),sg(u,vec2(.75,-.85),vec2(0.,-1.))))))));
u.x-=1.45;d=min(d,min(sg(u,vec2(0.,-1.),vec2(0.,1.)),min(sg(u,vec2(0.,1.),vec2(.75,1.)),min(sg(u,vec2(0.,0.),vec2(.62,0.)),sg(u,vec2(0.,-1.),vec2(.75,-1.))))));u.x-=1.25;d=min(d,min(sg(u,vec2(0.,1.),vec2(1.,1.)),sg(u,vec2(.5,1.),vec2(.5,-1.))));u.x-=1.25;d=min(d,min(sg(u,vec2(0.,-1.),vec2(.5,1.)),min(sg(u,vec2(.5,1.),vec2(1.,-1.)),sg(u,vec2(.2,-.35),vec2(.8,-.35)))));return d*h;}
void more(float f){vec2 u=vO.xy;float w=clamp(length(fwidth(u))*.6,.002,.02),n=smoothstep(.011,.018,w)*9.;vec3 c;float A=1.;
if(l<4.5){/* the glass of the bug hunter: a sight with a red dot, BETA, a line */float W=max(.0095,w*.75);vec2 a=u-vec2(-.36,.0);float r=length(a);float d=abs(r-.112);d=min(d,abs(r-.058));vec2 b=abs(a);d=min(d,min(sg(b,vec2(.085,0.),vec2(.170,0.)),sg(b,vec2(0.,.085),vec2(0.,.150))));d=min(d,n+min(sg(u,vec2(.40,-.115),vec2(.64,-.115)),sg(u,vec2(.48,-.160),vec2(.62,-.160))));
float t=smoothstep(.18,-.20,u.y);c=mix(vec3(.30,.80,.84),vec3(.03,.34,.42),t);A=mix(.46,.58,t)+.3*(1.-f);float z=u.x+u.y*.5;float s=smoothstep(.012,-.012,abs(z-.02)-.050)+.7*smoothstep(.012,-.012,abs(z-.14)-.018);c=mix(c,vec3(.88,1.,1.),s*.40);
float h=smoothstep(W*3.4,W*.8,d)*.6;c=mix(c,vec3(0.,.22,.32),h);A=max(A,h);float e=smoothstep(W+w,W-w,d);c=mix(c,vec3(.45,1.,1.),e);A=mix(A,1.,e);e=smoothstep(w,-w,bt(u,vec2(.300,.035),.056)-max(.0125,w*.7));c=mix(c,vec3(1.),e);A=mix(A,1.,e);e=smoothstep(w,-w,r-.032);c=mix(c,vec3(1.,.27,.32),e);A=mix(A,1.,e);}
else if(l<6.){/* the badge */c=mix(vec3(.05,.30,.38),vec3(.10,.46,.54),smoothstep(-.12,.12,u.y));float e=.030-min(.150-abs(u.x),.122-abs(u.y));c=mix(c,vec3(.45,.97,1.),smoothstep(-w,w,e));c=mix(c,vec3(.90,1.,1.),smoothstep(w,-w,bt(u,vec2(-.098,.035),.036)-max(.0095,w*.6)));vec2 q=u-vec2(0.,-.052);float d=min(sg(vec2(q.x+.075,abs(q.y)),vec2(-.022,.009),vec2(.022,.009)),sg(vec2(abs(q.x+.075),q.y),vec2(.009,-.022),vec2(.009,.022)));d=min(d,abs(length(vec2(q.x+.018,q.y*.7))-.014));d=min(d,abs(length(vec2(q.x-.032,q.y*.7))-.014));d=min(d,sg(q,vec2(.078,-.022),vec2(.078,.022)));c=mix(c,vec3(.45,.97,1.),smoothstep(w,-w,n+d-.0065));}
else if(l<8.){/* a window of a tank, a banana in it */c=mix(vec3(.02,.17,.23),vec3(.08,.42,.50),smoothstep(-.25,.25,u.y));float o=cr(u,vec2(-.075,.0),.205,vec2(.96,.28)),k=sg(u,vec2(.035,.170),vec2(.050,.200))-.016;o=min(o,k);c=mix(c,vec3(.35,.95,1.),smoothstep(.05,.0,o)*.45);c=mix(c,vec3(.36,.17,.01),smoothstep(w,-w,o-.010));c=mix(c,mix(vec3(1.,.66,.06),vec3(1.,.90,.36),smoothstep(-.012,-.040,o)),smoothstep(w,-w,o));float z=u.x-u.y*.45;c=mix(c,vec3(.85,1.,1.),.35*smoothstep(.01,-.01,abs(z+.075)-.018));}
else if(l<10.){/* the screen >_ */c=vec3(.02,.13,.17)+vec3(.0,.05,.06)*step(.5,fract(u.y*40.))*smoothstep(.012,.005,w);float d=min(sg(vec2(u.x,abs(u.y)),vec2(-.012,0.),vec2(-.060,.045)),sg(u,vec2(.012,-.046),vec2(.066,-.046)));c=mix(c,vec3(.0,.40,.48),smoothstep(.035,.0,d)*.6);c=mix(c,vec3(.42,1.,1.),smoothstep(w,-w,d-max(.0125,w*.7)));}
else if(l>12.){/* the shield: brown, an edge of blue light, bananas */float e=length(max(abs(u-vec2(0.,-.02))-vec2(.0),0.));c=mix(vec3(.34,.17,.05),vec3(.12,.055,.02),smoothstep(.02,.22,e));float o=cr(u,vec2(-.075,.110),.185,vec2(.55,-.83)),k=min(o,sg(u,vec2(.085,.095),vec2(.090,.125))-.013);for(int i=0;i<2;i++){float d=i==0?o:k;c=mix(c,vec3(.28,.12,.0),smoothstep(w,-w,d-.008));c=mix(c,mix(vec3(1.,.68,.08),vec3(1.,.93,.45),smoothstep(-.006,-.026,d)),smoothstep(w,-w,d));}vec2 q=vec2(abs(u.x),u.y);float d=min(sg(q,vec2(0.,.197),vec2(.155,.160)),min(sg(q,vec2(.155,.160),vec2(.155,-.02)),min(sg(q,vec2(.155,-.02),vec2(.100,-.135)),sg(q,vec2(.100,-.135),vec2(0.,-.222)))));c=mix(c,vec3(.25,.85,1.),smoothstep(.04,.0,d)*.4);c=mix(c,vec3(.42,.96,1.),smoothstep(w,-w,d-.013));}
else{/* the channel in the creator's blade: a line of light and signs */c=mix(vec3(.62,.30,.03),vec3(.98,.62,.10),smoothstep(-.10,.13,u.x+.05*sin(u.y*3.)));float d=min(sg(u,vec2(0.,.45),vec2(0.,.70)),min(sg(u,vec2(.0,.94),vec2(0.,.965)),min(sg(u,vec2(.0,1.33),vec2(0.,1.36)),sg(u,vec2(.0,1.64),vec2(0.,1.70)))));c=mix(c,vec3(.45,.95,1.),smoothstep(.05,.0,d)*.5);c=mix(c,vec3(.60,1.,1.),smoothstep(w,-w,d-.014));
vec2 q=u-vec2(0.,1.26);d=min(sg(vec2(abs(q.x),abs(q.y)),vec2(.098,0.),vec2(.050,.036)),sg(q,vec2(-.018,-.045),vec2(.018,.045)));q=u-vec2(0.,1.145);vec2 k=vec2(abs(q.x),abs(q.y));d=min(d,min(sg(k,vec2(.040,.042),vec2(.058,.036)),min(sg(k,vec2(.058,.036),vec2(.058,.012)),sg(k,vec2(.058,.012),vec2(.076,0.)))));
q=u-vec2(0.,1.035);d=min(d,min(sg(q,vec2(-.095,-.034),vec2(-.095,.034)),min(sg(vec2(q.x,abs(q.y)),vec2(-.095,.034),vec2(-.058,.018)),sg(vec2(q.x,abs(q.y)),vec2(-.058,.018),vec2(-.058,0.)))));d=min(d,min(sg(q,vec2(-.022,-.034),vec2(-.022,.034)),min(sg(vec2(q.x,abs(q.y)),vec2(-.022,.034),vec2(.018,.034)),sg(q,vec2(-.022,0.),vec2(.012,0.)))));d=min(d,sg(vec2(abs(q.x-.076),q.y),vec2(.024,.034),vec2(0.,-.034)));c=mix(c,vec3(.22,.09,.0),smoothstep(w,-w,n+d-max(.0085,w*.6)));}
if(l>4.5&&vN.z<.0&&(l<10.||l>12.))c*=.5;gl_FragColor=vec4(c,A);}
void main(){float f=abs(dot(normalize(vN),normalize(vV)));if(l>3.5){more(f);return;}if(l>2.5){vec2 u=vO.xy;float w=clamp(length(fwidth(u))*.6,.002,.02);vec3 c=mix(vec3(.30,.15,.03),vec3(.075,.035,.01),smoothstep(.02,.20,length(u)));c+=vec3(.10,.05,.0)*step(.5,fract(u.y*42.))*smoothstep(.012,.005,w);if(vN.z<.0)c*=.5;
float a=cr(u,vec2(-.050,-.015),.135,vec2(.80,-.60)),b=cr(u,vec2(-.050,.050),.120,vec2(.35,-.94));float o=min(a,b);o=min(o,sg(u,vec2(.052,.062),vec2(.066,.086))-.012);c=mix(c,vec3(.35,.95,1.),smoothstep(.028,.0,o)*.55);
for(int i=0;i<2;i++){float d=i==0?b:a;c=mix(c,vec3(.36,.17,.01),smoothstep(w,-w,d-.007));c=mix(c,mix(vec3(1.,.70,.08),vec3(1.,.93,.45),smoothstep(-.006,-.024,d)),smoothstep(w,-w,d));}
vec2 k=vec2(abs(u.x),u.y-.118);float g=min(min(sg(k,vec2(.030,.032),vec2(.044,.022)),sg(k,vec2(.044,.022),vec2(.044,.008))),min(sg(k,vec2(.044,.008),vec2(.056,.0)),min(sg(k,vec2(.056,.0),vec2(.044,-.008)),min(sg(k,vec2(.044,-.008),vec2(.044,-.022)),sg(k,vec2(.044,-.022),vec2(.030,-.032))))));g+=smoothstep(.007,.012,w)*9.;c=mix(c,vec3(1.,.83,.32),smoothstep(w,-w,g-max(.0055,w*.6)));gl_FragColor=vec4(c,1.);return;}
if(l>1.5){if(f<.12)discard;vec2 u=vO.xy;float X=abs(u.x),w=clamp(length(fwidth(u))*.6,.0025,.02),W=max(.0085,w*.75),n=smoothstep(.011,.018,w)*9.;vec2 r=vec2(abs(X-.375)-.180,abs(u.y+.415)-.100);float e=-max(max(r.x,r.y),(r.x+r.y+.030)*.707),d=9.,y=9.;if(e<-w*.5)discard;
if(u.x<0.){vec2 c=vec2(u.x+.378,u.y+.395);d=min(sg(vec2(abs(c.x),abs(c.y)),vec2(.100,0.),vec2(.052,.043)),sg(c,vec2(-.018,-.048),vec2(.018,.048)));d=min(d,n+min(sg(u,vec2(-.49,-.475),vec2(-.38,-.475)),sg(u,vec2(-.36,-.475),vec2(-.30,-.475))));}
else{vec2 c=vec2(u.x-.378,u.y+.405);float i=clamp(floor(c.x/.036+.5),-3.,3.);float h=.022+.040*abs(sin(i*2.1+1.1));y=length(vec2(c.x-i*.036,max(abs(c.y)-h,0.)));d=n+min(sg(u,vec2(.27,-.480),vec2(.34,-.480)),sg(u,vec2(.38,-.480),vec2(.48,-.480)));}
vec3 c=mix(vec3(.10,.62,.76),vec3(.30,.90,1.),smoothstep(-.50,-.33,u.y));float A=.40+.10*step(.5,fract(u.y*46.))*smoothstep(.012,.005,w);float b=smoothstep(W*1.3+w,W*1.3-w,e);c=mix(c,vec3(.62,1.,1.),b);A=mix(A,1.,b);float h=smoothstep(W*3.4,W*.8,min(d,y))*.6;c=mix(c,vec3(0.,.20,.32),h);A=max(A,h);float t=smoothstep(W+w,W-w,d);c=mix(c,vec3(.88,1.,1.),t);A=max(A,t);t=smoothstep(W*1.15+w,W*1.15-w,y);c=mix(c,vec3(1.,.86,.40),t);A=max(A,t);gl_FragColor=vec4(c,A);return;}
if(l>.5){gl_FragColor=vec4(mix(vec3(.16,.80,.95),vec3(.80,1.,1.),f*f*.75),1.);return;}
vec2 u=vO.xy;float w=clamp(length(fwidth(u))*.6,.0025,.02),W=max(.0095,w*.75),d=9.,n=smoothstep(.011,.018,w)*9.;/* n: in a small picture only the big signs stay */
/* the sight */vec2 a=u-vec2(-.335,.010);float r=length(a),g=atan(a.y,a.x);d=min(d,abs(r-.138));d=min(d,abs(r-.064));d=min(d,n+max(abs(r-.182),(.42-abs(fract(g/1.5708)-.5))*.25));vec2 b=abs(a);d=min(d,min(sg(b,vec2(.105,0.),vec2(.225,0.)),sg(b,vec2(0.,.105),vec2(0.,.205))));
/* brackets and the banana */vec2 k=vec2(abs(u.x-.450),abs(u.y-.012));d=min(d,min(sg(k,vec2(.170,.172),vec2(.215,.140)),min(sg(k,vec2(.215,.140),vec2(.215,.040)),sg(k,vec2(.215,.040),vec2(.250,.0)))));
vec2 q=u-vec2(.490,.000);float o=max(length(q-vec2(-.085,-.005))-.150,.160-length(q-vec2(-.198,.040)));o=min(o,sg(q,vec2(-.070,.140),vec2(-.085,.178))-.014);float ban=smoothstep(w,-w,o);d=min(d,abs(o));
/* code */vec2 c=u-vec2(-.625,.150);d=min(d,n+min(sg(vec2(abs(c.x),abs(c.y)),vec2(.072,0.),vec2(.036,.034)),sg(c,vec2(-.014,-.040),vec2(.014,.040))));
d=min(d,n+min(sg(u,vec2(-.690,.062),vec2(-.575,.062)),min(sg(u,vec2(-.690,.008),vec2(-.610,.008)),sg(u,vec2(-.690,-.046),vec2(-.590,-.046)))));
d=min(d,n+min(sg(u,vec2(-.690,-.130),vec2(-.560,-.130)),sg(u,vec2(-.560,-.130),vec2(-.520,-.165))));
/* glass: clear in the middle, deeper at the edges, two slanted reflections */float t=smoothstep(.26,-.24,u.y);vec3 G=mix(vec3(.46,.94,1.),vec3(.05,.46,.60),t);float A=mix(.34,.46,t)+.30*(1.-f);
float z=u.x+u.y*.42;float s=smoothstep(.012,-.012,abs(z+.56)-.055)+smoothstep(.012,-.012,abs(z+.445)-.020)+smoothstep(.012,-.012,abs(z-.20)-.050)+.8*smoothstep(.012,-.012,abs(z-.72)-.030);G=mix(G,vec3(.93,1.,1.),s*.55);A=mix(A,.50,s*.55);
G=mix(G,vec3(.72,.98,1.),ban*.6);A=mix(A,.62,ban);
float h=smoothstep(W*3.6,W*.8,d)*.72;G=mix(G,vec3(.0,.25,.38),h);A=max(A,h);float e=smoothstep(W+w,W-w,d);G=mix(G,vec3(.55,1.,1.),e);A=mix(A,1.,e);gl_FragColor=vec4(G,A);}` });
(globalThis.KEEPM = globalThis.KEEPM || []).push(() => hud(0));
var HL = pol2([[-0.755, 0.255], [0.755, 0.255], [0.755, -0.13], [0.655, -0.225], [0.3, -0.225], [0.205, -0.165], [0.13, -0.08], [-0.13, -0.08], [-0.205, -0.165], [-0.3, -0.225], [-0.655, -0.225], [-0.755, -0.13]]);
var HO = pol2([[0, 0.385], [-0.785, 0.372], [-0.832, 0.33], [-0.832, -0.15], [-0.755, -0.24], [-0.685, -0.29], [-0.29, -0.29], [-0.178, -0.21], [-0.113, -0.143], [0.113, -0.143], [0.178, -0.21], [0.29, -0.29], [0.685, -0.29], [0.755, -0.24], [0.832, -0.15], [0.832, 0.33], [0.785, 0.372]]);
var zf = (x) => 0.905 - 0.5 * x * x;
var arcZ = (P, z0, t, r = 0.014) => (x, y, z) => RD(P(x, y), A4(z - z0 + 0.5 * x * x) - t, r) * 0.8;
I9["uqc_glasses"] = (B) => {
  const h0 = B.head, h = G10(h0, 0, 3e-3, 0);
  h.scale.set(0.89, 0.89, 1);
  const FD = FG;
  const hole = (x, y, z) => -HL(x, y);
  put10(h, "uqc_glassesA", (x, y, z) => {
    const m3 = A4(x), zz = z - zf(x);
    const t = y > 0.22 ? 0.085 : 0.06;
    const a = RD(HO(x, y), A4(zz) - (0.056 + 0.022 * st(0.18, 0.29, y) + 0.01 * st(0.74, 0.8, m3)), 0.026), b = hole(x, y), k = mx3(0.045 - A4(a - b), 0) / 0.045;
    return (mx3(a, b) + k * k * 0.045 * 0.25) * 0.76;
  }, [-0.95, -0.37, 0.42, 0.95, 0.49, 1.06], 0.0245, GD, { g: 0.7, m: 0.35, t: FD(-0.28, 0.4) });
  put10(h0, "uqc_glassesS", M4(MIR9((() => {
    const p = pol2([[0.6, 0.285], [0.6, 0.075], [0.42, 0.12], [0.02, 0.155], [-0.1, 0.155], [-0.1, 0.225], [0.02, 0.24], [0.42, 0.268]]);
    return (x, y, z) => RD(p(z, y), A4(x - (0.905 - 0.25 * mx3(0, z))) - 0.038, 0.012) * 0.85;
  })()), /* @__PURE__ */ ((q) => (x, y, z) => mx3(q(x, y, z), z - 0.02))(bnd2(0.05, 0.19, 0.05))), [-1.06, -0, -1.02, 1.06, 0.38, 0.7], 0.032, GD, { g: 0.7, m: 0.35, t: FD(0.05, 0.32) });
  put10(h, "uqc_glassesF", M4(arcZ(pol2([[-0.18, 0.425], [0.18, 0.425], [0.222, 0.335], [0.14, 0.19], [-0.14, 0.19], [-0.222, 0.335]]), 0.95, 0.068, 0.026), arcZ(pol2([[-0.205, -0.2], [-0.125, -0.06], [0.125, -0.06], [0.205, -0.2], [0.15, -0.222], [0.088, -0.132], [-0.088, -0.132], [-0.15, -0.222]]), 0.945, 0.06, 0.014)), [-0.36, -0.3, 0.78, 0.36, 0.53, 1.12], 0.025, GD, { g: 0.7, m: 0.35, t: FD(-0.1, 0.44) });
  const bn = G10(h, -0.02, 0.328, 1.03);
  bn.rotation.z = 0.95;
  ban9(bn, "uqc_glassesN", 0.155, 0.022);
  const ci = circ([[[0.29, 0.302], [0.39, 0.302], [0.43, 0.342], [0.53, 0.342]], [[0.59, 0.302], [0.68, 0.302], [0.72, 0.34]]].flatMap((l) => [l, l.map((p) => [-p[0], p[1]])]), [], 0.019);
  put10(h, "uqc_glassesR", (x, y, z) => mx3(ci(x, y), A4(z - zf(x) - 0.074 - 0.01 * st(0.7, 0.8, A4(x))) - 0.034) * 0.75, [-0.84, 0.24, 0.5, 0.84, 0.44, 1.08], 0.019, "#8a4d06", { no: 1 });
  put10(h, "uqc_glassesE", M4(MIR9(M4((x, y, z) => mx3(box9([0.796, 0.03, zf(0.796) + 0.04], [0.018, 0.12, 0.055], 0.012)(x, y, z)), sph9([0.565, 0.318, zf(0.565) + 0.076], 0.03))), box9([0, 0.214, 1.02], [0.088, 0.016, 0.022], 0.012)), [-1, -0.16, 0.1, 1, 0.4, 1.1], 0.024, "#6af0ff", { no: 1, mat: hud(1) });
  put10(h0, "uqc_glassesW", MIR9((x, y, z) => mx3(A4(y - 0.205) - 0.017, A4(z - 0.3) - 0.12, A4(x - (0.905 - 0.25 * z)) - 0.052) * 0.9), [-1, 0.12, 0.1, 1, 0.29, 0.5], 0.024, "#6af0ff", { no: 1, mat: hud(1) });
  const m = put10(h, "uqc_glassesL", (x, y, z) => RD(HL(x, y) - 0.025, A4(z - zf(x) - 0.01) - 0.03, 0.01) * 0.8, [-0.84, -0.32, 0.46, 0.84, 0.34, 1.02], 0.036, "#35c4dc", { no: 1, mat: hud(0) });
  m.renderOrder = 2;
};
I9["uqc_glasses"].see = 1;
I9["uqc_mask"] = (B) => {
  const h = E02(B), FD = FG, top2 = (x) => -0.205 + 0.05 * st(0.07, 0.24, A4(x)) + 0.08 * st(0.34, 0.66, A4(x)), ed = (o, t, f, z0 = 0.2, r = 0.018) => (x, y, z) => RD(A4(K2(x, y, z) - o) - t, mx3(f(x, y), z0 - z), r) * 0.82;
  put10(h, "uqc_maskM", ed(0.05, 0.04, (x, y) => y - top2(x)), BF2, 0.034, "#343a4c", { g: 0.5, m: 0.2 });
  put10(h, "uqc_maskS", strap3(-0.12, 0.05), BS2, 0.034, INKY);
  const l = G10(h, 0, B.q && B.q.eyes === "uqc_glasses" ? -0.07 : 0, 0);
  put10(l, "uqc_maskG", ed(0.098, 0.038, (x, y) => {
    const X = A4(x);
    return Math.min(mx3(y - top2(x) - 0.022, -0.325 + 0.125 * st(0.17, 0.46, X) - y, 0.13 - X), mx3(A4(y + 0.66 - 0.5 * X * X) - 0.056, X - 0.54), mx3(A4(X) - 0.125 + 0.3 * mx3(0, -0.6 - y), A4(y + 0.665) - 0.105));
  }, 0.2, 0.022), BF2, 0.026, GD, { g: 0.7, m: 0.35, o: 0.016, t: FD(-0.66, -0.12) });
  const cl_ = circ([[[0.4, -0.285], [0.5, -0.285], [0.54, -0.25], [0.64, -0.25]], [[0.3, -0.56], [0.44, -0.56], [0.49, -0.525], [0.6, -0.525]]], [[0.4, -0.285], [0.6, -0.525]], 0.013);
  put10(h, "uqc_maskN", ed(0.098, 0.024, (x, y) => cl_(A4(x), y), 0.2, 8e-3), BF2, 0.02, "#f0ae34", { no: 1, g: 0.5, m: 0.1 });
  const li = circ([[[0.36, -0.19], [0.44, -0.165], [0.52, -0.165]], [[0.2, -0.655], [0.34, -0.63]]], [], 0.014);
  put10(l, "uqc_maskC", ed(0.128, 0.024, (x, y) => li(A4(x), y), 0.2, 8e-3), BF2, 0.02, CY, { no: 1, mat: hud(1) });
  const p = lay3(h, 0, -0.425, 0.085);
  p.rotation.x *= 0.5;
  const hx = (k) => pol2([[-0.135 * k, 0.238 * k], [0.135 * k, 0.238 * k], [0.222 * k, 0.105 * k], [0.205 * k, -0.075 * k], [0.118 * k, -0.215 * k], [-0.118 * k, -0.215 * k], [-0.205 * k, -0.075 * k], [-0.222 * k, 0.105 * k]]);
  put10(p, "uqc_maskP", flat4(hx(1), 0.075, 0.026), [-0.3, -0.3, -0.14, 0.3, 0.31, 0.14], 0.026, GD, { g: 0.7, m: 0.35, o: 0.018, t: FD(-0.22, 0.22) });
  put10(p, "uqc_maskQ", flat4(hx(0.8), 0.09, 0.01), [-0.24, -0.25, -0.15, 0.24, 0.26, 0.15], 0.024, "#2a1402", { no: 1, mat: hud(3) });
  for (const s of [-1, 1]) {
    const e = lay3(h, s * 0.625, -0.375, 0.03);
    put10(e, "uqc_maskF", TR9(lathe9([[0.175, -0.07], [0.175, 0.06], [0.155, 0.09], [0.12, 0.09]]), [0, 0, 0], [Q3, 0, 0]), [-0.24, -0.24, -0.13, 0.24, 0.24, 0.16], 0.028, "#343a4c", { g: 0.5, m: 0.2, o: 0.018 });
    put10(e, "uqc_maskR", TR9(ring9(0.095, 0.122, 0.034), [0, 0, 0], [Q3, 0, 0]), [-0.22, -0.22, 0.02, 0.22, 0.22, 0.18], 0.024, "#ffb52c", { no: 1, g: 0.7, m: 0.35 });
    put10(e, "uqc_maskE", ell9([0, 0, 0.095], [0.095, 0.095, 0.035]), [-0.15, -0.15, 0.03, 0.15, 0.15, 0.18], 0.024, CY, { no: 1, mat: hud(1) });
  }
  const m = put10(h, "uqc_maskH", (x, y, z) => mx3(A4(K2(x, y, z) - 0.205) - 0.03, A4(A4(x) - 0.395) - 0.24, A4(y + 0.415) - 0.14, 0.1 - z) * 0.85, [-0.72, -0.64, 0.2, 0.72, -0.19, 1.35], 0.034, CY, { no: 1, mat: hud(2) });
  m.renderOrder = 2;
};
I9["uqc_blade"] = (B) => {
  const h = G10(B.grip, 0, 0, 0);
  h.scale.setScalar(0.95);
  const f = pol2([[-0.215, 0.36], [-0.245, 1.5], [0, 2], [0.245, 1.5], [0.215, 0.36]]), ed = (x, y, z) => {
    const a = f(x, y);
    return RD(a - 4e-3, (A4(z) - 0.085 + mx3(0, 0.085 + a) * 0.7) * 0.82, 0.014) * 0.9;
  };
  put10(h, "uqc_bladeA", (x, y, z) => mx3(ed(x, y, z), -4e-3 - x), [-0.06, 0.28, -0.16, 0.36, 2.32, 0.16], 0.03, "#ee9a12", { g: 0.9, m: 0.5, o: 0.015 });
  put10(h, "uqc_bladeL", (x, y, z) => mx3(ed(x, y, z), x - 4e-3), [-0.36, 0.28, -0.16, 0.06, 2.32, 0.16], 0.03, "#ffd873", { g: 0.8, m: 0.3, o: 0.015 });
  const ch = pol2([[-0.12, 0.36], [-0.135, 1.5], [0, 1.78], [0.135, 1.5], [0.12, 0.36]]);
  for (const s of [1, -1]) {
    const q = G10(h, 0, 0, s * 0.09);
    q.rotation.y = s < 0 ? PI4 : 0;
    put10(q, "uqc_bladeB", (x, y, z) => RD(ch(x, y), A4(z) - 0.032, 6e-3) * 0.9, [-0.19, 0.3, -0.07, 0.19, 2.04, 0.07], 0.026, "#c9780e", { no: 1, mat: hud(11) });
    for (const [y, k] of [[0.8, 1], [1.5, 1.05]]) {
      const j = G10(q, 0, y, 0.026);
      j.scale.setScalar(k);
      put10(j, "uqc_bladeD", (x, y2, z) => mx3(A4(x) / 0.12 + A4(y2) / 0.15 - 1, (A4(z) - 0.025) * 8) * 0.085 - 6e-3, [-0.17, -0.2, -0.07, 0.17, 0.2, 0.07], 0.022, AU, { no: 1, g: 0.8, m: 0.5 });
      dia(j, "uqc_bladeJ", 0.09, 0.114, 0.075);
    }
  }
  const sp2 = (a, l, w, y0 = 0.25) => (x, y, z) => {
    const u = x * C4(a) + (y - y0) * S3(a), v = -x * S3(a) + (y - y0) * C4(a), t = cl10(u / l);
    return mx3(H5(v, z * 0.8) - w * (1 - t) - 6e-3, -u, u - l) * 0.85;
  };
  put10(h, "uqc_bladeH", U9(0.015, MIR9(sp2(0.02, 0.62, 0.08)), MIR9(sp2(0.52, 0.46, 0.07)), MIR9(sp2(-0.38, 0.46, 0.065)), MIR9(sp2(1, 0.3, 0.055))), [-0.7, 0.02, -0.16, 0.7, 0.6, 0.16], 0.026, "#ffbe22", { g: 0.7, m: 0.4, o: 0.016 });
  put10(h, "uqc_bladeE", (x, y, z) => RD(mx3(A4(x) * 0.55 + A4(y - 0.25) - 0.17, A4(x) - 0.245), A4(z) - 0.105, 0.012) * 0.85, [-0.31, 0.04, -0.17, 0.31, 0.46, 0.17], 0.026, GD, { ...GM, o: 0.014, t: FG(0.1, 0.4) });
  for (const s of [1, -1]) {
    const q = G10(h, 0, 0.25, s * 0.11);
    q.rotation.y = s < 0 ? PI4 : 0;
    for (const [x, k] of [[0, 1.25], [-0.165, 0.55], [0.165, 0.55]]) {
      const j = G10(q, x, 0, 0);
      j.scale.setScalar(k);
      dia(j, "uqc_bladeJ", 0.09, 0.114, 0.075);
    }
  }
  stick2(h, "uqc_bladeS", -0.34, 0.14, 0.08, "#3a2420");
  put10(h, "uqc_bladeW", M4(wind2(-0.32, 0.14, 3, 0.082, 0.02), (x, y, z) => wind2(-0.32, 0.14, 3, 0.082, 0.02)(-x, y, z)), [-0.16, -0.42, -0.16, 0.16, 0.24, 0.16], 0.022, AU, { no: 1, g: 0.7 });
  put10(h, "uqc_bladeK", (x, y, z) => {
    const r = H5(x, z), a = Math.atan2(x, z), t = A4(fr(a / (2 * PI4) * 5 + 0.5) - 0.5) * 2, R = 0.1 + 0.45 * mx3(0, -0.42 - y);
    return Math.min(H5(r - 0.085, y + 0.4) - 0.036, mx3(r - R, y + 0.4, -0.52 - 0.13 * (1 - t) - y, R - 0.055 - r)) * 0.8;
  }, [-0.26, -0.72, -0.26, 0.26, -0.3, 0.26], 0.026, AU, { g: 0.8, m: 0.7, o: 0.014 });
};
var BL = "#262a36";
var LIM = "#d2e81c";
var CYN = "#19b9d8";
var BLK = "#15161e";
I9["uqb_visor"] = (B) => {
  const h0 = B.head, h = G10(h0, 0, 0.02, 0), DF = "#2b3044", PO = pol2([[-0.755, 0.3], [0.755, 0.3], [0.815, 0.245], [0.8, -0.2], [0.72, -0.3], [0.31, -0.3], [0.2, -0.215], [0.12, -0.15], [-0.12, -0.15], [-0.2, -0.215], [-0.31, -0.3], [-0.72, -0.3], [-0.8, -0.2], [-0.815, 0.245]]), PI_ = pol2([[-0.69, 0.16], [0.69, 0.16], [0.69, -0.15], [0.635, -0.212], [0.345, -0.212], [0.25, -0.135], [0.15, -0.065], [-0.15, -0.065], [-0.25, -0.135], [-0.345, -0.212], [-0.635, -0.212], [-0.69, -0.15]]);
  h.scale.set(0.93, 0.95, 1);
  put10(h, "uqb_visorA", (x, y, z) => {
    const a = RD(PO(x, y), A4(z - zf(x)) - (0.056 + 0.03 * st(0.12, 0.22, y)), 0.024), b = -PI_(x, y), k = mx3(0.04 - A4(a - b), 0) / 0.04;
    return (mx3(a, b) + k * k * 0.01) * 0.76;
  }, [-0.95, -0.38, 0.42, 0.95, 0.4, 1.06], 0.0245, DF, { g: 0.6, m: 0.2, t: { k: "fade", on: "flat", y0: -0.3, y1: 0.34, c: "#4c5470" } });
  put10(h0, "uqb_visorS", M4(MIR9((() => {
    const p = pol2([[0.62, 0.25], [0.62, 0.03], [0.4, 0.05], [0.02, 0.11], [-0.1, 0.11], [-0.1, 0.215], [0.02, 0.225], [0.42, 0.25]]);
    return (x, y, z) => RD(p(z, y), A4(x - (0.905 - 0.25 * mx3(0, z))) - 0.04, 0.012) * 0.85;
  })()), /* @__PURE__ */ ((q) => (x, y, z) => mx3(q(x, y, z), z - 0.02))(bnd2(0.05, 0.16, 0.062))), [-1.06, -0.04, -1.02, 1.06, 0.34, 0.72], 0.032, DF, { g: 0.4, m: 0.2 });
  const m = put10(h, "uqb_visorL", (x, y, z) => RD(PI_(x, y) - 0.02, A4(z - zf(x) - 6e-3) - 0.028, 0.01) * 0.8, [-0.78, -0.3, 0.46, 0.78, 0.24, 1.02], 0.034, "#35c4dc", { no: 1, mat: hud(4) });
  m.renderOrder = 2;
  const li = circ([[[0.27, 0.232], [0.43, 0.232]], [[0.5, 0.232], [0.66, 0.232]], [[0.752, 0.13], [0.752, -0.1]]], [], 0.022);
  put10(h, "uqb_visorT", (x, y, z) => mx3(li(A4(x), y), A4(z - zf(x) - 0.058 - 0.03 * st(0.12, 0.22, y)) - 0.042) * 0.75, [-0.82, -0.15, 0.5, 0.82, 0.29, 1.08], 0.02, CY, { no: 1, mat: hud(1) });
  put10(h0, "uqb_visorW", MIR9((x, y, z) => mx3(A4(y - 0.165) - 0.016, A4(z - 0.36) - 0.08, A4(x - (0.905 - 0.25 * z)) - 0.054) * 0.9), [-1, 0.1, 0.2, 1, 0.23, 0.5], 0.022, CY, { no: 1, mat: hud(1) });
  const e = G10(h, 0, 0.285, 0.965), hx = pol2([[-0.235, 0], [-0.165, 0.125], [0.165, 0.125], [0.235, 0], [0.165, -0.125], [-0.165, -0.125]]);
  put10(e, "uqb_visorE", flat4(hx, 0.06, 0.022), [-0.31, -0.2, -0.12, 0.31, 0.2, 0.12], 0.026, "#f0a800", { g: 0.4, m: 0.1, o: 0.018, t: FG(-0.12, 0.1) });
  put10(e, "uqb_visorF", M4(flat4((x, y) => mx3(A4(x) - 0.026 + 0.1 * (0.02 - y) * 0.6, A4(y - 0.025) - 0.055), 0.078, 6e-3), (x, y, z) => mx3(H5(x, y + 0.072) - 0.024, A4(z) - 0.078)), [-0.08, -0.13, -0.12, 0.08, 0.12, 0.12], 0.018, BLK, { no: 1 });
  for (const s of [-1, 1]) {
    const q = G10(h0, s * 0.92, 0.09, -0.02);
    q.scale.x = s;
    put10(q, "uqb_visorD", TR9(lathe9([[0.27, -0.08], [0.27, 0.05], [0.21, 0.1], [0.12, 0.1], [0.12, 0.05]]), [0, 0, 0], [0, 0, -Q3]), [-0.17, -0.35, -0.35, 0.2, 0.35, 0.35], 0.034, DF, { g: 0.6, m: 0.3 });
    put10(q, "uqb_visorR", TR9(M4(ring9(0.085, 0.19, 0.026), ell9([0, 0.06, 0], [0.095, 0.05, 0.095])), [0, 0, 0], [0, 0, -Q3]), [-0.02, -0.27, -0.27, 0.18, 0.27, 0.27], 0.024, CY, { no: 1, mat: hud(1) });
  }
  put10(h0, "uqb_visorM", M4(U9(0.01, chain9([[0.95, -0.1, 0.08], [0.94, -0.36, 0.34], [0.78, -0.52, 0.62], [0.56, -0.5, 0.86]], () => 0.03), ell9([0.5, -0.49, 0.9], [0.08, 0.07, 0.065]))), [0.34, -0.64, -0.04, 1.06, 0, 1.04], 0.028, DF, { o: 0.016, g: 0.4, m: 0.2 });
  put10(h0, "uqb_visorN", ell9([0.475, -0.485, 0.945], [0.045, 0.045, 0.035]), [0.38, -0.58, 0.86, 0.58, -0.4, 1.02], 0.02, CY, { no: 1, mat: hud(1) });
};
I9["uqb_visor"].see = 1;
var haz = (f, a) => (x, y, z) => mx3(f(x, y, z) - 8e-3, (A4(((Math.atan2(x, z) * 2.55 + y * 2.2) % 1 + 1.5) % 1 - 0.5) - 0.25) * a);
I9["uqb_jacket"] = (B) => {
  tuck(B);
  const g = B.torso, c = "#22273a", c22 = "#39415a", V_ = (y) => 0.045 + 0.14 * st(0.52, 0.92, y), c0 = coat9(0, -9, 9);
  const op = (x, y, z) => z > 0 ? V_(y) - A4(x) : -9;
  put10(g, "uqb_jacketA", M4((x, y, z) => mx3(coat9(0.066, 0.12, 0.9)(x, y, z), op(x, y, z) * 0.85), (x, y, z) => mx3(DR(0.24, -0.11, 0.052, 0.046, 6, 8e-3)(x, y, z), op(x, y, z) * 0.85)), [-0.95, -0.26, -0.86, 0.95, 1.06, 0.86], 0.04, c, { g: 0.25, t: { k: "fold", on: "round", x: 0.3, c: c22, a: 0.8 } });
  const cr_ = (x, y, z) => {
    const t = A4(Math.atan2(x, z));
    return 1.02 + 0.1 * mx3(0, 1 - A4(t - 0.62) / 0.5) - 0.02 * (t > 2 ? 1 : 0);
  };
  put10(g, "uqb_jacketN", (x, y, z) => {
    const r = H5(x / 1.1, z), t = A4(Math.atan2(x, z)), top2 = cr_(x, y, z);
    return RD(A4(r - 0.4 - 0.3 * (y - 0.84)) - 0.042, mx3(y - top2, 0.8 - y, z > 0 ? (0.36 - t) * r : -9), 0.014) * 0.85;
  }, [-0.68, 0.76, -0.62, 0.68, 1.16, 0.66], 0.034, c);
  const T0 = (f) => MIR9(TR9(f, [0.53, 0.84, 0], [0, 0, 0.46])), d = ell9([0.02, -0.03, 0], [0.27, 0.31, 0.34]), d2 = ell9([0.045, -0.1, 0], [0.285, 0.31, 0.35]);
  put10(g, "uqb_jacketS", T0(M4((x, y, z) => mx3(d(x, y, z), -0.08 - y), (x, y, z) => RD(A4(d2(x, y, z) + 0.034) - 0.048, mx3(-0.225 - y, y + 0.04), 0.026) * 0.9)), [-1.12, 0.3, -0.48, 1.12, 1.24, 0.48], 0.036, "#2b3148", { g: 0.55, m: 0.2, o: 0.018 });
  const bk = onC(g, 0, 0.2, 0.125), sq = (a, b) => (x, y) => mx3(A4(x) - a, A4(y) - b), bn = onC(g, 0.62, 0.58, 0.085), w = onC(g, PI4, 0.555, 0.085);
  w.scale.setScalar(1.6);
  const hm = (x, y, z) => mx3(DR(0.045, -0.125, 0.058, 0.062, 6, 8e-3)(x, y, z), op(x, y, z) * 0.85 - 0.01);
  put10(g, "uqb_jacketH", M4(hm, T0((x, y, z) => RD(A4(d2(x, y, z) + 0.034) - 0.062, A4(y + 0.2) - 0.042, 0.024) * 0.9)), [-1.14, -0.17, -0.86, 1.14, 1, 1.01], 0.03, "#ffc022", { no: 1 });
  put10(g, "uqb_jacketY", M4(haz(hm, 0.45), inN2(w, M4(flat4((x, y) => mx3(A4(x) - 0.034 + 0.07 * (0.13 - y), A4(y - 0.055) - 0.085), 0.05, 8e-3), (x, y, z) => mx3(H5(x, y + 0.09) - 0.034, A4(z) - 0.05)))), [-0.9, -0.26, -0.92, 0.9, 0.92, 0.86], 0.026, BLK, { no: 1 });
  const bugf = M4(ell9([0, -0.02, 0], [0.085, 0.125, 0.07]), ell9([0, 0.12, 0], [0.055, 0.05, 0.06]), MIR9(M4(cap9([0.06, 0.05, 0.02], [0.19, 0.14, 0.02], 0.03), cap9([0.08, -0.03, 0.02], [0.21, -0.03, 0.02], 0.03), cap9([0.06, -0.1, 0.02], [0.18, -0.2, 0.02], 0.03))));
  put10(g, "uqb_jacketL", M4((x, y, z) => {
    const r = H5(x / 1.1, z), t = A4(Math.atan2(x, z));
    return mx3(H5(r - 0.4 - 0.3 * (y - 0.84) - 0.03, y - cr_(x, y, z) + 0.03) - 0.036, z > 0 ? (0.38 - t) * r : -9);
  }, E2(0.082, 0.04, (x, y, z) => mx3(A4(A4(x) - V_(y) - 0.032) - 0.024, -z, A4(y - 0.6) - 0.27)), (x, y, z) => mx3(DR(0.125, 0.085, 0.085, 0.045)(x, y, z), A4(A4(Math.atan2(x, z)) - 0.8) * 0.55 - 0.024), T0((x, y, z) => H5(d(x, y, z) - 4e-3, y + 0.055) - 0.036), inN2(bk, flat4(sq(0.066, 0.042), 0.062, 8e-3)), inN2(bn, (x, y, z) => bugf(x / 0.84, y / 0.84, z / 0.84) * 0.84)), [-1.08, 0, -0.86, 1.08, 1.18, 0.88], 0.022, CY, LT());
  put10(g, "uqb_jacketP", E2(0.09, 0.046, (x, y, z) => mx3(A4(y - 0.2) - 0.056, op(x, y, z))), [-0.9, 0.06, -0.82, 0.9, 0.34, 0.84], 0.034, "#141826", { g: 0.3 });
  put10(g, "uqb_jacketK", M4(inN2(bk, flat4(sq(0.12, 0.095), 0.045, 0.02)), ...[...Array(10).keys()].map((i) => {
    const a = 0.55 + i * 0.446;
    return (x, y, z) => H5(c0(x, y, z) - 0.125, y - 0.2, (Math.atan2(x, z) - (a > PI4 ? a - 2 * PI4 : a)) * 0.55) - 0.028;
  })), [-0.9, 0.06, -0.82, 0.9, 0.36, 0.86], 0.022, "#8d98b8", { no: 1, g: 0.7, m: 0.3 });
  const b1 = onC(g, -0.5, 0.6, 0.12);
  b1.rotation.z += 0.06;
  put10(b1, "uqb_jacketB", box9([0, 0, 0], [0.15, 0.122, 0.022], 0.014), [-0.21, -0.18, -0.08, 0.21, 0.18, 0.08], 0.024, CYN, { o: 0.014, mat: hud(5) });
  const tr = soft([[-0.235, -0.15], [0.235, -0.15], [0, 0.245]], 1);
  put10(w, "uqb_jacketE", (x, y, z) => RD(tr(x, y) - 0.02, A4(z) - 0.03, 0.014) * 0.9, [-0.33, -0.24, -0.1, 0.33, 0.34, 0.1], 0.026, "#f0a800", { g: 0.3, m: 0.1, o: 0.024, t: FG(-0.16, 0.2) });
};
I9["uqb_jacket"].sleeve = "#22273a";
I9["uqb_pack"] = (B) => {
  const h = G10(B.torso, 0, 0.52, -0.56), X = 0.285;
  put10(h, "uqb_packT", MIR9(TR9(M4(lathe9([[0.2, 0.275], [0.24, 0.275], [0.24, 0.36], [0.2, 0.36]]), lathe9([[0.2, -0.36], [0.24, -0.36], [0.24, -0.275], [0.2, -0.275]])), [X, 0, 0], [0, 0, 0])), [-0.6, -0.42, -0.31, 0.6, 0.42, 0.31], 0.032, "#f0a800", { g: 0.6, m: 0.2, o: 0.014 });
  const ov = (k2) => (x, y) => {
    const a = A4(x) - 0.125 * k2 + 0.1 * k2, b = A4(y) - 0.235 * k2 + 0.1 * k2;
    return H5(mx3(a, 0), mx3(b, 0)) + Math.min(mx3(a, b), 0) - 0.1 * k2;
  }, k = G10(h, 0, 0.03, -0.2), L2 = [];
  k.rotation.y = PI4;
  for (const s of [-1, 1]) {
    const q = G10(h, s * (X + 0.035), 0, -0.175);
    q.rotation.y = PI4 - s * 0.22;
    L2.push(inN2(q, flat4(ov(1), 0.055, 0.012)));
    put10(q, "uqb_packW", flat4((x, y) => ov(1)(x, y) + 0.028, 0.068, 8e-3), [-0.17, -0.28, -0.12, 0.17, 0.28, 0.12], 0.024, "#0c5566", { no: 1, mat: hud(7) });
    const f = G10(h, s * X, -0.55, 0);
    put10(f, "uqb_packN", lathe9([[0.185, -0.1], [0.1, 0.1]]), [-0.25, -0.17, -0.25, 0.25, 0.17, 0.25], 0.034, "#8d98b8", { g: 0.7, m: 0.4 });
    flameJ(f, "", 0, -0.12, 1);
  }
  put10(h, "uqb_packF", M4(...L2, (x, y, z) => mx3(A4(x) - 0.128, A4(y - 0.215) - 0.128, A4(z + 0.328) - 0.012)), [-0.54, -0.3, -0.4, 0.54, 0.42, -0.05], 0.024, CY, LT());
  put10(h, "uqb_packA", M4(MIR9(TR9(lathe9([[0.13, -0.46], [0.215, -0.36], [0.215, 0.36], [0.175, 0.47], [0.08, 0.525]]), [X, 0, 0], [0, 0, 0])), inN2(k, M4(...[0, -0.085].map((y, i) => box9([i * -0.035, y - 0.06, 0.11], [0.095 - i * 0.035, 0.024, 0.026], 8e-3))))), [-0.57, -0.54, -0.38, 0.57, 0.6, 0.29], 0.03, "#262b3e", { g: 0.6, m: 0.2, o: 0.022 });
  put10(k, "uqb_packC", (x, y, z) => RD(mx3(A4(x) - 0.165, A4(y) - 0.4, (A4(x) - 0.165 + A4(y) - 0.4 + 0.07) * 0.707), A4(z) - 0.115, 0.022) * 0.9, [-0.23, -0.46, -0.19, 0.23, 0.46, 0.19], 0.032, "#6f7a99", { g: 0.6, m: 0.3, o: 0.018, t: { k: "fade", on: "flat", y0: -0.4, y1: 0.4, c: "#a3aecb" } });
  put10(k, "uqb_packD", ell9([0.075, -0.145, 0.118], [0.036, 0.036, 0.028]), [0, -0.21, 0.07, 0.14, -0.08, 0.17], 0.018, "#ff3d4d", { no: 1, g: 0.4, m: 0.01 });
  const e = G10(k, 0, 0.185, 0.118);
  put10(e, "uqb_packS", flat4((x, y) => mx3(A4(x), A4(y)) - 0.106, 0.042, 6e-3), [-0.15, -0.15, -0.08, 0.15, 0.15, 0.08], 0.022, "#06303a", { no: 1, mat: hud(9) });
  straps2(B, BL);
};
I9["uqb_blade"] = (B) => {
  const h = G10(B.grip, 0, 0, 0), P = pol2([[-0.165, 0.4], [-0.165, 1.46], [0, 1.86], [0.165, 1.46], [0.165, 0.4]]);
  put10(h, "uqb_bladeA", (x, y, z) => {
    const a = P(x, y);
    return RD(a, A4(z) - 0.075 + 0.055 * st(-0.11, 0, a), 0.01) * 0.85;
  }, [-0.24, 0.32, -0.14, 0.24, 2.14, 0.14], 0.03, "#25bfe0", { g: 0.6, m: 0.01, t: { k: "fade", on: "flat", y0: 0.4, y1: 1.9, c: "#7fecff" } });
  put10(h, "uqb_bladeB", /* @__PURE__ */ ((q) => (x, y, z) => RD(q(x, y), A4(z) - 0.092, 0.01) * 0.85)(pol2([[-0.08, 0.42], [-0.08, 1.44], [-5e-3, 1.62], [0.012, 1.44], [0.012, 0.42]])), [-0.15, 0.35, -0.16, 0.09, 1.9, 0.16], 0.026, "#effdff", { no: 1 });
  put10(h, "uqb_bladeE", M4(...[0.6, 0.79, 0.98, 1.17, 1.36].map((y, i) => (X, Y2, Z2) => mx3(A4(X - 0.105) - (i & 1 ? 0.036 : 0.05), A4(Y2 - y) - 0.017, A4(Z2) - 0.092) * 0.9)), [0, 0.55, -0.13, 0.2, 1.57, 0.13], 0.022, "#07485e", { no: 1 });
  put10(h, "uqb_bladeG", MIR9(/* @__PURE__ */ ((q) => (x, y, z) => RD(q(x, y), A4(z) - 0.075, 0.02) * 0.9)(pol2([[0.08, 0.19], [0.34, 0.16], [0.56, 0.29], [0.36, 0.4], [0.08, 0.37]]))), [-0.63, 0.08, -0.14, 0.63, 0.48, 0.14], 0.03, "#f0a000", { g: 0.5, m: 0.1, o: 0.018, t: FG(0.14, 0.36) });
  put10(h, "uqb_bladeR", (x, y, z) => RD(((q) => q(x, y))(pol2([[-0.2, 0.28], [-0.13, 0.42], [0.13, 0.42], [0.2, 0.28], [0.13, 0.13], [-0.13, 0.13]])), A4(z) - 0.115, 0.02) * 0.9, [-0.27, 0.06, -0.18, 0.27, 0.49, 0.18], 0.028, "#262b3e", { g: 0.6, m: 0.2, o: 0.018 });
  put10(h, "uqb_bladeC", M4(...[-1, 1].map((s) => ell9([0, 0.275, s * 0.118], [0.092, 0.066, 0.036]))), [-0.15, 0.15, -0.2, 0.15, 0.4, 0.2], 0.022, CY, { no: 1, mat: hud(1) });
  stick2(h, "uqb_bladeH", -0.36, 0.14, 0.085, "#262b3e");
  put10(h, "uqb_bladeW", M4(wind2(-0.34, 0.12, 4, 0.084, 0.02), (x, y, z) => 9), [-0.17, -0.44, -0.17, 0.17, 0.22, 0.17], 0.022, CYN, { no: 1 });
  put10(h, "uqb_bladeK", lathe9([[0.1, -0.38], [0.13, -0.45], [0.03, -0.6]]), [-0.2, -0.68, -0.2, 0.2, -0.3, 0.2], 0.03, "#f0a000", { g: 0.5, m: 0.1 });
};
I9["uqb_sneak"] = (t, s) => {
  shoe2(t, "uqb_sneakA", "#262b3e", { g: 0.3 });
  put10(t, "uqb_sneakS", (x, y, z) => {
    const w = z > 0.12 ? 0.255 : 0.215 + 0.04 * cl10((z + 0.1) / 0.22), a = H5(mx3(0, A4(x) - w + 0.2), mx3(0, A4(z - 0.14) - 0.385 + 0.2)) - 0.2, c = 0.035 * mx3(0, A4(fr(z / 0.15) - 0.5) * 2 - 0.3);
    return RD(a, A4(y + 0.115) - 0.048 + c * (y < -0.115 ? 1 : 0), 0.014) * 0.85;
  }, [-0.34, -0.24, -0.34, 0.34, 0.02, 0.62], 0.03, LIM, {});
  put10(t, "uqb_sneakL", lathe9([[0.2, 0], [0.225, 0.34], [0.165, 0.34]]), [-0.3, -0.07, -0.3, 0.3, 0.41, 0.3], 0.034, "#262b3e", { g: 0.3 });
  const f = U9(0.08, ell9([0, 0.02, -0], [0.205, 0.17, 0.215]), ell9([0, -0.02, 0.24], [0.225, 0.145, 0.27]));
  put10(t, "uqb_sneakP", (x, y, z) => mx3(A4(f(x, y, z) - 2e-3) - 0.048, 0.37 - z - 0.07 * C4(x * 8), -0.09 - y) * 0.85, [-0.3, -0.16, 0.2, 0.3, 0.24, 0.6], 0.028, "#5b6480", { no: 1, g: 0.4 });
  put10(t, "uqb_sneakC", M4(ring9(0.26, 0.215, 0.04)), [-0.3, 0.2, -0.3, 0.3, 0.32, 0.3], 0.024, CY, { no: 1, mat: hud(1) });
  const zg = [];
  [0.215, 0.12].forEach((y) => {
    const z = 0.2 + (0.215 - y) * 0.62;
    zg.push(cap9([-0.095, y + 0.035, z], [0.095, y - 0.03, z + 0.02], 0.032), cap9([0.095, y + 0.035, z], [-0.095, y - 0.03, z + 0.02], 0.032));
  });
  put10(t, "uqb_sneakV", M4(...zg), [-0.16, 0.03, 0.1, 0.16, 0.3, 0.36], 0.02, CY, { no: 1, mat: hud(1) });
  const bo = pol2([[0.05, 0.115], [-0.045, 0.01], [5e-3, 0.01], [-0.05, -0.115], [0.055, 0.03], [5e-3, 0.03]]);
  for (const q of [-1, 1]) {
    const g = G10(t, q * 0.205, 0.03, 0.1);
    g.rotation.y = q * (Q3 - 0.05);
    g.scale.setScalar(1.05);
    put10(g, "uqb_sneakF" + (q + 1), (x, y, z) => mx3(bo(x * q, y) - 0.014, A4(z) - 0.055) * 0.85, [-0.09, -0.15, -0.08, 0.09, 0.15, 0.08], 0.018, CY, { no: 1, mat: hud(1) });
  }
  put10(t, "uqb_sneakD", box9([0, 0.12, -0.225], [0.075, 0.08, 0.055], 0.012), [-0.13, 0, -0.33, 0.13, 0.25, -0.12], 0.022, LIM, { o: 0.012 });
};
I9["uqf_makeup"] = () => {
};
Object.assign(I9["uqf_makeup"], { see: 1, lips: "#d3154b", iris: "#8a4a1c" });
I9["uqf_tiara"] = (B) => {
  const h = G10(B.head, 0, 0.37, -0.03);
  h.rotation.set(-0.08, 0, -0.05);
  crown(h, "uqf_tiaraA", GOL, 10, 0.1, 0.42, { front: 0.55, p: 1 });
  put10(h, "uqf_tiaraP", M4(...Array.from({ length: 26 }, (_, i) => sph9([S3(i * PI4 / 13) * 0.835, -0.03, C4(i * PI4 / 13) * 0.835], 0.066))), [-1, -0.15, -1, 1, 0.09, 1], 0.03, "#fff4fa", { g: 0.6, o: 0.014 });
  for (let i = 0; i < 10; i++) {
    const a = i * PI4 / 5, k = 1 + 0.55 * mx3(0, C4(a)) ** 4, y = 0.42 * k, g = G10(h, S3(a) * (0.8 + y * 0.12), y + 0.05, C4(a) * (0.8 + y * 0.12));
    g.rotation.y = a;
    g.scale.setScalar(i ? 0.85 : 1.5);
    gem3(g, "uqf_tiaraG", 0.1, 0.15, PK);
  }
  const e = G10(h, 0, 0.23, 0.92);
  put10(e, "uqf_tiaraH", flat4((x, y) => heart(x / 0.36, (y + 0.17) / 0.36) * 0.36, 0.05, 0.03), [-0.32, -0.26, -0.12, 0.32, 0.34, 0.12], 0.028, PK2, { g: 0.6, o: 0.02 });
  const c = G10(e, 0, 0, 0.09);
  put10(c, "uqf_tiaraC", M4(sph9([-0.065, -0.03, 0], 0.065), sph9([0.075, -0.045, 0], 0.065)), [-0.18, -0.16, -0.12, 0.2, 0.09, 0.12], 0.022, "#ff2f45", { g: 0.7, o: 0.01 });
  put10(c, "uqf_tiaraS", M4(cap9([-0.065, 0.02, 0], [0.02, 0.13, 0], 0.016), cap9([0.075, 0.01, 0], [0.02, 0.13, 0], 0.016), ell9([0.06, 0.135, 0], [0.06, 0.03, 0.025])), [-0.12, -0.04, -0.07, 0.17, 0.21, 0.07], 0.018, GR, { no: 1 });
  for (const s of [-1, 1]) {
    const g = G10(B.head, s * 1.06, -0.44, 0.1);
    put10(g, "uqf_tiaraE", M4(sph9([0, 0.06, 0], 0.06), sph9([0, -0.04, 0], 0.05)), [-0.12, -0.15, -0.12, 0.12, 0.18, 0.12], 0.026, "#fff4fa", { g: 0.6, o: 0.014 });
    berry(G10(g, 0, -0.24, 0), 0.95);
  }
};
var pearls = (h, k, y0, dip, n, r, o) => {
  const f = coat9(o, -9, 9), q = [];
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * 2 * PI4, g = onF(h, f, a, 0, [0, y0 - dip * mx3(0, C4(a)) ** 2, 0.01]);
    q.push(g.position.toArray());
    h.remove(g);
  }
  put10(h, k, M4(...q.map((p) => sph9(p, r))), [-0.78, y0 - dip - 0.16, -0.72, 0.78, y0 + 0.14, 0.8], 0.028, "#fff4fa", { g: 0.7, o: 0.016 });
};
I9["uqf_pearls"] = (B) => {
  const h = shirtNode(B);
  pearls(h, "uqf_pearlsA", 0.86, 0.04, 18, 0.072, 0.075);
  pearls(h, "uqf_pearlsB", 0.8, 0.2, 20, 0.076, 0.085);
  const p = onF(h, coat9(0.13, -9, 9), 0, 0, [0, 0.44, 0.01]);
  berry(p, 1);
  put10(G10(p, 0, 0.27, 0), "uqf_pearlsC", ell9([0, 0, 0], [0.06, 0.05, 0.05]), [-0.12, -0.11, -0.11, 0.12, 0.11, 0.11], 0.024, GOL, { g: 0.8, o: 0.012 });
};
I9["uqf_gown"] = (B) => {
  const g = B.torso;
  put10(g, "uqf_gownA", coat9(0.06, 0.12, 0.9), SB, 0.046, "#c42a78", { g: 0.2, t: { k: "fold", on: "round", x: 0.22, c: "#e85aa4" } });
  put10(g, "uqf_gownS", SK(0.24, -0.15, 0.45, 0.66, 0, 0.062, 9, 0.04), kb(-0.15, 0.24, 1.02), 0.042, "#f06ab4", { g: 0.1, t: { k: "fold", on: "round", x: 0.16, c: "#ffa6d6" } });
  put10(g, "uqf_gownH", M4(SK(-0.08, -0.15, 0.622, 0.66, 0.012, 0.063, 9, 0.04), SK(0.08, 0.045, 0.532, 0.552, 0.01, 0.063, 9, 0.02)), kb(-0.15, 0.09, 1.04), 0.036, PK2, { no: 1 });
  put10(g, "uqf_gownF", E2(0.085, 0.03, (x, y, z) => mx3(A4(x) - 0.19 - 0.1 * (y - 0.3), A4(y - 0.56) - 0.3, -z)), SB, 0.034, "#ffc4e2", { no: 1 });
  put10(g, "uqf_gownN", neckR(0.055), [-0.5, 0.76, -0.5, 0.5, 1.04, 0.5], 0.036, "#fff4fa", { o: 0.018 });
  put10(g, "uqf_gownB", E2(0.095, 0.045, (x, y, z) => A4(y - 0.2) - 0.06), [-0.9, 0.06, -0.8, 0.9, 0.34, 0.82], 0.038, GOL, { g: 0.6, o: 0.02 });
  put10(g, "uqf_gownP", MIR9(U9(0.03, ell9([0.5, 0.76, 0], [0.27, 0.23, 0.3]), ell9([0.58, 0.64, 0], [0.21, 0.17, 0.25]))), [-0.9, 0.38, -0.4, 0.9, 1.08, 0.4], 0.04, PK, { g: 0.2 });
  put10(g, "uqf_gownR", MIR9(TR9(ring9(0, 0.215, 0.05, 0.86, 1.08), [0.6, 0.56, 0], [0, 0, -0.75])), [-0.96, 0.26, -0.4, 0.96, 0.88, 0.4], 0.034, "#fff4fa", { o: 0.016 });
  berry(onC(g, 0, 0.62, 0.13), 0.85);
  const b = onC(g, 0, 0.2, 0.15);
  bowT(b, "sm_armorW", PK2, 0.72);
  {
    const w = onC(g, PI4, 0.24, 0.115);
    w.scale.set(0.9, 0.9, 0.42);
    bowT(w, "sm_armorW", PK2, 1);
  }
  ;
  for (const a of [0, 0.9, -0.9, 1.8, -1.8]) {
    const r = 0.655 + 0.05 * mx3(0, C4(a)), q = G10(g, S3(a) * r * 1.12, -5e-3, C4(a) * r);
    q.rotation.y = a;
    berry(q, 0.44);
  }
};
I9["uqf_cape"] = (B) => {
  const h = cape2(B, "uqf_cape", "#e874b8", GOL, "#d3203a");
  for (const [x, y, k] of [[-0.56, -1.02, 0], [0, -1.02, 0], [0.56, -1.02, 0], [-0.28, -0.98, 1], [0.28, -0.98, 1]]) {
    const g = onCape(h, x, y, 0.95);
    k ? ban9(G10(g, 0, 0.02, 0.02), "uqf_capeN", 0.26, 0.022) : berry(g, 0.8);
  }
  for (const [x, y, s] of [[0, -0.52, 1.35], [-0.34, -0.7, 0.8], [0.34, -0.7, 0.8], [-0.2, -0.32, 0.7], [0.22, -0.32, 0.7]]) put10(onCape(h, x, y, s), "uqf_capeS", flat4(starP2(0.13, 0.05, 4), 0.03, 0.01), [-0.2, -0.2, -0.09, 0.2, 0.2, 0.09], 0.022, "#ffffff", { no: 1 });
};
I9["uqf_shoes"] = (t) => {
  shoe2(t, "uqf_shoesA", GOL, { g: 0.9 });
  sole2(t, "uqf_shoesS", "#fff4fa");
  shaft2(t, "uqf_shoesL", GOL, 0.195, 0.21, 0.17, { g: 0.9 });
  put10(t, "uqf_shoesC", ring9(0.18, 0.205, 0.04), [-0.32, 0.09, -0.32, 0.32, 0.28, 0.32], 0.032, "#ffe08a", { g: 0.8 });
  const b = G10(t, 0, 0.155, 0.3);
  b.rotation.x = -0.95;
  bowT(b, "sm_armorW", PK, 0.62);
};
I9["uqf_scepter"] = (B) => {
  const h = G10(B.grip, 0, 0, 0);
  h.scale.setScalar(0.95);
  stick2(h, "uqf_scepterH", -0.42, 0.86, 0.075, PK, { g: 0.4 });
  put10(h, "uqf_scepterW", wind2(-0.38, 0.82, 5, 0.072, 0.024), [-0.15, -0.46, -0.15, 0.15, 0.92, 0.15], 0.024, "#fff0a0", { no: 1 });
  put10(h, "uqf_scepterG", M4(U9(0.02, chain9([[-0.3, 1.12, 0], [-0.22, 0.98, 0], [0, 0.92, 0], [0.22, 0.98, 0], [0.3, 1.12, 0]], (t) => 0.045 + 0.05 * S3(PI4 * t)), sph9([0, 0.9, 0], 0.1)), sph9([0, -0.48, 0], 0.1)), [-0.42, -0.64, -0.18, 0.42, 1.24, 0.18], 0.03, GOL, { g: 0.7 });
  const f = starP2(0.42, 0.21);
  put10(h, "uqf_scepterS", TR9((x, y, z) => {
    const a = f(x, y);
    return mx3(a, (A4(z) - 0.05 + mx3(-0.12, a) * 0.55 + 0) * 0.8) - 0.02;
  }, [0, 1.36, 0]), [-0.52, 0.86, -0.2, 0.52, 1.86, 0.2], 0.03, "#c77dff", { g: 0.8 });
  put10(h, "uqf_scepterT", TR9(flat4(starP2(0.2, 0.1), 0.135, 0.012), [0, 1.36, 0]), [-0.28, 1.12, -0.2, 0.28, 1.62, 0.2], 0.026, "#ffd9ff", { no: 1 });
  const k = G10(B["hand" + -B.side], -B.side * 0.18, -0.16, 0.3), b = G10(k, 0, 0, 0);
  b.scale.setScalar(0.98);
  put10(b, "uqf_scepterB", lathe9([[0.22, -0.22], [0.3, 0.06], [0.26, 0.06]]), [-0.38, -0.3, -0.38, 0.38, 0.14, 0.38], 0.034, "#d99a44");
  put10(b, "uqf_scepterC", M4(ring9(-0.1, 0.262, 0.022), ring9(0, 0.285, 0.022), ring9(-0.19, 0.235, 0.022)), [-0.36, -0.26, -0.36, 0.36, 0.07, 0.36], 0.026, "#a8692a", { no: 1 });
  put10(b, "uqf_scepterD", chain9(Array.from({ length: 13 }, (_, i) => {
    const a = PI4 * i / 12;
    return [C4(a) * 0.28, 0.04 + S3(a) * 0.36, 0];
  }), () => 0.038), [-0.4, -0.06, -0.1, 0.4, 0.5, 0.1], 0.028, "#a8692a", { o: 0.016 });
  put10(b, "uqf_scepterF", M4(sph9([-0.12, 0.1, 0.09], 0.115), sph9([0.13, 0.09, 0.08], 0.105), sph9([0, 0.1, -0.12], 0.12)), [-0.3, -0.08, -0.3, 0.3, 0.28, 0.26], 0.03, "#f0304a", { g: 0.6, o: 0.016 });
};
I9["rb_glasses"] = (B) => {
  const h = B.head, EX2 = 0.3, EY3 = 0.1, sh2 = (f) => (x, y, z) => f(A4(x) - EX2, y - EY3, z - 0.79 + 0.34 * x * x) * 0.92, GB2 = [-0.8, -0.32, 0.36, 0.8, 0.55, 0.99];
  put10(h, "rb_glassesF", M4(sh2((x, y, z) => H5(mx3(A4(H5(x, y) - 0.275) - 0.02, 0), mx3(A4(z) - 0.035, 0)) - 0.03), chain9([[-0.08, 0.14, 0.81], [0, 0.17, 0.83], [0.08, 0.14, 0.81]], () => 0.042), MIR9(chain9([[0.58, 0.14, 0.67], [0.77, 0.14, 0.42], [0.86, 0.14, 0], [0.88, 0.12, -0.22]], () => 0.042))), [-1, -0.32, -0.32, 1, 0.55, 1], 0.034, PUR, { g: 0.5 });
  [[0.27, RB[0]], [0.205, RB[2]], [0.145, RB[3]], [0.085, RB[4]]].forEach(([r, c], i) => put10(h, "rb_glasses" + i, sh2((x, y, z) => mx3(H5(x, y) - r, A4(z) - 0.03 - 0.013 * i)), GB2, 0.03, c, { no: 1, g: 0.8 }));
};
I9["rb_hat"] = (B) => {
  const h = G10(B.head, 0.02, 0.42, -0.03);
  h.rotation.set(-0.1, 0, -0.1);
  put10(h, "rb_hatB", (x, y, z) => {
    const r = H5(x, z);
    return (H5(mx3(r - 1.1, 0), y + 0.1 - 0.22 * mx3(0, r - 0.7) - 0.02 * 0) - 0.06) * 0.9;
  }, [-1.25, -0.26, -1.25, 1.25, 0.2, 1.25], 0.044, PUR, { g: 0.3 });
  const R = (y) => 0.7 + 0.11 * (y / 0.95);
  for (let i = 0; i < 5; i++) {
    const y0 = -0.06 + 0.2 * i, y1 = y0 + 0.2;
    put10(h, "rb_hat" + i, /* @__PURE__ */ ((L2) => (x, y, z) => L2(x, y, z) - 0.026)(lathe9([[R(y0) - 0.016 * i + 4e-3, y0 - (i ? 0.09 : 0)], [R(y1) - 0.016 * i + 4e-3, y1 - 0.026], [R(y1) - 0.3, y1 - 0.026], [R(y0) - 0.3, y0 - (i ? 0.09 : 0)]])), [-0.94, y0 - 0.18, -0.94, 0.94, y1 + 0.07, 0.94], 0.044, [RB[4], RB[3], RB[2], RB[1], RB[0]][i], { g: 0.2 });
  }
  put10(h, "rb_hatT", U9(0.02, lathe9([[0.7, 0.92], [0.7, 0.965]]), ring9(0.945, 0.8, 0.05)), [-0.94, 0.84, -0.94, 0.94, 1.06, 0.94], 0.044, PUR, { g: 0.3 });
  const g = G10(h, 0, 0.1, 0.77);
  g.rotation.x = -0.02;
  put10(g, "rb_hatS", flat4(starP2(0.22, 0.11), 0.055, 0.03), [-0.28, -0.28, -0.12, 0.28, 0.28, 0.12], 0.028, YE, { g: 0.5, o: 0.02 });
};
I9["rb_shoes"] = (t) => {
  const f = /* @__PURE__ */ ((q) => (x, y, z) => mx3(q(x, y, z), -0.115 - y))(U9(0.08, ell9([0, 0.02, -0], [0.205, 0.17, 0.215]), ell9([0, -0.02, 0.24], [0.225, 0.145, 0.27])));
  [[-9, 0, RB[0]], [0, 0.12, RB[1]], [0.12, 0.23, RB[2]], [0.23, 0.34, RB[3]], [0.34, 9, RB[4]]].forEach(([a, b, c], i) => put10(t, "rb_shoes" + i, (x, y, z) => mx3(f(x, y, z), a - z, z - b), [-0.3, -0.2, mx3(-0.3, a - 0.07), 0.3, 0.27, Math.min(0.6, b + 0.07)], 0.032, c, { g: 0.4, no: 1 }));
  put10(t, "rb_shoesO", (x, y, z) => f(x, y, z) + 0.014, [-0.3, -0.2, -0.3, 0.3, 0.27, 0.6], 0.04, PUR, {});
  sole2(t, "rb_shoesS", "#ffffff");
  shaft2(t, "rb_shoesL", PUR, 0.195, 0.21, 0.2, { g: 0.3 });
  put10(t, "rb_shoesV", M4(cap9([-0.09, 0.165, 0.22], [0.09, 0.165, 0.22], 0.028), cap9([-0.095, 0.13, 0.3], [0.095, 0.13, 0.3], 0.028)), [-0.18, 0.05, 0.13, 0.18, 0.25, 0.38], 0.022, "#ffffff", { no: 1 });
};
I9["rb_shirt"] = (B) => {
  const g = B.torso, f = U9(0.05, coat9(0.055, 0.06, 0.92), MIR9(U9(0.03, ell9([0.45, 0.79, 0], [0.25, 0.19, 0.27]), ell9([0.57, 0.68, 0], [0.22, 0.18, 0.25]))));
  const h = (0.92 - 0.1) / 6;
  put10(g, "rb_shirtO", (x, y, z) => f(x, y, z) + 0.012, [-0.9, -0.02, -0.78, 0.9, 1.08, 0.8], 0.048, PUR);
  RB.forEach((c, i) => {
    const y1 = 0.93 - h * i, y0 = y1 - h;
    put10(g, "rb_shirt" + i, (x, y, z) => mx3(f(x, y, z), y0 - y, y - y1), [-0.9, y0 - 0.06, -0.78, 0.9, y1 + (i ? 0.06 : 0.12), 0.8], 0.04, c, { no: 1, g: 0.1 });
  });
  put10(g, "rb_shirtN", M4(neckR(0.055, 0.91), E2(0.06, 0.045, (x, y, z) => A4(y - 0.09) - 0.035)), [-0.88, -0.02, -0.78, 0.88, 1.04, 0.8], 0.036, PUR, { o: 0.018 });
};
I9["rb_wand"] = (B) => {
  const h = G10(B.grip, 0, 0, 0);
  h.scale.setScalar(0.95);
  stick2(h, "rb_wandH", -0.44, 0.86, 0.075, "#ffffff", { g: 0.4 });
  for (let i = 0; i < 3; i++) put10(h, "rb_wandW" + i, (x, y, z) => {
    const p = 0.4, a = Math.atan2(x, z) / 6.2832, q = ((y / p - a - i / 3) % 1 + 1) % 1 - 0.5;
    return mx3(H5(x, z) - 0.09, (A4(q) - 0.1) * p * 0.8, A4(y - 0.21) - 0.62) * 0.85;
  }, [-0.15, -0.46, -0.15, 0.15, 0.88, 0.15], 0.026, [RB[0], RB[3], RB[4]][i], { no: 1 });
  put10(h, "rb_wandK", sph9([0, -0.52, 0], 0.115), [-0.18, -0.7, -0.18, 0.18, -0.34, 0.18], 0.032, PUR, { g: 0.5 });
  [[0.5, PUR], [0.41, RB[0]], [0.32, RB[2]], [0.225, RB[3]], [0.13, RB[4]]].forEach(([r, c], i) => put10(h, "rb_wand" + i, TR9(flat4(starP2(r, r * 0.5), 0.055 + 0.022 * i, 0.02), [0, 1.24, 0]), [-r - 0.06, 1.24 - r - 0.06, -0.21, r + 0.06, 1.24 + r + 0.06, 0.21], 0.03, c, { no: i ? 1 : 0, g: 0.4 }));
};
I9["rb_balloon"] = (B) => {
  const h = G10(B.grip, 0, 0, 0);
  h.scale.setScalar(0.88);
  const f = U9(0.1, ell9([0, 1.36, 0], [0.48, 0.52, 0.48]), cap9([0, 1.04, 0], [0, 0.84, 0], 0.22, 0.05));
  const y0 = 0.8, y1 = 1.9, n = 6;
  RB.forEach((c, i) => {
    const b = y1 - (y1 - y0) / n * i, a = b - (y1 - y0) / n;
    put10(h, "rb_balloon" + i, (x, y, z) => mx3(f(x, y, z), i < 5 ? a - y : -9, i ? y - b : -9), [-0.56, a - 0.07, -0.56, 0.56, b + 0.07, 0.56], 0.042, c, { g: 0.8, no: 1 });
  });
  put10(h, "rb_balloonO", (x, y, z) => f(x, y, z) + 0.012, [-0.56, 0.7, -0.56, 0.56, 1.96, 0.56], 0.05, RB[5], { o: 0.045, oc: "#3a1c78" });
  put10(h, "rb_balloonK", lathe9([[0.1, 0.7], [0.03, 0.8]]), [-0.17, 0.63, -0.17, 0.17, 0.87, 0.17], 0.028, PUR, {});
  put10(h, "rb_balloonS", chain9([[0, -0.16, 0], [0.03, 0.1, 0], [-0.03, 0.4, 0], [0, 0.72, 0]], () => 0.028), [-0.1, -0.24, -0.1, 0.1, 0.8, 0.1], 0.026, "#fff4fa", { o: 0.012 });
  put10(h, "rb_balloonH", ell9([-0.2, 1.58, 0.36], [0.07, 0.13, 0.05]), [-0.33, 1.4, 0.25, -0.08, 1.76, 0.47], 0.028, "#ffffff", { no: 1 });
};
I9["rb_crown"] = (B) => {
  const h = G10(B.head, 0, 0.36, -0.03);
  h.rotation.set(-0.08, 0, -0.05);
  crown(h, "rb_crownA", "#f4efff", 8, 0.18, 0.6);
  for (let i = 0; i < 4; i++) put10(h, "rb_crownR" + i, (x, y, z) => {
    const r = H5(x, z), a = Math.atan2(x, z) / (2 * PI4) * 4, q = ((a * 2 - i * 0.5) % 2 + 2) % 2 - 1;
    return mx3(A4(r - 0.835) - 0.045, A4(y - 0.06) - 0.09, (A4(q) - 0.25) * r * 0.75);
  }, [-1, -0.1, -1, 1, 0.24, 1], 0.034, [RB[0], RB[2], RB[3], RB[4]][i], { no: 1, g: 0.3 });
  put10(h, "rb_crownB", M4(ring9(-0.05, 0.825, 0.05), ring9(0.17, 0.84, 0.04)), [-1, -0.16, -1, 1, 0.28, 1], 0.034, PUR, { g: 0.4, o: 0.018 });
  put10(h, "rb_crownI", ell9([0, 0.1, 0], [0.75, 0.36, 0.75]), [-0.85, -0.1, -0.85, 0.85, 0.55, 0.85], 0.055, PUR);
  for (let i = 0; i < 8; i++) {
    const a = i * PI4 / 4;
    {
      const q = G10(h, S3(a) * 0.875, 0.72, C4(a) * 0.875);
      q.rotation.y = a;
      gem3(q, "rb_crownT", 0.115, 0.19, RB[i % 6], { g: 0.9, m: 0.01 });
    }
    ;
    const j = G10(h, S3(a) * 0.885, 0.34, C4(a) * 0.885);
    j.rotation.y = a;
    gem3(j, "rb_crownG", 0.055, 0.085, RB[(i + 3) % 6], { no: 1 });
  }
};
I9["bk_wings"] = (B) => {
  const W1 = soft([[0, 0.06, 1], [0.34, 0.52], [0.86, 1.12], [1.5, 1.42, 1], [1.46, 0.86], [1.18, 0.36], [0.62, 0.04], [0, -0.04, 1]], 5), W2 = soft([[0, 0.04, 1], [0.5, 0.02], [0.98, -0.16], [1.06, -0.46], [0.84, -0.62], [0.8, -1.04, 1], [0.6, -0.7], [0.28, -0.44], [0, -0.12, 1]], 5);
  for (const s of [-1, 1]) {
    const h = G10(B.torso, s * 0.1, 0.62, -0.42);
    h.scale.set(s * 0.735, 0.9, 0.86);
    h.rotation.set(-0.05, s * 0.3, 0);
    const f = (x, y) => Math.min(W1(x, y), W2(x, y)), Z2 = (x, z) => z + 0.1 * x * x, BX = [-0.12, -1.16, -0.42, 1.62, 1.54, 0.14];
    put10(h, "bk_wingsA", (x, y, z) => RD(f(x, y), A4(Z2(x, z)) - 0.038, 0.012) * 0.9, BX, 0.036, "#2c1670", { g: 0.4, m: 0.01 });
    const vn = (x, y) => {
      const a = Math.atan2(y, x + 0.02);
      return Math.min(...[1.02, 0.78, 0.5, -0.3, -0.62].map((b) => A4(S3(a - b)) * H5(x, y)));
    }, r = (x, y) => H5(x, y * 0.92) + 0.05 * S3(Math.atan2(y, x) * 14), P = (k, a, b, c) => put10(h, k, (x, y, z) => mx3(f(x, y) + 0.075, a - r(x, y), r(x, y) - b, 0.02 - vn(x, y), A4(Z2(x, z)) - 0.054) * 0.86, BX, 0.032, c, { no: 1, g: 0.5, m: 0.01 });
    P("bk_wingsB", 0.16, 0.62, "#5fd8f5");
    P("bk_wingsC", 0.62, 1.06, "#3a72ea");
    P("bk_wingsD", 1.06, 9, "#a52fe0");
    put10(h, "bk_wingsF", M4(...[[1.24, 1.16, 0.085], [1.24, 0.84, 0.06], [0.86, -0.42, 0.085]].map(([a, b, q]) => (x, y, z) => mx3(H5(x - a, y - b) - q, A4(Z2(x, z)) - 0.07) * 0.9)), [0.6, -0.65, -0.42, 1.45, 1.34, 0.05], 0.026, "#f4e8ff", { no: 1 });
  }
  put10(B.torso, "bk_wingsE", U9(0.03, cap9([0, 0.1, -0.5], [0, 1, -0.44], 0.055, 0.085), cap9([0, -0.02, -0.48], [0, -0.24, -0.46], 0.04, 0.012)), [-0.17, -0.32, -0.66, 0.17, 1.14, -0.28], 0.034, "#1c1040");
};
I9["bk_jet"] = (B) => {
  const h = G10(B.torso, 0, 0.56, -0.56), X = 0.28, tw = (f) => MIR9(TR9(f, [X, 0, 0]));
  put10(h, "bk_jetA", tw(lathe9([[0.17, -0.46], [0.215, -0.34], [0.225, 0.22], [0.225, 0.3], [0.1, 0.3], [0.1, -0.46]])), [-0.58, -0.55, -0.3, 0.58, 0.6, 0.3], 0.038, "#7f8aa6", { g: 0.8, m: 0.8, ao: (x, y) => 1 - 0.75 * st(0.02, 4e-3, A4(y - 0.02)) });
  put10(h, "bk_jetT", tw(lathe9([[0.245, 0.24], [0.245, 0.32], [0.2, 0.52], [0.03, 0.88]])), [-0.62, 0.13, -0.32, 0.62, 0.98, 0.32], 0.036, "#b3121f", { g: 0.6, m: 0.01 });
  put10(h, "bk_jetR", tw(M4(ring9(-0.16, 0.225, 0.026), ring9(-0.25, 0.225, 0.026), ring9(0.235, 0.235, 0.026))), [-0.6, -0.34, -0.32, 0.6, 0.32, 0.32], 0.026, AU, { g: 0.8, m: 0.7, no: 1 });
  put10(h, "bk_jetF", MIR9(/* @__PURE__ */ ((q) => (x, y, z) => RD(q(x, y), A4(z) - 0.032, 0.012) * 0.9)(pol2([[0.44, 0.02], [0.8, -0.36], [0.82, -0.66], [0.44, -0.38]]))), [-0.92, -0.76, -0.12, 0.92, 0.12, 0.12], 0.032, "#b3121f", { g: 0.6, m: 0.01 });
  for (const s of [-1, 1]) {
    const w = G10(h, s * X, 0.06, -0.215);
    w.rotation.y = PI4 - s * 0.1;
    stud2(w, "bk_jetW", 0.095, "#2fb4e8", { g: 1, m: 0.01 });
    put10(w, "bk_jetV", TR9(ring9(0, 0.105, 0.026), [0, 0, 0], [Q3, 0, 0]), [-0.17, -0.17, -0.07, 0.17, 0.17, 0.07], 0.022, AU, { no: 1, g: 0.8, m: 0.7 });
    put10(G10(h, s * X, -0.53, 0), "uqb_packN", lathe9([[0.17, -0.1], [0.11, 0.1]]), [-0.24, -0.17, -0.24, 0.24, 0.17, 0.24], 0.034, "#4e566e", { g: 0.7, m: 0.7 });
    flameJ(h, "", s * X, -0.68, 1);
  }
  put10(h, "bk_jetB", (x, y, z) => RD(mx3(A4(x) - 0.12, A4(y - 0.04) - 0.24, (A4(x) + A4(y - 0.04) - 0.28) * 0.707), A4(z) - 0.11, 0.02), [-0.2, -0.28, -0.18, 0.2, 0.36, 0.18], 0.034, "#363c50", { g: 0.6, m: 0.5 });
  straps2(B, "#2b2f40");
};
I9["bk_turtle"] = (B) => {
  const h = G10(B.torso, 0, 0.48, -0.36);
  h.scale.x = 0.8;
  const R = [0.74, 0.74, 0.44], hx = (X, Y2, r) => {
    X = A4(X);
    Y2 = A4(Y2);
    return mx3(X * 0.866 + Y2 * 0.5, Y2) - r;
  }, hs = (x, y) => {
    let d = hx(x, y, 0.215);
    for (let i = 0; i < 6; i++) {
      const a = (i + 0.5) * PI4 / 3;
      d = Math.min(d, hx(x - S3(a) * 0.47, y - C4(a) * 0.47, 0.2));
    }
    return d;
  };
  put10(h, "bk_turtleA", INT9(0.05, ell9([0, 0, 0], R), (x, y, z) => z - 0.03), [-0.84, -0.84, -0.55, 0.84, 0.84, 0.16], 0.05, "#12351f", { g: 0.3 });
  put10(h, "bk_turtleP", (x, y, z) => {
    const d = hs(x, y);
    return mx3(d, A4(ell9([0, 0, 0], R)(x, y, z) - 0.01) - 0.03 - 0.3 * mx3(0, -d), z + 0.04) * 0.8 - 6e-3;
  }, [-0.8, -0.8, -0.66, 0.8, 0.8, 0.05], 0.034, "#3f8a35", { no: 1, g: 0.5, m: 0.01, ao: (x, y) => 0.45 + 0.55 * st(0, -0.1, hs(x, y)) });
  put10(h, "bk_turtleS", M4(...[[0, 0, -0.44, 0.3], [0, 0.44, -0.35, 0.24], [0, -0.44, -0.35, 0.24], [0.42, 0.24, -0.32, 0.2], [-0.42, 0.24, -0.32, 0.2], [0.42, -0.24, -0.32, 0.2], [-0.42, -0.24, -0.32, 0.2]].map(([x, y, z, l]) => cap9([x, y, z], [x * 1.25, y * 1.25 + 0.02, z - l], 0.085, 0.01))), [-0.7, -0.72, -0.82, 0.7, 0.72, -0.2], 0.032, "#e2c37c", { o: 0.018 });
  put10(h, "bk_turtleR", (x, y, z) => {
    const a = Math.atan2(x, y), r = H5(x, y);
    return RD(A4(r - 0.76) - 0.07 - 0.035 * A4(fr(a * 14 / (2 * PI4)) - 0.5) * 2, A4(z - 0.02) - 0.075, 0.03) * 0.88;
  }, [-0.96, -0.96, -0.14, 0.96, 0.96, 0.18], 0.042, "#b98a45", { ao: (x, y) => 0.55 + 0.45 * st(0.02, 0.12, A4(fr(Math.atan2(x, y) * 14 / (2 * PI4)) - 0.5)) });
  straps2(B, "#4a2d1c");
};
var sw = (h, k) => {
  const P = pol2([[-0.115, 0.1], [-0.1, -0.98], [0, -1.34], [0.1, -0.98], [0.115, 0.1]]);
  put10(h, k + "B", (x, y, z) => {
    const a = P(x, y);
    return RD(a, A4(z) - 0.062 + 0.055 * st(-0.09, 0, a), 8e-3) * 0.85;
  }, [-0.19, -1.42, -0.13, 0.19, 0.18, 0.13], 0.03, "#b4bfd6", { g: 0.9, m: 0.8, ao: (x, y) => 1 - 0.6 * st(0.026, 0.014, A4(x)) * st(-1.06, -0.96, y) });
  put10(h, k + "G", M4(MIR9(/* @__PURE__ */ ((q) => (x, y, z) => RD(q(x, y), A4(z) - 0.07, 0.02) * 0.9)(pol2([[-0.02, 0.06], [0.2, 0.08], [0.36, -0.04], [0.3, 0.16], [0.16, 0.24], [-0.02, 0.22]]))), lathe9([[0.09, 0.6], [0.12, 0.68], [0.02, 0.82]])), [-0.44, -0.12, -0.17, 0.44, 0.9, 0.17], 0.03, AU, { g: 0.8, m: 0.7 });
  stick2(h, k + "H", 0.18, 0.6, 0.072, "#1d1a24");
  put10(h, k + "W", wind2(0.22, 0.58, 4, 0.072, 0.026), [-0.14, 0.12, -0.14, 0.14, 0.66, 0.14], 0.022, "#b0182a", { no: 1 });
};
I9["bk_swords"] = (B) => {
  const h = G10(B.torso, 0, 0.5, -0.54);
  h.scale.setScalar(1.08);
  for (const s of [-1, 1]) {
    const g = G10(h, s * 0.36, 0.38, s * 0.045);
    g.rotation.z = -s * 0.8;
    sw(g, "bk_swords");
  }
  const d = G10(h, 0, 0.02, -0.1);
  d.rotation.y = PI4;
  put10(d, "bk_swordsD", TR9(lathe9([[0.21, -0.04], [0.21, 0.04], [0.15, 0.09]]), [0, 0, 0], [Q3, 0, 0]), [-0.29, -0.29, -0.1, 0.29, 0.29, 0.16], 0.032, AU, { g: 0.8, m: 0.7 });
  stud2(G10(d, 0, 0, 0.08), "bk_swordsE", 0.1, "#d3142a", { g: 0.9, m: 0.01 });
  put10(shirtNode(B), "bk_swordsS", M4(E2(0.07, 0.048, (x, y, z) => mx3(A4(y - 0.55 - 0.85 * x) * 0.76 - 0.052, A4(y - 0.5) - 0.4)), E2(0.07, 0.048, (x, y, z) => mx3(A4(y - 0.55 + 0.85 * x) * 0.76 - 0.052, A4(y - 0.5) - 0.4))), SB, 0.036, "#4a2d1c", { o: 0.018, t: { k: "stitch", on: "flat", x: 0.09, y: 0.02, c: "#b98a55" } });
};
var bat = (B, k, s0, c, c22, c3, big) => {
  for (const s of [-1, 1]) {
    const h = G10(B.torso, s * 0.12, 0.66, -0.4);
    h.scale.set(s * s0, s0 * 1.4, s0);
    h.rotation.set(0, s * 0.26, s * (big ? 0.16 : 0.22));
    const F = big ? [[1.56, 0.78], [1.52, 0.12], [1.14, -0.36], [0.62, -0.52]] : [[1.48, 0.72], [1.34, 0], [0.78, -0.42]], J = [0.5, 0.7], Z2 = (x) => -0.12 * x * x, ar = [[0, 0.02], J];
    const E_ = [[0, 0.08], J];
    F.forEach((p, i) => {
      E_.push(p);
      const n = F[i + 1] || [0.1, -0.34], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2];
      E_.push([m[0] + (J[0] - m[0]) * 0.19, m[1] + (J[1] - m[1]) * 0.19]);
    });
    E_.push([0.08, -0.32]);
    const f = pol2(E_);
    put10(h, k + "M", (x, y, z) => RD(f(x, y), A4(z - Z2(x)) * 0.95 - 0.046, 8e-3) * 0.9, [-0.1, -0.65, -0.45, 1.72, 0.9, 0.12], 0.032, c, { ao: (x, y) => 0.35 + 0.65 * st(0.15, 0.85, H5(x - J[0], y - J[1])) });
    const v = (p, z = 0) => [p[0], p[1], Z2(p[0]) + z];
    put10(h, k + "B", U9(0.02, cap9(v([0, -0.02]), v(J), 0.075, 0.058), ...F.map((p) => {
      const m = [(J[0] + p[0]) / 2 + 0.05, (J[1] + p[1]) / 2 + 0.05];
      return M4(cap9(v(J), v(m), 0.078, 0.07), cap9(v(m), v(p), 0.07, 0.052));
    })), [-0.14, -0.65, -0.5, 1.72, 0.9, 0.16], 0.03, c22, { g: 0.2, o: 0.024 });
    put10(h, k + "C", M4(chain9([v([0.5, 0.72]), v([0.53, 0.92]), v([0.64, 1.06])], (t) => 0.092 * (1 - t) + 0.01), ...big ? F.map((p) => cap9(v(p), v([p[0] + 0.05, p[1] - 0.1]), 0.045, 0.012)) : []), [0.38, -0.72, -0.5, 1.76, 1.14, 0.16], 0.026, c3, { g: 0.5, o: 0.018 });
  }
};
I9["bk_batwings"] = (B) => bat(B, "bk_batwings", 0.875, "#5b2fb8", "#17102a", "#e6d3a8", 0);
I9["dr_wings"] = (B) => bat(B, "dr_wings", 0.785, "#a3141a", "#1f1016", AU, 1);
I9["bk_thorcape"] = (B) => {
  const h = cape2(B, "bk_thorcape", "#a8121e", STEEL, "#3fb8f0", 1), g = onCape(h, 0, -0.62, 1.25);
  put10(g, "bk_thorcapeD", M4(TR9(ring9(0, 0.27, 0.028), [0, 0, 0], [Q3, 0, 0]), ...[0, 1, 2, 3].map((i) => {
    const a = i * Q3 + PI4 / 4;
    return (x, y, z) => mx3((A4(x * C4(a) + y * S3(a) - 0.29) + A4(-x * S3(a) + y * C4(a)) * 0.6 - 0.075) * 0.8, A4(z) - 0.03);
  })), [-0.42, -0.42, -0.1, 0.42, 0.42, 0.1], 0.026, "#8d99b4", { g: 0.8, m: 0.8, o: 0.018 });
  put10(g, "bk_thorcapeH", M4((x, y, z) => RD(mx3(A4(x) - 0.165, A4(y - 0.075) - 0.08, (A4(x) + A4(y - 0.075) - 0.2) * 0.707), A4(z) - 0.055, 0.012), (x, y, z) => RD(mx3(A4(x) - 0.032, A4(y + 0.08) - 0.115), A4(z) - 0.04, 0.01)), [-0.23, -0.26, -0.12, 0.23, 0.22, 0.12], 0.022, AU, { g: 0.8, m: 0.7, o: 0.014 });
};

// ../../home/user/f6/n3/items/b10-hero-sea.js
import { T as T11, put as put11, G as G11, ITEM as I10 } from "../monkey.js";
import { sph as sph10, ell as ell10, cap as cap10, box as box10, tor as tor10, U as U10, SUB as SUB10, INT as INT10, OFF as OFF10, SHELL as SHELL10, MIR as MIR10, TR as TR10, chain as chain10, smin as smin10, cl as cl11 } from "../sdf.js";
import { ban as ban10, dome as dome10, lathe as lathe10, ring as ring10, gold as gold10 } from "../lib.js";
import { coat as coat10, skull as skull11 } from "../m16.js";
var A7 = Math.abs;
var S6 = Math.sin;
var C7 = Math.cos;
var H8 = Math.hypot;
var mx6 = Math.max;
var mn4 = Math.min;
var PI7 = Math.PI;
var Q6 = PI7 / 2;
var red3 = "#b81222";
var blue = "#1a3f9e";
var BOLT = [[0.05, 0.24], [-0.16, -0.03], [-0.02, -0.03], [-0.07, -0.25], [0.16, 0.06], [0.02, 0.06], [0.13, 0.24]];
var badge = (p, s) => {
  const g = G11(p, 0, 0, 0);
  g.scale.setScalar(s);
  const P = (k) => [[-0.26, 0.22], [0, 0.28], [0.26, 0.22], [0.22, -0.08], [0, -0.3], [-0.22, -0.08]].map(([a, b]) => [a * k, b * k]);
  put11(g, "hr_suitB", flat5(P(1), 0.03, 0.02), [-0.34, -0.38, -0.1, 0.34, 0.36, 0.1], 0.028, gold10, { g: 0.7, no: 1 });
  put11(g, "hr_suitC", flat5(P(0.8), 0.05, 0.012), [-0.28, -0.32, -0.12, 0.28, 0.3, 0.12], 0.026, red3, { no: 1 });
  put11(g, "hr_suitD", flat5(BOLT.map(([a, b]) => [a * 0.68, b * 0.68]), 0.07, 0.01), [-0.18, -0.24, -0.13, 0.18, 0.24, 0.13], 0.022, "#ffe04a", { no: 1 });
};
var btns = (B, k, x, ys, c, o = 0.075, r = 0.042) => put11(B.torso, k, M5(...[].concat(x).flatMap((X) => ys.map((y) => {
  const n = onT(B.torso, X, y, o), p = n.position.toArray();
  B.torso.remove(n);
  return sph10(p, r);
}))), [-0.6, -0.3, 0.1, 0.6, 0.95, 0.86], 0.026, c, { no: 1, g: 0.7 });
var EY2 = (x, y) => (H8((A7(x) - 0.3) / 0.222, (y - 0.095) / 0.245) - 1) * 0.22;
I10.hr_mask = (B) => {
  const h = B.head, f = (x, y, z) => {
    const X = A7(x);
    return mx6(y - 0.27 - 0.8 * X * X, -0.155 - 0.06 * X + 0.13 * mx6(0, 1 - X / 0.16) - y, (X - 0.63 - 0.3 * y) * 0.9, -EY2(x, y), 0.05 - z);
  };
  put11(h, "hr_maskA", CUT2(SHELL10(K3, 0.01, 0.042), f), [-1, -0.42, -0, 1, 0.72, 1.05], 0.024, red3, { g: 0.3, o: 0.018 });
  put11(h, "hr_maskS", CUT2(SHELL10(K3, 0.01, 0.036), (x, y, z) => A7(y - 0.13) - 0.075, (x, y, z) => z - 0.45), [-1, -0.02, -1, 1, 0.3, 0.52], 0.034, red3, { g: 0.3 });
  const k = G11(h, 0, 0.13, -0.82);
  put11(k, "hr_maskK", U10(0.03, ell10([0, 0, 0], [0.12, 0.1, 0.08]), chain10(line([[0, 0, 0], [0.18, -0.12, -0.05], [0.26, -0.4, -0.08]]), (t) => 0.055 + 0.045 * t), chain10(line([[0, 0, 0], [-0.1, -0.2, -0.05], [-0.08, -0.5, -0.08]]), (t) => 0.055 + 0.045 * t)), [-0.3, -0.68, -0.26, 0.44, 0.18, 0.16], 0.034, red3, { g: 0.3 });
};
I10.hr_mask.see = 1;
var suit = (B, c, c22, t) => {
  const g = B.torso;
  put11(g, "hr_suitA", coat10(0.05, 0.16, 0.92), [-0.8, 0.06, -0.7, 0.8, 1.02, 0.74], 0.046, c, { t });
  put11(g, "hr_suitP", INT10(0.03, coat10(0.045, -0.6, 0.22), (x, y, z) => -9), [-0.85, -0.5, -0.76, 0.85, 0.3, 0.8], 0.048, c22);
};
I10.hr_suit = (B) => {
  const g = B.torso;
  suit(B, blue, red3, { k: "scale", on: "round", x: RN(26), y: 0.09, c: dk("#1a3f9e", 1.3), a: 0.7 });
  bladeP(g, "od_armor3", "#1a3f9e", gold10, { n: 4, w: 0.165, sp: 0.2, g: 0.4 });
  beltT(B, gold10, { g: 0.6 });
  const k = onT(g, 0, 0.2, 0.15);
  put11(k, "hr_suitK", ell10([0, 0, 0], [0.12, 0.12, 0.07]), [-0.18, -0.18, -0.13, 0.18, 0.18, 0.13], 0.028, red3, { g: 0.8 });
  badge(onT(g, 0, 0.56, 0.075), 0.88);
  collarT(B, "#940f24");
};
I10.hr_suit.sleeve = blue;
I10.hr_suit.legs = blue;
I10.hr_cape = (B) => {
  const h = cape(B, "#940f24", gold10, { clasp: gold10, g2: 0.5 });
  badge(capeAt(h, -0.7), 1.2);
};
I10.hr_boots = (t, s) => boot2(t, s, { c: "#940f24", h: 0.28, cuff: gold10, cg: 0.5, sole: "#7a1018", g: 0.4 });
I10.hr_bolt = (B) => {
  const h = G11(B.grip, 0, 0.62, 0);
  h.scale.setScalar(0.95);
  const P = (k) => [[0.16, 0.92], [-0.38, 0.06], [-0.06, 0.06], [-0.2, -0.88], [0.38, 0.22], [0.06, 0.22], [0.42, 0.92]].map(([a, b]) => [a * k, (b - 0.1) * k + 0.1]);
  put11(h, "hr_boltA", flat5(P(1), 0.085, 0.03), [-0.5, -1.02, -0.2, 0.54, 1.05, 0.2], 0.04, "#ffb81c", { g: 0.5 });
  put11(h, "hr_boltB", flat5(P(0.7), 0.125, 0.012), [-0.36, -0.72, -0.22, 0.4, 0.78, 0.22], 0.034, "#fff07a", { g: 0.4, no: 1 });
};
var hide = (B) => {
  for (const s of [-1, 1]) if (B["ear" + s]) B["ear" + s].visible = false;
};
var HY = [0, -0.04, 0];
var HR = 1.16;
var globe = (o, t) => SHELL10(sph10(HY, HR + o), 0, t);
var glass = () => new T11.MeshBasicMaterial({ color: "#bfe6ff", transparent: true, opacity: 0.2, depthWrite: false });
var neckR2 = (h, k, c, c22) => {
  put11(h, k + "N", M5(lathe10([[0.8, -1.02], [0.84, -0.94], [0.8, -0.84], [0.66, -0.84], [0.66, -1.02]])), [-0.95, -1.1, -0.95, 0.95, -0.76, 0.95], 0.042, c, { g: 0.5 });
};
I10.astro_helm = (B) => {
  hide(B);
  const h = B.head, open = (x, y, z) => -(z - 0.1 + 0.32 * y);
  put11(h, "astro_helmA", CUT2(globe(0, 0.062), (x, y, z) => -0.92 - y, (x, y, z) => -open(x, y, z)), [-1.28, -1, -1.28, 1.28, 1.24, 0.75], 0.056, "#cdd4e4", { g: 0.7, m: 0.01 });
  put11(h, "astro_helmR", (x, y, z) => mx6(H8(H8(x, y + 0.04, z) - HR, (z - 0.1 + 0.32 * y) * 0.95) - 0.07, -0.95 - y), [-1.32, -1.1, -0.6, 1.32, 1.24, 0.75], 0.042, "#ff8a1e", { g: 0.5 });
  neckR2(h, "astro_helm", "#dfe4f0");
  const st2 = (a0, a1, e, r) => chain10(Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, a = a0 + (a1 - a0) * t, q = e + 0.1 * S6(t * PI7);
    return [HR * S6(a) * C7(q), HR * S6(q) - 0.04, HR * C7(a) * C7(q)];
  }), (t) => r * (0.45 + 0.55 * S6(t * PI7)));
  put11(h, "astro_helmF", (x, y, z) => mx6(sph10(HY, HR + 0.01)(x, y, z), -0.92 - y, open(x, y, z)), [-1.28, -1, -0.4, 1.28, 1.24, 1.28], 0.06, "#ffffff", { no: 1, mat: glass() });
  put11(h, "astro_helmG", M5(st2(-1, -0.4, 0.72, 0.05), st2(-0.26, -0.16, 0.8, 0.036), st2(0.75, 1, -0.42, 0.034)), [-1.1, -0.75, 0.2, 1.1, 1.05, 1.24], 0.03, "#ffffff", { no: 1, g: 0.5 });
  put11(h, "astro_helmB", cap10([0.62, 0.94, -0.3], [0.8, 1.34, -0.34], 0.045), [0.5, 0.8, -0.5, 0.95, 1.45, -0.15], 0.032, "#8a94b0", { g: 0.6 });
  put11(h, "astro_helmC", sph10([0.82, 1.4, -0.34], 0.125), [0.62, 1.2, -0.54, 1.02, 1.6, -0.14], 0.034, "#ff3b46", { g: 0.8 });
  put11(h, "astro_helmP", box10([0, 0.06, -1.18], [0.26, 0.22, 0.08], 0.05), [-0.36, -0.24, -1.34, 0.36, 0.36, -1.02], 0.036, "#8a94b0", { g: 0.4, no: 1 });
};
I10.astro_suit = (B) => {
  const g = B.torso, w = "#cdd4e4";
  suit(B, w, "#4a5474", { k: "quilt", on: "round", x: RN(12), y: 0.22, c: "#8a94b0", a: 0.55 });
  caps(B, w);
  collarT(B, "#ff8a1e");
  beltT(B, "#2f3858", { g: 0.4 });
  put11(g, "astro_suitO", MIR10(TR10(ring10(0, 0.262, 0.042, 0.98, 1.06), [0.56, 0.66, 0], [0, 0, -0.85])), [-0.95, 0.35, -0.42, 0.95, 1, 0.42], 0.034, "#ff8a1e", { no: 1 });
  const p = onT(g, 0, 0.55, 0.1);
  put11(p, "astro_suitP", box10([0, 0, 0], [0.27, 0.175, 0.07], 0.04), [-0.36, -0.26, -0.14, 0.36, 0.26, 0.14], 0.034, "#2f55d0", { g: 0.4 });
  [["#ff4a5a", -0.15], ["#ffd23a", 0], ["#4fe08a", 0.15]].forEach(([c, x]) => put11(G11(p, x, 0.055, 0.065), "astro_suitB", sph10([0, 0, 0], 0.052), [-0.09, -0.09, -0.09, 0.09, 0.09, 0.09], 0.024, c, { no: 1, g: 0.7 }));
  put11(p, "astro_suitL", cap10([-0.17, -0.085, 0.07], [0.17, -0.085, 0.07], 0.032), [-0.25, -0.15, 0.01, 0.25, -0.02, 0.13], 0.024, "#8fe6ff", { no: 1, g: 0.4 });
  buckle(onT(g, 0, 0.2, 0.15), "#ff8a1e", 1);
  const k = onT(g, PI7, 0.48, 0.14);
  put11(k, "astro_suitK", box10([0, 0, 0], [0.36, 0.3, 0.13], 0.07), [-0.46, -0.4, -0.22, 0.46, 0.4, 0.22], 0.04, "#b3bdd4", { g: 0.4 });
  put11(k, "astro_suitJ", M5(box10([0, 0.1, 0.13], [0.2, 0.06, 0.03], 0.02), box10([-0.14, -0.12, 0.13], [0.07, 0.06, 0.03], 0.02), sph10([0.12, -0.12, 0.12], 0.075)), [-0.28, -0.26, 0.04, 0.28, 0.24, 0.24], 0.03, "#ff8a1e", { no: 1, g: 0.4 });
};
I10.astro_suit.sleeve = "#cdd4e4";
I10.astro_suit.legs = "#4a5474";
I10.astro_boots = (t, s) => {
  const g = boot2(t, s, { c: "#cdd4e4", h: 0.24, toe: "#4a5474", sole: "#2f3858", cuff: "#ff8a1e", strap: "#ff8a1e" });
  put11(g, "astro_bootsR", M5(ring10(0.09, 0.205, 0.038), ring10(0.165, 0.208, 0.038)), [-0.3, 0, -0.3, 0.3, 0.25, 0.3], 0.03, "#b3bdd4", { no: 1 });
};
var cuffs = (B, c, c22) => bracers(B, c, c22, null, { g: 0.1 });
I10.astro_flag = (B) => {
  glove(B, B.q, "#c9d0e2");
  const h = G11(B.grip, 0, 0, 0);
  h.scale.setScalar(0.68);
  stick3(h, "astro_flagH", -0.85, 1.86, 0.06, "#a9b4d0", { g: 0.7 });
  put11(h, "astro_flagT", sph10([0, 1.94, 0], 0.11), [-0.17, 1.77, -0.17, 0.17, 2.11, 0.17], 0.032, gold10, { g: 0.8 });
  const w = (f) => (x, y, z) => f(x, y, z - 0.07 * S6(x * 7)) * 0.9;
  put11(h, "astro_flagF", w(box10([0.48, 1.45, 0], [0.46, 0.33, 0.045], 0.03)), [-0.06, 1.05, -0.2, 1.02, 1.86, 0.2], 0.04, "#2f55d0");
  for (const s of [1, -1]) {
    put11(h, "astro_flagP" + s, w(SUB10(0.01, ell10([0.48, 1.45, s * 0.04], [0.2, 0.2, 0.045]), () => 9)), [0.2, 1.17, s > 0 ? -0.02 : -0.2, 0.76, 1.73, s > 0 ? 0.2 : 0.02], 0.032, "#ffd23a", { no: 1 });
  }
  put11(h, "astro_flagR", w((x, y, z) => {
    const X = x - 0.48, Y2 = y - 1.45, u = X * 0.94 + Y2 * 0.34, v = -X * 0.34 + Y2 * 0.94;
    return mx6(A7(H8(u, v * 3.2) - 0.31) * 0.55 - 0.03, A7(z) - 0.085);
  }), [0.1, 1.2, -0.2, 0.88, 1.7, 0.2], 0.028, "#ffffff", { no: 1 });
  cuffs(B, "#dfe4f0", "#ff8a1e");
};
var cop = "#a4531f";
I10.dv_helm = (B) => {
  hide(B);
  const h = B.head, win = (x, y, z) => mx6(H8(x, y + 0.06) - 0.8, -z);
  put11(h, "dv_helmA", CUT2(globe(0, 0.05), (x, y, z) => -0.92 - y, (x, y, z) => -win(x, y, z)), [-1.28, -1, -1.28, 1.28, 1.24, 1.28], 0.058, cop, { g: 0.7 });
  put11(h, "dv_helmF", ell10([0, -0.06, 0.93], [0.8, 0.8, 0.2]), [-0.88, -0.94, 0.7, 0.88, 0.82, 1.2], 0.06, "#ffffff", { no: 1, mat: glass() });
  put11(h, "dv_helmW", TR10(tor10([0, 0, 0], 0.82, 0.09), [0, -0.06, 0.86], [Q6, 0, 0]), [-1.02, -1.08, 0.7, 1.02, 0.96, 1.02], 0.042, "#e09a4a", { g: 0.7 });
  neckR2(h, "dv_helm", "#e09a4a");
  put11(h, "dv_helmD", M5(...Array.from({ length: 10 }, (_, i) => {
    const a = (i + 0.5) * PI7 / 5;
    return sph10([S6(a) * 0.82, -0.06 + C7(a) * 0.82, 0.95], 0.052);
  }), ...Array.from({ length: 12 }, (_, i) => {
    const a = (i + 0.5) * PI7 / 6;
    return sph10([S6(a) * 0.835, -0.94, C7(a) * 0.835], 0.05);
  })), [-1, -1.06, -1, 1, 0.92, 1.06], 0.028, "#ffe08a", { no: 1, g: 0.7 });
  put11(h, "dv_helmV", U10(0.01, cap10([0, 1.08, -0.02], [0, 1.3, -0.02], 0.1), chain10([[-0.26, 1.36, -0.02], [0.26, 1.36, -0.02]], () => 0.075)), [-0.42, 0.95, -0.2, 0.42, 1.5, 0.18], 0.034, red3, { g: 0.5 });
  put11(h, "dv_helmS", MIR10((x, y, z) => {
    const Z2 = z + 0.12, q = Math.min(Math.abs(H8(y, Z2) - 0.25) - 0.032, mx6(Math.min(Math.abs(y), Math.abs(Z2)) - 0.012, H8(y, Z2) - 0.25));
    return H8(mx6(q, 0), mx6(Math.abs(sph10(HY, HR + 0.03)(x, y, z)) - 0.026, 0)) - 0.026 + (x < 0.5 ? 1 : 0);
  }), [-1.28, -0.34, -0.46, 1.28, 0.34, 0.22], 0.032, "#e09a4a", { g: 0.7 });
  put11(h, "dv_helmB", U10(0.02, box10([0, 0.05, -1.15], [0.2, 0.16, 0.08], 0.05), sph10([0, 0.05, -1.22], 0.09)), [-0.3, -0.2, -1.4, 0.3, 0.3, -1], 0.034, "#8a4a22", { no: 1, g: 0.5 });
};
I10.dv_suit = (B) => {
  const g = B.torso, n = "#1f3366";
  suit(B, n, n, { k: "quilt", on: "round", x: RN(12), y: 0.22, c: "#000", a: 0.6 });
  caps(B, n);
  put11(g, "dv_suitC", U10(0.03, INT10(0.03, coat10(0.085, 0.66, 0.92), () => -9), (x, y, z) => H8(H8(x / 1.12, z) - 0.29, y - 0.9) - 0.07), [-0.8, 0.55, -0.6, 0.8, 1.06, 0.66], 0.042, cop, { g: 0.7 });
  put11(g, "dv_suitD", M5(...Array.from({ length: 10 }, (_, i) => {
    const m = onT(g, (i + 0.5) * PI7 / 5, 0.715, 0.09), p = m.position.toArray();
    g.remove(m);
    return sph10(p, 0.042);
  })), [-0.85, 0.6, -0.66, 0.85, 0.82, 0.72], 0.026, "#ffe08a", { no: 1, g: 0.7 });
  beltT(B, "#4a2a1c");
  buckle(onT(g, 0, 0.2, 0.15), gold10, 1.1);
  put11(g, "dv_suitW", M5(...[-1, -0.62, 0.62, 1, 2.4, -2.4].map((a) => {
    const m = onT(g, a, 0.2, 0.13), p = m.position.toArray();
    g.remove(m);
    return box10(p, [0.07, 0.085, 0.07], 0.03);
  })), [-0.95, 0.05, -0.85, 0.95, 0.36, 0.85], 0.034, silver3, { g: 0.6 });
  const k = onT(g, -0.42, 0.5, 0.075);
  put11(k, "dv_suitG", ell10([0, 0, 0], [0.12, 0.12, 0.05]), [-0.18, -0.18, -0.12, 0.18, 0.18, 0.12], 0.028, gold10, { g: 0.7 });
  put11(k, "dv_suitH", ell10([0, 0, 0.03], [0.08, 0.08, 0.04]), [-0.13, -0.13, -0.06, 0.13, 0.13, 0.12], 0.024, "#ffffff", { no: 1 });
};
I10.dv_suit.sleeve = "#1f3366";
I10.dv_suit.legs = "#1f3366";
I10.dv_fins = (t) => {
  put11(t, "dv_finsA", CUT2(U10(0.05, ell10([0, 0.02, 0.02], [0.19, 0.17, 0.24]), (x, y, z) => mx6(A7(x) - 0.17 - 0.22 * cl11((z - 0.1) / 0.55), A7(y + 0.055 + 0 * z) - 0.035, z - 0.72 + 0.09 * C7(x * 16), 0.05 - z) * 0.85), (x, y, z) => -0.135 - y), [-0.5, -0.2, -0.32, 0.5, 0.26, 0.86], 0.038, "#2b3350", { g: 0.4 });
  put11(t, "dv_finsR", M5(...[-1, 0, 1].map((i) => cap10([i * 0.1, 0, 0.24], [i * 0.27, 0, 0.6], 0.036, 0.028))), [-0.38, -0.1, 0.14, 0.38, 0.1, 0.7], 0.028, "#ffc21f", { no: 1, g: 0.3 });
  put11(t, "od_bootsL0.28", lathe10([[0.2, 0.04], [0.212, 0.28], [0.1, 0.28], [0.1, 0.04]]), [-0.28, -0.02, -0.28, 0.28, 0.35, 0.28], 0.036, "#1f3366");
  put11(t, "dv_finsC", M5(ring10(0.13, 0.205, 0.045), ring10(0.29, 0.2, 0.036)), [-0.3, 0.04, -0.3, 0.3, 0.38, 0.3], 0.03, "#ffc21f", { g: 0.4 });
};
I10.dv_tank = (B) => {
  const g = G11(B.torso, 0, 0.5, -0.54);
  put11(g, "dv_tankA", MIR10(cap10([0.23, -0.44, 0], [0.23, 0.28, 0], 0.215)), [-0.52, -0.74, -0.3, 0.52, 0.58, 0.28], 0.044, "#ffc21f", { g: 0.7 });
  put11(g, "dv_tankR", M5(MIR10(ring10(0.16, 0, 0)), ...[-1, 1].flatMap((s) => [TR10(ring10(0, 0.21, 0.04), [s * 0.23, 0.14, 0]), TR10(ring10(0, 0.21, 0.04), [s * 0.23, -0.34, 0])])), [-0.54, -0.46, -0.3, 0.54, 0.27, 0.3], 0.03, "#b36a1c", { g: 0.5, no: 1 });
  put11(g, "dv_tankV", U10(0.02, MIR10(cap10([0.22, 0.5, 0], [0.22, 0.6, 0], 0.075)), cap10([-0.22, 0.62, 0], [0.22, 0.62, 0], 0.055), box10([0, 0.02, -0.12], [0.07, 0.18, 0.12], 0.04)), [-0.34, -0.24, -0.32, 0.34, 0.74, 0.14], 0.034, "#3a4058", { g: 0.5 });
  const k = G11(g, 0, 0.06, -0.27);
  put11(k, "dv_tankG", ell10([0, 0, 0], [0.12, 0.12, 0.05]), [-0.18, -0.18, -0.11, 0.18, 0.18, 0.11], 0.028, gold10, { g: 0.7 });
  put11(k, "dv_tankH", ell10([0, 0, -0.035], [0.08, 0.08, 0.035]), [-0.13, -0.13, -0.12, 0.13, 0.13, 0.05], 0.024, "#ffffff", { no: 1 });
  put11(B.torso, "dv_tankS", MIR10((x, y, z) => mx6(A7(coat10(0.06, -9, 9)(x * 1.02, y, z)) - 0.04, A7(x - 0.27 - 0.1 * (0.9 - y)) - 0.05, 0.12 - y, y - 0.95) * 0.9), [-0.62, 0.05, -0.7, 0.62, 1.02, 0.72], 0.034, "#3a4058");
};
I10.dv_spear = (B) => {
  const h = G11(B.grip, 0, 0, 0);
  h.scale.setScalar(0.86);
  put11(h, "dv_spearA", U10(0.02, cap10([0, -0.72, 0], [0, 1.02, 0], 0.085)), [-0.16, -0.86, -0.16, 0.16, 1.16, 0.16], 0.036, "#2b3350", { g: 0.5 });
  put11(h, "dv_spearB", M5(cap10([0, 0.42, 0], [0, 0.92, 0], 0.125), ring10(-0.46, 0.09, 0.045)), [-0.2, -0.56, -0.2, 0.2, 1.1, 0.2], 0.034, red3, { g: 0.5 });
  put11(h, "dv_spearC", U10(0.03, box10([0, -0.8, 0], [0.1, 0.18, 0.13], 0.05), ring10(0.36, 0.1, 0.05), ring10(0.98, 0.1, 0.05)), [-0.2, -1.05, -0.22, 0.2, 1.1, 0.22], 0.034, "#ffc21f", { g: 0.5 });
  put11(h, "dv_spearD", M5(cap10([0, 1, 0], [0, 1.62, 0], 0.04), flat5([[0, 2.02], [-0.17, 1.62], [-0.05, 1.66], [0.05, 1.66], [0.17, 1.62]], 0.045, 0.02), cap10([0, 1.44, 0], [-0.15, 1.32, 0], 0.035, 0.02), cap10([0, 1.44, 0], [0.15, 1.32, 0], 0.035, 0.02)), [-0.26, 0.9, -0.12, 0.26, 2.12, 0.12], 0.03, "#dbe5f7", { g: 0.7 });
  put11(h, "dv_spearE", TR10(ring10(0, 0.13, 0.032), [0, -0.14, 0.17], [0, 0, Q6]), [-0.1, -0.34, -0.02, 0.1, 0.06, 0.36], 0.026, "#8a94b0", { g: 0.5 });
};
I10.pir_hat = (B) => {
  const h = G11(B.head, 0, 0.4, -0.02);
  h.rotation.x = -0.08;
  const top2 = (x, z) => 0.98 - 0.95 * x * x;
  const f = (o, s) => (x, y, z) => {
    const zc = s * (0.62 + 0.1 * y) - s * 0.42 * x * x * 0.55;
    return mx6(A7(z - zc) * 0.9 - 0.055 - o, (y - top2(x) + (o ? 0 : 0)) * 0.6, -0.1 + 0.18 * A7(x) - y - o, A7(x) - 1.2) * 0.85;
  };
  put11(h, "pir_hatD", ell10([0, 0.12, 0], [0.8, 0.5, 0.74]), [-0.9, -0.42, -0.84, 0.9, 0.72, 0.84], 0.052, "#232538");
  put11(h, "pir_hatA", U10(0.03, f(0, 1), f(0, -1)), [-1.32, -0.2, -0.95, 1.32, 1.12, 0.95], 0.046, "#2f3148");
  put11(h, "pir_hatB", U10(0.01, ...[1, -1].map((s) => (x, y, z) => {
    const zc = s * (0.62 + 0.1 * y) - s * 0.42 * x * x * 0.55;
    return (H8((y - top2(x)) * 0.62, (z - zc) * 0.9) - 0.075 + mx6(0, A7(x) - 1.05) * 1.2) * 0.8;
  })), [-1.36, -0.32, -1, 1.36, 1.16, 1], 0.04, gold10, { g: 0.6 });
  const k = G11(h, 0, 0.44, 0.735);
  k.rotation.x = -0.1;
  skul(k, 1.25, "#ffffff");
  put11(k, "pir_hatX", M5(...[-1, 1].map((s) => U10(0.01, cap10([-0.26, -s * 0.1 - 0.2, -0.03], [0.26, s * 0.1 - 0.2, -0.03], 0.036), ...[-1, 1].flatMap((e) => [sph10([e * 0.27, s * e * 0.1 - 0.17, -0.03], 0.045), sph10([e * 0.27, s * e * 0.1 - 0.23, -0.03], 0.045)])))), [-0.38, -0.42, -0.12, 0.38, 0, 0.07], 0.026, "#ffffff", { o: 0.014 });
  put11(h, "pir_hatF", M5(feather([0.62, 0.5, 0.44], [1.22, 1.38, 0.06], [-0.3, 0.3, 1], 0.17), feather([0.66, 0.46, 0.42], [1.42, 1.16, 0.1], [-0.3, 0.3, 1], 0.14), feather([0.6, 0.54, 0.42], [0.92, 1.44, 0.1], [-0.3, 0.3, 1], 0.13)), [0.42, 0.36, -0.08, 1.52, 1.62, 0.62], 0.034, "#a01020");
};
I10.pir_patch = (B) => {
  const h = B.head, x0 = 0.31, s = skull11(0.03, "eyes");
  put11(h, "pir_patchS", CUT2(s, (x, y, z) => -K3(x, y, z) - 0.05, (x, y, z) => A7(y - 0.12 + 0.8 * (x - 0.31)) * 0.78 - 0.032), [-0.98, -0.62, -0.98, 0.98, 1.1, 0.98], 0.034, "#23263a", { o: 0.014 });
  put11(h, "pir_patchP", CUT2(skull11(0.06, "eyes"), (x, y, z) => -K3(x, y, z) - 0.05, (x, y, z) => -z, (x, y, z) => {
    const X = (x - x0) / 0.2, Y2 = (y - 0.085) / 0.215;
    return (H8(X, Y2) - 1) * 0.2;
  }), [-0.02, -0.3, 0.2, 0.68, 0.46, 1], 0.034, "#2f3148", { g: 0.3 });
  skul(onF2(h, skull11(0.07, "eyes"), 0.42, 0.1), 0.5, "#ffffff");
};
I10.pir_patch.see = 1;
var placket2 = (B, k, c, w = 0.055) => put11(B.torso, k, (x, y, z) => mx6(A7(coat10(0.075, -9, 9)(x, y, z)) - 0.035, A7(A7(x) - mx6(0, (y - 0.42) * 0.42)) - w, 0.28 - y, y - 0.88, -z) * 0.9, [-0.5, 0.2, 0.1, 0.5, 0.96, 0.8], 0.032, c, { no: 1, g: 0.3 });
I10.pir_coat = (B) => {
  const g = B.torso;
  robe3(B, "wz_robeA", "#940c26", { trim: gold10, t: BR2("#ffc93a", -0.045, 0.085, { x: RN(9) }) });
  bladeP(g, "od_armor3", "#940c26", gold10, { n: 4, w: 0.165, sp: 0.2, g: 0.4 });
  put11(g, "pir_coatV", E3(0.066, 0.036, (x, y, z) => mx6(A7(x) - 0.05 - 0.42 * mx6(0, y - 0.3), 0.26 - y, y - 0.9, -z)), [-0.5, 0.2, 0.1, 0.5, 0.96, 0.8], 0.034, "#f2e6cc", { no: 1 });
  placket2(B, "wz_robeP", gold10);
  beltT(B, "#33222a");
  buckle(onT(g, 0, 0.2, 0.15), gold10, 1.35);
  put11(g, "pir_coatJ", U10(0.012, sph10([0, 0.8, 0.43], 0.075), ...[-2, -1, 0, 1, 2].map((i) => cap10([i * 0.02, 0.76, 0.45], [i * 0.062, 0.585 + 0.022 * i * i, 0.535 - 0.012 * i * i], 0.026, 0.04))), [-0.22, 0.45, 0.34, 0.24, 0.95, 0.7], 0.034, "#ffffff");
};
I10.pir_coat.sleeve = "#940c26";
I10.pir_boots = (t, s) => boot2(t, s, { c: "#4a3430", h: 0.28, cuff: "#7a5038", strap: "#2a1c1e", buckle: gold10, sole: "#1e1618" });
var guard2 = (h, k, c) => put11(h, k, U10(0.03, cap10([-0.2, 0.25, 0], [0.24, 0.25, 0], 0.07), chain10(line([[0.22, 0.25, 0], [0.34, 0.05, 0.04], [0.24, -0.24, 0.04], [0.02, -0.36, 0]]), () => 0.05), sph10([0, -0.38, 0], 0.1)), [-0.34, -0.54, -0.16, 0.46, 0.38, 0.18], 0.034, c, { g: 0.7 });
var CUTL = [[-0.13, 0.28], [-0.15, 0.7], [-0.06, 1.12], [0.1, 1.44], [0.34, 1.7], [0.3, 1.36], [0.24, 1], [0.16, 0.62], [0.14, 0.28]];
I10.pir_sword = (B) => {
  const h = G11(B.grip, 0, 0, 0);
  h.scale.setScalar(0.96);
  put11(h, "pir_swordB", blade2(CUTL, 0.085), [-0.26, 0.2, -0.15, 0.44, 1.8, 0.15], 0.036, "#dbe5f7", { g: 0.7 });
  guard2(h, "pir_swordG", gold10);
  stick3(h, "vk_swordH", -0.28, 0.18, 0.085, "#5a2a22");
};
I10.pir_hook = (B) => {
  const f = B.grip.parent.children[0];
  if (f) f.visible = false;
  const h = G11(B.grip, 0, -0.04, 0);
  put11(h, "pir_hookC", TR10(lathe10([[0.215, -0.4], [0.235, -0.36], [0.27, -0.02], [0.2, 0.06]]), [0, 0, 0], [Q6, 0, 0]), [-0.34, -0.34, -0.48, 0.34, 0.34, 0.14], 0.038, "#5a3420", { g: 0.3 });
  put11(h, "pir_hookR", M5(TR10(ring10(0, 0.245, 0.045), [0, 0, -0.34], [Q6, 0, 0]), TR10(ring10(0, 0.265, 0.045), [0, 0, -0.04], [Q6, 0, 0])), [-0.36, -0.36, -0.44, 0.36, 0.36, 0.06], 0.032, gold10, { g: 0.7, no: 1 });
  put11(h, "pir_hookH", chain10(line([[0, 0, 0.05], [0, 0, 0.24], [0, 0.16, 0.42], [0, 0.4, 0.46], [0, 0.6, 0.32], [0, 0.62, 0.1], [0, 0.5, -0.02]], 7), (t) => 0.085 - 0.062 * mx6(0, t - 0.55) / 0.45), [-0.16, -0.14, -0.12, 0.16, 0.76, 0.6], 0.034, "#dbe5f7", { g: 0.8 });
};
var chk2 = (f, n, y0, p, w) => (x, y, z) => {
  const v = Math.atan2(x, z) / 6.2832 * n, q = (y - y0) / p, r = H8(x, z);
  return mx6(f(x, y, z), mn4(A7(v - Math.round(v)) * 6.2832 / n * r - w, A7(q - Math.round(q)) * p - w) * 0.9);
};
I10.lj_shirt = (B) => {
  const g = B.torso;
  suit(B, "#a80f26", "#27477e");
  caps(B, "#a80f26");
  put11(g, "lj_shirtK", chk2(E3(0.055, 0.028, (x, y, z) => mx6(0.28 - y, y - 0.9)), 10, 0.4, 0.2, 0.045), TB, 0.03, "#2e0c14", { no: 1 });
  put11(g, "lj_shirtB", E3(0.08, 0.045, (x, y, z) => A7(y - 0.2) - 0.06), TB, 0.04, "#2f558f");
  put11(g, "lj_shirtS", E3(0.08, 0.036, (x, y, z) => z > 0 ? mx6(A7(A7(x) - 0.27) - 0.05, 0.2 - y, y - 0.93) : mx6(mn4(A7(x - (y - 0.4) * 0.6), A7(x + (y - 0.4) * 0.6)) * 0.85 - 0.05, 0.2 - y, y - 0.93)), TB, 0.036, "#6b3f28", { no: 1 });
  for (const s of [-1, 1]) buckle(onT(g, s * 0.62, 0.58, 0.12), gold10, 0.62);
  btns(B, "lj_shirtN", 0, [0.38, 0.54, 0.7], "#f3e6c8", 0.07);
  collarT(B, "#a80f26");
};
I10.lj_shirt.sleeve = "#a80f26";
I10.lj_boot = (t, s) => {
  const g = boot2(t, s, { c: "#8a5230", h: 0.26, cuff: "#e0c79a", sole: "#33222a", toe: "#6b3f28" });
  put11(g, "lj_bootL", M5(...[0, 1, 2].map((i) => cap10([-0.075, 0.075 + 0.065 * i, 0.225 - 0.018 * i + (i ? 0 : 0.03)], [0.075, 0.075 + 0.065 * i, 0.225 - 0.018 * i + (i ? 0 : 0.03)], 0.026))), [-0.16, 0, 0.1, 0.16, 0.28, 0.34], 0.022, "#ffd23a", { no: 1 });
  return g;
};
I10.lj_axe = (B) => {
  const h = G11(B.grip, 0, 0, 0);
  h.scale.setScalar(0.9);
  put11(h, "lj_axeH", U10(0.03, cap10([0, -0.72, 0], [0, 1.2, 0], 0.08), cap10([0, -0.72, 0], [0, -0.86, 0], 0.105)), [-0.18, -1.02, -0.18, 0.18, 1.36, 0.18], 0.036, "#8a5020", { t: WD("#8a5020") });
  const W = [[-0.16, 0.84], [-0.16, 1.16], [0.1, 1.18], [0.34, 1.3], [0.6, 1.44], [0.68, 1.06], [0.6, 0.58], [0.34, 0.74], [0.1, 0.84]];
  put11(h, "lj_axeB", blade2(W, 0.125), [-0.28, 0.48, -0.22, 0.78, 1.54, 0.22], 0.04, "#7f8cab", { g: 0.6 });
  put11(h, "lj_axeE", CUT2(OFF10(blade2(W, 0.125), 0.012), (x, y, z) => 0.5 + 0.25 * (y - 1.02) ** 2 - x), [0.36, 0.48, -0.22, 0.8, 1.56, 0.22], 0.032, "#e6eefc", { no: 1, g: 0.7 });
};
I10.lj_hat = (B) => {
  const h = B.head, f = U10(0.12, skull11(0.085), ell10([0, 0.44, -0.05], [0.8, 0.62, 0.8]));
  const d = INT10(0.03, f, (x, y, z) => rim3(z) - y);
  put11(h, "lj_hatA", d, [-1.04, 0.04, -1.04, 1.04, 1.18, 1.06], 0.052, "#a80f26");
  put11(h, "lj_hatK", chk2(hol3(INT10(0.02, OFF10(f, 0.018), (x, y, z) => rim3(z) + 0.06 - y)), 8, 0.42, 0.26, 0.055), [-1.06, 0.1, -1.06, 1.06, 1.2, 1.08], 0.034, "#2e0c14", { no: 1 });
  const w = (x, z) => 0.02 * C7(Math.atan2(x, z) * 22);
  put11(h, "lj_hatR", hol3(INT10(0.03, (x, y, z) => skull11(0.165)(x, y, z) - w(x, z), (x, y, z) => A7(y - rim3(z) - 0.02) - 0.125)), bb4(-0.08, 0.56, 1.16), 0.04, "#7e0c22");
  put11(h, "lj_hatH", U10(0.03, ...Array.from({ length: 12 }, (_, i) => {
    const a = (i + 0.5) * PI7 / 6, q = onRim3(h, a, -0.1, 0.05).position;
    const p = q.toArray();
    h.children.pop();
    return cap10(p, [p[0] * 1.06 + 0.04 * S6(i * 2), p[1] - 0.2 - 0.05 * (i & 1), p[2] * 1.05], 0.1, 0.015);
  })), [-1.14, -0.42, -1.14, 1.14, 0.4, 1.14], 0.042, "#f0842c");
};
I10.lj_beard = (B) => beard2(B, "lj_beard", { c: "#3a3848", c2: "#4c4a5e", l: 0.92, dy: 0.16, more: [-0.44, -0.22, 0, 0.22, 0.44].map((x) => {
  const p = front2(K3, x * 0.9, -0.55, 0.06);
  return cap10([p[0], p[1] - 0.05, p[2]], [p[0] * 1.05, p[1] - 0.36 + 0.25 * x * x, p[2] * 0.95], 0.19, 0.05);
}) });
I10.pr_hat = (B) => {
  const h = G11(B.head, 0, 0.36, -0.03);
  h.rotation.set(-0.1, 0, -0.05);
  const n = 8, D = ell10([0, 0.42, 0], [1.02, 0.44, 0.98]);
  const sg = (x, z) => C7(Math.atan2(x, z) * n);
  put11(h, "pr_hatA", U10(0.08, (x, y, z) => D(x, y, z) + 0.03 - 0.045 * mx6(0, A7(S6(Math.atan2(x, z) * n / 2))), ell10([0, 0.14, 0], [0.8, 0.26, 0.78])), [-1.12, -0.16, -1.08, 1.12, 0.94, 1.08], 0.05, blue);
  put11(h, "pr_hatS", (x, y, z) => mx6(D(x, y, z) - 0.028, (0.55 - sg(x, z)) * mx6(0.05, H8(x, z)) * 0.16, 0.2 - y, -D(x, y, z) - 0.1), [-1.12, 0.12, -1.08, 1.12, 0.94, 1.08], 0.036, red3, { no: 1 });
  put11(h, "pr_hatC", (x, y, z) => {
    const r = H8(x, z), a = Math.atan2(x, z) / 6.2832 * n, t = 2 * A7(a - Math.round(a)), top2 = 0.16 + 0.25 * Math.pow(1 - t, 1.1);
    return mx6(A7(r - (0.86 + 0.12 * mx6(0, y))) - 0.05, (y - top2) * 0.75, -0.08 - y) * 0.85;
  }, [-1.04, -0.16, -1.04, 1.04, 0.52, 1.04], 0.034, gold10, { g: 0.7 });
  for (const [k, c, q2] of [["pr_hatG", red3, 0], ["pr_hatE", "#35e0a0", 1]]) put11(h, k, M5(...[0, 1, 2, 3].map((i) => {
    const a = (i * 2 + q2) * PI7 / 4;
    return ell10([S6(a) * 0.92, 0.06, C7(a) * 0.92], [0.075, 0.075, 0.075]);
  })), [-1.06, -0.06, -1.06, 1.06, 0.18, 1.06], 0.028, c, { no: 1, g: 0.9 });
  put11(h, "pr_hatP", M5(...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const a = i * PI7 / 4;
    return sph10([S6(a) * 0.93, 0.45, C7(a) * 0.93], 0.062);
  }), sph10([0, 0.9, 0], 0.105)), [-1.06, 0.34, -1.06, 1.06, 1.06, 1.06], 0.032, "#ffe08a", { g: 0.8 });
  const q = [[-0.8, 0.24, 0.44], [-1.02, 0.6, 0.36], [-1.3, 0.84, 0.2], [-1.62, 0.86, 0.02]], L2 = line(q, 8);
  put11(h, "pr_hatF", M5(chain10(L2, (t) => 0.05 - 0.03 * t), ...[1, 3, 5, 7, 9, 11, 13, 15, 17, 19].flatMap((i) => {
    const p = L2[Math.min(i, L2.length - 2)], k = 0.34 - 0.01 * i;
    return [feather(p, [p[0] - k * 0.95, p[1] - k * 0.45, p[2]], [0, 0, 1], 0.085), feather(p, [p[0] - k * 0.1, p[1] + k * 1, p[2] - 0.02], [0, 0, 1], 0.085)];
  })), [-2.02, 0.02, -0.25, -0.62, 1.36, 0.62], 0.036, "#dde3f0");
};
I10.pr_tunic = (B) => {
  const g = B.torso;
  robe3(B, "pr_tunicA", blue, { trim: gold10, t: { k: "quilt", on: "round", x: RN(12), y: 0.22, c: "#ffd23a", a: 0.7 } });
  bladeP(g, "od_armor3", "#c98412", "#8a98bd", { n: 4, w: 0.165, sp: 0.2, g: 0.9 });
  beltT(B, brown3);
  ban10(onT(g, 0, 0.21, 0.17), "pr_tunicB", 0.3, 0.026);
  put11(g, "pr_tunicL", M5(...[0.38, 0.52, 0.66].map((y) => E3(0.082, 0.03, (x, q, z) => mx6(A7(q - y + 0.1 * x * x) - 0.03, A7(x) - 0.3, -z))), E3(0.08, 0.03, (x, y, z) => mx6(A7(x) - 0.032, 0.28 - y, y - 0.78, -z))), [-0.5, 0.22, 0.1, 0.5, 0.86, 0.8], 0.028, gold10, { no: 1, g: 0.5 });
  btns(B, "pr_tunicN", [-0.42, 0.42], [0.375, 0.51, 0.65], "#ffe08a", 0.095, 0.044);
  put11(g, "pr_tunicR", (x, y, z) => {
    const a = Math.atan2(x, z);
    return H8((H8(x / 1.12, z) - 0.33) * 0.75, y - 0.88 - 0.045 * S6(a * 13)) - 0.072;
  }, [-0.62, 0.72, -0.54, 0.62, 1.04, 0.54], 0.032, "#ffffff");
};
I10.pr_tunic.sleeve = blue;
I10.pr_cape = (B) => {
  const h = capeN(B);
  sheet(h, "od_cloakwave", CLO.wave, "#940f24", { o: 0.013, t: FO3("#940f24") });
  trim(h, "pr_capeT", CLO.wave, "#ffffff", { o: 0.013 }, 0.17, 0.026);
  const D = [];
  for (const y of [-0.35, -0.62, -0.9]) for (const s of [-1, 1]) {
    const t = -y / 1.42;
    D.push([s * (CW(t) - 0.08), y]);
  }
  for (const x of [-0.72, -0.36, 0, 0.36, 0.72]) D.push([x, -1.2]);
  put11(h, "pr_capeD", M5(...D.map(([x, y]) => {
    const g = capeAt(h, y, x), p = g.position;
    h.remove(g);
    return ell10([p.x, p.y, p.z + 0.012], [0.04, 0.07, 0.03]);
  })), [-1.2, -1.36, -0.95, 1.2, -0.2, 0.1], 0.028, "#23263a", { no: 1 });
  furC(h, "#ffffff");
  clasp(h, gold10, "#940f24", B.q && B.q.shirt);
};
I10.pr_beard = (B) => beard2(B, "pr_beard", { c: "#8a4a22", c2: "#a65c2c", l: 0.55, mu: [[0.02, -0.205], [0.16, -0.225], [0.32, -0.262], [0.47, -0.2], [0.55, -0.085]] });
I10.pr_boots = (t, s) => boot2(t, s, { c: "#6b3f28", h: 0.3, cuff: gold10, cg: 0.6, strap: "#4a2a1c", buckle: gold10 });
I10.pr_sword = (B) => {
  glove(B, B.q, "#d5daea");
  const h = G11(B.grip, 0, 0, 0);
  h.scale.setScalar(0.9);
  put11(h, "pr_swordB", blade2([[-0.09, 0.28], [-0.13, 0.7], [-0.09, 1.14], [0.06, 1.52], [0.3, 1.84], [0.24, 1.46], [0.15, 1.08], [0.1, 0.7], [0.09, 0.28]], 0.085), [-0.24, 0.2, -0.15, 0.4, 1.94, 0.15], 0.034, "#ffd650", { g: 0.7 });
  put11(h, "pr_swordG", MIR10(chain10(line([[0, 0.24, 0], [0.18, 0.22, 0], [0.34, 0.32, 0], [0.42, 0.48, 0]]), (t) => 0.095 - 0.06 * t)), [-0.54, 0.08, -0.16, 0.54, 0.58, 0.16], 0.034, "#ffd02e", { g: 0.4 });
  stick3(h, "vk_swordH", -0.28, 0.18, 0.085, brown3);
  put11(h, "kn_swordK", sph10([0, -0.37, 0], 0.125), [-0.2, -0.56, -0.2, 0.2, -0.18, 0.2], 0.032, gold10, { g: 0.9 });
  cuffs(B, "#e9ecf5", gold10);
};

// ../../home/user/f6/n3/items/glow.js
import * as T12 from "../three.js";
import { geo as geo2, put as put12, G as G12, ITEM as I11 } from "../monkey.js";
import { chain as chain11, cap as cap11, tor as tor11, TR as TR11 } from "../sdf.js";
var V = "varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=isOrthographic?vec3(0.,0.,1.):-p.xyz;gl_Position=projectionMatrix*p;}";
var hd = "precision highp float;varying vec3 vN,vV;uniform vec3 c;uniform float a;void main(){float f=abs(dot(normalize(vN),normalize(vV)));";
var cv = (c) => ({ value: new T12.Color(c).convertLinearToSRGB() });
var halo = (c, a) => new T12.ShaderMaterial({ transparent: true, depthWrite: false, side: T12.BackSide, uniforms: { c: cv(c), a: { value: a } }, vertexShader: V, fragmentShader: hd + "gl_FragColor=vec4(mix(c,vec3(1.),.45*f*f*f),a*f*f*f);}" });
var mist = (c, a) => new T12.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: cv(c), a: { value: a } }, vertexShader: V, fragmentShader: hd + "gl_FragColor=vec4(c,a*f*f);}" });
var lamp2 = (c, a = 0.6) => new T12.ShaderMaterial({ uniforms: { c: cv(c), a: { value: a } }, vertexShader: V, fragmentShader: hd + "gl_FragColor=vec4(mix(c,vec3(1.),a*f*f),1.);}" });
(globalThis.KEEPM = globalThis.KEEPM || []).push(() => halo("#fff", 1), () => mist("#fff", 1), () => lamp2("#fff"));
var H9 = Math.hypot;
var ball = (x, y, z) => H9(x, y, z) - 1;
var A8 = Math.abs;
var sp = (x, y, z) => Math.min(H9(x, z) - 0.16 * (1 - A8(y)) ** 2, H9(y, z) - 0.16 * (1 - A8(x)) ** 2, H9(x, y) - 0.12 * (1 - A8(z)) ** 2, H9(x, y, z) - 0.2) * 0.7;
var ha = (g, [x, y, z], r, c, a = 0.8) => {
  const n = G12(g, x, y, z);
  Array.isArray(r) ? n.scale.set(...r) : n.scale.setScalar(r);
  put12(n, "gl_o", ball, [-1.2, -1.2, -1.2, 1.2, 1.2, 1.2], 0.15, c, { no: 1, mat: halo(c, a) });
};
var star4 = (g, p, r, c = "#ffffff") => {
  const n = G12(g, ...p);
  n.scale.setScalar(r);
  put12(n, "gl_s", (x, y, z) => Math.max(sp(x, y, z), H9(x, y, z) - 1), [-1.1, -1.1, -1.1, 1.1, 1.1, 1.1], 0.085, c, { no: 1, mat: lamp2(c, 0.9) });
};
var root = (B) => {
  if (B.isObject3D) return B;
  let o = B.grip || B.head;
  while (o.parent) o = o.parent;
  return o;
};
var find = (B, k) => {
  const L2 = [];
  root(B).traverse((m) => {
    if (m.isMesh && m.geometry === geo2.get(k + "@" + (globalThis.HQ || 1))) L2.push(m);
  });
  return L2;
};
var lit = (B, k, c, a) => find(B, k).forEach((m) => {
  if (m.material.uniforms && m.material.side !== T12.BackSide) {
    const o = m.material;
    m.material = lamp2(c, a);
    o.dispose();
  }
});
var add = (id, key, f) => {
  const o = I11[id];
  if (!o) return;
  const n = I11[id] = (B, ...a) => {
    const r = o(B, ...a);
    const P = new Set(find(B, key).map((m) => m.parent));
    for (const g of P) f(g, B);
    return r;
  };
  for (const k of Object.keys(o)) n[k] = o[k];
};
var wisp = (g, k, P, c, a) => put12(g, k, chain11(P, (t) => 0.02 + 0.055 * Math.sin(3.14 * t)), [-0.8, -0.2, -0.4, 0.8, 2.9, 0.6], 0.04, c, { no: 1, mat: mist(c, a) });
for (const [id, c, l] of [["sc1", "#a44bff", "#f3dcff"], ["sc2", "#25e07a", "#d8ffe6"], ["sc3", "#ff3048", "#ffe0dc"], ["sc4", "#3d92ff", "#dcecff"]]) add(id, "sc1K", (g, B) => {
  ha(g, [0, 1.05, 0], [0.98, 1, 0.98], c, 0.85);
  star4(g, [-0.4, 1.42, 0.3], 0.17, l);
  star4(g, [0.46, 0.72, 0.34], 0.12, l);
});
add("uqc_crown", "uqc_crownR", (g, B) => {
  lit(B, "uqc_crownR", "#ffe07a", 0.8);
  ha(g, [0, 0.42, 0], [1.62, 1.05, 1.62], "#ffc83a", 0.62);
  const R = [TR11(tor11([0, 0, 0], 1.17, 0.05), [0, 0.4, 0], [0.22, 0, 0.18]), TR11(tor11([0, 0, 0], 1.17, 0.05), [0, 0.4, 0], [-0.2, 0, -0.2])];
  R.forEach((f, i) => {
    for (let k = 0; k < 4; k++) {
      const a = k * 1.5708 + 0.55 + i * 0.8, x = Math.sin(a) * 1.17, z = Math.cos(a) * 1.17;
      let b = 9, y = 0;
      for (let q = -0.1; q < 0.95; q += 0.01) {
        const d = f(x, q, z);
        if (d < b) {
          b = d;
          y = q;
        }
      }
      k & 1 ? ha(g, [x, y, z], 0.17, "#8ff2ff", 0.95) : star4(g, [x, y, z], 0.2, "#fff6c8");
    }
  });
});
add("uqc_blade", "uqc_bladeA", (g, B) => {
  ha(g, [0, 1.25, 0], [0.6, 1.28, 0.4], "#ffb91f", 0.85);
  star4(g, [0.24, 1.8, 0.14], 0.16, "#fff6c8");
  star4(g, [-0.24, 1.05, 0.14], 0.11, "#c9fbff");
});
add("uqc_mask", "uqc_maskC", (g, B) => {
  lit(B, "uqc_maskC", "#54e6ff");
  lit(B, "uqc_maskE", "#54e6ff", 0.8);
});
add("hd_mjolnir", "hd_mjolnirL", (g, B) => {
  lit(B, "hd_mjolnirL", "#59dcff", 0.7);
  ha(g, [0, 0.9, 0], [1, 0.74, 0.72], "#46bfff", 0.75);
  bolts(g);
});
add("vt_hammer", "vt_hammerZ", (g, B) => {
  lit(B, "vt_hammerZ", "#59dcff", 0.7);
  ha(g, [0, 1.02, 0], [1, 0.84, 0.72], "#46bfff", 0.7);
});
var zig = (P) => P.slice(1).map((p, i) => cap11(P[i], p, 0.04 - 8e-3 * i, 0.034 - 8e-3 * i));
var bolts = (g) => {
  const L2 = [...zig([[-0.42, 1.26, 0.22], [-0.58, 1.42, 0.22], [-0.4, 1.48, 0.22], [-0.52, 1.72, 0.2]]), ...zig([[0.44, 1.24, 0.24], [0.36, 1.42, 0.26], [0.54, 1.46, 0.26], [0.44, 1.68, 0.24]]), ...zig([[0.3, 0.56, 0.26], [0.42, 0.42, 0.28], [0.28, 0.36, 0.28], [0.36, 0.18, 0.26]])];
  put12(g, "gl_bolt", (x, y, z) => {
    let d = 9;
    for (const f of L2) d = Math.min(d, f(x, y, z));
    return d;
  }, [-0.7, 0.08, 0.08, 0.7, 1.82, 0.4], 0.026, "#8fe9ff", { no: 1, mat: lamp2("#59dcff", 0.8) });
};
add("rs_hammer", "rs_hammerB", (g, B) => {
  lit(B, "rs_apronM", "#59dcff", 0.7);
  ha(g, [0, 0.96, 0], [0.94, 0.7, 0.7], "#2fb4ff", 0.8);
});
add("lk_dagger", "lk_daggerB", (g, B) => {
  lit(B, "lk_daggerE", "#4dff8f", 0.6);
  ha(g, [0.04, 0.84, 0], [0.62, 0.84, 0.4], "#22e86a", 0.8);
});
add("fy_staff", "fy_staffG", (g, B) => {
  ha(g, [0, 0, 0], [0.74, 0.84, 0.74], "#a24dff", 0.85);
  star4(g, [0.3, 0.34, 0.2], 0.15, "#ffe9a8");
});
add("fy_staff", "fy_staffR", (g) => wisp(g, "gl_wisp", [[0.1, 1.5, 0.1], [0.34, 1.8, 0.1], [0.1, 2.05, 0.1], [0.3, 2.32, 0.1], [0.16, 2.6, 0.1]], "#d3a6ff", 0.75));
add("fn_axe", "fn_axeB", (g, B) => {
  lit(B, "fn_axeR", "#7fd8ff", 0.4);
  ha(g, [0, 1.06, 0], [1.08, 0.92, 0.5], "#7cc4ff", 0.42);
});
for (const id of ["py_fire", "py_hood", "py_book"]) add(id, "py_fireA", (g, B) => {
  lit(B, "py_fireB", "#ffcf3a", 0.75);
  id === "py_book" ? ha(g, [0, 0.1, 0.1], [0.62, 0.66, 1.2], "#ff8a1e", 0.6) : ha(g, [0, 0.16, 0], [0.78, 0.88, 0.78], "#ff7a14", 0.8);
});
add("hd_lsword", "hd_lswordB", (g, B) => {
  lit(B, "hd_lswordB", "#ff7cc2", 1);
  ha(g, [0, 1.13, 0], [0.4, 1.05, 0.4], "#ff2d92", 1);
});
add("nc_lantern", "nc_lanternG", (g, B) => {
  lit(B, "nc_lanternG", "#2ff08e", 0.45);
  ha(g, [0, -0.02, 0], [0.8, 0.76, 0.8], "#25ee86", 0.85);
});
add("wz_orb", "wz_orbB", (g) => {
  ha(g, [0, 0.54, 0], 0.68, "#7a55ff", 0.9);
  star4(g, [0.24, 0.76, 0.24], 0.13);
});
add("wz_wand", "wz_wandR", (g) => {
  ha(g, [0.02, 1.48, 0], [0.56, 0.8, 0.56], "#3cc4ff", 0.85);
  star4(g, [-0.3, 1.84, 0.1], 0.16, "#d6f6ff");
  star4(g, [0.34, 1.62, 0.12], 0.11, "#d6f6ff");
});
add("al_flask", "al_flaskB", (g, B) => {
  lit(B, "al_flaskD", "#c4ffd4", 0.8);
  ha(g, [0, 0.44, 0], 0.66, "#35e877", 0.6);
});
add("uqf_scepter", "uqf_scepterS", (g, B) => {
  lit(B, "uqf_scepterT", "#ffd9ff", 0.8);
  ha(g, [0, 1.36, 0], [0.8, 0.8, 0.6], "#e07bff", 0.85);
  star4(g, [-0.46, 1.72, 0.1], 0.17);
  star4(g, [0.5, 1.14, 0.1], 0.12);
});
add("rb_wand", "rb_wandK", (g) => {
  ha(g, [0, 1.24, 0], [0.86, 0.86, 0.6], "#ffd84a", 0.7);
  star4(g, [0.5, 1.6, 0.1], 0.14);
});
add("hr_bolt", "hr_boltA", (g, B) => {
  lit(B, "hr_boltB", "#ffe95a", 0.8);
  ha(g, [0, 0.05, 0], [0.8, 1.25, 0.5], "#ffd21f", 0.75);
});
for (const id of ["uqb_pack", "bk_jet"]) add(id, "bk_flameA", (g, B) => {
  lit(B, "bk_flameB", "#ffd84a", 0.8);
  ha(g, [0, -0.26, 0], [0.42, 0.56, 0.42], "#ff8a1e", 0.8);
});
add("glowshoes", "x2_gloE", (g, B) => {
  lit(B, "x2_gloE", "#2ff0ff", 0.5);
  ha(g, [0, -0.14, 0.15], [0.52, 0.26, 0.7], "#1fd8ff", 0.8);
});
add("uqb_sneak", "uqb_sneakS", (g, B) => {
  ha(g, [0, -0.1, 0.15], [0.5, 0.24, 0.68], "#c8f01e", 0.7);
});
add("nk_neon", "neB", (g, B) => {
  lit(B, "neB", "#ff3fae", 0.7);
  lit(B, "neG", "#35e8ff", 0.6);
});
add("sh_gamer", "x2_gamL", (g, B) => {
  lit(B, "x2_gamL", "#19dcf4", 0.35);
  lit(B, "x2_gamG", "#19dcf4", 0.35);
});
add("uqb_blade", "uqb_bladeA", (g, B) => {
  lit(B, "uqb_bladeB", "#e8fdff", 0.7);
  ha(g, [0.02, 1.12, 0], [0.48, 1.02, 0.36], "#25d4ff", 0.7);
});

// ../../home/user/f6/n3/items/gag.js
import { T as T13, put as put13, G as G13, ITEM as I12 } from "../monkey.js";
import { sph as sph11, ell as ell11, cap as cap12, box as box11, tor as tor12, U as U11, SUB as SUB11, INT as INT11, OFF as OFF11, chain as chain12, cl as cl12 } from "../sdf.js";
import { coat as coat11, ANCH as ANCH8 } from "../m16.js";
var L = Math.hypot;
var A9 = Math.abs;
var M6 = Math.max;
I12.gag_pl = (B) => {
  const h = G13(B.head, 0.05, 0.66, 0.02);
  h.rotation.set(-0.06, 0, -0.13);
  put13(h, "gag_plC", (x, y, z) => {
    const r = L(x, z), R = 0.6 - 0.5 * Math.pow(cl12((y - 0.02) / 0.52), 1.5) + 0.05 * Math.exp(-((y - 0.05) ** 2) / 4e-3);
    return M6(r - R, -y, y - 0.5) * 0.75 - 0.015;
  }, [-0.75, -0.1, -0.75, 0.75, 0.62, 0.75], 0.036, "#c92b26", { g: 0.45, m: 0.01 });
  put13(h, "gag_plR", tor12([0, 0.52, 0], 0.13, 0.055), [-0.25, 0.42, -0.25, 0.25, 0.62, 0.25], 0.026, "#8a1a1c", { g: 0.4, m: 0.01 });
  put13(h, "gag_plS", cap12([0, 0.5, 0], [0, 1.1, 0], 0.075, 0.075), [-0.12, 0.44, -0.12, 0.12, 1.22, 0.12], 0.028, "#d99a4e", { t: { k: "wood", on: "round", x: 0.25, y: 0.1, c: "#a8662a" } });
  put13(h, "gag_plE", ell11([0, 1.14, 0], [0.1, 0.08, 0.1]), [-0.15, 1.02, -0.15, 0.15, 1.27, 0.15], 0.026, "#a8662a", {});
};
I12.gag_ns = (B) => {
  const h = G13(B.head, 0, B.nsY ?? -0.1, B.nsZ ?? 0.98);
  put13(h, "gag_nsA", sph11([0, 0, 0], 0.235), [-0.3, -0.3, -0.3, 0.3, 0.3, 0.3], 0.026, "#ee1f2c", { g: 0.5, m: 0.01 });
  put13(h, "gag_nsB", ell11([-0.08, 0.1, 0.19], [0.055, 0.04, 0.03]), [-0.16, 0.03, 0.1, 0, 0.17, 0.26], 0.014, "#ffd9d4", { no: 1 });
};
I12.gag_pc = (B) => {
  const h = G13(B.head, 0, (B.nsY ?? -0.1) - 0.3, (B.nsZ ?? 0.98) - 0.02);
  h.rotation.x = 0.12;
  put13(h, "gag_pcA", SUB11(0.02, U11(0.1, ell11([-0.22, 0.02, 0], [0.3, 0.28, 0.09]), ell11([0.22, 0.02, 0], [0.3, 0.28, 0.09])), U11(0.01, ell11([-0.34, 0.02, 0], [0.07, 0.1, 0.3]), ell11([0.34, 0.02, 0], [0.07, 0.1, 0.3]))), [-0.62, -0.38, -0.18, 0.62, 0.4, 0.18], 0.026, "#35b6f2", { g: 0.45, m: 0.01 });
  put13(h, "gag_pcB", ell11([0, 0.03, 0.11], [0.17, 0.16, 0.12]), [-0.24, -0.2, -0.05, 0.24, 0.26, 0.28], 0.022, "#fff3d2", { g: 0.4, m: 0.01 });
  const r = G13(h, 0, -0.12, 0.2);
  r.rotation.x = -0.25;
  put13(r, "gag_pcR", (x, y, z) => L(L(x, y + 0.08) - 0.2, z) - 0.055, [-0.32, -0.4, -0.1, 0.32, 0.24, 0.1], 0.022, "#ffc42a", { g: 0.45, m: 0.01 });
};
I12.gag_br = (B) => {
  const t = B.torso;
  put13(t, "gag_brB", INT11(0.01, coat11(0.05, 0.38, 0.58), (x, y, z) => A9(y - 0.48) - 0.055), [-0.8, 0.3, -0.8, 0.8, 0.66, 0.8], 0.034, "#ff4f9a", { o: 0.014 });
  for (const s of [-1, 1]) {
    const g = G13(t, s * 0.21, 0.49, 0.36);
    g.rotation.set(-0.1, s * 0.42, s * 0.06);
    put13(g, "gag_brC", (x, y, z) => U11(0.03, ell11([0, 0, 0], [0.225, 0.205, 0.17]), ell11([0, 0.1, 0], [0.13, 0.17, 0.12]))(x, y, z), [-0.3, -0.28, -0.24, 0.3, 0.34, 0.24], 0.026, "#ff6fae", { g: 0.2 });
    for (const [x, y] of [[-0.1, 0.06], [0.08, 0.09], [0, -0.06], [-0.13, -0.08], [0.13, -0.05]]) put13(G13(g, x, y, 0.17 * Math.sqrt(M6(0.1, 1 - (x / 0.225) ** 2 - (y / 0.205) ** 2))), "gag_brD", ell11([0, 0, 0], [0.03, 0.03, 0.016]), [-0.05, -0.05, -0.04, 0.05, 0.05, 0.04], 0.012, "#fff6fb", { no: 1 });
    put13(t, "gag_brS" + s, chain12([[s * 0.24, 0.62, 0.36], [s * 0.27, 0.78, 0.22], [s * 0.28, 0.86, 0.02], [s * 0.26, 0.76, -0.24], [s * 0.22, 0.55, -0.38]], () => 0.034), [s * 0.27 - 0.15, 0.45, -0.5, s * 0.27 + 0.15, 1, 0.5], 0.024, "#ff4f9a", { o: 0.012 });
  }
  const b = G13(t, 0, 0.5, 0.52);
  put13(b, "gag_brW", U11(0.02, ell11([-0.1, 0.01, 0], [0.1, 0.075, 0.05]), ell11([0.1, 0.01, 0], [0.1, 0.075, 0.05]), sph11([0, 0, 0.02], 0.05)), [-0.25, -0.12, -0.1, 0.25, 0.13, 0.12], 0.018, "#e8207a", { g: 0.3, o: 0.012 });
};
I12.gag_sh = (t, s) => {
  const g = G13(t, 0, 0, 0);
  g.rotation.y = s * 0.06;
  g.scale.setScalar(0.62);
  put13(g, "gag_shT", INT11(0.02, U11(0.1, ell11([0, 0.1, 0.88], [0.44, 0.34, 0.46]), ell11([0, 0.06, 0.45], [0.3, 0.24, 0.4])), (x, y, z) => -0.07 - y), [-0.55, -0.16, -0.05, 0.55, 0.55, 1.5], 0.036, "#ee2a30", { g: 0.5, m: 0.01 });
  put13(g, "gag_shH", INT11(0.02, U11(0.08, ell11([0, 0.08, 0.02], [0.29, 0.28, 0.34]), cap12([0, 0.1, -0.02], [0, 0.3, -0.04], 0.23, 0.22)), (x, y, z) => -0.07 - y), [-0.4, -0.16, -0.45, 0.4, 0.62, 0.45], 0.034, "#ffc928", { g: 0.45, m: 0.01 });
  put13(g, "gag_shS", INT11(0.02, U11(0.1, ell11([0, -0.06, 0.88], [0.48, 0.16, 0.5]), box11([0, -0.06, 0.3], [0.27, 0.1, 0.5], 0.08), ell11([0, -0.06, 0], [0.32, 0.16, 0.36])), (x, y, z) => A9(y + 0.09) - 0.055), [-0.6, -0.22, -0.5, 0.6, 0.05, 1.5], 0.034, "#2f6fe0", {});
  for (const i of [0, 1]) put13(G13(g, 0, 0.33 + 0.02 * i, 0.32 + i * 0.15), "gag_shL", cap12([-0.13, 0, 0], [0.13, 0, 0], 0.035), [-0.2, -0.06, -0.06, 0.2, 0.06, 0.06], 0.016, "#ffffff", { o: 0.012 });
  put13(g, "gag_shP", sph11([0, 0.47, 1.06], 0.1), [-0.15, 0.3, 0.9, 0.15, 0.62, 1.22], 0.022, "#ffffff", {});
};

// ../../home/user/f6/n3/items/night.js
import { T as T14, put as put14, G as G14, ITEM as I13 } from "../monkey.js";
import { sph as sph12, ell as ell12, cap as cap13, box as box12, tor as tor13, U as U12, INT as INT12, SUB as SUB12, MIR as MIR11, chain as chain13, cl as cl13 } from "../sdf.js";
var H10 = Math.hypot;
var SKY = "#4f97e8";
var WH2 = "#d3d9e8";
var YE2 = "#ffcf2e";
var PU = "#7a52d8";
var PK3 = "#f08cb0";
var moon2 = (x, y) => Math.max(H10(x, y) - 0.105, 0.088 - H10(x - 0.055, y - 0.03));
var at2 = (f, X, Y2, a) => (x, y) => {
  x -= X;
  y -= Y2;
  const c = Math.cos(a), n = Math.sin(a);
  return f(x * c + y * n, y * c - x * n);
};
I13.sl_pj = (B) => {
  body(B, SKY, {}, "sl_pj", -0.3, 0.93);
  collar(B, WH2, "sl_col", 0.075);
  print(B, "sl_pl", (x, y) => Math.max(Math.abs(x) - 0.052, Math.abs(y - 0.38) - 0.46), [-0.06, -0.08, 0.06, 0.84], WH2, 1, { h: 0.022 });
  for (const [i, y] of [0.62, 0.4, 0.18].entries()) print(B, "sl_b" + i, c2(0, y, 0.036), [-0.05, y - 0.05, 0.05, y + 0.05], YE2, 1, { h: 0.05 });
  [[-0.3, 0.6, 0.3], [0.3, 0.44, -0.4], [-0.32, 0.24, -0.5], [0.27, 0.12, 0.5]].forEach(([x, y, a], i) => both(B, "sl_m" + i, at2(moon2, x, y, a), [x - 0.13, y - 0.13, x + 0.13, y + 0.13], YE2, { h: 0.024 }));
  cuff(B, "sl_cu", WH2, -0.9, -0.7, 0.07);
  for (const [i, y, a] of [[0, -0.3, 0.4], [1, -0.52, 2.4], [2, -0.14, 3.6]]) arms(B, "sl_am" + i, (x, Y2, z) => {
    const u = x * Math.cos(a) + z * Math.sin(a), v = -x * Math.sin(a) + z * Math.cos(a);
    return Math.max(moon2(u * 0.9, (Y2 - y) * 0.9), Math.abs(H10(x, z) - AR(Y2) - 0.012) - 0.022, 0.03 - v);
  }, [-0.3, y - 0.14, -0.3, 0.3, y + 0.14, 0.3], 0.024, YE2, { no: 1 });
  const g = G14(B.root, 0, 1.28, -0.62);
  g.scale.setScalar(1.22);
  g.name = "night";
  g.rotation.set(-0.16, 0, 0.1);
  put14(g, "sl_pil", U12(0.1, (x, y, z) => {
    const u = Math.abs(x) / 1.2, v = Math.abs(y) / 1, q = Math.max(0, 1 - Math.pow(u, 4)) * Math.max(0, 1 - Math.pow(v, 4)), t = 0.05 + 0.36 * Math.sqrt(q), e = Math.pow(Math.pow(u, 7) + Math.pow(v, 7), 1 / 7) - 1;
    return Math.max(Math.abs(z) - t, e * 0.8) * 0.7;
  }), [-1.32, -1.12, -0.55, 1.32, 1.12, 0.55], 0.052, PU);
  for (const [i, x, y, a] of [[0, -0.86, 0.66, 0.4], [1, 0.84, 0.62, -0.5]]) put14(g, "sl_pm" + i, (X, Y2, Z2) => Math.max(at2(moon2, x, y, a)(X, Y2), Math.abs(Z2 - 0.18) - 0.12), [x - 0.14, y - 0.14, 0, x + 0.14, y + 0.14, 0.34], 0.022, YE2, { no: 1 });
  const b = G14(B.root, 0.06, 0.98, 1.02);
  b.name = "night";
  b.rotation.set(-0.15, -0.1, 0.16);
  const C8 = [];
  for (let i = 0; i <= 10; i++) {
    const a = -1.15 + i * 0.23;
    C8.push([Math.sin(a) * 0.86, 0.78 - Math.cos(a) * 0.86, 0]);
  }
  const R = (t) => 0.075 + 0.2 * Math.sin(Math.PI * cl13(t, 0.04, 0.96)) ** 0.6, bite = M(sph12([0.3, 0.16, 0.1], 0.15), sph12([0.46, 0.22, 0.1], 0.13), sph12([0.16, 0.12, 0.12], 0.1));
  put14(b, "sl_ban", SUB12(0.015, chain13(C8, R), bite), [-1.1, -0.42, -0.36, 1.1, 0.82, 0.36], 0.034, YE2);
  put14(b, "sl_bin", INT12(0.012, chain13(C8, (t) => R(t) - 0.02), (x, y, z) => bite(x, y, z) - 0.02), [-0.1, -0.1, -0.3, 0.75, 0.5, 0.36], 0.026, "#fff0b8", { no: 1 });
  for (const i of [0, 10]) {
    const [x, y] = C8[i];
    put14(b, "sl_bt" + i, sph12([x * 1.03, y + 0.03, 0], 0.088), [x * 1.03 - 0.12, y - 0.09, -0.12, x * 1.03 + 0.12, y + 0.15, 0.12], 0.022, "#7a4a1c", { no: 0 });
  }
};
I13.sl_pj.sleeve = SKY;
I13.sl_pj.legs = SKY;
I13.sl_feet = (t, s) => {
  put14(t, "sl_f", U12(0.07, ell12([0, 0.02, 0.02], [0.22, 0.18, 0.25]), ell12([0, 0.03, 0.26], [0.26, 0.21, 0.25])), [-0.36, -0.24, -0.32, 0.36, 0.32, 0.6], 0.034, WH2);
  for (const k of [-1, 1]) {
    put14(t, "sl_e" + k, cap13([k * 0.1, 0.2, 0.24], [k * 0.17, 0.5, 0.16], 0.062, 0.078), [k * 0.14 - 0.16, 0.08, 0.02, k * 0.14 + 0.16, 0.62, 0.36], 0.026, WH2);
    put14(t, "sl_ei" + k, cap13([k * 0.108, 0.27, 0.285], [k * 0.165, 0.48, 0.222], 0.026, 0.036), [k * 0.14 - 0.1, 0.2, 0.14, k * 0.14 + 0.1, 0.56, 0.34], 0.018, PK3, { no: 1 });
    put14(t, "sl_y" + k, INT12(5e-3, tor13([0, 0, 0], 0.04, 0.013), (x, y, z) => z), [-0.06, -0.03, -0.06, 0.06, 0.03, 0.06], 0.01, "#2a1a3a", { no: 1 }).position.set(k * 0.1, 0.13, 0.475);
  }
  put14(t, "sl_n", ell12([0, 0.045, 0.515], [0.034, 0.026, 0.022]), [-0.06, 0, 0.47, 0.06, 0.09, 0.56], 0.014, "#ff5a8c", { no: 1 });
  for (const k of [-1, 1]) put14(t, "sl_c" + k, ell12([k * 0.155, 0.045, 0.44], [0.045, 0.028, 0.03]), [k * 0.155 - 0.07, -0.01, 0.38, k * 0.155 + 0.07, 0.1, 0.5], 0.016, PK3, { no: 1 });
};
var cone2 = (P, r0, r1) => {
  const n = P.length - 1;
  const f = (x, y, z) => {
    let d = 9, T15 = 0;
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[i + 1], X = b[0] - a[0], Y2 = b[1] - a[1], Z2 = b[2] - a[2], h = cl13(((x - a[0]) * X + (y - a[1]) * Y2 + (z - a[2]) * Z2) / (X * X + Y2 * Y2 + Z2 * Z2)), t = (i + h) / n, q = H10(x - a[0] - X * h, y - a[1] - Y2 * h, z - a[2] - Z2 * h) - (r0 + (r1 - r0) * Math.pow(t, 0.8));
      if (q < d) {
        d = q;
        T15 = t;
      }
    }
    return [d * 0.85, T15];
  };
  return f;
};
var cr = (P, m = 6) => {
  const o = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < m; j++) {
      const t = j / m;
      o.push([0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
  }
  o.push(P.at(-1));
  return o;
};
I13.sl_cap = (B) => {
  const h = B.head;
  put14(h, "sl_brim", (x, y, z) => {
    const a = Math.atan2(x, z);
    return H10(H10(x / 1, z / 1.02) - 0.9, y - 0.42 - 0.03 * Math.cos(a * 2)) - 0.175 - 0.022 * Math.sin(a * 11) * Math.sin(y * 13 + a * 3);
  }, [-1.18, 0.14, -1.2, 1.18, 0.72, 1.2], 0.05, WH2);
  for (const [n, P, bb5] of [["sl_tipA", [[0, 0.45, 0], [0.05, 0.92, -0.02], [0.45, 1.22, 0.02], [0.92, 1.02, 0.1], [1.14, 0.52, 0.18], [1.2, 0.12, 0.22]], [-1, 0.3, -1, 1.5, 2, 1.05]], ["sl_tipB", [[0, 0.45, 0], [0, 0.85, 0], [0.02, 1.15, 0], [0, 1.45, 0], [0.05, 1.72, 0], [0.04, 1.95, 0]], [-0.98, 0.3, -0.98, 0.98, 2.6, 0.98]]]) {
    const g = G14(h, 0, 0, 0);
    g.name = n;
    const f = cone2(cr(P), 0.86, 0.1), st2 = (t) => {
      const u = t * 4.2 - 0.05;
      return (Math.abs(u - Math.floor(u) - 0.5) - 0.24) * 0.52;
    };
    put14(g, n + "s", (x, y, z) => f(x, y, z)[0], bb5, 0.05, "#3f86de");
    put14(g, n + "w", (x, y, z) => {
      const [d, t] = f(x, y, z);
      {
        const a = d - 0.034, b = st2(t);
        return Math.min(Math.max(a, b) + 0.02, 0) + H10(Math.max(a + 0.02, 0), Math.max(b + 0.02, 0)) - 0.02;
      }
    }, bb5.map((v, i) => v + (i < 3 ? -0.06 : 0.06)), 0.036, WH2, { no: 1 });
    const e = P.at(-1);
    put14(g, n + "p", (x, y, z) => {
      const X = x - e[0], Y2 = y - e[1], Z2 = z - e[2];
      return H10(X, Y2, Z2) - 0.2 - 0.018 * Math.sin(X * 26) * Math.sin(Y2 * 26) * Math.sin(Z2 * 26 + 1);
    }, [e[0] - 0.26, e[1] - 0.26, e[2] - 0.26, e[0] + 0.26, e[1] + 0.26, e[2] + 0.26], 0.03, WH2);
  }
};
