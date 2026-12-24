// Every community scene must load, draw, and give the same picture each time.
const assert = require('assert')
const fs = require('fs')
const path = require('path')
const { createCanvas } = require('@napi-rs/canvas')

const dir = path.join(__dirname, '..', 'community')
const frame = (scene, t) => {
  const c = createCanvas(320, 180), g = c.getContext('2d')
  scene.draw(g, t, 320, 180)
  return c.toBuffer('image/png')
}
const files = fs.readdirSync(path.join(dir, 'scenes')).filter((f) => f.endsWith('.cjs')).map((f) => path.join(dir, 'scenes', f))
for (const file of [path.join(dir, 'template.cjs'), ...files]) {
  const name = path.basename(file, '.cjs'), scene = require(file)
  assert(/^[a-z0-9-]+$/.test(name), `${name}: use lowercase letters, numbers and hyphens in the file name`)
  assert(scene.title && scene.author, `${name}: add a title and an author`)
  assert(scene.seconds >= 2 && scene.seconds <= 10, `${name}: seconds must be from 2 to 10`)
  for (const t of [0, 0.5, 1]) assert(frame(scene, t).equals(frame(scene, t)), `${name}: the frame at t=${t} changes between renders. Use rng(seed), not Math.random()`)
  if (name !== 'template') assert(fs.existsSync(path.join(dir, 'previews', `${name}.png`)), `${name}: run "npm run scene -- community/scenes/${name}.cjs" and commit the preview`)
}
console.log(`PASS: ${files.length} community scene(s)`)
