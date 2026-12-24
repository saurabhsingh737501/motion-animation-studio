# Motion Animation Studio

[![Test](https://github.com/saurabhsingh737501/motion-animation-studio/actions/workflows/test.yml/badge.svg)](https://github.com/saurabhsingh737501/motion-animation-studio/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Make 2D motion graphics and explainer videos from code with [Claude Code](https://claude.com/claude-code). Everything runs on your own computer, with no paid services.

![The "Big Ideas Start Small" sample: a light bulb pops in, lights up, and the title rises letter by letter](docs/demo.gif)

## What's inside

| Part | What it does |
|---|---|
| `/motion-animation` | A skill that plans, draws and renders a short 2D animation |
| `/explainer-video` | A skill that goes from script and voiceover to scenes, captions and an MP4 |
| `lib/motion.cjs` | Easing, stagger, shake, parallax and other motion helpers |
| `lib/runner.cjs` | Renders scenes to MP4 with crossfades and optional audio |
| `scenes/` | Two sample scenes to run or copy |
| [`community/`](community/README.md) | A gallery of scenes made by contributors |

## Get started

Works on Linux, Windows and macOS. You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/saurabhsingh737501/motion-animation-studio.git
cd motion-animation-studio
npm install
npm run sample
```

The sample video is saved as `out/idea5s.mp4`. For the second sample, run `npm run sample:sunrise`.

**On Windows:** clone into a short path such as `C:\dev`. In a very long folder path, ffmpeg fails to start with `ENOENT`.

## Use it with Claude Code

Start `claude` in this folder. Both skills load from `.claude/skills`, so there is nothing else to install. Then ask for a video:

```text
/motion-animation a paper plane flying across a sunset city, 6 seconds
/explainer-video how compound interest works, 60 seconds
```

Voiceovers use the text-to-speech built into Windows or macOS. On Linux, install `espeak-ng`.

## Write your own scene

A scene is a length in seconds and a function that draws one frame. `t` runs from 0 to 1.

```js
// scenes/hello.cjs, run with: node scenes/hello.cjs
const { ease, tween } = require('../lib/motion.cjs')
const { render } = require('../lib/runner.cjs')

const scene = {
  seconds: 3,
  draw(g, t, W, H) {
    g.fillStyle = '#0f1b3d'
    g.fillRect(0, 0, W, H)
    g.fillStyle = '#ffd75e'
    g.beginPath()
    g.arc(tween(100, W - 100, t, ease.inOut), H / 2, 60, 0, Math.PI * 2)
    g.fill()
  },
}

render({ scenes: [scene], out: 'out/hello.mp4' })
```

## Project structure

```text
.claude/skills/   the two Claude Code skills
lib/              motion helpers and the renderer
scenes/           sample scenes
community/        the community gallery
scripts/          render a scene, rebuild the gallery
test/             a quick check, run with npm test
docs/             images for this README
```

## Community gallery

[<img src="community/previews/paper-plane.png" width="320" alt="Paper plane at sunset">](community/README.md)

[See the gallery and add your own scene →](community/README.md)

## Contributing

Pull requests are welcome, including your first one. Start with a [good first issue](https://github.com/saurabhsingh737501/motion-animation-studio/labels/good%20first%20issue) and read the [contributing guide](CONTRIBUTING.md). Everyone taking part is expected to follow the [code of conduct](CODE_OF_CONDUCT.md).

## Credits

Frames are drawn with [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) and encoded with [FFmpeg](https://ffmpeg.org). Both are installed by `npm install` and keep their own licenses.

## License

[MIT](LICENSE)
