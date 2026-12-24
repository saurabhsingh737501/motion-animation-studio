// Copy this file to community/scenes/your-scene.cjs and make it yours.
const { ease, tween } = require('../lib/motion.cjs') // in community/scenes, use '../../lib/motion.cjs'

module.exports = {
  title: 'My scene',
  author: 'your-github-username',
  seconds: 4, // 2 to 10
  draw(g, t, W, H) {
    g.scale(W / 1280, H / 720) // draw as if the frame is 1280x720
    g.fillStyle = '#0f1b3d'
    g.fillRect(0, 0, 1280, 720)
    g.fillStyle = '#ffd75e'
    g.beginPath()
    g.arc(tween(150, 1130, t, ease.inOut), 360, 70, 0, Math.PI * 2)
    g.fill()
  },
}
