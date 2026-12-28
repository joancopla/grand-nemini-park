// L'esquelet dels ninots: cinemàtica inversa i moviment d'espera. Eixos com al Blender: x dreta, y endins, z amunt.
const { sqrt, sin, cos, atan2, acos, abs, min, max, PI } = Math;
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => sqrt(dot(a, a)), nz = a => mul(a, 1 / (len(a) + 1e-12));
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const clip = (x, a, b) => min(b, max(a, x)), RAD = PI / 180, TAU = 2 * PI;
// matrius 3x3 per files
const cols = (a, b, c) => [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]];
export const tr = A => [A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]];
export const mm = (A, B) => { const o = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return o; };
export const mv = (A, v) => [A[0] * v[0] + A[1] * v[1] + A[2] * v[2], A[3] * v[0] + A[4] * v[1] + A[5] * v[2], A[6] * v[0] + A[7] * v[1] + A[8] * v[2]];
export const ID = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const fr = (u, n) => { u = nz(u); n = nz(sub(n, mul(u, dot(n, u)))); return cols(u, n, cross(u, n)); };
export const rot = (e, a) => { e = nz(e); a *= RAD; const [x, y, z] = e, s = sin(a), c = 1 - cos(a); return [1 - c * (y * y + z * z), c * x * y - s * z, c * x * z + s * y, c * x * y + s * z, 1 - c * (x * x + z * z), c * y * z - s * x, c * x * z - s * y, c * y * z + s * x, 1 - c * (x * x + y * y)]; };
export const eul = (x = 0, y = 0, z = 0) => mm(mm(rot([0, 0, 1], z), rot([1, 0, 0], x)), rot([0, 1, 0], y));   // inclina, balanceja, gira
const r2q = R => {
  const t = R[0] + R[4] + R[8]; let q, s;
  if (t > 0) { s = sqrt(t + 1) * 2; q = [s / 4, (R[7] - R[5]) / s, (R[2] - R[6]) / s, (R[3] - R[1]) / s]; }
  else if (R[0] >= R[4] && R[0] >= R[8]) { s = sqrt(max(1e-12, 1 + R[0] - R[4] - R[8])) * 2; q = [(R[7] - R[5]) / s, s / 4, (R[3] + R[1]) / s, (R[6] + R[2]) / s]; }
  else if (R[4] >= R[8]) { s = sqrt(max(1e-12, 1 + R[4] - R[8] - R[0])) * 2; q = [(R[2] - R[6]) / s, (R[1] + R[3]) / s, s / 4, (R[7] + R[5]) / s]; }
  else { s = sqrt(max(1e-12, 1 + R[8] - R[0] - R[4])) * 2; q = [(R[3] - R[1]) / s, (R[2] + R[6]) / s, (R[5] + R[7]) / s, s / 4]; }
  const n = Math.hypot(...q); return q.map(x => x / n);
};
const q2r = ([w, x, y, z]) => [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y), 2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x), 2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)];
export const slerp = (A, B, t) => {
  const a = r2q(A); let b = r2q(B), d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], ka, kb;
  if (d < 0) { b = b.map(x => -x); d = -d; }
  if (d > .9995) { ka = 1 - t; kb = t; } else { const o = acos(d); ka = sin((1 - t) * o) / sin(o); kb = sin(t * o) / sin(o); }
  const q = a.map((x, i) => x * ka + b[i] * kb), n = Math.hypot(...q); return q2r(q.map(x => x / n));
};
const ik = (a, c, l1, l2, pol) => { const d = sub(c, a), D = len(d), D2 = clip(D, abs(l1 - l2) + 1e-4, (l1 + l2) * .9995), u = mul(d, 1 / D), x = (l1 * l1 - l2 * l2 + D2 * D2) / (2 * D2), h = sqrt(max(0, l1 * l1 - x * x)), p = nz(sub(pol, mul(u, dot(pol, u)))); return [add(add(a, mul(u, x)), mul(p, h)), add(a, mul(u, D2))]; };

export class Rig {
  constructor(d) { this.d = d; this.k = d.k; this.ma = { L: this.mà('L'), R: this.mà('R') }; }
  h(b) { return this.d.h[b]; }
  mà(L) { const w = this.h('wrist.' + L), kn = [2, 3, 4, 5].map(i => this.h(`finger${i}-1.${L}`)), m = mul(kn.reduce(add), .25), d = nz(sub(m, w)), k = sub(kn[3], kn[0]), n = nz(L === 'L' ? cross(d, k) : cross(k, d)); return { w, m, d, k: nz(L === 'L' ? cross(n, d) : cross(d, n)), n }; }
  orienta(L, d, n) { const o = this.ma[L]; return mm(fr(d, n), tr(fr(o.d, o.n))); }
  posa(p) {
    const G = {}, h = b => this.d.h[b], st = (b, R, x) => { G[b] = { R, t: sub(x, mv(R, h(b))) }; }, ap = (b, q) => add(mv(G[b].R, q), G[b].t), { Rp, Rt, Rc } = p, k = this.k;
    st('root', Rp, p.pelvis); let ant = 'root';
    ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'].forEach((b, i) => { st(b, slerp(Rp, Rt, [.12, .35, .62, .86, 1][i]), ap(ant, h(b))); ant = b; });
    ['neck01', 'neck02', 'neck03', 'head'].forEach((b, i) => { st(b, slerp(Rt, Rc, [.25, .5, .75, 1][i]), ap(ant, h(b))); ant = b; });
    for (const L of ['L', 'R']) {
      const sg = L === 'L' ? 1 : -1, a0 = h('upperleg01.' + L), k0 = h('lowerleg01.' + L), t0 = h('foot.' + L), a = ap('root', a0), [tu0, Rf, gen] = p.peus[L], f0 = [0, -1, 0], [kn, tu] = ik(a, tu0, len(sub(k0, a0)), len(sub(t0, k0)), gen), n1 = nz(cross(sub(kn, a), gen));
      st('upperleg01.' + L, mm(fr(sub(kn, a), n1), tr(fr(sub(k0, a0), nz(cross(sub(k0, a0), f0))))), a); st('lowerleg01.' + L, mm(fr(sub(tu, kn), n1), tr(fr(sub(t0, k0), nz(cross(sub(t0, k0), f0))))), kn); st('foot.' + L, Rf, tu);
      const m = p.mans[L], Rcl = mm(Rt, rot([0, 1, 0], -sg * (m.puja || 0))); st('clavicle.' + L, Rcl, ap('spine01', h('clavicle.' + L)));
      const b0 = h('upperarm01.' + L), e0 = h('lowerarm01.' + L), w0 = h('wrist.' + L), b = ap('clavicle.' + L, b0), o = this.ma[L]; let R, wr;
      if (m.pal) { const ax = mul(nz(m.eix), -1), d0 = nz(m.dors), dn = nz(sub(d0, mul(ax, dot(d0, ax)))); R = mm(cols(ax, dn, cross(ax, dn)), tr(cols(o.k, o.n, cross(o.k, o.n)))); const c0 = sub(sub(o.m, mul(o.d, .012 * k)), mul(o.n, m.r + .013 * k)); wr = sub(m.pal, mv(R, sub(c0, w0))); }
      else { wr = m.canell; R = this.orienta(L, ...m.R); }
      const [el, w2] = ik(b, wr, len(sub(e0, b0)), len(sub(w0, e0)), m.colze), n2 = nz(cross(sub(el, b), sub(w2, el))), n0 = nz(cross(sub(e0, b0), sub(w0, e0))), R1 = mm(fr(sub(el, b), n2), tr(fr(sub(e0, b0), n0))), R2 = mm(fr(sub(w2, el), n2), tr(fr(sub(w0, e0), n0)));
      st('upperarm01.' + L, R1, b); const q = r2q(mm(R, tr(R2))), ax = nz(sub(w2, el)); let tw = 2 * atan2(q[1] * ax[0] + q[2] * ax[1] + q[3] * ax[2], q[0]); tw = ((tw + PI) % TAU + TAU) % TAU - PI; tw /= RAD;
      st('lowerarm01.' + L, mm(rot(ax, tw * .25), R2), el); st('lowerarm02.' + L, mm(rot(ax, tw * .62), R2), ap('lowerarm01.' + L, h('lowerarm02.' + L))); st('wrist.' + L, R, w2);
      if (L === 'R') { let pr = 'wrist.R', Rq = R; for (let j = 1; j < 4; j++) { const f = `finger2-${j}.R`; if (m.index) { const dd = nz(sub(this.d.t[f], h(f))); Rq = mm(Rq, rot(nz(cross(dd, o.n)), -m.index[j - 1])); st(f, Rq, ap(pr, h(f))); pr = f; } else G[f] = G['wrist.R']; } }
    }
    return G;
  }
}

// ——— moviment d'espera ———
const e5 = x => { x = clip(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); };
export const resp = x => { x -= Math.floor(x); return x < .40 ? e5(x / .40) : x < .46 ? 1 : x < .92 ? 1 - e5((x - .46) / .46) : 0; };
const corba = (t, T, K) => { t = ((t % T) + T) % T; const n = K.length; for (let i = 0; i < n; i++) { const [t0, t1, ...v] = K[i], a = K[(i + n - 1) % n].slice(2); if (t >= t0 && t < t1) { const s = e5((t - t0) / (t1 - t0)); return v.map((x, j) => a[j] + (x - a[j]) * s); } } const u = K.filter(k => k[1] <= t).pop() || K[n - 1]; return u.slice(2); };
// A: quant pesa cada capa {resp, pes, cap, tr}
const vida = (t, T, r, f, cs, cc, tr, A) => {
  const s = (k, p) => sin(TAU * k * t / T + p), m = tr * A.tr, c = corba(t, T, cc);
  return { b: resp(r * t / T + f) * A.resp, bl: resp(r * t / T + f - .05) * A.resp, p: (corba(t, T, cs)[0] + .10 * s(2, .4) + .05 * s(5, 1.3)) * A.pes, y: (.0035 * s(3, 2.1) + .0022 * s(5, .3)) * tr * A.pes, c: [c[0] * A.cap + m * (.45 * s(3, .7) + .25 * s(7, 2)), c[1] * A.cap + m * (.35 * s(4, 1.1) + .2 * s(9, .2)), c[2] * A.cap + m * .3 * s(2, 2.6)], j: [m * (s(3, .2) + .5 * s(7, 1)), m * (s(4, 2) + .5 * s(5, .6)), m * s(2, 1)] };
};
export const ZERO = { b: 0, bl: 0, p: 0, y: 0, c: [0, 0, 0], j: [0, 0, 0] };
const tronc = (q, pel, Rp, Rt, Rc, k, am, mira) => {
  const { b, p } = q, o = { pelvis: add(pel, [.019 * p * k * am, q.y * k, -.0045 * abs(p) * k * am + .0012 * b * k]), Rp: mm(Rp, eul(.25 * q.j[1], -1.9 * p * am, 1.3 * p * am)), Rt: mm(Rt, eul(-1.5 * b + .3 * q.j[0], 1.7 * p * am, -.9 * p * am + .35 * q.j[2])), Rc: mm(Rc, eul(q.c[1] + .5 * b, q.c[2] - .5 * p * am, q.c[0])) };
  if (mira && mira.w > .001) { o.Rt = mm(o.Rt, eul(0, 0, mira.gir * .20 * mira.w)); o.Rc = slerp(o.Rc, eul(mira.alt + .5 * b + q.j[1] * .4, 2 + q.c[2] * .5, mira.gir + q.j[0] * .4), mira.w); }
  return o;
};
const peus = (g, l, r) => { const z = g.h('foot.L')[2], k = g.k; return { L: [[l[0] * k, l[1] * k, z], eul(0, 0, l[2]), [.10, -1, 0]], R: [[r[0] * k, r[1] * k, z], eul(0, 0, r[2]), [-.14, -1, 0]] }; };
// cada figura: capa de vida i postura; torna els ossos i on són els estris
export const FIG = {
  dalla: { T: 12, vida: (t, A) => vida(t, 12, 3, 0, [[3.2, 5.4, -.35], [8.6, 10.6, .15]], [[1.6, 3.4, -9, 2, 2.5], [6.2, 8, 4, -1.5, -3], [10.2, 11.7, 0, 0, 0]], .7, A),
    posa(g, q, mira) {
      const z = g.h('root')[2] - .013, A = [-.385, -.27, 0], u = nz([-.030 + .0055 * q.p, .018 + .0021 * q.j[0], 1]), b = q.b;
      return { G: g.posa({ ...tronc(q, [.034, .025, z], eul(2, -4.5, -9), eul(3, 4.5, 1), eul(10, 5.5, 7), 1, .8, mira), peus: peus(g, [.098, .030, 10], [-.150, -.105, -30]), mans: { R: { pal: add(A, mul(u, 1.165)), eix: u, dors: [-.72, -.62, .05], colze: [-.55, .45, -1], r: .021, puja: 4 + 2.2 * b }, L: { canell: [.283 + .008 * q.p + .0035 * q.bl, .035 + .004 * q.j[1], .868 + .003 * q.bl], R: [[.03 + .01 * q.j[2], -.12 - .015 * q.j[1], -1], [.97, -.22, .02]], colze: [.35, .9, 0], puja: -2 + 2.2 * b } } }), A, u };
    } },
  bandera: { T: 11, vida: (t, A) => vida(t, 11, 3, .37, [[1.5, 3.2, .55], [6.8, 8.6, -.25]], [[3.4, 4.6, 12, -3, 0], [6, 7, 3, 2, 0], [9.4, 10.6, 0, 0, 0]], 1, A),
    posa(g, q, mira) {
      const z = g.h('root')[2] - .010, b = q.b, A = add([-.315, -.365, .74], [.013 * q.p, q.y, .004 * b - .002 * abs(q.p)]), u = nz([.600 + .0048 * q.j[0], .175 + .0032 * q.j[1], .780]), P = s => add(A, mul(u, s));
      return { G: g.posa({ ...tronc(q, [-.012, .02, z], eul(1, 2.5, 6), eul(3, -2, 4), eul(8, -2, -12), 1, 1, mira), peus: peus(g, [.13, -.05, 20], [-.115, .02, -12]), mans: { R: { pal: P(.205), eix: u, dors: [-.35, -.90, -.1], colze: [-1, .5, -.25], r: .017, puja: 2 * b }, L: { pal: P(.70), eix: u, dors: [.55, -.80, .25], colze: [.75, -.05, -1], r: .017, puja: 2 * b } } }), A, u };
    } },
  platet: { T: 10, vida: (t, A) => vida(t, 10, 3, .1, [[.8, 1.9, .9], [4.1, 5, -.8], [7.2, 8.3, .2]], [[2.2, 2.9, 16, -3, 3], [3.9, 4.5, 2, 0, 0], [6, 6.8, -11, 4, -3], [8.4, 9.2, 0, 0, 0]], 1.3, A),
    posa(g, q, mira) {
      const k = g.k, z = g.h('root')[2] - .008, c = add([0, -.272 * k - .03, .915 * k], [.013 * q.p * k, q.y, .0045 * q.b * k]), tb = [.8 * q.j[0], .6 * q.j[1]], kk = k ** .4, M = s => ({ canell: add(c, mul([s * .150, .075, -.045 + s * .0012 * tb[0]], kk)), R: [[-s * .62, -.78, .10], [s * .10, .05, -1]], colze: [s * .62, .70, -1], puja: 2.4 * q.b });
      return { G: g.posa({ ...tronc(q, [0, .02, z], eul(1, 1.5, 0), eul(4, -1, 0), eul(15, 2, 0), k, 1, mira), peus: peus(g, [.105, 0, 10], [-.105, -.03, -14]), mans: { L: M(1), R: M(-1) } }), c, tb };
    } },
  rellotge: { T: 12, vida: (t, A) => { const q = vida(t, 12, 4, .2, [[2.4, 3.6, .6], [7.8, 9.2, -.4]], [[1, 1.8, -7, 6, 0], [5, 5.9, 6, -4, 0], [9.8, 10.8, 0, 0, 0]], 1.1, A), x = ((t % 1) + 1) % 1; let h = x < .07 ? 1 - (x / .07) ** 2 : clip((x - .12) / .30, 0, 1); h = h * h * (3 - 2 * h); q.h = 1 - (1 - h) * A.dit; return q; },
    posa(g, q, mira) {
      const k = g.k, z = g.h('root')[2] - .008, h = q.h ?? 1, c = add([.03, -.25 * k - .02, 1.13 * k], [.013 * q.p * k, q.y, .0045 * q.b * k]);
      return { G: g.posa({ ...tronc(q, [0, .02, z], eul(1, -1.5, -3), eul(3, 1, -2), eul(9, -3, 3), k, 1, mira), peus: peus(g, [.105, -.02, 14], [-.105, 0, -10]), mans: { L: { canell: add(c, [.165, .055, -.075]), R: [[-.35, -.25, .92], [.75, -.35, .25]], colze: [.6, .2, -1], puja: 2.2 * q.b }, R: { canell: add(c, [-.185, -.055 - .014 * h, .03]), R: [[.90, -.05 - .20 * h, .10], [-.25, -.75, .6]], colze: [-1, .2, -.65], index: [4 - 9 * h, 8 - 3 * h, 5], puja: 2.2 * q.b } } }), c, h };
    } },
};
