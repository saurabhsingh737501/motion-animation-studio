// Render one scene and save its preview: npm run scene -- community/scenes/paper-plane.cjs
const path = require('path')
const { render, still } = require('../lib/runner.cjs')

const file = process.argv[2]
if (!file) { console.error('Usage: npm run scene -- community/scenes/your-scene.cjs'); process.exit(1) }
const scene = require(path.resolve(file))
const name = path.basename(file, '.cjs')
still(scene, scene.previewAt ?? 0.6, `community/previews/${name}.png`, 640, 360)
render({ scenes: [scene], out: `out/${name}.mp4` })
  .then((r) => console.log(`Video: ${r.out}\nPreview: community/previews/${name}.png`))
  .catch((e) => { console.error(e.message); process.exit(1) })
