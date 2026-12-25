---
name: explainer-video
description: Make studio-quality 2D explainer videos locally and free (script, voiceover, animated scenes, captions, MP4). Use when the user wants an explainer, educational, tutorial, product or "how it works" video in the motion-animation-studio project.
---

# Studio-level 2D explainer video (local, free only)

No paid services or APIs. Build on the `motion-animation` skill and its helpers (`lib/motion.cjs`, `lib/runner.cjs`) in the root of this repository.

## Pipeline
1. **Brief (ask only what is missing):** topic, audience, length (default 60-90 s), language, tone.
2. **Script:** hook (first 5 s) -> problem -> explanation in 3-5 simple steps -> recap/call to action. One idea per scene, about 2.5 words per second of speech. Save as `explainers/<name>/script.md`.
3. **Storyboard:** per scene one line: narration, visual metaphor, on-screen text, duration. Save as `storyboard.md`. Get user OK before building if the video is long.
4. **Voiceover (free, local):** the computer's built-in text-to-speech (Windows: PowerShell `System.Speech`; macOS: `say`; Linux: `espeak-ng`) -> WAV per scene. Measure each WAV length with ffprobe and set scene `seconds` from it so visuals match speech.
5. **Scenes:** one file per scene in `explainers/<name>/scenes/`, each `{ seconds, draw(g, t, W, H) }`. Reuse a shared `style.cjs` (palette, fonts, helper shapes) so every scene looks the same.
6. **Captions:** call `drawCaption(g, t, W, H, phrases)` from `lib/motion.cjs` after drawing the scene. Use short phrases like `[{ start: 0, end: 0.5, text: 'Water warms up.' }]`. Times are scene progress (0–1), start inclusive and end exclusive. For cues in seconds, pass `t * seconds` instead of `t`. The first active phrase wraps inside safe margins on a dark backing.
7. **Mix and export:** concatenate scene WAVs, add quiet looping background music only if a free licensed file is provided by the user (duck under voice), render with `render({ scenes, out, audio })`, 1920x1080, 30 fps, H.264.
8. **Check:** `still()` 1-2 frames per scene at most, fix, render once. Report file path and duration.

## Studio look
- Flat vector style, 4-6 colour palette, one accent colour for what matters.
- Visual metaphors over text walls: icons, diagrams, arrows, counters, charts that draw in.
- Motion: ease everything, anticipation/overshoot, staggered reveals, parallax, subtle camera push-in; hold key info on screen at least 1.5 s.
- Transitions: 0.4-0.5 s crossfade or slide; never abrupt cuts mid-sentence.
- Text: max ~8 words per on-screen line, high contrast, same font family throughout.
- Pacing: change something on screen every 2-4 s; no dead frames.
- Characters (optional): simple rig with blink, idle sway, mouth shapes driven by Rhubarb from the WAV, if it is installed.

## Token saving
Write the style file and helpers once, then scenes only add what is new. Edit only changed lines, short command output, never open all frames.
