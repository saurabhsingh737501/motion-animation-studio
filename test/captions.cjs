const assert = require('node:assert/strict')
const { createCanvas } = require('@napi-rs/canvas')
const { drawCaption } = require('../lib/motion.cjs')

const W = 640, H = 360
const g = createCanvas(W, H).getContext('2d')
const phrases = [
  { start: 0.1, end: 0.5, text: 'Start' },
  { start: 0.5, end: 0.9, text: 'A longer caption that needs to wrap neatly onto the next line.' },
]

function frame(t, cues = phrases) {
  g.clearRect(0, 0, W, H)
  const before = [g.fillStyle, g.font, g.textAlign, g.textBaseline]
  drawCaption(g, t, W, H, cues)
  assert.deepEqual([g.fillStyle, g.font, g.textAlign, g.textBaseline], before)
  const pixels = g.getImageData(0, 0, W, H).data
  const rows = new Set()
  let ink = false, background = false
  for (let i = 0; i < pixels.length; i += 4) {
    if (!pixels[i + 3]) continue
    const x = (i / 4) % W, y = Math.floor(i / 4 / W)
    assert(x >= W * 0.05 && x < W * 0.95 && y >= H * 0.05 && y < H * 0.95)
    rows.add(y)
    if (pixels[i] > 240) ink = true
    if (pixels[i] < 30) background = true
  }
  if (rows.size) assert(ink && background)
  return rows.size
}

assert.equal(frame(0), 0)
const short = frame(0.1)
assert(short > 0)
assert.equal(frame(0.49), short)
assert(frame(0.5) > short)
assert.equal(frame(0.9), 0)
assert(frame(0, [{ start: 0, end: 1, text: 'W'.repeat(80) }]) > short)
