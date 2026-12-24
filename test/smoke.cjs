// Quick check: helpers behave, and a two-scene clip renders with the right size and length.
const assert = require('assert')
const { execFileSync } = require('child_process')
const ffprobe = require('@ffprobe-installer/ffprobe').path
const { ease, clamp, map, tween, rng } = require('../lib/motion.cjs')
const { render, still } = require('../lib/runner.cjs')

for (const [name, fn] of Object.entries(ease)) {
  assert(Math.abs(fn(0)) < 1e-6, `ease.${name}(0) should be 0`)
  assert(Math.abs(fn(1) - 1) < 1e-6, `ease.${name}(1) should be 1`)
}
assert.strictEqual(clamp(2), 1)
assert.strictEqual(map(5, 0, 10), 0.5)
assert.strictEqual(tween(10, 20, 1), 20)
assert.strictEqual(rng(3)(), rng(3)())

const box = (color) => ({
  seconds: 1,
  draw(g, t, W, H) {
    g.fillStyle = color; g.fillRect(0, 0, W, H)
    g.fillStyle = '#fff'; g.fillRect(tween(0, W - 40, t), H / 2 - 20, 40, 40)
  },
})

async function main() {
  const out = 'out/smoke.mp4'
  still(require('../scenes/idea5s.cjs'), 0.9, 'out/smoke.png', 640, 360)
  await render({ scenes: [box('#0f1b3d'), box('#2f7a4d')], out, W: 320, H: 180, fps: 30 })
  const info = execFileSync(ffprobe, ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,nb_frames', '-of', 'csv=p=0', out]).toString().trim()
  assert.strictEqual(info, '320,180,60')

  // Verify render() rejects with a helpful message when ffmpeg cannot start
  const ffmpegPkg = require.resolve('@ffmpeg-installer/ffmpeg')
  const runnerPath = require.resolve('../lib/runner.cjs')
  const origFfmpeg = require.cache[ffmpegPkg].exports
  const missingFfmpeg = '/nonexistent/path/to/ffmpeg'
  try {
    require.cache[ffmpegPkg].exports = { path: missingFfmpeg }
    delete require.cache[runnerPath]
    const { render: brokenRender } = require('../lib/runner.cjs')
    await assert.rejects(
      () => brokenRender({ scenes: [box('#0f1b3d')], out: 'out/missing.mp4', W: 64, H: 64, fps: 10 }),
      (err) => err instanceof Error && err.message.includes(missingFfmpeg) && /windows/i.test(err.message) && /shorter/i.test(err.message)
    )
  } finally {
    require.cache[ffmpegPkg].exports = origFfmpeg
    delete require.cache[runnerPath]
  }

  console.log('PASS')
}
main().catch((e) => { console.error(e); process.exit(1) })
