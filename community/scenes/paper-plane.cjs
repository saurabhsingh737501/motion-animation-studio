const { ease, lerp, map, rng } = require('../../lib/motion.cjs')

const rand = rng(21)
const towers = Array.from({ length: 34 }, (_, i) => ({ x: i * 62, w: 40 + rand() * 34, h: 70 + rand() * 190, lit: rand() }))
const clouds = Array.from({ length: 6 }, () => ({ x: rand() * 1500, y: 90 + rand() * 230, s: 0.6 + rand() * 0.9 }))
const path = (p) => [lerp(-80, 1010, p), 430 - 190 * p - Math.sin(p * Math.PI * 2) * 95]

function cloud(g, x, y, s) {
  g.beginPath()
  for (const [dx, dy, r] of [[0, 0, 26], [34, -14, 34], [74, 0, 28], [38, 8, 30]]) {
    g.moveTo(x + (dx + r) * s, y + dy * s)
    g.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2)
  }
  g.fill()
}

module.exports = {
  title: 'Paper plane at sunset',
  author: 'saurabhsingh737501',
  seconds: 6,
  draw(g, t, W, H) {
    g.scale(W / 1280, H / 720)
    const sky = g.createLinearGradient(0, 0, 0, 720)
    sky.addColorStop(0, '#3b2667'); sky.addColorStop(0.55, '#e0567a'); sky.addColorStop(1, '#ffc46b')
    g.fillStyle = sky; g.fillRect(0, 0, 1280, 720)
    const sunY = lerp(440, 500, t)
    const glow = g.createRadialGradient(860, sunY, 30, 860, sunY, 300)
    glow.addColorStop(0, 'rgba(255,240,190,0.9)'); glow.addColorStop(1, 'rgba(255,220,150,0)')
    g.fillStyle = glow; g.fillRect(0, 0, 1280, 720)
    g.fillStyle = '#fff1c9'; g.beginPath(); g.arc(860, sunY, 74, 0, Math.PI * 2); g.fill()
    g.fillStyle = 'rgba(255,235,240,0.35)'
    for (const c of clouds) cloud(g, c.x - t * 160 * c.s, c.y, c.s)
    // Skyline: far layer moves slower than the near one
    for (const [color, scale, base, speed] of [['#7a3b74', 0.8, 640, 90], ['#2c1a47', 1, 725, 220]]) {
      for (const b of towers) {
        const x = b.x - t * speed - 60, h = b.h * scale
        g.fillStyle = color; g.fillRect(x, base - h, b.w, h + 90)
        if (speed > 200) {
          g.fillStyle = 'rgba(255,214,120,0.8)'
          for (let y = 14; y < h - 12; y += 24) if ((b.lit * 97 + y) % 5 < 2) g.fillRect(x + b.w * 0.3, base - h + y, 8, 10)
        }
      }
    }
    // Dashed trail, then the plane pointing along its path
    const p = ease.inOut(map(t, 0, 0.92))
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash([4, 16])
    g.beginPath()
    for (let i = 0; i <= 60; i++) g.lineTo(...path(Math.max(0, p - 0.45 * (1 - i / 60)) * 0.985))
    g.stroke(); g.setLineDash([])
    const [x, y] = path(p), [nx, ny] = path(p + 0.01)
    g.save(); g.translate(x, y + Math.sin(t * 26) * 4); g.rotate(Math.atan2(ny - y, nx - x))
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(70, 0); g.lineTo(-54, -44); g.lineTo(-30, 0); g.closePath(); g.fill()
    g.fillStyle = '#d9dcf0'; g.beginPath(); g.moveTo(70, 0); g.lineTo(-30, 0); g.lineTo(-44, 32); g.closePath(); g.fill()
    g.fillStyle = '#aab0d6'; g.beginPath(); g.moveTo(70, 0); g.lineTo(-30, 0); g.lineTo(-26, 16); g.closePath(); g.fill()
    g.restore()
  },
}
