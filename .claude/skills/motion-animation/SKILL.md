---
name: motion-animation
description: Make high-quality 2D vector motion animation videos locally and free (code to MP4). Use when the user asks to create, improve or render an animation, motion graphic, explainer, character scene or animated video in the motion-animation-studio project.
---

# Motion animation (local, free only)

Never use paid services or APIs. Work in the root of this repository (the folder that holds `lib/` and `scenes/`) and run `npm install` there once. Scenes are drawn with @napi-rs/canvas and encoded with the bundled ffmpeg. For voice, use the free text-to-speech built into the computer (Windows: System.Speech via PowerShell; macOS: `say`; Linux: `espeak-ng`). For lip-sync, use Rhubarb Lip Sync if the user has installed it.

## Workflow
1. Plan first: 1-line story, list of shots (2-5 s each), palette of 4-6 colours. Keep it short.
2. One scene per file in `scenes/<name>.cjs`, exporting `{ seconds, draw(g, t, W, H) }` (t = 0..1).
3. Render with `lib/runner.cjs`: `render({ scenes, out: 'out/x.mp4', audio? })`; check one frame with `still(scene, t, 'out/x.png')`.
4. Look at 1-2 frames only, fix, then render the full video once.

## Quality rules (what makes it look pro)
- Ease everything; never constant speed. Use `ease.out`, `inOut`, `back`, `elastic`, `bounce` from `lib/motion.cjs`.
- Anticipation (small wind-up) before big moves, overshoot/settle after.
- Squash and stretch on bouncing or fast things.
- Secondary motion: blinks, sways, small idle movement so nothing is frozen.
- Stagger entrances with `stagger()`; do not start everything at once.
- Depth: separate layers with `parallax()`, soft shadows, gradients, subtle glow.
- Consistent palette and shape style across all scenes; text must stay readable.
- Defaults: 1280x720 for tests, 1920x1080 at 30 fps for final.

## Helpers in lib/motion.cjs
`clamp, lerp, map(t,t0,t1), ease.*, tween(a,b,t,fn), stagger(t,i,gap,dur), shake(t,amt,freq), parallax(camX,depth), hop(t,n), rng(seed)`

## Token saving
Reuse lib helpers and existing scenes; edit only the lines that change; keep command output short; never open all frames.
