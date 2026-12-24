// Free, local motion helpers. All functions take t in 0..1 unless noted.
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const lerp = (a, b, t) => a + (b - a) * t
const map = (t, t0, t1) => clamp((t - t0) / (t1 - t0))          // sub-range of a timeline -> 0..1

const ease = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }, // overshoot
  elastic: (t) => (t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1),
  bounce: (t) => {
    const n = 7.5625, d = 2.75
    if (t < 1 / d) return n * t * t
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375
    return n * (t -= 2.625 / d) * t + 0.984375
  },
}

// tween(a, b, t, easeFn): value between a and b
const tween = (a, b, t, fn = ease.out) => lerp(a, b, fn(clamp(t)))
// stagger: progress of item i of n, each starting `gap` later, over `dur` (all 0..1 of the timeline)
const stagger = (t, i, gap = 0.1, dur = 0.4) => map(t, i * gap, i * gap + dur)
// shake: decaying random-looking wobble, amount in px
const shake = (t, amount = 10, freq = 40) => Math.sin(t * freq) * Math.cos(t * freq * 1.7) * amount * (1 - clamp(t))
// parallax: layer offset for camera x, depth 0 (far) .. 1 (near)
const parallax = (camX, depth) => -camX * depth
// bounce height 0..1 for bounce number n over t
const hop = (t, n = 1) => { const p = (t * n) % 1; return 4 * p * (1 - p) }
// seeded random so renders are repeatable
const rng = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

module.exports = { clamp, lerp, map, ease, tween, stagger, shake, parallax, hop, rng }
