// Scene runner: renders scenes to MP4 with crossfade transitions and optional audio.
// scene = { seconds, draw(g, t, W, H) }  (t = 0..1 inside the scene)
const { createCanvas } = require('@napi-rs/canvas')
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path

async function render({ scenes, out, W = 1280, H = 720, fps = 30, fade = 0.5, audio = null }) {
  fs.mkdirSync(path.dirname(out), { recursive: true })
  const c = createCanvas(W, H), g = c.getContext('2d')
  const c2 = createCanvas(W, H), g2 = c2.getContext('2d')
  const args = ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-']
  if (audio) args.push('-i', audio)
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18')
  if (audio) args.push('-c:a', 'aac', '-shortest')
  args.push(out)
  const ff = spawn(ffmpeg, args, { stdio: ['pipe', 'ignore', 'inherit'] })
  let spawnErr = null
  const done = new Promise((resolve, reject) => {
    ff.on('error', (err) => {
      spawnErr = new Error(`Failed to start ffmpeg (${ffmpeg}): ${err.message}. On Windows, try moving the project to a shorter folder path.`)
      reject(spawnErr)
    })
    ff.on('close', resolve)
  })
  done.catch(() => {})
  ff.stdin.on('error', () => {})
  const fadeF = Math.round(fade * fps)
  let n = 0
  for (let s = 0; s < scenes.length; s++) {
    const frames = Math.round(scenes[s].seconds * fps)
    for (let i = 0; i < frames; i++) {
      if (spawnErr) throw spawnErr
      g.save(); g.clearRect(0, 0, W, H); scenes[s].draw(g, i / (frames - 1), W, H); g.restore()
      const left = frames - i
      if (s < scenes.length - 1 && left <= fadeF) {            // crossfade into next scene's start
        g2.save(); g2.clearRect(0, 0, W, H); scenes[s + 1].draw(g2, 0, W, H); g2.restore()
        g.globalAlpha = 1 - left / fadeF; g.drawImage(c2, 0, 0); g.globalAlpha = 1
      }
      const buf = c.toBuffer('image/png')
      if (!ff.stdin.write(buf)) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), done])
      n++
    }
  }
  ff.stdin.end()
  const code = await done
  if (code !== 0) throw new Error('ffmpeg failed ' + code)
  return { frames: n, out }
}

// Save one frame of a scene to PNG for quick checks.
function still(scene, t, file, W = 1280, H = 720) {
  const c = createCanvas(W, H), g = c.getContext('2d')
  scene.draw(g, t, W, H)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, c.toBuffer('image/png'))
}

module.exports = { render, still }
