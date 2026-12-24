# Community gallery

Animations made by contributors. Every scene is one small file of code that you can run, read and learn from.

<!-- gallery:start -->
| Preview | Scene | Made by |
|---|---|---|
| <img src="previews/paper-plane.png" width="280" alt="Paper plane at sunset"> | [Paper plane at sunset](scenes/paper-plane.cjs) | [@saurabhsingh737501](https://github.com/saurabhsingh737501) |
<!-- gallery:end -->

## Add your scene

1. Fork and set up the project with the [contributing guide](../CONTRIBUTING.md#set-up).
2. Copy the template and give it a short name:

   ```bash
   cp community/template.cjs community/scenes/your-scene.cjs
   ```

3. In your copy, change `../lib/motion.cjs` to `../../lib/motion.cjs`, then set `title`, `author` (your GitHub username) and `seconds`.
4. Draw your animation, then render it:

   ```bash
   npm run scene -- community/scenes/your-scene.cjs
   ```

   This saves a video in `out/` and a preview image in `community/previews/`.
5. Run `npm test` and open a pull request with your scene and its preview image. Don't edit the table above: it is rebuilt after your scene is merged.

Your scene should be your own work, last 2 to 10 seconds and suit all ages.

## Add a skill

You can also add a Claude Code skill for making videos, such as captions, voiceover or colour. Put it in `.claude/skills/your-skill/SKILL.md`. It should do one job, use free tools that run locally, and say how you tested it. If you adapted someone else's work, name the author and include their license.
