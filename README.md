# Douala Road Test

A small, playable, bilingual driving-school arcade game set in Bonamoussadi, Douala. This repository turns the DES driving-school theme into a quick practical-driving exam: steer through four checkpoints, keep your wheels on the road, and stop inside the marked parking bay.

## Run locally

Requires Node.js 20 or newer. No third-party packages are needed.

```sh
npm run dev
```

Open [http://localhost:3002](http://localhost:3002). Use **↑ / W** to accelerate, **↓ / S** to brake or reverse, **← / A** and **→ / D** to steer, and **P** or **Esc** to pause. On a touch screen use the on-screen controls. Select **FR / EN** to switch languages. `npm test` runs the smoke and client syntax checks.

## What is in the game

- A responsive top-down road course with a hand-drawn Douala neighborhood, learner car, route markers, speed/time/score HUD, and a marked parking bay.
- Four sequential checkpoints; road-edge penalties and recovery; final low-speed parking to pass.
- English and French UI, keyboard and touch input, pause/restart, sound toggle, and a 90-second exam.
- A dependency-free Node static server and smoke tests.

This is an arcade practice game, not a real-world driver-training or road-safety certification tool.
