# Contributing

Thanks for helping. Bug fixes, new scenes, new motion helpers, better docs and skill improvements are all welcome.

## Find something to do

- Add your own animation to the [community gallery](community/README.md#add-your-scene). It's the easiest first contribution.
- Pick an issue labelled [good first issue](https://github.com/saurabhsingh737501/motion-animation-studio/labels/good%20first%20issue) and comment that you're taking it.
- For a bigger change, open an issue first so we can agree on the approach.

## Set up

1. Fork this repository on GitHub.
2. Clone your fork and install:

   ```bash
   git clone https://github.com/YOUR-USERNAME/motion-animation-studio.git
   cd motion-animation-studio
   npm install
   npm test
   ```

3. Create a branch: `git checkout -b my-change`

## Rules for changes

- Keep scenes repeatable: draw only from `t`, and use `rng(seed)` instead of `Math.random()`.
- Put helpers that more than one scene can use in `lib/motion.cjs`.
- Use only free tools that run locally.
- Don't commit videos, audio or anything you don't have the right to share.

## Open a pull request

1. Run `npm test`.
2. Push your branch and open a pull request against `main`.
3. Say what changed and why. For a visual change, add a screenshot or GIF.

The tests run on Linux, Windows and macOS for every pull request. By contributing, you agree that your work is released under the [MIT License](LICENSE).
