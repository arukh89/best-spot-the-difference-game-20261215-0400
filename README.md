# best-spot-the-difference-game-20261215-0400

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/arukh89/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/arukh89/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## Twinlight Atelier

**Twinlight Atelier** is an offline, zero-dependency HTML5 Canvas spot-the-difference game featuring 6 procedurally painted twilight scenes and 57 handcrafted differences. Inspect twin side-by-side panels with a synchronized **1.8x Twin Lens** loupe, follow the **Hint** lantern when stuck, and unlock all six paintings in the **Scene Atlas** with procedural Web Audio feedback. Every scene is densely dressed with small identical objects on both panels — spice jars, potion bottles, book stacks, gifts, shells, lantern orbs — so each difference hides among clutter, and a **found-so-far ledger** in the HUD retells every discovery as you play.

## How to Play

- Compare the **Left** and **Right** painting panels and click any difference you spot on either side.
- **Scoring & Streak:** Each found difference awards `100 × streak` points and increases your streak multiplier up to **5x**. Clearing a scene adds a time bonus (`round(timeLeft × 6)`).
- **Wrong Clicks:** Clicking an identical area deducts **5 seconds** from the clock, resets your streak to `1x`, and marks a mistake.
- **Hint Lantern:** You have **3 hints** per scene. Using a hint costs **150 points** and highlights an unfound difference on both panels for 6.5 seconds.
- **Twin Lens:** Toggle the synchronized **1.8x** magnifying lens to inspect fine details across both panels simultaneously.
- **Stars & Progression:** Clear a scene before time expires to earn **1–3 stars** based on remaining time and mistakes, and unlock the next scene in the **Atlas**. Progress is saved locally in `localStorage`.

## Controls

### Mouse
- **Left Click (Panel):** Inspect a spot on either painting.
- **Mouse Move:** Aims the synchronized Twin Lens when active.
- **HUD Buttons:** Click **Hint**, **Lens**, **Atlas**, **Pause**, **Restart**, or **Mute** directly on the canvas bar.

### Keyboard
- `Arrow Keys`: Move the keyboard inspection reticle.
- `Tab`: Switch the reticle between the Left and Right panels.
- `Enter` / `Space`: Inspect at the reticle (or advance/restart on Clear/Time Up overlays).
- `L`: Toggle the Twin Lens loupe.
- `H`: Use a Hint.
- `P` or `Esc`: Pause / Resume (or close the Atlas).
- `R`: Restart the current scene.
- `M`: Mute / Unmute audio.
- `A`: Open / Close the Scene Atlas.
- `1`–`6`: Jump directly to any unlocked scene.

## The Six Scenes

| # | Scene | Tier | Differences | Time Limit |
|---|-------|------|-------------|------------|
| 1 | **Lantern Harbor** | Apprentice | 7 | 150s |
| 2 | **Orchid Glasshouse** | Adept | 8 | 160s |
| 3 | **Rooftop Observatory** | Expert | 9 | 165s |
| 4 | **Night Market** | Artisan | 10 | 175s |
| 5 | **Coral Reef** | Master | 11 | 185s |
| 6 | **Alpine Village** | Grandmaster | 12 | 200s |

## Run It

### Play locally
```bash
node serve.ts
```
Then open [http://localhost:8080](http://localhost:8080) in a desktop browser.

### Package the entry
```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=2j29ygqp&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
