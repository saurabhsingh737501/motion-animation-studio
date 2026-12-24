# Motion Animation Studio

Code that renders 2D animation to MP4. Node.js, CommonJS, no build step.

- First time: `npm install`. Check: `npm test`. Sample: `npm run sample`.
- A scene exports `{ seconds, draw(g, t, W, H) }`, with `t` from 0 to 1. Look at `scenes/idea5s.cjs` first.
- Reuse the helpers in `lib/motion.cjs`. Render with `render()` and check single frames with `still()` from `lib/runner.cjs`.
- To make a video, follow the skills in `.claude/skills`. Output goes in `out/`, which Git ignores.
