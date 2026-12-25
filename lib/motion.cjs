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

// Times use the same units as t. At a shared boundary the next phrase takes over.
function drawCaption(g, t, W, H, phrases) {
  const cue = phrases.find(({ start, end }) => start <= t && t < end)
  if (!cue || !cue.text.trim()) return

  g.save()
  const size = Math.max(1, Math.round(Math.min(H / 17, W / 16)))
  const padding = size * 0.5, lineHeight = size * 1.3
  const maxWidth = W * 0.84 - 2 * padding
  g.font = `bold ${size}px sans-serif`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  const width = (text) => g.measureText(text).width
  const lines = []
  let line = ''
  for (const word of cue.text.trim().split(/\s+/)) {
    const next = line ? line + ' ' + word : word
    if (width(next) <= maxWidth) {
      line = next
      continue
    }
    if (line) lines.push(line)
    line = word
    if (width(word) <= maxWidth) continue
    // Keep combined characters intact when a single word is wider than a line.
    line = ''
    for (const { segment } of new Intl.Segmenter().segment(word)) {
      if (line && width(line + segment) > maxWidth) {
        lines.push(line)
        line = ''
      }
      line += segment
    }
  }
  // Balance the final pair of lines so a short word needn't sit on its own.
  const last = lines.length - 1
  while (last >= 0 && lines[last].includes(' ')) {
    const split = lines[last].lastIndexOf(' ')
    const candidate = lines[last].slice(split + 1) + ' ' + line
    if (width(candidate) >= width(lines[last])) break
    line = candidate
    lines[last] = lines[last].slice(0, split)
  }
  lines.push(line)

  const w = Math.max(...lines.map(width)) + 2 * padding
  const h = lines.length * lineHeight + 2 * padding
  const scale = Math.min(1, H * 0.84 / h, W * 0.84 / w)
  g.translate(W / 2, H * 0.92)
  g.scale(scale, scale)
  g.fillStyle = 'rgba(12, 16, 24, 0.9)'
  g.fillRect(-w / 2, -h, w, h)
  g.fillStyle = '#fff'
  lines.forEach((text, i) => g.fillText(text, 0, -h + padding + (i + 0.5) * lineHeight))
  g.restore()
}

module.exports = { clamp, lerp, map, ease, tween, stagger, shake, parallax, hop, rng, drawCaption }
