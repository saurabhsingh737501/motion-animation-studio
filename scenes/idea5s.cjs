// 5-second studio-style 2D title animation: "Big Ideas Start Small".
// Run: node scenes/idea5s.cjs  -> out/idea5s.mp4 (1920x1080, 30 fps) + out/idea5s_still.png
const { ease, lerp, map, clamp, rng } = require('../lib/motion.cjs')
const { render, still } = require('../lib/runner.cjs')

const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`
const DIM = [196, 208, 228], WARM = [255, 214, 90]
const rand = rng(7)
const dots = Array.from({ length: 36 }, () => ({ x: rand() * 1280, sp: 0.2 + rand() * 0.5, ph: rand(), r: 2 + rand() * 5 }))

const scene = {
  seconds: 5,
  draw(g, t, W, H) {
    g.scale(W / 1280, H / 720)
    // Background gradient
    const bg = g.createLinearGradient(0, 0, 0, 720)
    bg.addColorStop(0, '#0f1b3d'); bg.addColorStop(1, '#244b8f')
    g.fillStyle = bg; g.fillRect(0, 0, 1280, 720)
    // Slow camera push-in
    g.translate(640, 360); g.scale(1 + 0.06 * t, 1 + 0.06 * t); g.translate(-640, -360)
    // Far parallax blobs
    for (const [x, y, r, d] of [[200, 160, 160, 0.3], [1050, 220, 200, 0.5], [820, 600, 140, 0.8]]) {
      g.fillStyle = 'rgba(120,170,255,0.08)'
      g.beginPath(); g.arc(x - t * 80 * d, y, r, 0, 7); g.fill()
    }
    // Rising sparkles
    for (const d of dots) {
      const y = 760 - ((t * d.sp * 1.5 + d.ph) % 1) * 820
      g.fillStyle = `rgba(255,225,140,${0.35 * Math.sin(((t * d.sp * 1.5 + d.ph) % 1) * Math.PI)})`
      g.beginPath(); g.arc(d.x, y, d.r, 0, 7); g.fill()
    }
    const cx = 640, cy = 290
    const on = ease.inOut(map(t, 0.34, 0.5))
    // Glow
    const gr = lerp(0, 330, ease.out(map(t, 0.34, 0.62))) * (1 + Math.sin(t * 28) * 0.03)
    if (gr > 1) {
      const gl = g.createRadialGradient(cx, cy, 10, cx, cy, gr)
      gl.addColorStop(0, 'rgba(255,214,90,0.55)'); gl.addColorStop(1, 'rgba(255,214,90,0)')
      g.fillStyle = gl; g.fillRect(0, 0, 1280, 720)
    }
    // Rays (staggered)
    g.save(); g.translate(cx, cy); g.rotate(t * 0.5)
    g.strokeStyle = 'rgba(255,214,90,0.9)'; g.lineWidth = 7; g.lineCap = 'round'
    for (let i = 0; i < 12; i++) {
      const p = ease.back(map(t, 0.4 + i * 0.012, 0.56 + i * 0.012))
      if (p <= 0 || i === 3) continue
      const a = (i / 12) * Math.PI * 2
      g.beginPath()
      g.moveTo(Math.cos(a) * 150, Math.sin(a) * 150)
      g.lineTo(Math.cos(a) * (150 + 70 * p), Math.sin(a) * (150 + 70 * p))
      g.stroke()
    }
    g.restore()
    // Bulb pops in with elastic overshoot
    const s = ease.elastic(map(t, 0.08, 0.38))
    g.save(); g.translate(cx, cy + (1 - s) * 40); g.scale(Math.max(s, 0.0001), Math.max(s, 0.0001))
    g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(0, 175, 80, 12, 0, 0, 7); g.fill()
    g.fillStyle = '#8895ad'; g.fillRect(-42, 112, 84, 22); g.fillRect(-34, 138, 68, 16)   // base
    g.beginPath(); g.arc(0, 154, 20, 0, Math.PI); g.fill()
    const gl2 = g.createRadialGradient(-30, -40, 10, 0, 0, 120)
    gl2.addColorStop(0, '#ffffff'); gl2.addColorStop(1, mix(DIM, WARM, on))
    g.fillStyle = gl2
    g.beginPath(); g.moveTo(-42, 112); g.bezierCurveTo(-60, 70, -110, 40, -110, -10)
    g.arc(0, -10, 110, Math.PI, 0); g.bezierCurveTo(110, 40, 60, 70, 42, 112); g.closePath(); g.fill()
    g.strokeStyle = mix([110, 120, 150], [230, 120, 20], on); g.lineWidth = 6; g.lineJoin = 'round'
    g.beginPath(); g.moveTo(-18, 112); g.lineTo(-18, 50); g.quadraticCurveTo(-30, 30, -10, 25)
    g.quadraticCurveTo(0, 15, 10, 25); g.quadraticCurveTo(30, 30, 18, 50); g.lineTo(18, 112); g.stroke()
    g.restore()
    // Title letters rise one by one
    const title = 'Big Ideas Start Small'
    g.font = 'bold 68px sans-serif'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'
    const widths = [...title].map((c) => g.measureText(c).width)
    let x = 640 - widths.reduce((a, b) => a + b, 0) / 2
    ;[...title].forEach((ch, i) => {
      const p = ease.back(map(t, 0.55 + i * 0.012, 0.72 + i * 0.012))
      g.globalAlpha = clamp(p)
      g.fillStyle = i < 3 ? '#ffd75e' : '#ffffff'
      g.fillText(ch, x, 560 + (1 - p) * 45)
      x += widths[i]
    })
    g.globalAlpha = ease.out(map(t, 0.82, 0.95))
    g.font = '28px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#c7d6f5'
    g.fillText('A studio-style 2D animation, made locally', 640, 615)
    g.globalAlpha = 1
    // Fade in from black
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.fillStyle = `rgba(0,0,0,${1 - map(t, 0, 0.06)})`; g.fillRect(0, 0, W, H)
  },
}

module.exports = scene
if (require.main === module) {
  still(scene, 0.9, 'out/idea5s_still.png', 1920, 1080)
  render({ scenes: [scene], out: 'out/idea5s.mp4', W: 1920, H: 1080, fps: 30 })
    .then((r) => console.log('done', r.frames, 'frames ->', r.out))
    .catch((e) => { console.error(e.message); process.exit(1) })
}
