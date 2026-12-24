// Simple 2D vector animation: sunrise, drifting clouds, bouncing ball, title.
// Usage: node scenes/sunrise.cjs  -> out/sunrise.mp4
const { createCanvas } = require('@napi-rs/canvas')
const { spawn } = require('child_process')
const fs = require('fs')
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path

const W = 1280, H = 720, FPS = 30, SECONDS = 6, N = FPS * SECONDS
const c = createCanvas(W, H), g = c.getContext('2d')
const clamp = (x) => Math.max(0, Math.min(1, x))
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3)            // ease-out cubic
const lerp = (a, b, t) => a + (b - a) * t

function cloud(x, y, s) {
  g.fillStyle = 'rgba(255,255,255,0.9)'
  g.beginPath()
  for (const [dx, dy, r] of [[0, 0, 30], [35, -15, 38], [75, 0, 30], [38, 10, 30]])
    { g.moveTo(x + (dx + r) * s, y + dy * s); g.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2) }
  g.fill()
}

function hill(baseY, amp, freq, phase, color) {
  g.fillStyle = color
  g.beginPath(); g.moveTo(0, H)
  for (let x = 0; x <= W; x += 10) g.lineTo(x, baseY + Math.sin(x * freq + phase) * amp)
  g.lineTo(W, H); g.closePath(); g.fill()
}

function frame(i) {
  const t = i / (N - 1)
  // Sky
  const sky = g.createLinearGradient(0, 0, 0, H)
  sky.addColorStop(0, `hsl(${lerp(260, 200, ease(t * 1.5))},70%,${lerp(25, 60, ease(t * 1.5))}%)`)
  sky.addColorStop(1, `hsl(${lerp(20, 45, t)},90%,${lerp(55, 80, ease(t * 1.5))}%)`)
  g.fillStyle = sky; g.fillRect(0, 0, W, H)
  // Sun rising
  const sunY = lerp(620, 200, ease(t * 1.3))
  const glow = g.createRadialGradient(950, sunY, 20, 950, sunY, 180)
  glow.addColorStop(0, 'rgba(255,230,120,0.8)'); glow.addColorStop(1, 'rgba(255,230,120,0)')
  g.fillStyle = glow; g.fillRect(0, 0, W, H)
  g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(950, sunY, 70, 0, Math.PI * 2); g.fill()
  // Clouds
  cloud(lerp(-200, 1400, t), 140, 1.2)
  cloud(lerp(300, 1500, t * 0.7), 230, 0.8)
  // Hills
  hill(520, 30, 0.006, 0, '#4f9d69')
  hill(580, 25, 0.009, 2, '#2f7a4d')
  // Bouncing ball across the ground
  const bx = lerp(80, 1200, t)
  const phase = (t * 4) % 1                                   // 4 bounces
  const height = 4 * phase * (1 - phase)                      // parabola 0..1
  const by = 600 - height * 220
  const squash = phase < 0.08 || phase > 0.92 ? 1.25 : 1      // squash on contact
  g.fillStyle = 'rgba(0,0,0,0.2)'
  g.beginPath(); g.ellipse(bx, 640, 40 * (1 - height * 0.5), 8, 0, 0, Math.PI * 2); g.fill()
  g.save(); g.translate(bx, by); g.scale(squash, 1 / squash); g.rotate(t * 12)
  g.fillStyle = '#e94f64'; g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.fill()
  g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 22, 0.3, 2.2); g.stroke()
  g.restore()
  // Title fades in
  const a = ease((t - 0.45) / 0.3)
  g.globalAlpha = a
  g.fillStyle = '#ffffff'; g.font = 'bold 72px sans-serif'; g.textAlign = 'center'
  g.fillText('Good Morning!', W / 2, 150 + (1 - a) * 30)
  g.globalAlpha = 1
  return c.toBuffer('image/png')
}

fs.mkdirSync('out', { recursive: true })
const ff = spawn(ffmpeg, ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', 'out/sunrise.mp4'], { stdio: ['pipe', 'ignore', 'inherit'] })
;(async () => {
  for (let i = 0; i < N; i++) {
    const buf = frame(i)
    if (i === Math.floor(N * 0.75)) fs.writeFileSync('out/sunrise_preview.png', buf)
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
  }
  ff.stdin.end()
})()
ff.on('close', (code) => console.log(code === 0 ? 'done: out/sunrise.mp4' : 'ffmpeg failed ' + code))
